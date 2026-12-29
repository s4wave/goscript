package compiler

import (
	"cmp"
	"context"
	"go/ast"
	"go/token"
	"go/types"
	"path"
	"path/filepath"
	"runtime"
	"slices"
	"strconv"
	"strings"
	"sync"

	"golang.org/x/sync/errgroup"
	"golang.org/x/tools/go/packages"
)

// LoweringOwner owns conversion from the semantic model to compiler IR.
type LoweringOwner struct {
	runtimeOwner *RuntimeContractOwner
	// facts are the override facts of the program Build lowers.
	facts *OverrideFacts
	// protobufAsync holds the generated protobuf methods whose body suspends,
	// which do not stay synchronous (see findProtobufAsyncMethods).
	protobufAsync map[*types.Func]bool

	// methodsMu guards methods, the result of pointerMethods for each type.
	methodsMu sync.Mutex
	methods   map[*types.Named][]types.Object

	// methodSets caches go/types method sets, shared with SemanticModel when available.
	methodSets *methodSetCache
}

// LoweringOptions are request-scoped lowering switches.
type LoweringOptions struct {
	// SourceRoot is the request source root that may contain sibling protobuf TypeScript files.
	SourceRoot string
	// DisplayRoot is the request root used to format source file names in diagnostics.
	DisplayRoot string
	// ProtobufTypeScriptBinding binds .pb.go files to sibling .pb.ts files.
	ProtobufTypeScriptBinding bool
	// AdditionalBindingRoots extends the roots searched for protobuf TypeScript bindings.
	AdditionalBindingRoots []string
	// TrimTypeInfo drops metadata used only by reflect from named type registration payloads.
	TrimTypeInfo bool
	// SkipPackages names packages whose output is already available and must not be lowered.
	SkipPackages map[string]bool
	// ExternalEmbeds selects the embedded files written as separate files.
	ExternalEmbeds *ExternalEmbedPolicy
}

// NewLoweringOwner creates the lowering owner.
func NewLoweringOwner(runtimeOwner *RuntimeContractOwner) *LoweringOwner {
	if runtimeOwner == nil {
		runtimeOwner = NewRuntimeContractOwner()
	}
	return &LoweringOwner{runtimeOwner: runtimeOwner, methodSets: newMethodSetCache()}
}

// Build converts the semantic model into the compiler IR, collecting every
// lowered package in package path order. It releases each package's sources
// as [LoweringOwner.Lower] does, so a model lowers once.
func (o *LoweringOwner) Build(ctx context.Context, model *SemanticModel, opts ...LoweringOptions) (*LoweredProgram, []Diagnostic) {
	// Collect each package the workers lower.
	var options LoweringOptions
	if len(opts) != 0 {
		options = opts[0]
	}
	var mu sync.Mutex
	program := &LoweredProgram{trimTypeInfo: options.TrimTypeInfo}
	diagnostics := o.Lower(ctx, model, options, func(pkg *loweredPackage) {
		mu.Lock()
		program.packages = append(program.packages, pkg)
		mu.Unlock()
	})

	// Return the packages in path order, or only the diagnostics on failure.
	if diagnosticsHaveErrors(diagnostics) {
		return nil, diagnostics
	}
	slices.SortFunc(program.packages, func(a, b *loweredPackage) int {
		return cmp.Compare(a.pkgPath, b.pkgPath)
	})
	return program, nil
}

// Lower converts the semantic model into the compiler IR one package at a
// time and hands each lowered package to sink as soon as it is lowered, from
// several goroutines at once. Packages lower importers first: a package
// starts once every lowered package that imports it is lowered, because an
// importer reads the syntax of its imports' package variable initializers.
// Once a package is lowered nothing later reads its syntax or type
// information, so Lower releases them then, and the program's live sources
// shrink as lowering proceeds. Diagnostics are returned in package path
// order; a package lowered with errors is not handed to sink.
func (o *LoweringOwner) Lower(
	ctx context.Context,
	model *SemanticModel,
	options LoweringOptions,
	sink func(pkg *loweredPackage),
) []Diagnostic {
	// Refuse a canceled context or a missing model.
	if err := ctx.Err(); err != nil {
		return []Diagnostic{contextCanceledDiagnostic(err)}
	}
	if model == nil {
		return []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/lowering:no-model",
			Message:  "lowering requires a semantic model",
		}}
	}

	// Lower with the override facts of the model's program, which leave out
	// the overrides it compiles from source.
	methodSets := model.methodSets
	if methodSets == nil {
		methodSets = newMethodSetCache()
	}
	o = &LoweringOwner{runtimeOwner: o.runtimeOwner, facts: model.overrideFacts, methodSets: methodSets}
	defer model.activateRuntimePackageNames()()
	defer setLocalTypeNames(model)()

	// Share the caches across package workers and list the packages to lower.
	asyncLazyCache := newAsyncLazyCache()
	o.findProtobufAsyncMethods(model, asyncLazyCache)
	var semPkgs []*semanticPackage
	for _, semPkg := range model.allPackages() {
		if !options.SkipPackages[semPkg.pkgPath] {
			semPkgs = append(semPkgs, semPkg)
		}
	}
	slices.SortFunc(semPkgs, func(a, b *semanticPackage) int {
		return cmp.Compare(a.pkgPath, b.pkgPath)
	})
	order := newLowerOrder(semPkgs)

	// Lowering reads the semantic model without changing it and writes only
	// into the per-package result below, so packages lower independently. They
	// share only the caches above, which are guarded and hold entry-independent
	// answers.
	results := make([][]Diagnostic, len(semPkgs))
	lowerOne := func(idx int) {
		// Report a package without sources instead of lowering it.
		semPkg := semPkgs[idx]
		if semPkg.source == nil {
			results[idx] = []Diagnostic{
				loweringUnsupported("package", semPkg.pkgPath, "missing semantic source package"),
			}
			return
		}

		// Lower the package, release its sources, and hand it on.
		loweredPkg, pkgDiagnostics := o.lowerPackage(
			model,
			semPkg,
			asyncLazyCache,
			options,
		)
		releasePackageSources(semPkg)
		results[idx] = pkgDiagnostics
		if loweredPkg != nil && !diagnosticsHaveErrors(pkgDiagnostics) {
			sink(loweredPkg)
		}
	}
	if err := order.run(ctx, runtime.GOMAXPROCS(0), lowerOne); err != nil {
		return []Diagnostic{contextCanceledDiagnostic(err)}
	}

	// Concatenate the diagnostics in package path order.
	var diagnostics []Diagnostic
	for _, result := range results {
		diagnostics = append(diagnostics, result...)
	}
	return diagnostics
}

// lowerOrder schedules packages importers first: a package is ready once
// every package of the set that imports it is done.
type lowerOrder struct {
	// imports lists, by index, the indexes of the set's packages each package
	// imports.
	imports [][]int
	// importers counts, by index, the set's packages that import each package
	// and are not yet done.
	importers []int
}

// newLowerOrder builds the import edges among semPkgs. A package imports the
// set's packages it reaches through packages outside the set too, since
// lowering it can read their initializers through those packages.
func newLowerOrder(semPkgs []*semanticPackage) *lowerOrder {
	// Index the set's packages by path.
	index := make(map[string]int, len(semPkgs))
	for idx, semPkg := range semPkgs {
		index[semPkg.pkgPath] = idx
	}

	// Record each edge from a package to an import in the set, walking
	// through the imports outside it.
	order := &lowerOrder{
		imports:   make([][]int, len(semPkgs)),
		importers: make([]int, len(semPkgs)),
	}
	for idx, semPkg := range semPkgs {
		if semPkg.source == nil {
			continue
		}
		seen := make(map[*packages.Package]bool)
		var walk func(pkg *packages.Package)
		walk = func(pkg *packages.Package) {
			for _, imp := range pkg.Imports {
				if seen[imp] {
					continue
				}
				seen[imp] = true
				dep, ok := index[imp.PkgPath]
				if !ok {
					walk(imp)
					continue
				}
				if dep != idx {
					order.imports[idx] = append(order.imports[idx], dep)
					order.importers[dep]++
				}
			}
		}
		walk(semPkg.source)
	}
	return order
}

// run calls fn for each package index on at most workers goroutines, each
// once every importer of the package has returned.
func (r *lowerOrder) run(ctx context.Context, workers int, fn func(idx int)) error {
	// Queue the packages no package of the set imports.
	remaining := len(r.importers)
	if remaining == 0 {
		return nil
	}
	ready := make(chan int, remaining)
	for idx, count := range r.importers {
		if count == 0 {
			ready <- idx
		}
	}

	// Each worker runs a ready package, then queues the imports whose last
	// importer it was, until every package is done or the context ends.
	var mu sync.Mutex
	done := make(chan struct{})
	group, groupCtx := errgroup.WithContext(ctx)
	for range max(workers, 1) {
		group.Go(func() error {
			for {
				select {
				case <-groupCtx.Done():
					return groupCtx.Err()
				case <-done:
					return nil
				case idx := <-ready:
					fn(idx)
					mu.Lock()
					for _, dep := range r.imports[idx] {
						r.importers[dep]--
						if r.importers[dep] == 0 {
							ready <- dep
						}
					}
					remaining--
					if remaining == 0 {
						close(done)
					}
					mu.Unlock()
				}
			}
		})
	}
	return group.Wait()
}

// lowerPackage lowers the files of a package at once, since the package that
// nothing imports is often the largest and lowers while no other is ready.
func (o *LoweringOwner) lowerPackage(
	model *SemanticModel,
	semPkg *semanticPackage,
	asyncLazy *asyncLazyCache,
	options LoweringOptions,
) (*loweredPackage, []Diagnostic) {
	loweredPkg := &loweredPackage{
		pkgPath:     semPkg.pkgPath,
		name:        semPkg.name,
		moduleIndex: model.liveCode != nil,
	}
	declFiles := semPkg.cachedDeclFiles()
	outputNames := packageOutputNames(semPkg)
	protobufBindings, bindingDiagnostics := protobufTypeScriptBindings(semPkg, options)
	for sourcePath, binding := range protobufBindings {
		outputNames[sourcePath] = binding.outputName
	}
	methodIndex := buildPackageMethodIndex(semPkg)
	refIndex := o.newPackageRefIndex(semPkg, declFiles, outputNames)
	liveQueries := newLiveQueries(model, semPkg)
	files := make([]*loweredFile, len(semPkg.source.Syntax))
	fileDiagnostics := make([][]Diagnostic, len(files))
	forEachParallel(len(files), func(idx int) {
		file := semPkg.source.Syntax[idx]
		sourcePath := sourceFilePath(semPkg, idx, file)
		if options.ProtobufTypeScriptBinding && protobufSRPCHasGoScriptReplacement(sourcePath) {
			files[idx], fileDiagnostics[idx] = lowerProtobufSRPCTypeScriptBindingStub(semPkg, sourcePath, options)
			return
		}
		binding, bound := protobufBindings[sourcePath]
		files[idx], fileDiagnostics[idx] = o.lowerFile(lowerFileRequest{
			model:                     model,
			semPkg:                    semPkg,
			file:                      file,
			sourcePath:                sourcePath,
			declFiles:                 declFiles,
			outputNames:               outputNames,
			methodIndex:               methodIndex,
			refIndex:                  refIndex,
			lazyPackageVars:           semPkg.lazyVars,
			asyncLazy:                 newAsyncLazyState(asyncLazy),
			liveQueries:               liveQueries,
			protobufTypeScriptAdapter: bound && !strings.HasSuffix(filepath.Base(binding.sourcePath), "_srpc.pb.go"),
			trimTypeInfo:              options.TrimTypeInfo,
			displayRoot:               options.DisplayRoot,
			externalEmbeds:            options.ExternalEmbeds,
		})
		if bound {
			fileDiagnostics[idx] = append(fileDiagnostics[idx], rewriteProtobufTypeScriptBindingFile(files[idx], binding, semPkg.name)...)
		}
	})
	diagnostics := slices.Concat(bindingDiagnostics, slices.Concat(fileDiagnostics...))
	loweredPkg.files = slices.DeleteFunc(files, func(file *loweredFile) bool { return file == nil })
	importPackageDependencies(semPkg, loweredPkg.files)

	slices.SortFunc(loweredPkg.files, func(a, b *loweredFile) int {
		return cmp.Compare(a.outputName, b.outputName)
	})
	importMainFileSideEffects(loweredPkg)
	lowerPackageInit(semPkg, loweredPkg)
	loweredPkg.liveness = liveQueries.entries()
	return loweredPkg, diagnostics
}

// importMainFileSideEffects makes the file with the main function of package
// main import each other file of the package that the package index imports
// for its side effects, such as package variables initialized when its module
// is evaluated. Runners import the file with the main function directly, not
// the package index, so without these imports a file that the main file does
// not otherwise import would never be evaluated: var _ = register() in it
// would not run.
func importMainFileSideEffects(pkg *loweredPackage) {
	if pkg.name != "main" || len(pkg.files) < 2 {
		return
	}

	// Each file with a main function imports the other side effect files
	// that it does not already import.
	for _, file := range pkg.files {
		if !slices.ContainsFunc(file.decls, isMainFunctionDecl) {
			continue
		}
		for _, other := range pkg.files {
			source := "./" + other.outputName
			imported := slices.ContainsFunc(file.imports, func(imp loweredImport) bool {
				return imp.source == source
			})
			if other == file || !other.sideEffect || imported {
				continue
			}
			file.imports = append(file.imports, loweredImport{source: source, bare: true})
		}
	}
}

// packageInitModule is the output name of the module that initializes a
// package with more than one file (see [lowerPackageInit]).
const packageInitModule = "__goscript_package_init.gs.ts"

// lowerPackageInit arranges the initialization of the lazily initialized
// package variables and the init function calls of the package. Go
// initializes the package variables of all files in dependency order before
// calling the init functions in file order. A package with a single file runs
// them at the end of its module. The files of a package with more than one
// file can import each other in a cycle, so a file module can be evaluated
// before another file's declarations, such as a struct class used by an init
// function. Therefore a package init module, imported by the package index and
// by the file with the main function, runs them once all of the files have
// been evaluated.
func lowerPackageInit(semPkg *semanticPackage, pkg *loweredPackage) {
	// fileCall is a call and the file that declares its function.
	type fileCall struct {
		file *loweredFile
		call packageInitCall
	}

	// Order the variable initializers by InitOrder, where variables without
	// initializers do not appear and so come first, then the init functions.
	order := make(map[types.Object]int)
	if semPkg.source != nil && semPkg.source.TypesInfo != nil {
		for idx, initializer := range semPkg.source.TypesInfo.InitOrder {
			for _, lhs := range initializer.Lhs {
				order[lhs] = idx + 1
			}
		}
	}
	var varInits, initFuncs []fileCall
	for _, file := range pkg.files {
		for _, call := range file.varInits {
			varInits = append(varInits, fileCall{file: file, call: call})
		}
		for _, call := range file.initFuncs {
			initFuncs = append(initFuncs, fileCall{file: file, call: call})
		}
	}
	slices.SortStableFunc(varInits, func(a, b fileCall) int {
		return cmp.Compare(order[a.call.obj], order[b.call.obj])
	})
	calls := slices.Concat(varInits, initFuncs)
	if len(calls) == 0 {
		return
	}

	// A single file runs the calls at the end of its module.
	if len(pkg.files) == 1 {
		file := pkg.files[0]
		for _, c := range calls {
			file.decls = append(file.decls, loweredDecl{code: c.call.code("")})
		}
		return
	}

	// The package init module imports each file that declares a call, and
	// runs the calls once.
	initModule := &loweredFile{outputName: packageInitModule, imports: packageDependencyImports(pkg.files)}
	aliases := make(map[*loweredFile]string)
	body := []string{"if (initialized) {\n\t\treturn\n\t}", "initialized = true"}
	for _, c := range calls {
		alias, ok := aliases[c.file]
		if !ok {
			alias = "__goscript_file" + strconv.Itoa(len(aliases))
			aliases[c.file] = alias
			initModule.imports = append(initModule.imports, loweredImport{
				alias:  alias,
				source: "./" + c.file.outputName,
			})
		}
		if c.call.obj == nil {
			c.file.decls = append(c.file.decls, loweredDecl{code: "export { " + c.call.name + " }"})
		}
		body = append(body, c.call.code(alias))
	}
	initModule.decls = []loweredDecl{
		{code: "let initialized = false"},
		{code: "export async function __goscript_package_init(): globalThis.Promise<void> {\n\t" +
			strings.Join(body, "\n\t") + "\n}"},
	}

	// Runners import the file with the main function directly, so it awaits
	// the package init module as well.
	if pkg.name == "main" {
		for _, file := range pkg.files {
			if slices.ContainsFunc(file.decls, isMainFunctionDecl) {
				file.imports = append(file.imports, loweredImport{
					alias:  "__goscript_package_init",
					source: "./" + packageInitModule,
				})
				file.decls = append(file.decls, loweredDecl{
					code: "await __goscript_package_init.__goscript_package_init()",
				})
			}
		}
	}
	pkg.files = append(pkg.files, initModule)
	pkg.initModule = true
}

// isMainFunctionDecl reports whether decl declares the main function.
func isMainFunctionDecl(decl loweredDecl) bool {
	return decl.function != nil && decl.function.name == "main"
}

// importPackageDependencies makes each file of a package that initializes
// package variables import every package that a file of the package imports.
// Go initializes the imported packages before any variable of the package.
// A module with top-level await is evaluated asynchronously, and a module that
// does not import it may be evaluated while it waits, so a file that did not
// import such a package could run its initializers in the middle of the
// package's initialization. A module waits for all of its imports.
func importPackageDependencies(semPkg *semanticPackage, files []*loweredFile) {
	// Only packages of more than one file have imports that a file may lack.
	if len(files) < 2 {
		return
	}
	deps := packageDependencyImports(files)
	initializing := filesWithVarInitializers(semPkg)

	// Each file with initializers imports the packages that it lacks.
	for _, file := range files {
		if !initializing[file.sourcePath] {
			continue
		}
		for _, dep := range deps {
			imported := slices.ContainsFunc(file.imports, func(imp loweredImport) bool {
				return imp.source == dep.source
			})
			if !imported {
				file.imports = append(file.imports, dep)
			}
		}
	}
}

// packageDependencyImports returns a bare import of each package that a file
// of files imports at runtime, in the order of their first imports. Packages
// imported only for types, such as deferred packages, are left out.
func packageDependencyImports(files []*loweredFile) []loweredImport {
	// A package import is bare, or binds a namespace and is kept for its
	// side effects.
	var deps []loweredImport
	seen := make(map[string]bool)
	for _, file := range files {
		for _, imp := range file.imports {
			runtimeImport := imp.bare || (imp.sideEffect && !imp.typeOnly)
			if !runtimeImport || !strings.HasPrefix(imp.source, "@goscript/") || seen[imp.source] {
				continue
			}
			seen[imp.source] = true
			deps = append(deps, loweredImport{source: imp.source, bare: true})
		}
	}
	return deps
}

// filesWithVarInitializers returns the source paths of the files of semPkg
// that declare a package variable initialized by an expression that is not
// constant, which runs when the package is initialized.
func filesWithVarInitializers(semPkg *semanticPackage) map[string]bool {
	// Each value of a var declaration is checked for a constant value.
	files := make(map[string]bool)
	for idx, file := range semPkg.source.Syntax {
		for _, decl := range file.Decls {
			genDecl, ok := decl.(*ast.GenDecl)
			if !ok || genDecl.Tok != token.VAR {
				continue
			}
			for _, spec := range genDecl.Specs {
				valueSpec, _ := spec.(*ast.ValueSpec)
				if valueSpec != nil && slices.ContainsFunc(valueSpec.Values, func(value ast.Expr) bool {
					return semPkg.source.TypesInfo.Types[value].Value == nil
				}) {
					files[sourceFilePath(semPkg, idx, file)] = true
				}
			}
		}
	}
	return files
}

func sourceFilePath(semPkg *semanticPackage, idx int, file *ast.File) string {
	if idx < len(semPkg.source.CompiledGoFiles) {
		return semPkg.source.CompiledGoFiles[idx]
	}
	pos := sourcePos(semPkg.source, file.Package)
	return pos.file
}

func sourceOutputName(sourcePath string) string {
	return strings.TrimSuffix(filepath.Base(sourcePath), ".go") + ".gs.ts"
}

// lowerFileImport is a resolved import shared by lowering passes.
type lowerFileImport struct {
	pkgName *types.PkgName
	name    string
}

// lowerFileRequest carries the package state and per-file options for lowering one source file.
type lowerFileRequest struct {
	model                     *SemanticModel
	semPkg                    *semanticPackage
	file                      *ast.File
	sourcePath                string
	declFiles                 map[types.Object]string
	outputNames               map[string]string
	methodIndex               packageMethodIndex
	refIndex                  *packageRefIndex
	lazyPackageVars           map[types.Object]bool
	asyncLazy                 *asyncLazyState
	liveQueries               *liveQueries
	protobufTypeScriptAdapter bool
	trimTypeInfo              bool
	displayRoot               string
	externalEmbeds            *ExternalEmbedPolicy
}

func (o *LoweringOwner) lowerFile(req lowerFileRequest) (*loweredFile, []Diagnostic) {
	model := req.model
	semPkg := req.semPkg
	file := req.file
	sourcePath := req.sourcePath
	declFiles := req.declFiles
	outputNames := req.outputNames
	methodIndex := req.methodIndex
	lazyPackageVars := req.lazyPackageVars
	asyncLazy := req.asyncLazy
	protobufTypeScriptAdapter := req.protobufTypeScriptAdapter
	trimTypeInfo := req.trimTypeInfo
	displayRoot := req.displayRoot
	var diagnostics []Diagnostic
	associatedMethods := o.methodDeclsForFileTypes(semPkg, file, methodIndex)
	relevantImportFiles := map[string]bool{sourcePath: true}
	for _, methodDecl := range associatedMethods {
		methodPath := sourcePos(semPkg.source, methodDecl.Pos()).file
		if methodPath != "" {
			relevantImportFiles[methodPath] = true
		}
	}
	loweredFile := &loweredFile{
		sourcePath: sourcePath,
		outputName: sourceOutputName(sourcePath),
		imports: []loweredImport{{
			alias:  o.runtimeOwner.BuiltinImport().Alias,
			source: o.runtimeOwner.BuiltinImport().Source,
		}},
	}
	if req.externalEmbeds.enabled() {
		loweredFile.assets = make(map[string][]byte)
	}
	loweredFile.typePackagePath, loweredFile.typePackageNames = fileTypePackagePath(semPkg, file)
	loweredFile.noCheck = slices.ContainsFunc(file.Decls, declTooLargeForFlowAnalysis) ||
		slices.ContainsFunc(associatedMethods, func(decl *ast.FuncDecl) bool { return declTooLargeForFlowAnalysis(decl) })
	impCap := len(file.Imports)
	importAliases := make(map[string]string, impCap)
	importPaths := make(map[string]string, impCap)
	importNames := make(map[string]string, impCap)
	importObjects := make(map[*types.PkgName]string, impCap)
	localRefs := o.analyzeLocalFileReferencesWithIndex(semPkg, file, sourcePath, associatedMethods, declFiles, outputNames, req.refIndex)
	reservedImportAliases := localRefs.reservedNames
	seenImport := make(map[string]bool, impCap)
	namedImportPaths := make(map[string]bool, impCap)
	imports := make([]lowerFileImport, 0, impCap)
	for idx, importFile := range semPkg.source.Syntax {
		importSourcePath := sourceFilePath(semPkg, idx, importFile)
		if !relevantImportFiles[importSourcePath] {
			continue
		}
		for _, importSpec := range importFile.Imports {
			pkgName, _ := semPkg.source.TypesInfo.Implicits[importSpec].(*types.PkgName)
			if importSpec.Name != nil {
				pkgName, _ = semPkg.source.TypesInfo.Defs[importSpec.Name].(*types.PkgName)
			}
			if pkgName == nil || pkgName.Imported() == nil {
				continue
			}
			name := pkgName.Name()
			if importSpec.Name != nil {
				name = importSpec.Name.Name
			}
			imports = append(imports, lowerFileImport{pkgName: pkgName, name: name})
			if name != "." && name != "_" {
				namedImportPaths[pkgName.Imported().Path()] = true
			}
		}
	}
	for _, imported := range imports {
		pkgName := imported.pkgName
		name := imported.name
		deferredImport := model.hasDeferredPackage(pkgName.Imported().Path()) && !model.hasDeferredPackage(semPkg.pkgPath)
		if deferredImport {
			diagnostics = append(diagnostics, model.deferredImportDiagnostics(semPkg, pkgName.Imported().Path(), name)...)
		}
		if name == "." {
			// Dot imports do not have a namespace owner in generated modules.
			continue
		}
		if name == "_" {
			// Blank imports preserve init registration through a bare module edge.
			source := "@goscript/" + pkgName.Imported().Path() + "/index.js"
			importKey := "\x00" + source
			if namedImportPaths[pkgName.Imported().Path()] || seenImport[importKey] {
				continue
			}
			seenImport[importKey] = true
			loweredFile.imports = append(loweredFile.imports, loweredImport{
				source: source,
				bare:   true,
			})
			// The package index must import the file for its blank imports to
			// run, even when the file declares nothing else.
			loweredFile.sideEffect = true
			continue
		}
		alias := uniqueImportAlias(safeIdentifier(name), pkgName.Imported().Path(), importAliases, reservedImportAliases)
		source := "@goscript/" + pkgName.Imported().Path() + "/index.js"
		importKey := alias + "\x00" + source
		if seenImport[importKey] {
			continue
		}
		seenImport[importKey] = true
		importAliases[alias] = pkgName.Imported().Path()
		importPaths[pkgName.Imported().Path()] = alias
		importNames[name] = alias
		importObjects[pkgName] = alias
		loweredFile.imports = append(loweredFile.imports, loweredImport{
			alias:      alias,
			source:     source,
			sideEffect: !deferredImport,
			typeOnly:   deferredImport,
		})
	}
	implicitImportPaths := make([]string, 0, len(localRefs.implicitImports))
	for pkgPath := range localRefs.implicitImports {
		if pkgPath != "" && pkgPath != semPkg.pkgPath {
			implicitImportPaths = append(implicitImportPaths, pkgPath)
		}
	}
	slices.Sort(implicitImportPaths)
	for _, pkgPath := range implicitImportPaths {
		o.addGeneratedImportPath(
			model,
			pkgPath,
			loweredFile,
			importAliases,
			importPaths,
			reservedImportAliases,
			seenImport,
			!localRefs.implicitRuntime[pkgPath],
		)
	}
	importSourcePaths := make([]string, 0, len(relevantImportFiles))
	for importSourcePath := range relevantImportFiles {
		importSourcePaths = append(importSourcePaths, importSourcePath)
	}
	slices.Sort(importSourcePaths)
	for _, importSourcePath := range importSourcePaths {
		o.addGeneratedTypeImports(model, semPkg, importSourcePath, loweredFile, importAliases, importPaths, reservedImportAliases, seenImport)
	}

	// Lower declarations while recording the sibling modules used as values.
	ctx := lowerFileContext{
		lowerFileShared: &lowerFileShared{
			externalEmbeds:    req.externalEmbeds,
			embedAssets:       loweredFile.assets,
			model:             model,
			liveQueries:       req.liveQueries,
			semPkg:            semPkg,
			importAliases:     importAliases,
			importPaths:       importPaths,
			importNames:       importNames,
			importObjects:     importObjects,
			sourcePath:        sourcePath,
			localAliases:      localRefs.aliases,
			refIndex:          req.refIndex,
			methodIndex:       methodIndex,
			runtimeAliases:    make(map[string]bool),
			lazyPackageVars:   lazyPackageVars,
			asyncLazy:         asyncLazy,
			tempNames:         newTempNameOwner(),
			protobufTSAdapter: protobufTypeScriptAdapter,
			trimTypeInfo:      trimTypeInfo,
			displayRoot:       displayRoot,
			statics:           &staticPool{names: make(map[string]string)},
			awaitTemp:         new(bool),
			funcLitAsync:      make(map[*ast.FuncLit]bool),
		},
		file:      file,
		tokenFile: semPkg.source.Fset.File(file.Pos()),
		topLevel:  true,
	}
	appendDecls := func(decls []loweredDecl) {
		for _, decl := range decls {
			if decl.packageInit != nil {
				loweredFile.sideEffect = true
				loweredFile.varInits = append(loweredFile.varInits, *decl.packageInit)
				continue
			}
			loweredFile.decls = append(loweredFile.decls, decl)
			if decl.indexExport != "" {
				loweredFile.exports = append(loweredFile.exports, decl.indexExport)
			}
			if decl.typeIndexExport != "" {
				loweredFile.typeExports = append(loweredFile.typeExports, decl.typeIndexExport)
			}
			if decl.sideEffect {
				loweredFile.sideEffect = true
			}
			if decl.function != nil && decl.function.indexExported && decl.function.name != "main" {
				loweredFile.exports = append(loweredFile.exports, decl.function.name)
				if decl.function.twin != nil {
					loweredFile.exports = append(loweredFile.exports, decl.function.twin.name)
				}
			}
			if decl.structType != nil && decl.structType.indexExported {
				loweredFile.exports = append(loweredFile.exports, decl.structType.name)
			}
		}
	}
	lowerDecl := func(decl ast.Decl) {
		loweredDecls, declDiagnostics := o.lowerDecl(ctx, decl)
		diagnostics = append(diagnostics, declDiagnostics...)
		appendDecls(loweredDecls)
	}
	for _, decl := range file.Decls {
		if isConstGenDecl(decl) {
			lowerDecl(decl)
		}
	}
	for _, decl := range file.Decls {
		if !isConstGenDecl(decl) {
			lowerDecl(decl)
		}
	}
	for _, decl := range loweredFile.decls {
		if decl.function == nil || !decl.function.init {
			continue
		}
		loweredFile.sideEffect = true
		loweredFile.initFuncs = append(loweredFile.initFuncs, packageInitCall{
			name:  decl.function.name,
			async: decl.function.async,
		})
	}
	for _, static := range ctx.statics.decls {
		loweredFile.decls = append(loweredFile.decls, loweredDecl{code: static})
	}
	if *ctx.awaitTemp {
		loweredFile.decls = append(loweredFile.decls, loweredDecl{code: "var " + conditionalAwaitTemp + ": any"})
	}

	// An import generated for the types of a package is needed at runtime when
	// lowering also referenced a value of it, such as a method table that
	// calls a method through the prototype of its class.
	for idx := range loweredFile.imports {
		imp := &loweredFile.imports[idx]
		if imp.generated && imp.typeOnly && ctx.runtimeAliases[imp.alias] {
			imp.typeOnly = false
			imp.sideEffect = true
		}
	}

	// Classify sibling imports from the value references produced by lowering.
	localImports := make([]loweredImport, 0, len(localRefs.aliasSources))
	for alias, source := range localRefs.aliasSources {
		typeOnly := !ctx.runtimeAliases[alias]
		localImports = append(localImports, loweredImport{
			alias:      alias,
			source:     source,
			sideEffect: !typeOnly,
			typeOnly:   typeOnly,
		})
	}
	slices.SortFunc(localImports, func(a, b loweredImport) int {
		return cmp.Compare(a.alias, b.alias)
	})
	loweredFile.imports = append(loweredFile.imports, localImports...)

	return loweredFile, diagnostics
}

// staticPool holds the static expressions hoisted out of the code of a file,
// each evaluated once, the first time it is used, by a getter function.
type staticPool struct {
	// names maps each hoisted expression to the name of its getter.
	names map[string]string
	// decls are the declarations of the getters.
	decls []string
}

// hoistStatic returns a call of a getter that evaluates the given expression
// once, the first time it is called, for an expression whose value does not
// depend on where it is evaluated, such as the method table of a type, which
// would otherwise be created each time the code runs. The value is computed
// lazily so that the declarations it refers to are initialized by then.
func (o *LoweringOwner) hoistStatic(ctx lowerFileContext, expr string) string {
	if ctx.statics == nil {
		return expr
	}
	name, ok := ctx.statics.names[expr]
	if !ok {
		name = "__goscriptStatic" + strconv.Itoa(len(ctx.statics.decls))
		ctx.statics.names[expr] = name
		ctx.statics.decls = append(ctx.statics.decls,
			"var "+name+"$value: any\nfunction "+name+"(): any {\n\treturn "+name+"$value ??= ("+expr+")\n}")
	}
	return name + "()"
}

// hoistRegistration returns the module variable that holds the type info of
// the struct type declared in a function, whose class is created each time the
// function runs. Its classes share the type info of the first one: with one
// registration for each of them, the runtime would keep them all, and what
// their functions refer to. It returns "" for a type of the package, and for
// one in generic code, whose type arguments differ between calls.
func (o *LoweringOwner) hoistRegistration(ctx lowerFileContext, named *types.Named) string {
	if ctx.topLevel || ctx.statics == nil || len(ctx.typeParams) != 0 {
		return ""
	}

	// The position tells apart types of the same name.
	key := "type " + strconv.Itoa(int(named.Obj().Pos()))
	name, ok := ctx.statics.names[key]
	if !ok {
		name = "__goscriptType" + strconv.Itoa(len(ctx.statics.decls))
		ctx.statics.names[key] = name
		ctx.statics.decls = append(ctx.statics.decls, "var "+name+": any")
	}
	return name
}

func (o *LoweringOwner) addGeneratedTypeImports(
	model *SemanticModel,
	semPkg *semanticPackage,
	sourcePath string,
	loweredFile *loweredFile,
	importAliases map[string]string,
	importPaths map[string]string,
	reservedImportAliases map[string]bool,
	seenImport map[string]bool,
) {
	generatedImports := semPkg.generatedImports[sourcePath]
	if len(generatedImports) == 0 {
		return
	}
	pkgPaths := make([]string, 0, len(generatedImports))
	for pkgPath := range generatedImports {
		if pkgPath != "" && pkgPath != semPkg.pkgPath {
			pkgPaths = append(pkgPaths, pkgPath)
		}
	}
	slices.Sort(pkgPaths)
	for _, pkgPath := range pkgPaths {
		o.addGeneratedImportPath(model, pkgPath, loweredFile, importAliases, importPaths, reservedImportAliases, seenImport, true)
	}
}

func (o *LoweringOwner) addGeneratedImportPath(
	model *SemanticModel,
	pkgPath string,
	loweredFile *loweredFile,
	importAliases map[string]string,
	importPaths map[string]string,
	reservedImportAliases map[string]bool,
	seenImport map[string]bool,
	typeOnly bool,
) {
	if !o.hasGeneratedImportPackage(model, pkgPath) {
		return
	}
	if importPaths[pkgPath] != "" {
		return
	}
	alias := generatedImportAlias(model, pkgPath)
	alias = uniqueImportAlias(alias, pkgPath, importAliases, reservedImportAliases)
	source := "@goscript/" + pkgPath + "/index.js"
	importKey := alias + "\x00" + source
	if seenImport[importKey] {
		return
	}
	seenImport[importKey] = true
	importAliases[alias] = pkgPath
	importPaths[pkgPath] = alias
	loweredFile.imports = append(loweredFile.imports, loweredImport{
		alias:      alias,
		source:     source,
		sideEffect: !typeOnly,
		typeOnly:   typeOnly,
		generated:  true,
	})
}

func (o *LoweringOwner) hasGeneratedImportPackage(model *SemanticModel, pkgPath string) bool {
	if model.packageByPath(pkgPath) != nil {
		return true
	}
	return o.facts.HasPackage(pkgPath)
}

func generatedImportAlias(model *SemanticModel, pkgPath string) string {
	if model != nil {
		if semPkg := model.packageByPath(pkgPath); semPkg != nil && semPkg.name != "" {
			return safeIdentifier(semPkg.name)
		}
	}
	return safeIdentifier(path.Base(pkgPath))
}

func uniqueImportAlias(alias string, pkgPath string, importAliases map[string]string, reservedAliases map[string]bool) string {
	if !reservedAliases[alias] && (importAliases[alias] == "" || importAliases[alias] == pkgPath) {
		return alias
	}
	base := alias
	for idx := 2; ; idx++ {
		candidate := base + strconv.Itoa(idx)
		if !reservedAliases[candidate] && (importAliases[candidate] == "" || importAliases[candidate] == pkgPath) {
			return candidate
		}
	}
}

// maxFlowBranches is the number of branches in one function past which
// TypeScript may not follow its control flow. Its checker gives up after
// 2000 nested steps back from a use of a variable, and each branch on the
// way can add a few.
const maxFlowBranches = 1000

// declTooLargeForFlowAnalysis reports whether decl is a function with more
// branches than TypeScript may follow, whose file is then not type checked:
// the checker reports such a function and stops narrowing in the files it
// checks after it.
func declTooLargeForFlowAnalysis(decl ast.Decl) bool {
	// Require a function declaration with a body.
	fn, ok := decl.(*ast.FuncDecl)
	if !ok || fn.Body == nil {
		return false
	}

	// Every branch token takes at least two bytes (if, &&, ||, case, label:),
	// so a short body cannot exceed maxFlowBranches.
	if fn.Body.Pos().IsValid() && fn.Body.End().IsValid() && int(fn.Body.End()-fn.Body.Pos()) <= maxFlowBranches*2 {
		return false
	}

	// The search stops once the function has too many.
	branches := 0
	ast.Inspect(fn.Body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.IfStmt, *ast.ForStmt, *ast.RangeStmt, *ast.CaseClause, *ast.CommClause, *ast.LabeledStmt:
			branches++
		case *ast.BinaryExpr:
			if typed.Op == token.LAND || typed.Op == token.LOR {
				branches++
			}
		}
		return branches <= maxFlowBranches
	})
	return branches > maxFlowBranches
}

func (o *LoweringOwner) methodDeclsForFileTypes(semPkg *semanticPackage, file *ast.File, methodIndex packageMethodIndex) []*ast.FuncDecl {
	if semPkg == nil || semPkg.source == nil || file == nil {
		return nil
	}
	fileTypes := make(map[*types.Named]bool)
	for _, decl := range file.Decls {
		genDecl, ok := decl.(*ast.GenDecl)
		if !ok {
			continue
		}
		for _, spec := range genDecl.Specs {
			typeSpec, ok := spec.(*ast.TypeSpec)
			if !ok {
				continue
			}
			typeName, _ := semPkg.source.TypesInfo.Defs[typeSpec.Name].(*types.TypeName)
			if typeName == nil {
				continue
			}
			named, _ := typeName.Type().(*types.Named)
			if named != nil {
				fileTypes[named.Origin()] = true
			}
		}
	}
	if len(fileTypes) == 0 {
		return nil
	}
	var indexed []indexedMethodDecl
	for named := range fileTypes {
		indexed = append(indexed, methodIndex[named]...)
	}
	if len(indexed) == 0 {
		return nil
	}
	// The index groups methods by receiver, so restore the package-wide
	// declaration order the caller relies on.
	slices.SortFunc(indexed, func(a, b indexedMethodDecl) int {
		return cmp.Compare(a.order, b.order)
	})
	methods := make([]*ast.FuncDecl, len(indexed))
	for idx, entry := range indexed {
		methods[idx] = entry.decl
	}
	return methods
}

// indexedMethodDecl keeps a method declaration alongside its position in the
// package-wide declaration order.
type indexedMethodDecl struct {
	order int
	decl  *ast.FuncDecl
}

// packageMethodIndex maps a receiver type to its method declarations. Building
// it once per package keeps method lookup linear in the package size instead of
// rescanning every declaration for every file.
type packageMethodIndex map[*types.Named][]indexedMethodDecl

func buildPackageMethodIndex(semPkg *semanticPackage) packageMethodIndex {
	index := make(packageMethodIndex)
	if semPkg == nil || semPkg.source == nil {
		return index
	}
	order := 0
	for _, syntax := range semPkg.source.Syntax {
		for _, decl := range syntax.Decls {
			funcDecl, ok := decl.(*ast.FuncDecl)
			if !ok || funcDecl.Recv == nil {
				continue
			}
			fnObj, _ := semPkg.source.TypesInfo.Defs[funcDecl.Name].(*types.Func)
			if fnObj == nil {
				continue
			}
			signature, _ := fnObj.Type().(*types.Signature)
			if signature == nil || signature.Recv() == nil {
				continue
			}
			receiver := receiverNamedType(signature.Recv().Type())
			if receiver == nil {
				continue
			}
			origin := receiver.Origin()
			index[origin] = append(index[origin], indexedMethodDecl{order: order, decl: funcDecl})
			order++
		}
	}
	return index
}

// localFileReferenceAnalysis records names reserved by local declarations in one source file.
type localFileReferenceAnalysis struct {
	reservedNames   map[string]bool
	aliases         map[types.Object]string
	aliasSources    map[string]string
	implicitImports map[string]bool
	implicitRuntime map[string]bool
}

// methodSet returns the cached go/types method set of typ.
func (o *LoweringOwner) methodSet(typ types.Type) *types.MethodSet {
	return o.methodSets.get(typ)
}

// pointerMethodSet returns the cached go/types method set of *named without
// allocating a fresh *types.Pointer on cache hits.
func (o *LoweringOwner) pointerMethodSet(named *types.Named) *types.MethodSet {
	return o.methodSets.getPointer(named)
}

// computeMethodSet returns types.NewMethodSet(typ) synchronized through the
// shared method-set cache without retaining a transient key.
func (o *LoweringOwner) computeMethodSet(typ types.Type) *types.MethodSet {
	return o.methodSets.compute(typ)
}

// pointerMethods returns the methods of the method set of a pointer to named.
// They depend on the type alone, so packages lowered concurrently share them.
func (o *LoweringOwner) pointerMethods(named *types.Named) []types.Object {
	// Return cached method objects when already materialized.
	o.methodsMu.Lock()
	if methods, ok := o.methods[named]; ok {
		o.methodsMu.Unlock()
		return methods
	}
	o.methodsMu.Unlock()

	// Build the method slice from the shared pointer method set and cache it.
	methodSet := o.pointerMethodSet(named)
	methods := make([]types.Object, 0, methodSet.Len())
	for i := range methodSet.Len() {
		methods = append(methods, methodSet.At(i).Obj())
	}
	o.methodsMu.Lock()
	if o.methods == nil {
		o.methods = make(map[*types.Named][]types.Object)
	}
	o.methods[named] = methods
	o.methodsMu.Unlock()
	return methods
}

// analyzeLocalFileReferences collects local aliases and implicit type and runtime imports.
func (o *LoweringOwner) analyzeLocalFileReferences(
	semPkg *semanticPackage,
	file *ast.File,
	sourcePath string,
	associatedMethods []*ast.FuncDecl,
	declFiles map[types.Object]string,
	outputNames map[string]string,
) localFileReferenceAnalysis {
	analysis := localFileReferenceAnalysis{
		reservedNames:   make(map[string]bool),
		aliases:         make(map[types.Object]string),
		aliasSources:    make(map[string]string),
		implicitImports: make(map[string]bool),
		implicitRuntime: make(map[string]bool),
	}
	seenObjects := make(map[types.Object]bool)
	seenTypes := make(map[types.Type]bool)

	// fileAliases holds the import alias of each sibling file, or "" for one
	// without output.
	fileAliases := make(map[string]string)
	var addTypeDeps func(typ types.Type)
	var addRuntimeTypeDeps func(typ types.Type)
	var addObject func(obj types.Object, runtime bool)
	addObject = func(obj types.Object, runtime bool) {
		if obj == nil || obj.Pkg() == nil {
			return
		}

		// A method of an instantiated generic type is declared by its origin,
		// so it shares the origin's alias.
		if fn, ok := obj.(*types.Func); ok && fn.Origin() != fn {
			addObject(fn.Origin(), runtime)
			if alias := analysis.aliases[fn.Origin()]; alias != "" {
				analysis.aliases[obj] = alias
			}
			return
		}
		if obj.Pkg().Path() != semPkg.pkgPath {
			if runtime {
				analysis.implicitImports[obj.Pkg().Path()] = true
				analysis.implicitRuntime[obj.Pkg().Path()] = true
			}
			return
		}

		// Resolve each local object's alias and dependencies once. Lowering
		// records value references when it emits them.
		if seenObjects[obj] {
			return
		}
		seenObjects[obj] = true
		declFile := declFiles[obj]
		if declFile == "" {
			if fn, ok := obj.(*types.Func); ok {
				if decl := functionDeclForObject(semPkg, fn); decl != nil {
					declFile = sourcePos(semPkg.source, decl.Pos()).file
				}
			}
		}
		if declFile != "" && declFile != sourcePath {
			alias, ok := fileAliases[declFile]
			if !ok {
				if outputName := outputNames[declFile]; outputName != "" {
					alias = "__goscript_" + safeIdentifier(strings.TrimSuffix(outputName, ".gs.ts"))
					analysis.aliasSources[alias] = "./" + outputName
				}
				fileAliases[declFile] = alias
			}
			if alias != "" {
				analysis.aliases[obj] = alias
			}
		}
		switch typed := obj.(type) {
		case *types.TypeName:
			addTypeDeps(typed.Type())
			if named, ok := types.Unalias(typed.Type()).(*types.Named); ok {
				if structType := structUnderlyingType(named); structType != nil {
					for i := range structType.NumFields() {
						addRuntimeTypeDeps(structType.Field(i).Type())
					}
				}
				// A named value type declared here registers its methods at run
				// time (see lowerNamedValueTypeRegistration), so it uses them as
				// values.
				registered := declFile == sourcePath && registersNamedValueMethods(named)
				for i := range named.NumMethods() {
					addObject(named.Method(i), registered)
				}
			}
		case *types.Var:
			addTypeDeps(typed.Type())
		case *types.Const:
			addTypeDeps(typed.Type())
		case *types.Func:
			signature, _ := typed.Type().(*types.Signature)
			if signature == nil {
				return
			}
			if receiver := signature.Recv(); receiver != nil {
				addTypeDeps(receiver.Type())
			}
			if params := signature.Params(); params != nil {
				for i := range params.Len() {
					addTypeDeps(params.At(i).Type())
				}
			}
			if results := signature.Results(); results != nil {
				for i := range results.Len() {
					addTypeDeps(results.At(i).Type())
				}
			}
		}
	}

	// addTypeName adds the declaration of a type, or the import of the other
	// package that declares it, and reports whether it added the declaration.
	addTypeName := func(obj *types.TypeName) bool {
		if pkg := obj.Pkg(); pkg != nil && pkg.Path() != semPkg.pkgPath {
			analysis.implicitImports[pkg.Path()] = true
			return false
		}
		addObject(obj, false)
		return true
	}
	addTypeDeps = func(typ types.Type) {
		// Basic types cannot introduce imports or refer to another type.
		if _, ok := typ.(*types.Basic); ok {
			return
		}
		if typ == nil || seenTypes[typ] {
			return
		}
		seenTypes[typ] = true

		// A declared type refers to its declaration and type arguments, and a
		// type that another package declares to nothing else.
		switch typed := typ.(type) {
		case *types.Alias:
			addTypeName(typed.Obj())
			if typeArgs := typed.TypeArgs(); typeArgs != nil {
				for i := range typeArgs.Len() {
					addTypeDeps(typeArgs.At(i))
				}
			}
			addTypeDeps(typed.Rhs())
			return
		case *types.Named:
			local := addTypeName(typed.Obj())
			if typeArgs := typed.TypeArgs(); typeArgs != nil {
				for i := range typeArgs.Len() {
					addTypeDeps(typeArgs.At(i))
				}
			}
			if local {
				addTypeDeps(typed.Underlying())
			}
			return
		}

		// Any other type refers to the types it is made of.
		switch typed := typ.Underlying().(type) {
		case *types.Pointer:
			addTypeDeps(typed.Elem())
		case *types.Slice:
			addTypeDeps(typed.Elem())
		case *types.Array:
			addTypeDeps(typed.Elem())
		case *types.Map:
			addTypeDeps(typed.Key())
			addTypeDeps(typed.Elem())
		case *types.Chan:
			addTypeDeps(typed.Elem())
		case *types.Struct:
			for i := range typed.NumFields() {
				addTypeDeps(typed.Field(i).Type())
			}
		case *types.Signature:
			if params := typed.Params(); params != nil {
				for i := range params.Len() {
					addTypeDeps(params.At(i).Type())
				}
			}
			if results := typed.Results(); results != nil {
				for i := range results.Len() {
					addTypeDeps(results.At(i).Type())
				}
			}
		case *types.Interface:
			typed.Complete()
			for i := range typed.NumMethods() {
				addTypeDeps(typed.Method(i).Type())
			}
			for i := range typed.NumEmbeddeds() {
				addTypeDeps(typed.EmbeddedType(i))
			}
		}
	}

	// runtimeTypeDeps returns a function that adds the declarations a type
	// uses as values, with the methods of its named types if withMethods.
	runtimeTypeDeps := func(withMethods bool) func(typ types.Type) {
		seen := make(map[types.Type]bool)
		var visit func(typ types.Type)
		visit = func(typ types.Type) {
			// Unnamed basic and function types have no runtime type owner.
			switch typ.(type) {
			case nil, *types.Basic, *types.Signature:
				return
			}
			if seen[typ] {
				return
			}
			seen[typ] = true

			// A declared type uses its declaration and type arguments.
			switch typed := typ.(type) {
			case *types.Alias:
				addObject(typed.Obj(), true)
				if typeArgs := typed.TypeArgs(); typeArgs != nil {
					for i := range typeArgs.Len() {
						visit(typeArgs.At(i))
					}
				}
				visit(typed.Rhs())
				return
			case *types.Named:
				addObject(typed.Obj(), true)
				if withMethods {
					for _, method := range o.pointerMethods(typed) {
						addObject(method, true)
					}
				}
				if typeArgs := typed.TypeArgs(); typeArgs != nil {
					for i := range typeArgs.Len() {
						visit(typeArgs.At(i))
					}
				}
				return
			}

			// Any other type uses the types of its elements.
			switch typed := typ.Underlying().(type) {
			case *types.Pointer:
				visit(typed.Elem())
			case *types.Slice:
				visit(typed.Elem())
			case *types.Array:
				visit(typed.Elem())
			case *types.Map:
				visit(typed.Key())
				visit(typed.Elem())
			case *types.Chan:
				visit(typed.Elem())
			}
		}
		return visit
	}
	addRuntimeTypeDeps = runtimeTypeDeps(true)
	addRuntimeTypeOwnerDeps := runtimeTypeDeps(false)

	// A named result starts at its type's zero value, as a var without a
	// value does, so the function body constructs the type.
	addNamedResultDeps := func(fn *ast.FuncType) {
		if fn == nil || fn.Results == nil {
			return
		}
		for _, field := range fn.Results.List {
			if len(field.Names) != 0 {
				addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(field.Type))
			}
		}
	}
	addConversionDeps := func(target, source types.Type) {
		if target != nil && source != nil && typeIsInterface(target) {
			addRuntimeTypeDeps(source)
		}
	}
	inspect := func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.ValueSpec:
			if len(typed.Values) == 0 && typed.Type != nil {
				addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(typed.Type))
			}
		case *ast.FuncDecl:
			if typed.Body != nil {
				addNamedResultDeps(typed.Type)
			}
		case *ast.FuncLit:
			addNamedResultDeps(typed.Type)
		case *ast.Ident:
			obj := semPkg.source.TypesInfo.Defs[typed]
			if obj != nil {
				if _, ok := obj.(*types.PkgName); !ok {
					name := safeIdentifier(obj.Name())
					if name != "_" {
						analysis.reservedNames[name] = true
					}
				}
			}

			// Instantiations pass descriptors of their type arguments, with zero
			// value constructors and method tables, which use the types as values.
			if instance, ok := semPkg.source.TypesInfo.Instances[typed]; ok && instance.TypeArgs != nil {
				for typeArg := range instance.TypeArgs.Types() {
					addRuntimeTypeDeps(typeArg)
				}
			}

			// Reuse the maps already read here, preserving TypeOf's precedence:
			// expression types first, then definitions, then uses. Embedded fields
			// can have both a definition and a use for the same identifier.
			if tv, ok := semPkg.source.TypesInfo.Types[typed]; ok {
				if tv.IsValue() {
					addObject(semPkg.source.TypesInfo.Uses[typed], true)
				}
				addTypeDeps(tv.Type)
				return true
			}
			if obj == nil {
				obj = semPkg.source.TypesInfo.Uses[typed]
			}
			if obj != nil {
				addTypeDeps(obj.Type())
			}
		case *ast.SelectorExpr:
			if selection := semPkg.source.TypesInfo.Selections[typed]; selection != nil {
				switch selection.Kind() {
				case types.FieldVal, types.MethodVal, types.MethodExpr:
					addObject(selection.Obj(), true)
					if selection.Kind() != types.FieldVal {
						addRuntimeTypeOwnerDeps(selection.Recv())
					}
				default:
					addObject(selection.Obj(), false)
				}
				addTypeDeps(selection.Obj().Type())
			} else if obj := semPkg.source.TypesInfo.Uses[typed.Sel]; obj != nil {
				if tv, ok := semPkg.source.TypesInfo.Types[typed]; ok && tv.IsValue() {
					addObject(obj, true)
				}
				addTypeDeps(obj.Type())
			}
			if pointer, ok := types.Unalias(semPkg.source.TypesInfo.TypeOf(typed.X)).Underlying().(*types.Pointer); ok {
				addTypeDeps(pointer.Elem())
			}
		case *ast.CompositeLit:
			addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(typed))
			addCompositeInterfaceValueDeps(semPkg.source.TypesInfo, typed, addRuntimeTypeDeps)
		case *ast.CallExpr:
			if ident, ok := ast.Unparen(typed.Fun).(*ast.Ident); ok && ident.Name == "new" {
				for _, arg := range typed.Args {
					addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(arg))
				}
			}
			if ident, ok := ast.Unparen(typed.Fun).(*ast.Ident); ok && ident.Name == "make" && len(typed.Args) != 0 {
				addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(typed.Args[0]))
			}
			addReflectTypeForRuntimeDeps(semPkg.source.TypesInfo, typed, addRuntimeTypeDeps)
			addInterfaceArgumentRuntimeDeps(semPkg.source.TypesInfo, typed, addRuntimeTypeDeps)
			addRuntimeTypeDeps(semPkg.source.TypesInfo.TypeOf(typed.Fun))
		}
		addImplicitInterfaceConversionDeps(semPkg.source.TypesInfo, node, addConversionDeps)
		return true
	}
	ast.Inspect(file, inspect)
	for _, methodDecl := range associatedMethods {
		if sourcePos(semPkg.source, methodDecl.Pos()).file == sourcePath {
			continue
		}
		ast.Inspect(methodDecl, inspect)
	}

	// A bodyless function linked to a Go function imports the module that
	// declares the target, which exports it even when Go does not, and the
	// target's package for its initialization (see linknameGoTarget).
	for _, decl := range file.Decls {
		fnDecl, ok := decl.(*ast.FuncDecl)
		if !ok {
			continue
		}
		target := linknameGoTarget(semPkg.source, fnDecl)
		if target == nil || o.facts.HasPackage(target.Pkg().Path()) {
			continue
		}
		declFile := semPkg.source.Fset.Position(target.Pos()).Filename
		if declFile == "" {
			continue
		}
		path := target.Pkg().Path()
		module := strings.TrimSuffix(sourceOutputName(declFile), ".ts")
		alias := "__goscript_linkname_" + safeIdentifier(path+"/"+strings.TrimSuffix(module, ".gs"))
		analysis.aliases[target] = alias
		analysis.aliasSources[alias] = "@goscript/" + path + "/" + module + ".js"
		analysis.implicitImports[path] = true
		analysis.implicitRuntime[path] = true
	}
	return analysis
}

func addInterfaceArgumentRuntimeDeps(
	info *types.Info,
	call *ast.CallExpr,
	addRuntimeTypeDeps func(types.Type),
) {
	if info == nil || call == nil {
		return
	}
	signature, _ := types.Unalias(info.TypeOf(call.Fun)).(*types.Signature)
	if signature == nil || signature.Params() == nil {
		return
	}
	params := signature.Params()
	for idx, arg := range call.Args {
		paramIdx := idx
		if signature.Variadic() && paramIdx >= params.Len()-1 {
			paramIdx = params.Len() - 1
		}
		if paramIdx < 0 || paramIdx >= params.Len() {
			continue
		}
		paramType := params.At(paramIdx).Type()
		if signature.Variadic() && idx >= params.Len()-1 {
			if slice, ok := types.Unalias(paramType).Underlying().(*types.Slice); ok {
				paramType = slice.Elem()
			}
		}
		if typeIsInterface(paramType) {
			addRuntimeTypeDeps(info.TypeOf(arg))
		}
	}
}

func addReflectTypeForRuntimeDeps(
	info *types.Info,
	call *ast.CallExpr,
	addRuntimeTypeDeps func(types.Type),
) {
	if info == nil || call == nil || !isReflectTypeForExpr(info, call.Fun) {
		return
	}
	switch typed := ast.Unparen(call.Fun).(type) {
	case *ast.IndexExpr:
		addRuntimeTypeDeps(info.TypeOf(typed.Index))
	case *ast.IndexListExpr:
		for _, index := range typed.Indices {
			addRuntimeTypeDeps(info.TypeOf(index))
		}
	}
}

func isReflectTypeForExpr(info *types.Info, expr ast.Expr) bool {
	var base ast.Expr
	switch typed := ast.Unparen(expr).(type) {
	case *ast.IndexExpr:
		base = typed.X
	case *ast.IndexListExpr:
		base = typed.X
	default:
		return false
	}
	selector, ok := ast.Unparen(base).(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "TypeFor" {
		return false
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := info.Uses[ident].(*types.PkgName)
	return pkgName != nil && pkgName.Imported() != nil && pkgName.Imported().Path() == "reflect"
}

// addImplicitInterfaceConversionDeps calls addValue with the target and source
// type of each value that node converts outside of call arguments and composite
// literals: in return statements, assignments, typed variable declarations,
// channel sends and explicit conversions. Boxing a value of a named type uses
// its methods as values, which can come from a package the file only depends
// on implicitly.
func addImplicitInterfaceConversionDeps(
	info *types.Info,
	node ast.Node,
	addValue func(target, source types.Type),
) {
	switch typed := node.(type) {
	case *ast.FuncDecl:
		if obj := info.Defs[typed.Name]; obj != nil {
			signature, _ := obj.Type().(*types.Signature)
			addReturnInterfaceValueDeps(info, signature, typed.Body, addValue)
		}
	case *ast.FuncLit:
		signature, _ := types.Unalias(info.TypeOf(typed)).(*types.Signature)
		addReturnInterfaceValueDeps(info, signature, typed.Body, addValue)
	case *ast.AssignStmt:
		if typed.Tok != token.ASSIGN {
			return
		}
		targets := make([]types.Type, len(typed.Lhs))
		for idx, lhs := range typed.Lhs {
			targets[idx] = info.TypeOf(lhs)
		}
		addValueListDeps(info, targets, typed.Rhs, addValue)
	case *ast.ValueSpec:
		if typed.Type == nil {
			return
		}
		target := info.TypeOf(typed.Type)
		targets := make([]types.Type, len(typed.Names))
		for idx := range targets {
			targets[idx] = target
		}
		addValueListDeps(info, targets, typed.Values, addValue)
	case *ast.SendStmt:
		if ch, ok := types.Unalias(info.TypeOf(typed.Chan)).Underlying().(*types.Chan); ok {
			addValue(ch.Elem(), info.TypeOf(typed.Value))
		}
	case *ast.CallExpr:
		if len(typed.Args) != 1 {
			return
		}
		if tv, ok := info.Types[typed.Fun]; ok && tv.IsType() {
			addValue(tv.Type, info.TypeOf(typed.Args[0]))
		}
	}
}

// addValueListDeps calls addValue for each target type with the type of the
// value assigned to it, including the results of a single multi-value call.
func addValueListDeps(
	info *types.Info,
	targets []types.Type,
	values []ast.Expr,
	addValue func(target, source types.Type),
) {
	// Each value converts to the target at its position.
	if len(values) == len(targets) {
		for idx, value := range values {
			if target := targets[idx]; target != nil && typeIsInterface(target) {
				addValue(target, info.TypeOf(value))
			}
		}
		return
	}

	// A single multi-value call converts each result to its target.
	if len(values) != 1 {
		return
	}
	hasInterface := false
	for _, target := range targets {
		if target != nil && typeIsInterface(target) {
			hasInterface = true
			break
		}
	}
	if !hasInterface {
		return
	}
	tuple, ok := info.TypeOf(values[0]).(*types.Tuple)
	if !ok || tuple.Len() != len(targets) {
		return
	}
	for idx, target := range targets {
		if target != nil && typeIsInterface(target) {
			addValue(target, tuple.At(idx).Type())
		}
	}
}

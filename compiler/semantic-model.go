package compiler

import (
	"context"
	"go/ast"
	"go/token"
	"go/types"
	"maps"
	"strconv"
	"strings"

	"golang.org/x/tools/go/packages"
)

// SemanticModelOwner owns immutable Go semantic facts used by lowering.
type SemanticModelOwner struct {
	overrideOwner *OverrideRegistryOwner
}

// NewSemanticModelOwner creates the semantic model owner.
func NewSemanticModelOwner(overrideOwners ...*OverrideRegistryOwner) *SemanticModelOwner {
	overrideOwner := NewOverrideRegistryOwner()
	if len(overrideOwners) != 0 && overrideOwners[0] != nil {
		overrideOwner = overrideOwners[0]
	}
	return &SemanticModelOwner{overrideOwner: overrideOwner}
}

// SemanticBuildOptions configures one semantic model build.
type SemanticBuildOptions struct {
	// DeferredFunctions names the functions lowered as deferred.
	DeferredFunctions []string
	// Summaries holds the stored body summaries of the packages checked
	// without bodies, by package path.
	Summaries map[string][]byte
	// Summarize names the packages whose body summaries the build extracts.
	Summarize map[string]bool
	// WholeProgram reports that the graph is a whole program, so exported
	// interfaces whose implementations are all compiled Go code are closed
	// over the graph. Otherwise a call of an exported interface method makes
	// its caller async.
	WholeProgram bool
	// ReportAsync asks for an async report (see AsyncReport).
	ReportAsync bool
	// EliminateDeadCode records what each function references, which dead
	// code elimination follows.
	EliminateDeadCode bool
}

// Build constructs semantic facts for a package graph.
//
// When a stored body summary does not apply, Build stops after the package
// shards and lists the package in the model's staleSummaries; the caller
// checks it with bodies and builds again.
func (o *SemanticModelOwner) Build(ctx context.Context, graph *PackageGraph, opts SemanticBuildOptions) (*SemanticModel, []Diagnostic) {
	if err := ctx.Err(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	if graph == nil {
		return nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/semantic:no-graph",
			Message:  "semantic model requires a loaded package graph",
		}}
	}

	overrideFacts, diagnostics := o.overrideOwner.Facts(ctx)
	if diagnosticsHaveErrors(diagnostics) {
		model := newSemanticModel()
		model.freeze()
		return model, diagnostics
	}
	overrideFacts = graph.overrideFacts(overrideFacts)
	model := newSemanticModel(overrideFacts)

	// Separate the override packages from the packages the model compiles.
	var nodes []*PackageGraphNode
	var overridePkgs []*types.Package
	for _, node := range graph.Nodes {
		if node.OverrideCandidate {
			if pkg := graph.packagesByPath[node.PkgPath]; pkg != nil && pkg.Types != nil {
				overridePkgs = append(overridePkgs, pkg.Types)
			}
			continue
		}
		if graph.packagesByPath[node.PkgPath] == nil {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/semantic:missing-package",
				Message:  "package graph node is missing loaded package data",
				Detail:   node.PkgPath,
			})
			continue
		}
		nodes = append(nodes, node)
	}

	// A package's facts depend only on that package, so each package is built
	// into its own shard concurrently. The shards then merge in graph order.
	// The async directives of every package are known before any package's
	// facts, which they decide.
	sources := make([]*packages.Package, len(nodes))
	for idx, node := range nodes {
		sources[idx] = graph.packagesByPath[node.PkgPath]
	}
	directives, directiveDiagnostics := model.collectDirectives(sources)
	diagnostics = append(diagnostics, directiveDiagnostics...)

	var objects *summaryObjects
	if len(opts.Summaries) != 0 || len(opts.Summarize) != 0 {
		objects = newSummaryObjects(graph)
	}
	shards := make([]*SemanticModel, len(nodes))
	summaries := make([][]byte, len(nodes))
	applied := make([]bool, len(nodes))
	forEachParallel(len(nodes), func(idx int) {
		if ctx.Err() == nil {
			pkgPath := nodes[idx].PkgPath
			shards[idx], summaries[idx], applied[idx] = o.buildPackage(
				nodes[idx],
				graph.packagesByPath[pkgPath],
				overrideFacts,
				directives,
				objects,
				model.methodSets,
				opts.Summaries[pkgPath],
				opts.Summarize[pkgPath],
				opts.EliminateDeadCode,
			)
		}
	})
	if err := ctx.Err(); err != nil {
		diagnostics = append(diagnostics, contextCanceledDiagnostic(err))
		model.freeze()
		return model, diagnostics
	}
	for idx, node := range nodes {
		model.recordSummaryResult(node.PkgPath, applied[idx], summaries[idx])
	}
	if model.hasStaleSummaries() {
		model.freeze()
		return model, diagnostics
	}
	for _, shard := range shards {
		model.mergePackage(shard)
	}

	// A hand-written override package exports its variables as plain
	// values, so taking the address of one does not box it in a VarRef.
	model.dropOverrideVarRefs(overrideFacts)
	model.collectVarRefNames()
	markTransientPointers(model)

	// Package variables that read only unchanging data initialize on first
	// read, which the marks of every package decide.
	model.deferPackageTables(opts.WholeProgram)
	if diagnosticsHaveErrors(diagnostics) {
		model.freeze()
		return model, diagnostics
	}

	// Deferred functions load on first call.
	diagnostics = append(diagnostics, model.deferFunctions(opts.DeferredFunctions)...)
	if diagnosticsHaveErrors(diagnostics) {
		model.freeze()
		return model, diagnostics
	}

	// Func parameters that stay in the call are callback parameters.
	markCallbackParams(model, programFuncValues(model))

	// Color the functions that may suspend.
	var report *asyncReporter
	if opts.ReportAsync {
		report = newAsyncReporter(model, newOverrideBoundary(overridePkgs, overrideFacts), opts.WholeProgram)
	}
	diagnostics = append(diagnostics, o.colorAsync(ctx, model, overrideFacts, overridePkgs, opts.WholeProgram, report)...)

	// Functions that reflection calls with callbacks get twins.
	model.markReflectTwins()
	model.freeze()
	return model, diagnostics
}

// colorAsync resolves the interface implementation graph and colors every
// function that may suspend. In a whole program, exported interfaces whose
// implementations are all compiled Go code are closed over the graph.
func (o *SemanticModelOwner) colorAsync(
	ctx context.Context,
	model *SemanticModel,
	overrideFacts *OverrideFacts,
	overridePkgs []*types.Package,
	wholeProgram bool,
	report *asyncReporter,
) []Diagnostic {
	// Give each shape called through a value a class, after adding the
	// values override packages produce, and index the callers and the calls
	// that pass functions.
	overrideValues := addOverrideFuncValues(model, overridePkgs)
	overrideValues = append(overrideValues, addSuspendingFuncValues(model)...)
	model.internFuncValueClasses()
	model.addMutexNodes()
	model.computeFunctionCallers()
	asyncArgumentSites := model.asyncArgumentCallSites()

	// Pair the interfaces with the method sets that implement them.
	methodSets, diagnostics := o.resolveImplementationMethodSets(ctx, model, overrideFacts, overridePkgs)
	if diagnosticsHaveErrors(diagnostics) {
		return diagnostics
	}
	interfaceGraph, interfaceDiagnostics := o.resolveInterfaceImplementationGraph(ctx, model, methodSets)
	diagnostics = append(diagnostics, interfaceDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		return diagnostics
	}
	anonymousInterfaceGraph, anonymousInterfaceDiagnostics := o.resolveAnonymousInterfaceImplementationGraph(ctx, model, methodSets)
	diagnostics = append(diagnostics, anonymousInterfaceDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		return diagnostics
	}

	// Exported interfaces close over the graph of a whole program.
	var closed map[*types.Named]bool
	if wholeProgram {
		boundary := newOverrideBoundary(overridePkgs, overrideFacts)
		closed = boundary.closedInterfaces(model, interfaceGraph)
		model.recordSyncOverrideInterfaces(closed, boundary.hasPackage)
	}

	// Metadata makes some override functions and methods, and interface
	// methods, async only in a program with async methods of given names.
	// In a whole program such an interface method is conditional, not open.
	values := append(programFuncValues(model), overrideValues...)
	asyncWhen := model.computeAsyncWhen(overrideFacts, values)
	var conditional map[*types.Func]bool
	if wholeProgram {
		conditional = asyncWhenInterfaceMethods(asyncWhen)
	}

	// The graph does not color the methods of open interfaces.
	openMethods, openMethodSet := model.computeOpenMethods(interfaceGraph, anonymousInterfaceGraph, closed, conditional, values)

	// Function values reach the classes of calls that match them.
	valueGraph := buildFuncValueGraph(model, overrideFacts, values, openMethodSet, wholeProgram)

	// A mutex that escapes the analysis is locked async.
	model.markMutexEscapes(embeddedMutexesExposed(interfaceGraph, anonymousInterfaceGraph,
		model.programMakesFuncValues(overrideFacts, values)))

	// Propagate the async marks to their fixed point.
	interfaceAsyncEdges, markDiagnostics := o.buildInterfaceAsyncEdges(ctx, model, overrideFacts, interfaceGraph)
	diagnostics = append(diagnostics, markDiagnostics...)
	if diagnosticsHaveErrors(diagnostics) {
		return diagnostics
	}
	return append(diagnostics, o.colorAsyncFunctions(ctx, model, asyncRoots{
		sites:            asyncArgumentSites,
		openMethods:      openMethods,
		values:           valueGraph,
		asyncWhenSeeds:   asyncWhenSeeds(asyncWhen, overrideFacts, overridePkgs),
		directiveMethods: model.asyncInterfaceDirectiveMethods(),
		report:           report,
	}, interfaceAsyncEdges, anonymousInterfaceGraph, asyncWhen)...)
}

func newSemanticModel(overrideFacts ...*OverrideFacts) *SemanticModel {
	var facts *OverrideFacts
	if len(overrideFacts) != 0 {
		facts = overrideFacts[0]
	}
	return &SemanticModel{
		overrideFacts:            facts,
		packages:                 make(map[string]*semanticPackage),
		addressTaken:             make(map[types.Object]bool),
		needsVarRef:              make(map[types.Object]bool),
		changedVars:              make(map[types.Object]bool),
		effectFreeFuncs:          make(map[types.Object]bool),
		functions:                make(map[*types.Func]*semanticFunction),
		functionCallers:          make(map[*types.Func][]*semanticFunction),
		functionsByFullName:      make(map[string]*semanticFunction),
		functionFullNames:        make(map[*types.Func]string),
		functionAliases:          make(map[*types.Func]*semanticFunction),
		methodSets:               newMethodSetCache(),
		lateMemo:                 newModelLateMemo(),
		types:                    make(map[*types.Named]*semanticType),
		values:                   make(map[types.Object]*semanticValue),
		generatedImports:         make(map[string]map[string]bool),
		generatedImportTypes:     make(map[string]map[types.Type]bool),
		asyncInterfaceMethods:    make(map[string]bool),
		asyncInterfaceMethodObjs: make(map[*types.Func]bool),
		asyncOverrideFunctions:   make(map[*types.Func]bool),
		funcValueClasses:         make(map[string]*types.Func),
		asyncValueClasses:        make(map[*types.Func]bool),
		valueNodes:               make(map[*types.Func]*semanticFunction),
		funcLitNodes:             make(map[token.Pos]*semanticFunction),
		summaries:                make(map[string][]byte),
	}
}

// buildPackage collects one package's declarations and syntax facts into a
// new shard. It reads no other package's facts, so packages build
// concurrently.
//
// A package with a stored body summary was checked without bodies: the shard
// collects the declaration region and applies the summary. It reports false
// when the summary does not apply. Otherwise, when summarize is set, it
// returns the package's body summary, or nil when the package cannot be
// summarized. deadCode records the references of the package's code, from its
// bodies or its summary.
func (o *SemanticModelOwner) buildPackage(
	node *PackageGraphNode,
	pkg *packages.Package,
	overrideFacts *OverrideFacts,
	directives asyncDirectives,
	objects *summaryObjects,
	methodSets *methodSetCache,
	stored []byte,
	summarize bool,
	deadCode bool,
) (*SemanticModel, []byte, bool) {
	// Reuse the shared method-set cache across per-package semantic shards.
	shard := newSemanticModel()
	if methodSets != nil {
		shard.methodSets = methodSets
	}
	semPkg := &semanticPackage{
		pkgPath:          node.PkgPath,
		name:             node.Name,
		source:           pkg,
		generatedImports: make(map[string]map[string]bool),
		functionDecls:    make(map[*types.Func]*ast.FuncDecl),
	}
	shard.registerPackage(node.PkgPath, semPkg)
	if stored != nil {
		applied := o.applyBodySummary(shard, semPkg, pkg, objects, stored)
		return shard, nil, applied && (!deadCode || semPkg.deadCode != nil)
	}

	// Collect the declarations and the facts of the bodies.
	for _, file := range pkg.Syntax {
		tokenFile := pkg.Fset.File(file.Pos())
		o.collectFileDeclarations(shard, semPkg, pkg, tokenFile, file)
		o.collectFacts(shard, semPkg, pkg, tokenFile, file, nil, nil)
	}
	collectEffectFreeFunctions(shard, pkg)
	collectCallFacts(shard, semPkg, pkg, overrideFacts)
	semPkg.lazyVars = lazyPackageVars(semPkg)
	collectFunctionFacts(shard, semPkg, pkg, overrideFacts, directives)
	semPkg.asyncArgumentCalls = collectAsyncArgumentCalls(pkg, func(lit *ast.FuncLit) *types.Func {
		return packageLiteralKey(semPkg, lit)
	}, directives)
	if deadCode {
		semPkg.deadCode = collectPackageDeadCodeRefs(pkg)
	}

	// Summarize the bodies for a later check without them.
	if !summarize {
		return shard, nil, true
	}
	summary, ok := summarizeBody(shard, semPkg, objects)
	if !ok {
		return shard, nil, true
	}
	encoded, ok := summary.encode()
	if !ok {
		return shard, nil, true
	}
	return shard, encoded, true
}

// applyBodySummary builds the shard of a package checked without bodies from
// its declaration region and its stored body summary.
func (o *SemanticModelOwner) applyBodySummary(
	shard *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	objects *summaryObjects,
	stored []byte,
) bool {
	summary, ok := decodeBodySummary(stored)
	if !ok {
		return false
	}
	applier, ok := newBodyApplier(summary, pkg, objects)
	if !ok {
		return false
	}
	for _, file := range pkg.Syntax {
		tokenFile := pkg.Fset.File(file.Pos())
		o.collectFileDeclarations(shard, semPkg, pkg, tokenFile, file)
		o.collectFacts(shard, semPkg, pkg, tokenFile, file, nil, func(body ast.Node) {
			applier.addLiterals(o, shard, semPkg, tokenFile, body)
		})
	}
	return applier.apply(shard, semPkg)
}

// mergePackage adds a shard built by buildPackage to the model. A function
// another package already added, such as a method of an embedded interface,
// keeps its first entry and leaves the shard's package function list.
func (m *SemanticModel) mergePackage(shard *SemanticModel) {
	maps.Copy(m.functionFullNames, shard.functionFullNames)
	merged := make(map[*semanticFunction]*semanticFunction, len(shard.functions))
	for pkgPath, semPkg := range shard.packages {
		m.packages[pkgPath] = semPkg
		kept := semPkg.functions[:0]
		for _, semFn := range semPkg.functions {
			if existing := m.existingFunction(semFn.function); existing != nil {
				merged[semFn] = existing
				continue
			}
			merged[semFn] = semFn
			kept = append(kept, semFn)
			if fullName := m.functionFullName(semFn.function); fullName != "" {
				m.functionsByFullName[fullName] = semFn
			}
		}
		semPkg.functions = kept
	}
	for fn, semFn := range shard.functions {
		if m.functions[fn] == nil {
			m.functions[fn] = merged[semFn]
		}
	}

	// The literal and initializer nodes are keyed by their synthetic keys.
	for _, semPkg := range shard.packages {
		for pos, node := range semPkg.funcLits {
			m.funcLitNodes[pos] = node
			m.valueNodes[node.function] = node
		}
		for _, node := range semPkg.lazyInits {
			m.valueNodes[node.function] = node
		}
		for _, node := range semPkg.lockSections {
			m.valueNodes[node.function] = node
		}
	}
	maps.Copy(m.types, shard.types)
	maps.Copy(m.values, shard.values)

	// The marks and generated imports join the program's.
	maps.Copy(m.addressTaken, shard.addressTaken)
	maps.Copy(m.needsVarRef, shard.needsVarRef)
	maps.Copy(m.changedVars, shard.changedVars)
	maps.Copy(m.effectFreeFuncs, shard.effectFreeFuncs)
	maps.Copy(m.generatedImports, shard.generatedImports)
	maps.Copy(m.generatedImportTypes, shard.generatedImportTypes)
}

// collectVarRefNames records each package's variable reference names. A mark
// can come from any package, so this runs after every shard merged.
func (m *SemanticModel) collectVarRefNames() {
	for _, semPkg := range m.packages {
		for _, value := range semPkg.values {
			if !m.needsVarRef[value.object] {
				continue
			}
			if semPkg.varRefNames == nil {
				semPkg.varRefNames = make(map[string]bool)
			}
			semPkg.varRefNames[value.name] = true
		}
	}
}

// existingFunction returns the entry addFunction would reuse for fn.
func (m *SemanticModel) existingFunction(fn *types.Func) *semanticFunction {
	if existing := m.functions[fn]; existing != nil {
		return existing
	}
	if origin := fn.Origin(); origin != nil {
		if existing := m.functions[origin]; existing != nil {
			return existing
		}
	}
	if fullName := m.functionFullName(fn); fullName != "" {
		return m.functionsByFullName[fullName]
	}
	return nil
}

// collectFileDeclarations records imports, declarations, and function syntax before lowering.
func (o *SemanticModelOwner) collectFileDeclarations(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	file *ast.File,
) {
	for _, importSpec := range file.Imports {
		importPath, err := strconv.Unquote(importSpec.Path.Value)
		if err != nil {
			importPath = importSpec.Path.Value
		}
		var name string
		if importSpec.Name != nil {
			name = importSpec.Name.Name
		}
		position := sourcePosInFile(tokenFile, importSpec.Pos())
		semPkg.imports = append(semPkg.imports, semanticImport{
			path:     importPath,
			name:     name,
			file:     position.file,
			position: position,
		})
	}

	for _, decl := range file.Decls {
		switch typed := decl.(type) {
		case *ast.GenDecl:
			o.collectGenDecl(model, semPkg, pkg, tokenFile, typed)
		case *ast.FuncDecl:
			fn, _ := pkg.TypesInfo.Defs[typed.Name].(*types.Func)
			if fn == nil {
				continue
			}
			position := sourcePosInFile(tokenFile, typed.Name.Pos())
			semFn := o.addFunction(model, semPkg, fn, position)
			semFn.hasBody = typed.Body != nil
			semPkg.functionDecls[fn] = typed
			semPkg.declarations = append(semPkg.declarations, semanticDeclaration{
				kind:     "func",
				name:     typed.Name.Name,
				object:   fn,
				position: position,
			})
		}
	}
}

// collectGenDecl records package types, values, and their generated imports.
func (o *SemanticModelOwner) collectGenDecl(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	decl *ast.GenDecl,
) {
	for _, spec := range decl.Specs {
		switch typed := spec.(type) {
		case *ast.TypeSpec:
			obj, _ := pkg.TypesInfo.Defs[typed.Name].(*types.TypeName)
			if obj == nil {
				continue
			}
			position := sourcePosInFile(tokenFile, typed.Name.Pos())
			o.addType(model, semPkg, obj, position, typed.Type, pkg.TypesSizes)
			o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, obj.Type())
			semPkg.declarations = append(semPkg.declarations, semanticDeclaration{
				kind:     "type",
				name:     typed.Name.Name,
				object:   obj,
				position: position,
			})
		case *ast.ValueSpec:
			for _, name := range typed.Names {
				obj := pkg.TypesInfo.Defs[name]
				switch concrete := obj.(type) {
				case *types.Var:
					position := sourcePosInFile(tokenFile, name.Pos())
					o.addValue(model, semPkg, concrete, position, true)
					semPkg.initOrder = append(semPkg.initOrder, concrete)
					semPkg.declarations = append(semPkg.declarations, semanticDeclaration{
						kind:     "var",
						name:     name.Name,
						object:   concrete,
						position: position,
					})
					o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, concrete.Type())
				case *types.Const:
					position := sourcePosInFile(tokenFile, name.Pos())
					o.addValue(model, semPkg, concrete, position, true)
					semPkg.declarations = append(semPkg.declarations, semanticDeclaration{
						kind:     "const",
						name:     name.Name,
						object:   concrete,
						position: position,
					})
					o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, concrete.Type())
				}
			}
		}
	}
}

// collectFacts walks syntax within tokenFile, including nested function
// literals. A non-nil skipBody receives each function and function literal
// body instead, for a package checked without bodies.
func (o *SemanticModelOwner) collectFacts(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	node ast.Node,
	lit *ast.FuncLit,
	skipBody func(ast.Node),
) {
	ast.Inspect(node, func(node ast.Node) bool {
		if skipBody != nil {
			switch node.(type) {
			case *ast.BlockStmt, *ast.FuncLit:
				skipBody(node)
				return false
			}
		}

		// Mark the package variables node may change, then its other facts.
		recordChangedPackageVars(model, pkg, node)
		switch typed := node.(type) {
		case *ast.TypeSpec:
			o.recordTypeSpec(model, semPkg, pkg, tokenFile, typed)
		case *ast.Ident:
			o.addDefinedObject(model, semPkg, pkg, tokenFile, typed)
		case *ast.UnaryExpr:
			if typed.Op == token.AND {
				o.recordAddressTaken(model, pkg, typed.X)
			}
		case *ast.SelectorExpr:
			o.recordPointerReceiverUse(model, pkg, typed)
		case *ast.TypeAssertExpr:
			o.recordTypeAssertion(semPkg, pkg, tokenFile, typed)
		case *ast.ValueSpec:
			o.recordValueSpecNilFacts(semPkg, pkg, tokenFile, typed)
		case *ast.AssignStmt:
			o.recordAssignNilFacts(semPkg, pkg, tokenFile, typed)
			if lit != nil {
				for _, lhs := range typed.Lhs {
					o.recordFuncLitAssignedCapture(model, pkg, lit, lhs)
				}
			}
		case *ast.FuncLit:
			o.collectFacts(model, semPkg, pkg, tokenFile, typed.Body, typed, nil)
			return false
		case *ast.CallExpr:
			o.recordCallSignatureImports(model, semPkg, pkg, tokenFile, typed)
		case *ast.IncDecStmt:
			if lit != nil {
				o.recordFuncLitAssignedCapture(model, pkg, lit, typed.X)
			}
		}
		return true
	})
}

// recordTypeSpec records a declared type and the imports needed to emit it.
func (o *SemanticModelOwner) recordTypeSpec(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	spec *ast.TypeSpec,
) {
	obj, _ := pkg.TypesInfo.Defs[spec.Name].(*types.TypeName)
	if obj == nil {
		return
	}
	position := sourcePosInFile(tokenFile, spec.Name.Pos())
	o.addType(model, semPkg, obj, position, spec.Type, pkg.TypesSizes)
	o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, obj.Type())
}

func (o *SemanticModelOwner) recordFuncLitAssignedCapture(
	model *SemanticModel,
	pkg *packages.Package,
	lit *ast.FuncLit,
	expr ast.Expr,
) {
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok {
		return
	}
	obj, _ := pkg.TypesInfo.Uses[ident].(*types.Var)
	if obj == nil || !obj.Pos().IsValid() {
		return
	}
	if lit.Pos() < obj.Pos() && obj.Pos() < lit.End() {
		return
	}
	if signatureForType(obj.Type()) == nil {
		return
	}
	model.markNeedsVarRef(obj)
}

// recordCallSignatureImports records types required by call parameters and results.
func (o *SemanticModelOwner) recordCallSignatureImports(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	expr *ast.CallExpr,
) {
	signature := signatureForType(pkg.TypesInfo.TypeOf(expr.Fun))
	if signature == nil {
		return
	}
	position := sourcePosInFile(tokenFile, expr.Pos())
	seen := model.generatedImportSeen(position.file)
	o.recordTupleImports(model, semPkg, position.file, pkg.PkgPath, signature.Params(), seen)
	o.recordTupleImports(model, semPkg, position.file, pkg.PkgPath, signature.Results(), seen)
}

func signatureForType(typ types.Type) *types.Signature {
	if typ == nil {
		return nil
	}
	if signature, ok := typ.(*types.Signature); ok {
		return signature
	}
	signature, _ := types.Unalias(typ).Underlying().(*types.Signature)
	return signature
}

func (o *SemanticModelOwner) recordPointerReceiverUse(
	model *SemanticModel,
	pkg *packages.Package,
	expr *ast.SelectorExpr,
) {
	selection := pkg.TypesInfo.Selections[expr]
	if selection == nil || selection.Kind() != types.MethodVal {
		return
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return
	}
	signature, _ := method.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return
	}
	if _, ok := signature.Recv().Type().(*types.Pointer); !ok {
		return
	}
	if _, ok := types.Unalias(pkg.TypesInfo.TypeOf(expr.X)).Underlying().(*types.Pointer); ok {
		return
	}
	obj := objectForAddress(pkg, expr.X)
	if obj == nil {
		return
	}
	model.markAddressTaken(obj)
}

// addDefinedObject records the value, type, or function defined by ident.
func (o *SemanticModelOwner) addDefinedObject(
	model *SemanticModel,
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	ident *ast.Ident,
) {
	obj := pkg.TypesInfo.Defs[ident]
	switch typed := obj.(type) {
	case *types.Var:
		position := sourcePosInFile(tokenFile, ident.Pos())
		o.addValue(model, semPkg, typed, position, false)
		o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, typed.Type())
	case *types.Const:
		position := sourcePosInFile(tokenFile, ident.Pos())
		o.addValue(model, semPkg, typed, position, false)
		o.recordGeneratedImports(model, semPkg, position.file, pkg.PkgPath, typed.Type())
	case *types.TypeName:
		o.addType(model, semPkg, typed, sourcePosInFile(tokenFile, ident.Pos()), nil, pkg.TypesSizes)
	case *types.Func:
		o.addFunction(model, semPkg, typed, sourcePosInFile(tokenFile, ident.Pos()))
	}
}

func (o *SemanticModelOwner) addType(
	model *SemanticModel,
	semPkg *semanticPackage,
	obj *types.TypeName,
	position sourcePosition,
	typeExpr ast.Expr,
	sizes types.Sizes,
) *semanticType {
	named, _ := obj.Type().(*types.Named)
	if named == nil {
		return nil
	}
	semType, created := model.registerType(semPkg, named, obj.Name(), typeExpr, sizes, position)
	if typeExpr != nil && semType.definedFrom == nil {
		if rhs := semPkg.source.TypesInfo.TypeOf(typeExpr); rhs != nil {
			semType.definedFrom, _ = types.Unalias(rhs).(*types.Named)
		}
	}
	if created {
		if iface, ok := named.Underlying().(*types.Interface); ok {
			iface.Complete()
			for method := range iface.Methods() {
				o.addFunction(model, semPkg, method, sourcePosition{})
			}
		}
	}
	return semType
}

func (o *SemanticModelOwner) addValue(
	model *SemanticModel,
	semPkg *semanticPackage,
	obj types.Object,
	position sourcePosition,
	topLevel bool,
) *semanticValue {
	if obj == nil {
		return nil
	}
	return model.registerValue(semPkg, obj, position, topLevel)
}

func (o *SemanticModelOwner) addFunction(
	model *SemanticModel,
	semPkg *semanticPackage,
	fn *types.Func,
	position sourcePosition,
) *semanticFunction {
	if fn == nil {
		return nil
	}
	if existing := model.existingFunction(fn); existing != nil {
		model.aliasExistingFunction(fn, existing)
		return existing
	}
	signature, _ := fn.Type().(*types.Signature)
	semFn := &semanticFunction{
		name:      fn.Name(),
		function:  fn,
		signature: signature,
		position:  position,
		calls:     make(map[*types.Func]bool),
	}
	if signature != nil && signature.Recv() != nil {
		recv := signature.Recv().Type()
		if _, ok := recv.(*types.Pointer); ok {
			semFn.receiverPointer = true
		}
		semFn.receiver = receiverNamedType(recv)
	}
	model.registerFunction(semPkg, fn, semFn)
	return semFn
}

func semanticFields(named *types.Named, typeExpr ast.Expr, sizes types.Sizes) []semanticField {
	if named == nil {
		return nil
	}
	structType, _ := named.Underlying().(*types.Struct)
	if structType == nil {
		return nil
	}
	docs := structFieldDocs(typeExpr)
	numFields := structType.NumFields()
	fields := make([]semanticField, 0, numFields)
	vars := make([]*types.Var, numFields)
	for i := range numFields {
		vars[i] = structType.Field(i)
	}
	offsets := structFieldOffsets(sizes, vars)
	for i := range structType.NumFields() {
		field := structType.Field(i)
		pkgPath := ""
		if !field.Exported() && field.Pkg() != nil {
			pkgPath = field.Pkg().Path()
		}
		fields = append(fields, semanticField{
			name:     field.Name(),
			typ:      field.Type(),
			doc:      docs[field.Name()],
			tag:      structType.Tag(i),
			embedded: field.Embedded(),
			pkgPath:  pkgPath,
			index:    []int{i},
			offset:   offsets[i],
			exported: field.Exported(),
		})
	}
	return fields
}

func goScriptTypeSizes() types.Sizes {
	if sizes := types.SizesFor("gc", "wasm"); sizes != nil {
		return sizes
	}
	return types.SizesFor("gc", "amd64")
}

func structFieldOffsets(sizes types.Sizes, fields []*types.Var) (offsets []int64) {
	offsets = make([]int64, len(fields))
	if len(fields) == 0 {
		return offsets
	}
	if sizes == nil {
		sizes = goScriptTypeSizes()
	}
	if sizes == nil {
		return offsets
	}
	defer func() {
		if recover() != nil {
			// Generic field layouts do not have concrete target offsets during
			// package-level metadata emission; keep compiling and leave them zero.
			offsets = make([]int64, len(fields))
		}
	}()
	computed := sizes.Offsetsof(fields)
	if len(computed) == len(fields) {
		copy(offsets, computed)
	}
	return offsets
}

func structFieldDocs(typeExpr ast.Expr) map[string]string {
	structType, _ := typeExpr.(*ast.StructType)
	if structType == nil || structType.Fields == nil {
		return nil
	}
	docs := make(map[string]string)
	for _, field := range structType.Fields.List {
		if field.Doc == nil {
			continue
		}
		doc := strings.TrimSpace(field.Doc.Text())
		if doc == "" {
			continue
		}
		for _, name := range field.Names {
			docs[name.Name] = doc
		}
	}
	return docs
}

func (o *SemanticModelOwner) recordAddressTaken(model *SemanticModel, pkg *packages.Package, expr ast.Expr) {
	obj := objectForAddress(pkg, expr)
	if obj == nil {
		return
	}
	model.markAddressTaken(obj)
}

func objectForAddress(pkg *packages.Package, expr ast.Expr) types.Object {
	switch typed := expr.(type) {
	case *ast.Ident:
		if obj := pkg.TypesInfo.Uses[typed]; obj != nil {
			return obj
		}
		return pkg.TypesInfo.Defs[typed]
	case *ast.SelectorExpr:
		if selection := pkg.TypesInfo.Selections[typed]; selection != nil {
			return selection.Obj()
		}
		return pkg.TypesInfo.Uses[typed.Sel]
	}
	return nil
}

// recordPackageVarUse adds obj to semFn's package variables when it is one.
func recordPackageVarUse(semFn *semanticFunction, obj types.Object) {
	v, ok := obj.(*types.Var)
	if !ok || v.Pkg() == nil || v.Parent() != v.Pkg().Scope() {
		return
	}
	if semFn.packageVars == nil {
		semFn.packageVars = make(map[*types.Var]bool)
	}
	semFn.packageVars[v] = true
}

func rangeFunctionExprNeedsAwait(
	model *SemanticModel,
	pkg *packages.Package,
	overrideFacts *OverrideFacts,
	expr ast.Expr,
) bool {
	if model == nil || pkg == nil || signatureForType(pkg.TypesInfo.TypeOf(expr)) == nil {
		return false
	}
	if called := calledFunction(pkg, expr); called != nil {
		if semFn := model.semanticFunctionFor(called); semFn != nil && semFn.async {
			return true
		}
		if overrideFacts.IsFunctionAsync(called) {
			return true
		}
	}
	pkgPath := overrideCallPackage(pkg, expr)
	if pkgPath == "" || len(overrideFacts.Metadata(pkgPath).AsyncMethods) == 0 {
		return false
	}
	return overrideFacts.IsMethodAsync(pkgPath, overrideCallMethod(pkg, expr))
}

// callSuspends reports whether a call suspends its caller whatever the
// program: printing, or calling an async override. A call through a function
// value suspends when its class is async (see funcValueShape).
func callSuspends(pkg *packages.Package, overrideFacts *OverrideFacts, fun ast.Expr) bool {
	return callSuspendsWithCalled(pkg, overrideFacts, fun, calledFunction(pkg, fun))
}

func callSuspendsWithCalled(pkg *packages.Package, overrideFacts *OverrideFacts, fun ast.Expr, called *types.Func) bool {
	if isBuiltinPrintCall(pkg, fun) {
		return true
	}
	if pkgPath := overrideCallPackage(pkg, fun); pkgPath != "" && len(overrideFacts.Metadata(pkgPath).AsyncMethods) != 0 {
		if overrideFacts.IsMethodAsync(pkgPath, overrideCallMethod(pkg, fun)) {
			return true
		}
	}
	return overrideFacts.IsFunctionAsync(called)
}

// isBuiltinPrintCall reports whether the call targets the print or println
// builtin. Both lower to awaited runtime helpers, so any function whose body
// contains one renders output asynchronously.
func isBuiltinPrintCall(pkg *packages.Package, fun ast.Expr) bool {
	ident, ok := ast.Unparen(fun).(*ast.Ident)
	if !ok || ident.Name != "print" && ident.Name != "println" {
		return false
	}
	builtin, ok := pkg.TypesInfo.Uses[ident].(*types.Builtin)
	return ok && (builtin.Name() == "print" || builtin.Name() == "println")
}

func overrideCallPackage(pkg *packages.Package, expr ast.Expr) string {
	selector, ok := expr.(*ast.SelectorExpr)
	if !ok {
		return ""
	}
	selection := pkg.TypesInfo.Selections[selector]
	if selection == nil {
		return ""
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return ""
	}
	named := selectedReceiverNamedType(pkg, selector, selection)
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return ""
	}
	return named.Obj().Pkg().Path()
}

func overrideCallMethod(pkg *packages.Package, expr ast.Expr) string {
	selector, ok := expr.(*ast.SelectorExpr)
	if !ok {
		return ""
	}
	selection := pkg.TypesInfo.Selections[selector]
	if selection == nil {
		return ""
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return ""
	}
	named := selectedReceiverNamedType(pkg, selector, selection)
	if named == nil || named.Obj() == nil {
		return ""
	}
	return named.Obj().Name() + "." + method.Name()
}

func selectedReceiverNamedType(pkg *packages.Package, selector *ast.SelectorExpr, selection *types.Selection) *types.Named {
	if named := promotedReceiverNamedType(selection); named != nil {
		return named
	}
	if named := receiverNamedType(selection.Recv()); named != nil {
		return named
	}
	if pkg == nil || selector == nil {
		return nil
	}
	return receiverNamedType(pkg.TypesInfo.TypeOf(selector.X))
}

func promotedReceiverNamedType(selection *types.Selection) *types.Named {
	index := selection.Index()
	if len(index) <= 1 {
		return nil
	}
	typ := selection.Recv()
	for _, idx := range index[:len(index)-1] {
		for {
			if pointer, ok := types.Unalias(typ).(*types.Pointer); ok {
				typ = pointer.Elem()
				continue
			}
			break
		}
		switch underlying := types.Unalias(typ).Underlying().(type) {
		case *types.Struct:
			if idx < 0 || idx >= underlying.NumFields() {
				return nil
			}
			typ = underlying.Field(idx).Type()
		default:
			return receiverNamedType(typ)
		}
	}
	return receiverNamedType(typ)
}

func overrideFunctionCallPackage(pkg *packages.Package, expr ast.Expr) string {
	fn := calledFunction(pkg, expr)
	if fn == nil || fn.Pkg() == nil {
		return ""
	}
	return fn.Pkg().Path()
}

func overrideFunctionCallName(pkg *packages.Package, expr ast.Expr) string {
	fn := calledFunction(pkg, expr)
	if fn == nil {
		return ""
	}
	return fn.Name()
}

func (model *SemanticModel) semanticFunctionFor(fn *types.Func) *semanticFunction {
	if model == nil || fn == nil {
		return nil
	}
	if semFn := model.semanticFunction(fn); semFn != nil {
		return semFn
	}
	if semFn := model.valueNodes[fn]; semFn != nil {
		return semFn
	}
	// functions is fully populated while the model is built and stays read-only
	// afterwards, so anything resolved from here on lands in an overlay that
	// packages lowered concurrently can share. The result is derived only from
	// fn, so whichever goroutine stores it first stores the same answer.
	if semFn, ok := model.functionAliases[fn]; ok {
		return semFn
	}
	if model.frozen {
		if semFn, ok := model.lateMemo.loadAlias(fn); ok {
			return semFn
		}
	}
	var resolved *semanticFunction
	if origin := fn.Origin(); origin != nil {
		resolved = model.semanticFunction(origin)
	}
	if resolved == nil {
		if fullName := model.functionFullName(fn); fullName != "" {
			resolved = model.functionsByFullName[fullName]
		}
	}
	if resolved == nil {
		// A miss stays uncached: a function that is not indexed yet may be
		// added later, and a later lookup has to find it.
		return nil
	}
	model.recordFunctionAlias(fn, resolved)
	return resolved
}

func calledFunction(pkg *packages.Package, expr ast.Expr) *types.Func {
	for {
		switch typed := expr.(type) {
		case *ast.IndexExpr:
			expr = typed.X
		case *ast.IndexListExpr:
			expr = typed.X
		default:
			goto unwrapped
		}
	}
unwrapped:
	switch typed := expr.(type) {
	case *ast.Ident:
		fn, _ := pkg.TypesInfo.Uses[typed].(*types.Func)
		return fn
	case *ast.SelectorExpr:
		if selection := pkg.TypesInfo.Selections[typed]; selection != nil {
			fn, _ := selection.Obj().(*types.Func)
			return fn
		}
		fn, _ := pkg.TypesInfo.Uses[typed.Sel].(*types.Func)
		return fn
	}
	return nil
}

func functionOriginOrSelf(fn *types.Func) *types.Func {
	if fn == nil {
		return nil
	}
	if origin := fn.Origin(); origin != nil {
		return origin
	}
	return fn
}

// callUsesFunctionValue reports whether a call's callee is a function value
// computed at run time, whose body the analysis cannot see.
func callUsesFunctionValue(pkg *packages.Package, expr ast.Expr) bool {
	if signatureForType(pkg.TypesInfo.TypeOf(expr)) == nil {
		return false
	}
	switch typed := ast.Unparen(expr).(type) {
	case *ast.CallExpr:
		return true
	case *ast.StarExpr:
		return true
	case *ast.TypeAssertExpr:
		return true
	case *ast.SelectorExpr:
		selection := pkg.TypesInfo.Selections[typed]
		if selection != nil {
			return selection.Kind() == types.FieldVal && signatureForType(selection.Type()) != nil
		}
		obj, _ := pkg.TypesInfo.Uses[typed.Sel].(*types.Var)
		return obj != nil && signatureForType(obj.Type()) != nil
	case *ast.IndexExpr:
		if signatureForType(pkg.TypesInfo.TypeOf(typed.X)) != nil {
			return false
		}
		return true
	case *ast.IndexListExpr:
		if signatureForType(pkg.TypesInfo.TypeOf(typed.X)) != nil {
			return false
		}
		return true
	default:
		return false
	}
}

// callUsesFunctionIdentifier reports whether a call's callee is a variable of
// function type.
func callUsesFunctionIdentifier(pkg *packages.Package, expr ast.Expr) bool {
	if signatureForType(pkg.TypesInfo.TypeOf(expr)) == nil {
		return false
	}
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok {
		return false
	}
	obj := pkg.TypesInfo.Uses[ident]
	if obj == nil {
		obj = pkg.TypesInfo.Defs[ident]
	}
	_, ok = obj.(*types.Var)
	return ok
}

// exprMayNeedAwait reports whether calling the function expr names may
// suspend: a declared function or a function literal.
func exprMayNeedAwait(model *SemanticModel, pkg *packages.Package, expr ast.Expr) bool {
	if called := calledFunction(pkg, expr); called != nil {
		return model.functionAsync(called)
	}
	lit, ok := expr.(*ast.FuncLit)
	return ok && model.funcLitAsync(lit.Pos())
}

func receiverNamedType(typ types.Type) *types.Named {
	for {
		pointer, ok := typ.(*types.Pointer)
		if !ok {
			break
		}
		typ = pointer.Elem()
	}
	named, _ := types.Unalias(typ).(*types.Named)
	return named
}

// semanticFunctionCallers indexes the nodes that call each function: a
// declared function, literal or initializer node calls the functions it
// names, the classes of the values it calls through, and the initializers of
// the lazily initialized variables it reads.
func (m *SemanticModel) computeFunctionCallers() {
	// Index the initializer of each lazily initialized variable.
	initKeys := make(map[types.Object]*types.Func)
	for _, semPkg := range m.packages {
		for obj, node := range semPkg.lazyInits {
			initKeys[obj] = node.function
		}
	}

	// Every node records its calls.
	callers := make(map[*types.Func][]*semanticFunction)
	addCalls := func(semFn *semanticFunction) {
		for called := range semFn.calls {
			if called = functionOriginOrSelf(called); called != nil {
				callers[called] = append(callers[called], semFn)
			}
		}
		for shape := range semFn.valueCalls {
			class := m.funcValueClasses[shape]
			callers[class] = append(callers[class], semFn)
		}
		for v := range semFn.packageVars {
			if key := initKeys[v]; key != nil {
				callers[key] = append(callers[key], semFn)
			}
		}
		for mutex := range semFn.locks {
			if node := m.mutexNode(mutex); node != nil {
				callers[node.function] = append(callers[node.function], semFn)
			}
		}
	}
	for _, semFn := range m.functions {
		addCalls(semFn)
	}
	for _, node := range m.valueNodes {
		addCalls(node)
	}
	m.functionCallers = callers
}

// markFunctionAsync marks fn async and reports whether it was synchronous.
func markFunctionAsync(fn *semanticFunction) bool {
	if fn == nil || fn.async {
		return false
	}
	fn.async = true
	return true
}

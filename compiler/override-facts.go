package compiler

import (
	"context"
	"errors"
	"go/ast"
	"go/parser"
	"go/token"
	"go/types"
	"io"
	"io/fs"
	"maps"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
	"sync"

	jsoniter "github.com/aperturerobotics/json-iterator-lite"
	gs "github.com/s4wave/goscript"
)

var (
	overrideBehaviorTestIdentifierPattern      = regexp.MustCompile(`\b[A-Za-z_$][A-Za-z0-9_$]*\b`)
	overrideBehaviorTestNamedImportPattern     = regexp.MustCompile(`(?s)import\s+(type\s+)?\{([^}]*)\}\s+from\s+['"]\.[^'"]*['"]`)
	overrideBehaviorTestNamespaceImportPattern = regexp.MustCompile(`import\s+\*\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from\s+['"]\.[^'"]*['"]`)
)

// OverrideFacts is the immutable compiler-visible view of GoScript overrides.
// Its accessors share the maps, slices and sources of the facts, which callers
// must not change. A nil OverrideFacts has no packages.
type OverrideFacts struct {
	packages map[string]*overridePackageFacts
}

type overridePackageFacts struct {
	metadata            OverrideMetadata
	parity              overrideParityLedger
	behaviorTestSymbols func() (map[string]bool, error)
	copyPackage         overrideCopyPackage
	dependencies        []string
}

// noOverridePackage holds the empty facts of a package without an override.
var noOverridePackage = &overridePackageFacts{}

type overridePackageRoot struct {
	pkgPath  string
	fsys     fs.FS
	dir      string
	embedded bool
}

// HasPackage returns true when pkgPath has a GoScript override package.
func (f *OverrideFacts) HasPackage(pkgPath string) bool {
	return f.pkg(pkgPath) != noOverridePackage
}

// pkg returns the facts of the override package pkgPath, which are empty when
// it has no override.
func (f *OverrideFacts) pkg(pkgPath string) *overridePackageFacts {
	if f != nil {
		if pkg := f.packages[pkgPath]; pkg != nil {
			return pkg
		}
	}
	return noOverridePackage
}

// withoutPackages returns the facts without the overrides of pkgPaths, for a
// program that compiles those packages from their Go source.
func (f *OverrideFacts) withoutPackages(pkgPaths []string) *OverrideFacts {
	if f == nil || len(pkgPaths) == 0 {
		return f
	}
	packages := maps.Clone(f.packages)
	for _, pkgPath := range pkgPaths {
		delete(packages, pkgPath)
	}
	return &OverrideFacts{packages: packages}
}

// Metadata returns compiler-visible override metadata for a package path.
func (f *OverrideFacts) Metadata(pkgPath string) *OverrideMetadata {
	return &f.pkg(pkgPath).metadata
}

// functionMetadata returns the override metadata of the package that declares
// fn, a package-level function, and empty metadata for any other function.
func (f *OverrideFacts) functionMetadata(fn *types.Func) *OverrideMetadata {
	if fn.Pkg() == nil || fn.Signature().Recv() != nil {
		return &noOverridePackage.metadata
	}
	return f.Metadata(fn.Pkg().Path())
}

func (f *OverrideFacts) parityLedger(pkgPath string) overrideParityLedger {
	return f.pkg(pkgPath).parity
}

// behaviorTestSymbols returns the symbols the package's behavior tests
// exercise, or nil when its tests are unavailable. Only the parity check needs
// them, so the first call for a package reads its tests.
func (f *OverrideFacts) behaviorTestSymbols(pkgPath string) (map[string]bool, error) {
	if symbols := f.pkg(pkgPath).behaviorTestSymbols; symbols != nil {
		return symbols()
	}
	return nil, nil
}

// IsMethodAsync returns true when override metadata marks a method async.
func (f *OverrideFacts) IsMethodAsync(pkgPath, method string) bool {
	return f.Metadata(pkgPath).AsyncMethods[method]
}

// AwaitsCallback returns true when override metadata names param of the
// package-level function or Type.Method callee as a callback the runtime awaits.
func (f *OverrideFacts) AwaitsCallback(pkgPath, callee, param string) bool {
	return slices.Contains(f.Metadata(pkgPath).AsyncCallbacks[callee], param)
}

// IsFunctionCallbackAsync returns true when override metadata marks a
// package-level function async exactly when one of its function arguments is.
func (f *OverrideFacts) IsFunctionCallbackAsync(pkgPath, function string) bool {
	return f.Metadata(pkgPath).CallbackAsyncFunctions[function]
}

// IsTransientPointerFunction returns true when override metadata marks a
// package-level function as only reading and writing through its pointer
// parameters during the call.
func (f *OverrideFacts) IsTransientPointerFunction(pkgPath, function string) bool {
	return f.Metadata(pkgPath).TransientPointerFunctions[function]
}

// AsyncWhenMethods returns the method names whose async implementations make
// the package-level function or Type.Method async, per override metadata.
func (f *OverrideFacts) AsyncWhenMethods(pkgPath, function string) []string {
	return f.Metadata(pkgPath).AsyncWhenMethods[function]
}

// IsFuncValueMaker returns true when override metadata names the function
// or Type.Method key as one that makes function values of any type.
func (f *OverrideFacts) IsFuncValueMaker(pkgPath, name string) bool {
	return f.Metadata(pkgPath).FuncValueMakers[name]
}

// IsSyncInterface returns true when override metadata declares that no
// override value of the package's interface name suspends, except in the
// methods of named override types that metadata marks async.
func (f *OverrideFacts) IsSyncInterface(pkgPath, name string) bool {
	return f.Metadata(pkgPath).SyncInterfaces[name]
}

// AsyncWhenFieldShapes returns the shapes of the func-typed receiver fields
// that override metadata says fn, an override method, calls, and reports
// whether metadata lists fn.
func (f *OverrideFacts) AsyncWhenFieldShapes(fn *types.Func) ([]string, bool) {
	// Only a listed method of a struct type qualifies.
	if fn == nil || fn.Pkg() == nil {
		return nil, false
	}
	pkgPath, name, ok := overrideMetadataName(fn)
	fields := f.Metadata(pkgPath).AsyncWhenFields[name]
	if !ok || len(fields) == 0 {
		return nil, false
	}
	structType, _ := receiverNamedType(fn.Type().(*types.Signature).Recv().Type()).Underlying().(*types.Struct)
	if structType == nil {
		return nil, false
	}

	// Each listed field has a shape.
	var shapes []string
	for field := range structType.Fields() {
		if slices.Contains(fields, field.Name()) {
			shapes = append(shapes, funcValueShape(field.Type()))
		}
	}
	return shapes, true
}

// IsAsyncWhenOperands returns true when override metadata names fn as an
// asyncWhenMethods function that calls those methods only on its operands.
func (f *OverrideFacts) IsAsyncWhenOperands(fn *types.Func) bool {
	return fn != nil && fn.Pkg() != nil && f.Metadata(fn.Pkg().Path()).AsyncWhenOperands[fn.Name()]
}

// MakesSuspendingValues returns true when override metadata names fn, a
// package-level function, as one whose function values suspend.
func (f *OverrideFacts) MakesSuspendingValues(fn *types.Func) bool {
	return fn != nil && f.functionMetadata(fn).SuspendingValues[fn.Name()]
}

// TakesTypeArgs returns true when override metadata names fn, a
// package-level generic function, as one that takes its type arguments.
func (f *OverrideFacts) TakesTypeArgs(fn *types.Func) bool {
	return fn != nil && f.functionMetadata(fn).TypeArgFunctions[fn.Name()]
}

// TakesCallSite reports whether override metadata says that the
// package-level function fn takes the call site of each direct call.
func (f *OverrideFacts) TakesCallSite(fn *types.Func) bool {
	return fn != nil && f.functionMetadata(fn).CallSiteFunctions[fn.Name()]
}

// TakesSliceBounds reports whether override metadata says that fn, a function
// or a method of a concrete type, takes the bounds of its first argument.
func (f *OverrideFacts) TakesSliceBounds(fn *types.Func) bool {
	if fn == nil || fn.Pkg() == nil {
		return false
	}
	pkgPath, name, ok := overrideMetadataName(fn)
	return ok && f.Metadata(pkgPath).SliceBoundsFunctions[name]
}

// IsFunctionAsync returns true when override metadata marks fn, a
// package-level function, async. It returns false for a method, which may share
// its name with a function: http.Get is async and http.Header.Get is not.
func (f *OverrideFacts) IsFunctionAsync(fn *types.Func) bool {
	return fn != nil && f.functionMetadata(fn).AsyncFunctions[fn.Name()]
}

// copyPackage returns the TypeScript sources of the override package pkgPath
// and the override packages it depends on.
func (f *OverrideFacts) copyPackage(pkgPath string) (overrideCopyPackage, []string, bool) {
	pkg := f.pkg(pkgPath)
	return pkg.copyPackage, pkg.dependencies, pkg != noOverridePackage
}

// overrideImportRoot returns the override package that provides importPath,
// the longest package path prefix of the import with an override.
func overrideImportRoot(roots map[string]overridePackageRoot, importPath string) (string, bool) {
	// Reduce the TypeScript import specifier to a package-style path.
	importPath = strings.TrimPrefix(importPath, "@goscript/")
	importPath = strings.TrimSuffix(importPath, ".js")
	importPath = strings.TrimSuffix(importPath, ".ts")
	importPath = strings.TrimSuffix(importPath, "/index")

	// Match the longest prefix that names an override package.
	for {
		if _, ok := roots[importPath]; ok {
			return importPath, true
		}
		slash := strings.LastIndexByte(importPath, '/')
		if slash < 0 {
			return "", false
		}
		importPath = importPath[:slash]
	}
}

// buildOverrideFacts reads every override package under overrideDirs and the
// embedded gs tree. A package in overrideDirs replaces the embedded one.
func buildOverrideFacts(ctx context.Context, overrideDirs []string) (*OverrideFacts, []Diagnostic) {
	// Discover the package roots and visit them in a stable order.
	roots, diagnostics := discoverOverridePackageRoots(overrideDirs)
	if diagnosticsHaveErrors(diagnostics) {
		return nil, diagnostics
	}
	paths := slices.Sorted(maps.Keys(roots))

	// Index the golden tests, once and only when the compiler runs in its
	// source tree and a parity check asks for a package's behavior tests.
	sourceDir, inSource := findGoscriptSourceDir()
	goldenBehaviorTests := sync.OnceValue(func() map[string]map[string]bool {
		if !inSource {
			return nil
		}
		return loadGoldenBehaviorTests(filepath.Join(sourceDir, "tests", "tests"))
	})

	// Build each package's facts, stopping when the context ends.
	facts := &OverrideFacts{packages: make(map[string]*overridePackageFacts, len(paths))}
	for _, pkgPath := range paths {
		if err := ctx.Err(); err != nil {
			return facts, []Diagnostic{contextCanceledDiagnostic(err)}
		}

		// Read the package's metadata, parity ledger, and sources.
		metadata, err := loadOverrideMetadata(roots[pkgPath])
		if err != nil {
			diagnostics = append(diagnostics, overrideError("read override metadata", pkgPath, err))
			continue
		}
		parity, err := loadOverrideParityLedger(roots[pkgPath])
		if err != nil {
			diagnostics = append(diagnostics, overrideError("read override parity ledger", pkgPath, err))
			continue
		}
		copyPackage, dependencies, packageDiagnostics := loadOverrideCopyPackage(roots[pkgPath], roots, metadata)
		diagnostics = append(diagnostics, packageDiagnostics...)
		if diagnosticsHaveErrors(packageDiagnostics) {
			continue
		}

		// The embedded gs tree ships without its tests, so its packages read
		// them from the goscript source tree and go unchecked outside it.
		var behaviorTests func() (map[string]bool, error)
		if root := roots[pkgPath]; !root.embedded || inSource {
			if root.embedded {
				root.fsys = os.DirFS(sourceDir)
			}
			behaviorTests = sync.OnceValues(func() (map[string]bool, error) {
				symbols, err := loadOverrideBehaviorTests(root, roots)
				if err != nil {
					return nil, err
				}
				maps.Copy(symbols, goldenBehaviorTests()[pkgPath])
				return symbols, nil
			})
		}

		// Record the package's facts.
		facts.packages[pkgPath] = &overridePackageFacts{
			metadata:            metadata,
			parity:              parity,
			behaviorTestSymbols: behaviorTests,
			copyPackage:         copyPackage,
			dependencies:        dependencies,
		}
	}
	return facts, diagnostics
}

// discoverOverridePackageRoots finds the override packages in overrideDirs and
// the embedded gs tree, keyed by Go package path.
func discoverOverridePackageRoots(overrideDirs []string) (map[string]overridePackageRoot, []Diagnostic) {
	// Discover the packages in each override directory.
	roots := make(map[string]overridePackageRoot)
	var diagnostics []Diagnostic
	for _, dir := range overrideDirs {
		dir = strings.TrimSpace(dir)
		if dir == "" {
			continue
		}
		abs, err := filepath.Abs(dir)
		if err != nil {
			diagnostics = append(diagnostics, overrideError("resolve override directory", dir, err))
			continue
		}
		if err := discoverOverridePackageRootsInFS(roots, os.DirFS(abs), ".", false); err != nil {
			diagnostics = append(diagnostics, overrideError("discover override packages", abs, err))
		}
	}

	// Fill the remaining package paths from the embedded gs tree.
	if err := discoverOverridePackageRootsInFS(roots, gs.GsOverrides, "gs", true); err != nil {
		diagnostics = append(diagnostics, overrideError("discover override packages", "embedded gs", err))
	}
	return roots, diagnostics
}

// discoverOverridePackageRootsInFS adds a root for each directory under rootDir
// in fsys that holds an index.ts. An embedded root never replaces one already
// found.
func discoverOverridePackageRootsInFS(
	roots map[string]overridePackageRoot,
	fsys fs.FS,
	rootDir string,
	embedded bool,
) error {
	return fs.WalkDir(fsys, rootDir, func(filePath string, entry fs.DirEntry, err error) error {
		// Visit only package entry files.
		if err != nil {
			return err
		}
		if entry.IsDir() || path.Base(filePath) != "index.ts" {
			return nil
		}

		// Name the package by its directory below rootDir.
		dir := path.Dir(filePath)
		pkgPath := strings.TrimPrefix(dir, rootDir+"/")
		if pkgPath == "." {
			return nil
		}
		if _, exists := roots[pkgPath]; !exists || !embedded {
			roots[pkgPath] = overridePackageRoot{
				pkgPath:  pkgPath,
				fsys:     fsys,
				dir:      dir,
				embedded: embedded,
			}
		}
		return nil
	})
}

// packagePath returns the Go package path of filePath, a path in the root's
// directory tree.
func (root overridePackageRoot) packagePath(filePath string) string {
	return path.Join(root.pkgPath, strings.TrimPrefix(filePath, root.dir))
}

// ownsDir reports whether dir belongs to the root's package rather than to a
// nested override package.
func (root overridePackageRoot) ownsDir(dir string, roots map[string]overridePackageRoot) bool {
	nestedPkg := root.packagePath(dir)
	_, nested := roots[nestedPkg]
	return nestedPkg == root.pkgPath || !nested
}

// loadOverrideMetadata reads the root's meta.json, which is optional.
func loadOverrideMetadata(root overridePackageRoot) (OverrideMetadata, error) {
	// Read the file, treating a missing one as empty metadata.
	var metadata OverrideMetadata
	data, err := fs.ReadFile(root.fsys, path.Join(root.dir, "meta.json"))
	if err != nil {
		if errors.Is(err, fs.ErrNotExist) {
			return metadata, nil
		}
		return OverrideMetadata{}, err
	}

	// Decode the known fields and skip the rest.
	iter := jsoniter.ParseBytes(data)
	for field := iter.ReadObject(); field != ""; field = iter.ReadObject() {
		switch field {
		case "dependencies":
			metadata.Dependencies = readNames(iter)
		case "nativeDependencies":
			metadata.NativeDependencies = readNames(iter)
		case "sourceWhenImported":
			metadata.SourceWhenImported = readNames(iter)
		case "asyncMethods":
			metadata.AsyncMethods = readNameFlags(iter)
		case "asyncFunctions":
			metadata.AsyncFunctions = readNameFlags(iter)
		case "callbackAsyncFunctions":
			metadata.CallbackAsyncFunctions = readNameFlags(iter)
		case "asyncCallbacks":
			metadata.AsyncCallbacks = readNameLists(iter)
		case "funcValueMakers":
			metadata.FuncValueMakers = readNameFlags(iter)
		case "syncInterfaces":
			metadata.SyncInterfaces = readNameFlags(iter)
		case "asyncWhenOperands":
			metadata.AsyncWhenOperands = readNameFlags(iter)
		case "asyncWhenFields":
			metadata.AsyncWhenFields = readNameLists(iter)
		case "transientPointerFunctions":
			metadata.TransientPointerFunctions = make(map[string]bool)
			for _, function := range readNames(iter) {
				metadata.TransientPointerFunctions[function] = true
			}
		case "suspendingValues":
			metadata.SuspendingValues = readNameFlags(iter)
		case "typeArgFunctions":
			metadata.TypeArgFunctions = readNameFlags(iter)
		case "callSiteFunctions":
			metadata.CallSiteFunctions = readNameFlags(iter)
		case "sliceBoundsFunctions":
			metadata.SliceBoundsFunctions = readNameFlags(iter)
		case "asyncWhenMethods":
			metadata.AsyncWhenMethods = readNameLists(iter)
		default:
			iter.Skip()
		}
	}
	if iter.Error != nil && !errors.Is(iter.Error, io.EOF) {
		return OverrideMetadata{}, iter.Error
	}
	return metadata, nil
}

// readNames reads a JSON array of names.
func readNames(iter *jsoniter.Iterator) []string {
	var names []string
	for iter.ReadArray() {
		names = append(names, iter.ReadString())
	}
	return names
}

// readNameFlags reads a JSON object of booleans.
func readNameFlags(iter *jsoniter.Iterator) map[string]bool {
	flags := make(map[string]bool)
	for name := iter.ReadObject(); name != ""; name = iter.ReadObject() {
		flags[name] = iter.ReadBool()
	}
	return flags
}

// readNameLists reads a JSON object of name arrays.
func readNameLists(iter *jsoniter.Iterator) map[string][]string {
	lists := make(map[string][]string)
	for name := iter.ReadObject(); name != ""; name = iter.ReadObject() {
		lists[name] = readNames(iter)
	}
	return lists
}

// loadOverrideCopyPackage reads the root's TypeScript sources and the override
// packages they and the metadata depend on.
func loadOverrideCopyPackage(
	root overridePackageRoot,
	roots map[string]overridePackageRoot,
	metadata OverrideMetadata,
) (overrideCopyPackage, []string, []Diagnostic) {
	// Require the package to be a discovered root.
	pkgPath := root.pkgPath
	if _, ok := roots[pkgPath]; !ok {
		return overrideCopyPackage{}, nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/overrides:missing-package",
			Message:  "override package does not exist",
			Detail:   pkgPath,
		}}
	}

	// Seed the dependencies the metadata declares.
	copyPackage := overrideCopyPackage{path: pkgPath}
	dependencySet := make(map[string]bool)
	for _, dependency := range metadata.Dependencies {
		dependency = strings.TrimSpace(dependency)
		if dependency != "" && dependency != pkgPath {
			dependencySet[dependency] = true
		}
	}

	// Copy each source outside nested packages and add the packages it imports.
	err := fs.WalkDir(root.fsys, root.dir, func(filePath string, entry fs.DirEntry, walkErr error) error {
		// Skip directories that belong to nested packages.
		if walkErr != nil {
			return walkErr
		}
		if entry.IsDir() {
			if !root.ownsDir(filePath, roots) {
				return fs.SkipDir
			}
			return nil
		}
		if !isOverrideSourceFile(filePath) {
			return nil
		}

		// Copy the source under its package path and collect its imports.
		data, readErr := fs.ReadFile(root.fsys, filePath)
		if readErr != nil {
			return readErr
		}
		copyPackage.files = append(copyPackage.files, overrideCopyFile{
			path: root.packagePath(filePath),
			data: data,
		})
		for _, imported := range scanOverrideImports(data) {
			dependency, ok := overrideImportRoot(roots, imported)
			if ok && dependency != "builtin" && dependency != pkgPath {
				dependencySet[dependency] = true
			}
		}
		return nil
	})
	if err != nil {
		return overrideCopyPackage{}, nil, []Diagnostic{overrideError("read override package", pkgPath, err)}
	}

	// Reject a package with no sources and order the ones it has.
	if len(copyPackage.files) == 0 {
		return overrideCopyPackage{}, nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/overrides:empty-package",
			Message:  "override package does not contain TypeScript source files",
			Detail:   pkgPath,
		}}
	}
	slices.SortFunc(copyPackage.files, func(a, b overrideCopyFile) int {
		return strings.Compare(a.path, b.path)
	})
	return copyPackage, slices.Sorted(maps.Keys(dependencySet)), nil
}

// loadOverrideBehaviorTests returns the package symbols that the root's
// .test.ts files exercise, excluding nested packages.
func loadOverrideBehaviorTests(
	root overridePackageRoot,
	roots map[string]overridePackageRoot,
) (map[string]bool, error) {
	symbols := make(map[string]bool)
	err := fs.WalkDir(root.fsys, root.dir, func(filePath string, entry fs.DirEntry, walkErr error) error {
		// Skip directories that belong to nested packages.
		if walkErr != nil {
			return walkErr
		}
		if entry.IsDir() {
			if !root.ownsDir(filePath, roots) {
				return fs.SkipDir
			}
			return nil
		}
		if !strings.HasSuffix(filePath, ".test.ts") {
			return nil
		}

		// Add the symbols this test file exercises.
		data, readErr := fs.ReadFile(root.fsys, filePath)
		if readErr != nil {
			return readErr
		}
		maps.Copy(symbols, scanOverrideBehaviorTestSymbols(string(data)))
		return nil
	})
	if err != nil {
		return nil, err
	}
	return symbols, nil
}

// scanOverrideBehaviorTestSymbols returns the imported symbols a test file's
// code uses, by named import or by namespace selector.
func scanOverrideBehaviorTestSymbols(data string) map[string]bool {
	// Collect the identifiers in the code outside imports, comments, and strings.
	body := stripTypeScriptCommentsAndStrings(typeScriptBodyWithoutImports(data))
	bodyIdentifiers := make(map[string]bool)
	for _, match := range overrideBehaviorTestIdentifierPattern.FindAllString(body, -1) {
		bodyIdentifiers[match] = true
	}

	// Keep each value named import the code uses.
	symbols := make(map[string]bool)
	for _, match := range overrideBehaviorTestNamedImportPattern.FindAllStringSubmatch(data, -1) {
		if match[1] != "" {
			continue
		}
		for _, namedImport := range parseNamedTypeScriptExports(match[2], false) {
			if bodyIdentifiers[namedImport.target] {
				symbols[namedImport.source] = true
			}
		}
	}

	// Keep each member the code selects from a namespace import.
	for _, match := range overrideBehaviorTestNamespaceImportPattern.FindAllStringSubmatch(data, -1) {
		namespaceSelectorPattern := regexp.MustCompile(`\b` + regexp.QuoteMeta(match[1]) + `\.([A-Za-z_$][A-Za-z0-9_$]*)\b`)
		for _, selector := range namespaceSelectorPattern.FindAllStringSubmatch(body, -1) {
			symbols[selector[1]] = true
		}
	}
	return symbols
}

// typeScriptBodyWithoutImports blanks the import statements in data, keeping
// its line structure.
func typeScriptBodyWithoutImports(data string) string {
	var body strings.Builder
	inImport := false
	for line := range strings.SplitAfterSeq(data, "\n") {
		trimmed := strings.TrimSpace(line)
		if !inImport && strings.HasPrefix(trimmed, "import ") {
			if !strings.Contains(trimmed, " from ") &&
				!strings.HasPrefix(trimmed, `import "`) &&
				!strings.HasPrefix(trimmed, `import '`) {
				inImport = true
			}
			body.WriteByte('\n')
			continue
		}
		if inImport {
			if strings.Contains(trimmed, " from ") {
				inImport = false
			}
			body.WriteByte('\n')
			continue
		}
		body.WriteString(line)
	}
	return body.String()
}

// stripTypeScriptCommentsAndStrings blanks the comments and string literals in
// data, keeping its line structure.
func stripTypeScriptCommentsAndStrings(data string) string {
	// Track the lexical mode of the current byte.
	var body strings.Builder
	const (
		modeCode = iota
		modeLineComment
		modeBlockComment
		modeSingleString
		modeDoubleString
		modeTemplateString
	)
	mode := modeCode
	escaped := false
	for i := 0; i < len(data); i++ {
		ch := data[i]
		next := byte(0)
		if i+1 < len(data) {
			next = data[i+1]
		}
		switch mode {
		case modeCode:
			switch {
			case ch == '/' && next == '/':
				body.WriteByte(' ')
				body.WriteByte(' ')
				i++
				mode = modeLineComment
			case ch == '/' && next == '*':
				body.WriteByte(' ')
				body.WriteByte(' ')
				i++
				mode = modeBlockComment
			case ch == '\'':
				body.WriteByte(' ')
				mode = modeSingleString
			case ch == '"':
				body.WriteByte(' ')
				mode = modeDoubleString
			case ch == '`':
				body.WriteByte(' ')
				mode = modeTemplateString
			default:
				body.WriteByte(ch)
			}
		case modeLineComment:
			if ch == '\n' {
				body.WriteByte(ch)
				mode = modeCode
				continue
			}
			body.WriteByte(' ')
		case modeBlockComment:
			if ch == '*' && next == '/' {
				body.WriteByte(' ')
				body.WriteByte(' ')
				i++
				mode = modeCode
				continue
			}
			if ch == '\n' {
				body.WriteByte(ch)
				continue
			}
			body.WriteByte(' ')
		case modeSingleString, modeDoubleString, modeTemplateString:
			quote := byte('\'')
			if mode == modeDoubleString {
				quote = '"'
			}
			if mode == modeTemplateString {
				quote = '`'
			}
			if ch == '\n' {
				body.WriteByte(ch)
				escaped = false
				if mode != modeTemplateString {
					mode = modeCode
				}
				continue
			}
			body.WriteByte(' ')
			if escaped {
				escaped = false
				continue
			}
			if ch == '\\' {
				escaped = true
				continue
			}
			if ch == quote {
				mode = modeCode
			}
		}
	}
	return body.String()
}

// loadGoldenBehaviorTests returns, per imported package path, the symbols the
// golden test programs under testsDir use. Unreadable programs are skipped.
func loadGoldenBehaviorTests(testsDir string) map[string]map[string]bool {
	result := make(map[string]map[string]bool)
	_ = filepath.WalkDir(testsDir, func(filePath string, entry fs.DirEntry, err error) error {
		// Parse each Go source, skipping what cannot be read.
		if err != nil || entry.IsDir() || filepath.Ext(filePath) != ".go" {
			return nil
		}
		file, parseErr := parser.ParseFile(token.NewFileSet(), filePath, nil, parser.SkipObjectResolution)
		if parseErr != nil {
			return nil
		}

		// Map each import's local name to its package path.
		importAliases := make(map[string]string)
		dotImports := make(map[string]bool)
		for _, spec := range file.Imports {
			if spec.Path == nil {
				continue
			}
			pkgPath := strings.Trim(spec.Path.Value, `"`)
			if spec.Name != nil {
				switch spec.Name.Name {
				case ".":
					dotImports[pkgPath] = true
				case "_":
				default:
					importAliases[spec.Name.Name] = pkgPath
				}
				continue
			}
			importAliases[path.Base(pkgPath)] = pkgPath
		}
		if len(importAliases) == 0 && len(dotImports) == 0 {
			return nil
		}

		// Record each package-qualified selector and dot-imported identifier.
		ast.Inspect(file, func(node ast.Node) bool {
			switch expr := node.(type) {
			case *ast.SelectorExpr:
				ident, ok := expr.X.(*ast.Ident)
				if !ok {
					return true
				}
				pkgPath, ok := importAliases[ident.Name]
				if !ok {
					return true
				}
				addBehaviorTestSymbol(result, pkgPath, expr.Sel.Name)
			case *ast.Ident:
				for pkgPath := range dotImports {
					addBehaviorTestSymbol(result, pkgPath, expr.Name)
				}
			}
			return true
		})
		return nil
	})
	return result
}

// findGoscriptSourceDir returns the goscript source tree enclosing the
// working directory, which holds the gs tests and golden tests.
func findGoscriptSourceDir() (string, bool) {
	wd, err := os.Getwd()
	if err != nil {
		return "", false
	}
	for {
		_, gsErr := os.Stat(filepath.Join(wd, "gs", "builtin", "index.ts"))
		info, testsErr := os.Stat(filepath.Join(wd, "tests", "tests"))
		if gsErr == nil && testsErr == nil && info.IsDir() {
			return wd, true
		}
		parent := filepath.Dir(wd)
		if parent == wd {
			return "", false
		}
		wd = parent
	}
}

func addBehaviorTestSymbol(index map[string]map[string]bool, pkgPath, symbol string) {
	if pkgPath == "" || symbol == "" {
		return
	}
	if index[pkgPath] == nil {
		index[pkgPath] = make(map[string]bool)
	}
	index[pkgPath][symbol] = true
}

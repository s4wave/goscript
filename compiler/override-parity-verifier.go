package compiler

import (
	"context"
	"go/ast"
	"go/types"
	goversion "go/version"
	"path"
	"regexp"
	"slices"
	"strings"

	"github.com/pkg/errors"
)

var (
	overrideExportDeclarationPattern = regexp.MustCompile(`(?m)^\s*export\s+(?:async\s+)?(const|let|var|function|class|interface|type|enum)\s+([A-Za-z_$][A-Za-z0-9_$]*)`)
	overrideLocalDeclarationPattern  = regexp.MustCompile(`(?m)^\s*(?:export\s+)?(?:async\s+)?(const|let|var|function|class|interface|type|enum)\s+([A-Za-z_$][A-Za-z0-9_$]*)`)
	overrideImportNamedPattern       = regexp.MustCompile(`(?s)import\s+(type\s+)?\{([^}]*)\}\s+from\s+['"][^'"]+['"]`)
	overrideExportNamedPattern       = regexp.MustCompile(`(?s)export\s+(type\s+)?\{([^}]*)\}\s*(?:from\s+['"]([^'"]+)['"])?`)
	overrideExportAllPattern         = regexp.MustCompile(`(?m)^\s*export\s+\*\s+from\s+['"]([^'"]+)['"]`)
)

type goPackageExport struct {
	name          string
	requiresValue bool
}

type typeScriptExport struct {
	value bool
	typ   bool
}

type namedTypeScriptExport struct {
	source   string
	target   string
	typeOnly bool
}

// OverrideParityVerifier owns compiler-side parity checks for ledgered overrides.
type OverrideParityVerifier struct{}

// NewOverrideParityVerifier creates the override parity verifier.
func NewOverrideParityVerifier() *OverrideParityVerifier {
	return &OverrideParityVerifier{}
}

// Verify checks ledgered override packages against JS/WASM Go exports and
// effective TypeScript package exports.
func (v *OverrideParityVerifier) Verify(
	ctx context.Context,
	graph *PackageGraph,
	facts *OverrideFacts,
) []Diagnostic {
	// Stop on a finished context or missing inputs.
	if err := ctx.Err(); err != nil {
		return []Diagnostic{contextCanceledDiagnostic(err)}
	}
	if graph == nil || facts == nil {
		return nil
	}

	// Check each ledgered override package, each on its own, then the blocked
	// symbols that ordinary packages use.
	results := make([][]Diagnostic, len(graph.Nodes))
	forEachParallel(len(graph.Nodes), func(idx int) {
		if node := graph.Nodes[idx]; node != nil && node.OverrideCandidate && ctx.Err() == nil {
			results[idx] = verifyOverrideParityNode(graph, node, facts)
		}
	})
	diagnostics := slices.Concat(results...)
	if err := ctx.Err(); err != nil {
		return append(diagnostics, contextCanceledDiagnostic(err))
	}
	return append(diagnostics, verifyBlockedOverrideUses(graph, facts)...)
}

// verifyOverrideParityNode checks one override package of the graph against
// its parity ledger, if it has one.
func verifyOverrideParityNode(graph *PackageGraph, node *PackageGraphNode, facts *OverrideFacts) []Diagnostic {
	// A package without a ledger promises nothing.
	ledger := facts.parityLedger(node.PkgPath)
	if !ledger.Strict && len(ledger.Symbols) == 0 {
		return nil
	}

	// Read the exports of the Go package and of its override.
	pkg := graph.packagesByPath[node.PkgPath]
	if pkg == nil || pkg.Types == nil {
		return []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/overrides:parity-no-package",
			Message:  "override parity verification requires typed Go package facts",
			Detail:   node.PkgPath,
		}}
	}
	exports, err := facts.effectiveTypeScriptExports(node.PkgPath)
	if err != nil {
		return []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/overrides:parity-export-scan",
			Message:  "override parity verification failed to scan TypeScript exports",
			Detail:   node.PkgPath + ": " + err.Error(),
		}}
	}
	behaviorTests, err := facts.behaviorTestSymbols(node.PkgPath)
	if err != nil {
		return []Diagnostic{overrideError("read override behavior tests", node.PkgPath, err)}
	}
	return verifyOverrideParityPackage(graph.GoVersion, node.PkgPath, pkg.Types, ledger, exports, behaviorTests)
}

// VerifyNoDeferred reports transient parity entries that remain in packages
// whose parity surface is expected to be closed.
func (v *OverrideParityVerifier) VerifyNoDeferred(facts *OverrideFacts, pkgPaths ...string) []Diagnostic {
	if facts == nil {
		return nil
	}
	var diagnostics []Diagnostic
	for _, pkgPath := range pkgPaths {
		ledger := facts.parityLedger(pkgPath)
		symbols := make([]string, 0, len(ledger.Symbols))
		for symbol := range ledger.Symbols {
			symbols = append(symbols, symbol)
		}
		slices.Sort(symbols)
		for _, symbol := range symbols {
			entry := ledger.Symbols[symbol]
			if entry.Status != overrideParityStatusDeferred {
				continue
			}
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-deferred",
				Message:  "override parity ledger still contains a transient deferred symbol",
				Detail:   pkgPath + "." + symbol,
			})
		}
	}
	return diagnostics
}

// verifyOverrideParityPackage checks one package's Go exports against its
// parity ledger and TypeScript exports. A nil behaviorTests skips the check
// that each real function has a behavior test.
func verifyOverrideParityPackage(
	goVersion string,
	pkgPath string,
	goPkg *types.Package,
	ledger overrideParityLedger,
	tsExports map[string]typeScriptExport,
	behaviorTests map[string]bool,
) []Diagnostic {
	// Check each Go export against its ledger entry.
	goExports := exportedPackageSymbols(goPkg)
	goExportSet := make(map[string]bool, len(goExports))
	var diagnostics []Diagnostic
	for _, symbol := range goExports {
		goExportSet[symbol.name] = true
		obj := goPkg.Scope().Lookup(symbol.name)
		entry, ok := ledger.Symbols[symbol.name]
		if ledger.Strict && !ok {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-unclassified",
				Message:  "Go export is missing from override parity ledger",
				Detail:   pkgPath + "." + symbol.name,
			})
			continue
		}
		if !ok {
			continue
		}
		if entry.Status.requiresExport() && !symbol.satisfiedBy(tsExports[symbol.name]) {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-missing-export",
				Message:  "override parity ledger requires a TypeScript export that is missing",
				Detail:   pkgPath + "." + symbol.name + " is classified as " + string(entry.Status),
			})
		}
		if behaviorTests != nil && entry.Status == overrideParityStatusReal && isPackageLevelFunc(obj) && !behaviorTests[symbol.name] {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityWarning,
				Code:     "goscript/overrides:parity-missing-behavior-test",
				Message:  "real override function is missing a locatable behavior test",
				Detail:   pkgPath + "." + symbol.name,
			})
		}
		if entry.Status.forbidsExport() && tsExports[symbol.name].present() {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-unexpected-export",
				Message:  "override parity ledger marks a Go export blocked, but TypeScript exports it",
				Detail:   pkgPath + "." + symbol.name + " is classified as " + string(entry.Status),
			})
		}
	}
	for symbol := range ledger.Symbols {
		if goExportSet[symbol] {
			continue
		}
		// Cross-toolchain superset rules keep one ledger valid across supported
		// Go releases. A real TypeScript export may precede its declared Go
		// introduction, while a blocked row may outlive a removed Go export.
		entry := ledger.Symbols[symbol]
		if entry.Status == overrideParityStatusReal &&
			entry.Since != "" &&
			goversion.IsValid(goVersion) &&
			goversion.Compare(goVersion, entry.Since) < 0 &&
			tsExports[symbol].present() {
			continue
		}
		if entry.Status == overrideParityStatusBlocked && !tsExports[symbol].present() {
			continue
		}
		if entry.Status.forbidsExport() && tsExports[symbol].present() {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-unexpected-export",
				Message:  "override parity ledger marks a Go export blocked, but TypeScript exports it",
				Detail:   pkgPath + "." + symbol + " is classified as " + string(entry.Status),
			})
			continue
		}
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/overrides:parity-unknown-symbol",
			Message:  "override parity ledger references a symbol not exported by the Go package",
			Detail:   pkgPath + "." + symbol,
		})
	}
	return diagnostics
}

func isPackageLevelFunc(obj types.Object) bool {
	_, ok := obj.(*types.Func)
	return ok
}

func (symbol goPackageExport) satisfiedBy(export typeScriptExport) bool {
	if symbol.requiresValue {
		return export.value
	}
	return export.typ
}

func (export typeScriptExport) present() bool {
	return export.value || export.typ
}

// exportedPackageSymbols returns goPkg's exported names in order, noting which
// need a TypeScript value rather than only a type.
func exportedPackageSymbols(goPkg *types.Package) []goPackageExport {
	// A package without a scope exports nothing.
	if goPkg == nil || goPkg.Scope() == nil {
		return nil
	}

	// Classify each exported name; Scope.Names is already sorted.
	names := goPkg.Scope().Names()
	symbols := make([]goPackageExport, 0, len(names))
	for _, name := range names {
		if !ast.IsExported(name) {
			continue
		}
		obj := goPkg.Scope().Lookup(name)
		typeName, isTypeName := obj.(*types.TypeName)
		symbols = append(symbols, goPackageExport{
			name:          name,
			requiresValue: !isTypeName || typeNameRequiresValue(typeName),
		})
	}
	return symbols
}

func typeNameRequiresValue(typeName *types.TypeName) bool {
	if typeName == nil || typeName.Type() == nil {
		return false
	}
	_, ok := types.Unalias(typeName.Type()).Underlying().(*types.Struct)
	return ok
}

// verifyBlockedOverrideUses reports each use, outside override packages, of a
// symbol its package's parity ledger blocks.
func verifyBlockedOverrideUses(graph *PackageGraph, facts *OverrideFacts) []Diagnostic {
	// Missing inputs have no uses to check.
	if graph == nil || facts == nil {
		return nil
	}

	// Check the identifiers each ordinary package uses from other packages.
	seen := make(map[string]bool)
	var diagnostics []Diagnostic
	for _, node := range graph.Nodes {
		if node == nil || node.OverrideCandidate {
			continue
		}
		pkg := graph.packagesByPath[node.PkgPath]
		if pkg == nil || pkg.TypesInfo == nil {
			continue
		}
		sourcePkgPath := packagePath(pkg)
		for ident, obj := range pkg.TypesInfo.Uses {
			if ident == nil || obj == nil || obj.Pkg() == nil {
				continue
			}
			if sourcePkgPath == obj.Pkg().Path() {
				continue
			}
			ledger := facts.parityLedger(obj.Pkg().Path())
			entry, ok := ledger.Symbols[obj.Name()]
			if !ok || entry.Status != overrideParityStatusBlocked {
				continue
			}
			key := sourcePkgPath + "->" + obj.Pkg().Path() + "." + obj.Name()
			if seen[key] {
				continue
			}
			seen[key] = true
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/overrides:parity-blocked-use",
				Message:  "Go code uses an override symbol classified as blocked",
				Detail:   obj.Pkg().Path() + "." + obj.Name() + ": " + entry.Reason,
			})
		}
	}
	return diagnostics
}

// effectiveTypeScriptExports returns the exports reachable from the override
// package's index.ts through its re-exports.
func (f *OverrideFacts) effectiveTypeScriptExports(pkgPath string) (map[string]typeScriptExport, error) {
	// Index the sources the package can re-export.
	files, err := f.overrideExportFiles(pkgPath)
	if err != nil {
		return nil, err
	}

	// Follow the exports from the package entry file.
	exports := make(map[string]typeScriptExport)
	visited := make(map[string]bool)
	if err := collectTypeScriptExports(path.Join(pkgPath, "index.ts"), files, exports, visited); err != nil {
		return nil, err
	}
	return exports, nil
}

// overrideExportFiles returns the sources of the override package pkgPath and
// of the override packages it depends on, directly or not, by path. A package
// can re-export another, as crypto/internal/fips140deps/byteorder does
// internal/byteorder.
func (f *OverrideFacts) overrideExportFiles(pkgPath string) (map[string][]byte, error) {
	// Require the package itself.
	if !f.HasPackage(pkgPath) {
		return nil, errors.Errorf("override package %q is missing", pkgPath)
	}

	// Add the sources of each package once, then those of its dependencies.
	files := make(map[string][]byte)
	pending := []string{pkgPath}
	seen := map[string]bool{pkgPath: true}
	for len(pending) != 0 {
		pkg, dependencies, _ := f.copyPackage(pending[0])
		pending = pending[1:]
		for _, file := range pkg.files {
			files[path.Clean(file.path)] = file.data
		}
		for _, dependency := range dependencies {
			if !seen[dependency] {
				seen[dependency] = true
				pending = append(pending, dependency)
			}
		}
	}
	return files, nil
}

// collectTypeScriptExports adds the exports of filePath in files to exports,
// following re-exports and visiting each file once.
func collectTypeScriptExports(
	filePath string,
	files map[string][]byte,
	exports map[string]typeScriptExport,
	visited map[string]bool,
) error {
	// Read the file on its first visit.
	filePath = path.Clean(filePath)
	if visited[filePath] {
		return nil
	}
	visited[filePath] = true
	data, ok := files[filePath]
	if !ok {
		return errors.Errorf("missing %s", filePath)
	}

	// Add the declarations the file exports directly.
	for _, match := range overrideExportDeclarationPattern.FindAllSubmatch(data, -1) {
		addTypeScriptExport(exports, string(match[2]), typeScriptExportForDeclaration(string(match[1])))
	}

	// Add named exports of local bindings and named re-exports of other files.
	// Few files export a local binding by name, so only those list theirs.
	var localBindings map[string]typeScriptExport
	for _, match := range overrideExportNamedPattern.FindAllSubmatch(data, -1) {
		namedExports := parseNamedTypeScriptExports(string(match[2]), len(match[1]) != 0)
		spec := string(match[3])
		if spec == "" {
			if localBindings == nil {
				localBindings = localTypeScriptBindings(data)
			}
			if err := addLocalNamedTypeScriptExports(filePath, exports, localBindings, namedExports); err != nil {
				return err
			}
			continue
		}
		target, ok := resolveOverrideExportPath(filePath, spec)
		if _, present := files[target]; !ok || !present && !strings.HasPrefix(spec, ".") {
			continue
		}
		targetExports := make(map[string]typeScriptExport)
		if err := collectTypeScriptExports(target, files, targetExports, make(map[string]bool)); err != nil {
			return err
		}
		for _, namedExport := range namedExports {
			sourceExport := targetExports[namedExport.source]
			if !sourceExport.present() {
				return errors.Errorf("%s re-exports missing symbol %s from %s", filePath, namedExport.source, target)
			}
			exportShape := sourceExport
			if namedExport.typeOnly {
				if !sourceExport.typ {
					return errors.Errorf("%s re-exports missing type symbol %s from %s", filePath, namedExport.source, target)
				}
				exportShape = typeScriptExport{typ: true}
			} else if !sourceExport.value {
				return errors.Errorf("%s re-exports missing value symbol %s from %s", filePath, namedExport.source, target)
			}
			addTypeScriptExport(exports, namedExport.target, exportShape)
		}
	}

	// Add every export of each star re-export, skipping a package whose
	// sources files lacks.
	for _, match := range overrideExportAllPattern.FindAllSubmatch(data, -1) {
		spec := string(match[1])
		target, ok := resolveOverrideExportPath(filePath, spec)
		if _, present := files[target]; ok && (present || strings.HasPrefix(spec, ".")) {
			if err := collectTypeScriptExports(target, files, exports, visited); err != nil {
				return err
			}
		}
	}
	return nil
}

func typeScriptExportForDeclaration(kind string) typeScriptExport {
	switch kind {
	case "const", "let", "var", "function":
		return typeScriptExport{value: true}
	case "class", "enum":
		return typeScriptExport{value: true, typ: true}
	case "interface", "type":
		return typeScriptExport{typ: true}
	default:
		return typeScriptExport{}
	}
}

// addTypeScriptExport merges export into the shape recorded for name.
func addTypeScriptExport(exports map[string]typeScriptExport, name string, export typeScriptExport) {
	// Ignore an unnamed export.
	if name == "" {
		return
	}

	// Union the value and type spaces.
	current := exports[name]
	current.value = current.value || export.value
	current.typ = current.typ || export.typ
	exports[name] = current
}

func localTypeScriptBindings(data []byte) map[string]typeScriptExport {
	bindings := make(map[string]typeScriptExport)
	for _, match := range overrideLocalDeclarationPattern.FindAllSubmatch(data, -1) {
		addTypeScriptExport(bindings, string(match[2]), typeScriptExportForDeclaration(string(match[1])))
	}
	for _, match := range overrideImportNamedPattern.FindAllSubmatch(data, -1) {
		for _, namedImport := range parseNamedTypeScriptExports(string(match[2]), len(match[1]) != 0) {
			exportShape := typeScriptExport{value: true, typ: true}
			if namedImport.typeOnly {
				exportShape = typeScriptExport{typ: true}
			}
			addTypeScriptExport(bindings, namedImport.target, exportShape)
		}
	}
	return bindings
}

func addLocalNamedTypeScriptExports(
	filePath string,
	exports map[string]typeScriptExport,
	localBindings map[string]typeScriptExport,
	namedExports []namedTypeScriptExport,
) error {
	for _, namedExport := range namedExports {
		exportShape := localBindings[namedExport.source]
		if namedExport.typeOnly {
			if !exportShape.typ {
				return errors.Errorf("%s exports missing local type symbol %s", filePath, namedExport.source)
			}
			exportShape = typeScriptExport{typ: true}
		} else if !exportShape.value {
			return errors.Errorf("%s exports missing local value symbol %s", filePath, namedExport.source)
		}
		addTypeScriptExport(exports, namedExport.target, exportShape)
	}
	return nil
}

func parseNamedTypeScriptExports(list string, statementTypeOnly bool) []namedTypeScriptExport {
	var exports []namedTypeScriptExport
	for item := range strings.SplitSeq(list, ",") {
		item = strings.TrimSpace(item)
		if item == "" {
			continue
		}
		typeOnly := statementTypeOnly
		if strings.HasPrefix(item, "type ") {
			typeOnly = true
			item = strings.TrimSpace(strings.TrimPrefix(item, "type "))
		}
		parts := strings.Fields(item)
		if len(parts) == 0 {
			continue
		}
		namedExport := namedTypeScriptExport{
			source:   parts[0],
			target:   parts[0],
			typeOnly: typeOnly,
		}
		if len(parts) >= 3 && parts[len(parts)-2] == "as" {
			namedExport.target = parts[len(parts)-1]
		}
		exports = append(exports, namedExport)
	}
	return exports
}

// resolveOverrideExportPath returns the source file that the module specifier
// spec of currentFile names: a relative path, or an override package's
// module under @goscript/.
func resolveOverrideExportPath(currentFile, spec string) (string, bool) {
	// Resolve the specifier to a path in the override tree.
	var target string
	switch {
	case strings.HasPrefix(spec, "."):
		target = path.Clean(path.Join(path.Dir(currentFile), spec))
	case strings.HasPrefix(spec, "@goscript/"):
		target = path.Clean(strings.TrimPrefix(spec, "@goscript/"))
	default:
		return "", false
	}

	// Name the TypeScript source of a module or a package.
	switch path.Ext(target) {
	case ".js", ".ts":
		target = strings.TrimSuffix(target, path.Ext(target)) + ".ts"
	case "":
		target = path.Join(target, "index.ts")
	}
	return target, true
}

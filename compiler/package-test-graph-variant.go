package compiler

import (
	"go/ast"
	"slices"
	"strconv"
	"strings"
	"unicode"

	"golang.org/x/tools/go/packages"
)

// PackageTestGraphVariant describes one Go test package variant.
type PackageTestGraphVariant struct {
	// ID is the go/packages package identity.
	ID string
	// PkgPath is the stable Go package path for this variant.
	PkgPath string
	// Name is the Go package name for this variant.
	Name string
	// ForTest is the package path this variant tests.
	ForTest string
	// GoFiles are the package source files.
	GoFiles []string
	// CompiledGoFiles are files selected by build constraints.
	CompiledGoFiles []string
	// Imports are packages imported directly by this test variant.
	Imports []string
	// Diagnostics are load diagnostics attached to this variant.
	Diagnostics []Diagnostic
	// Tests are ordinary TestXxx functions discovered in this variant.
	Tests []PackageTestFunction
	// Benchmarks are BenchmarkXxx functions discovered in this variant.
	Benchmarks []PackageTestFunction
}

func newPackageTestGraphVariant(pkg *packages.Package, diagnostics []Diagnostic) *PackageTestGraphVariant {
	imports := make([]string, 0, len(pkg.Imports))
	for importPath := range pkg.Imports {
		imports = append(imports, importPath)
	}
	slices.Sort(imports)
	pkgPath := packagePath(pkg)
	tests, benchmarks := discoverPackageTestAndBenchmarkFunctions(pkg, pkgPath)
	return &PackageTestGraphVariant{
		ID:              pkg.ID,
		PkgPath:         pkgPath,
		Name:            pkg.Name,
		ForTest:         pkg.ForTest,
		GoFiles:         slices.Clone(pkg.GoFiles),
		CompiledGoFiles: slices.Clone(pkg.CompiledGoFiles),
		Imports:         imports,
		Diagnostics:     slices.Clone(diagnostics),
		Tests:           tests,
		Benchmarks:      benchmarks,
	}
}

// testingAliasSet records the local identifiers bound to package "testing" in
// one Go source file without allocating a map in the common zero- or one-alias
// cases.
type testingAliasSet struct {
	first string
	extra map[string]bool
	count int
}

func (s *testingAliasSet) add(name string) {
	if s.count == 0 {
		s.first = name
		s.count = 1
		return
	}
	if s.first == name {
		return
	}
	if s.extra == nil {
		s.extra = map[string]bool{s.first: true}
	}
	s.extra[name] = true
	s.count++
}

func (s *testingAliasSet) has(name string) bool {
	if s.count == 0 {
		return false
	}
	if s.extra == nil {
		return s.first == name
	}
	return s.extra[name]
}

// discoverPackageTestAndBenchmarkFunctions finds both TestXxx(*testing.T) and
// BenchmarkXxx(*testing.B) functions in a single pass over pkg.Syntax.
func discoverPackageTestAndBenchmarkFunctions(pkg *packages.Package, pkgPath string) ([]PackageTestFunction, []PackageTestFunction) {
	if pkg == nil {
		return nil, nil
	}
	var tests []PackageTestFunction
	var benchmarks []PackageTestFunction
	for _, file := range pkg.Syntax {
		aliases := fileTestingAliases(file)
		if aliases.count == 0 {
			continue
		}
		for _, decl := range file.Decls {
			fn, ok := decl.(*ast.FuncDecl)
			if !ok || fn.Recv != nil || fn.Type == nil {
				continue
			}
			name := fn.Name.Name
			if isTestName(name, "Test") {
				if isOrdinaryTestFuncSignature(fn.Type, aliases, "T") {
					tests = append(tests, PackageTestFunction{
						Name:        name,
						PackagePath: pkgPath,
					})
				}
			} else if isTestName(name, "Benchmark") {
				if isOrdinaryTestFuncSignature(fn.Type, aliases, "B") {
					benchmarks = append(benchmarks, PackageTestFunction{
						Name:        name,
						PackagePath: pkgPath,
					})
				}
			}
		}
	}
	return tests, benchmarks
}

func isOrdinaryTestFuncSignature(fnType *ast.FuncType, testingAliases testingAliasSet, testingType string) bool {
	if fnType.Results != nil && len(fnType.Results.List) != 0 {
		return false
	}
	if fnType.Params == nil || len(fnType.Params.List) != 1 {
		return false
	}
	param := fnType.Params.List[0]
	if len(param.Names) > 1 {
		return false
	}
	ptr, ok := param.Type.(*ast.StarExpr)
	return ok && isTestingType(ptr.X, testingAliases, testingType)
}

func fileTestingAliases(file *ast.File) testingAliasSet {
	var aliases testingAliasSet
	for _, imp := range file.Imports {
		raw := imp.Path.Value
		if raw != "\"testing\"" && raw != "\x60testing\x60" {
			if strings.IndexByte(raw, '\\') < 0 {
				continue
			}
			unquoted, err := strconv.Unquote(raw)
			if err != nil || unquoted != "testing" {
				continue
			}
		}
		name := "testing"
		if imp.Name != nil {
			name = imp.Name.Name
		}
		aliases.add(name)
	}
	return aliases
}

// isTestingType reports whether expr names the given type of the testing package.
func isTestingType(expr ast.Expr, aliases testingAliasSet, testingType string) bool {
	switch typed := expr.(type) {
	case *ast.SelectorExpr:
		base, _ := typed.X.(*ast.Ident)
		return base != nil && typed.Sel.Name == testingType && aliases.has(base.Name)
	case *ast.Ident:
		return typed.Name == testingType && aliases.has(".")
	default:
		return false
	}
}

// isTestName reports whether name is a test function name with the given
// prefix (such as Test or Benchmark), following the go test rules.
func isTestName(name, prefix string) bool {
	if len(name) <= len(prefix) || !strings.HasPrefix(name, prefix) {
		return false
	}
	c := name[len(prefix)]
	if c < 0x80 {
		return c < 'a' || c > 'z'
	}
	for _, r := range name[len(prefix):] {
		return !unicode.IsLower(r)
	}
	return false
}

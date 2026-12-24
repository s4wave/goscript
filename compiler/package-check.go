package compiler

import (
	"context"
	"errors"
	"fmt"
	"go/ast"
	"go/parser"
	"go/scanner"
	"go/token"
	"go/types"
	"os"
	"runtime"
	"slices"
	"strings"
	"sync"

	"golang.org/x/tools/go/packages"
)

// Check parses and type-checks every package the identity graph reaches,
// including the dependencies of override candidates, and fills each package's
// syntax and type information in place. It reports the parse and type errors
// of lowered nodes; the graph must carry no identity load errors.
//
// Only lowered nodes outside bodiless have their function bodies checked.
// Every other package contributes only its declarations: override candidates
// and their dependencies are never lowered, and a bodiless node's body facts
// come from its stored summary. Only lowered nodes keep their comments and
// function bodies in the syntax and the types of their expressions, since the
// summary of a bodiless node is applied to its bodies and nothing reads those
// of any other package.
//
// Checking the graph again keeps each package checked in the same mode whose
// imports were all kept, so its types and objects stay those of the first
// check. Every other package is checked again from the parsed syntax: a new
// check of an import gives it new objects, which its dependents must see.
//
// The identity load already listed every package and its files, so the check
// reads sources directly instead of loading the graph a second time. Each
// package parses as soon as its goroutine starts, one goroutine per file, and
// type-checks once its imports are complete. At most GOMAXPROCS files parse or
// packages check at once.
func (o *PackageGraphOwner) Check(ctx context.Context, graph *PackageGraph, bodiless map[string]bool) []Diagnostic {
	// Reuse the graph's checker, so a second check shares the parsed syntax.
	pkgs := graph.reachablePackages()
	if graph.checker == nil {
		graph.checker = &packageChecker{
			fset:   token.NewFileSet(),
			sizes:  goScriptTypeSizes(),
			work:   make(chan struct{}, runtime.GOMAXPROCS(0)),
			parsed: make(map[parsedKey]*parsedFile),
			modes:  make(map[*packages.Package]bool),
		}
	}
	checker := graph.checker
	if err := checker.checkPackages(ctx, graph, pkgs, bodiless); err != nil {
		return []Diagnostic{contextCanceledDiagnostic(err)}
	}

	// Lowering assumes complete type information, so every lowered node must
	// check cleanly.
	var diagnostics []Diagnostic
	for _, node := range graph.Nodes {
		if !node.OverrideCandidate {
			diagnostics = append(diagnostics, packageDiagnostics(graph.packagesByPath[node.PkgPath])...)
		}
	}
	return diagnostics
}

// checkPackages parses and type-checks pkgs concurrently, reusing cached
// results for any package whose mode and imports are unchanged.
func (c *packageChecker) checkPackages(
	ctx context.Context,
	graph *PackageGraph,
	pkgs []*packages.Package,
	bodiless map[string]bool,
) error {
	// Check each package in its own goroutine once its imports are done. Each
	// goroutine writes only its own pass entry, and readers wait for done.
	passes := make(map[*packages.Package]*packagePass, len(pkgs))
	for _, pkg := range pkgs {
		node := graph.NodesByPackagePath[pkg.PkgPath]
		lowered := node != nil && !node.OverrideCandidate
		passes[pkg] = &packagePass{
			done:    make(chan struct{}),
			lowered: lowered,
			bodies:  lowered && !bodiless[pkg.PkgPath],
		}
	}
	var wg sync.WaitGroup
	for _, pkg := range pkgs {
		wg.Go(func() {
			// waitImports reports whether every import was kept.
			pass := passes[pkg]
			defer close(pass.done)
			waitImports := func() bool {
				kept := true
				for _, imp := range pkg.Imports {
					<-passes[imp].done
					kept = kept && !passes[imp].checked
				}
				return kept
			}

			// Keep a package checked in this mode whose imports were kept. A
			// package never checked in this mode parses while its imports check.
			if bodies, ok := c.modes[pkg]; ok && bodies == pass.bodies && waitImports() {
				return
			}
			pass.checked = true
			c.check(ctx, pkg, pass.lowered, pass.bodies, func() { waitImports() })
		})
	}
	wg.Wait()
	if err := ctx.Err(); err != nil {
		// A canceled check leaves packages incomplete, so none is kept.
		clear(c.modes)
		return err
	}
	for pkg, pass := range passes {
		c.modes[pkg] = pass.bodies
	}
	return nil
}

// reachablePackages returns every package the graph nodes import, directly or
// transitively, in package path order.
func (g *PackageGraph) reachablePackages() []*packages.Package {
	// Visit each package once from every node.
	seen := make(map[*packages.Package]bool)
	var pkgs []*packages.Package
	var visit func(pkg *packages.Package)
	visit = func(pkg *packages.Package) {
		if seen[pkg] {
			return
		}
		seen[pkg] = true
		pkgs = append(pkgs, pkg)
		for _, imp := range pkg.Imports {
			visit(imp)
		}
	}
	for _, node := range g.Nodes {
		visit(g.packagesByPath[node.PkgPath])
	}

	// Sort for a stable check order.
	slices.SortFunc(pkgs, func(a, b *packages.Package) int {
		return strings.Compare(a.ID, b.ID)
	})
	return pkgs
}

// ReleaseSyntax drops the syntax and type information of every package the
// graph reaches except the packages keep reports, and the parsed files the
// checker keeps between checks, so the collector can free them. The types of
// every package stay. A later Check parses and checks every package again.
func (g *PackageGraph) ReleaseSyntax(keep func(pkg *packages.Package) bool) {
	g.checker = nil
	for _, pkg := range g.reachablePackages() {
		if keep == nil || !keep(pkg) {
			pkg.Syntax, pkg.TypesInfo = nil, nil
		}
	}
}

// packageChecker parses and type-checks packages into one file set.
type packageChecker struct {
	fset  *token.FileSet
	sizes types.Sizes
	// work bounds the files parsing and packages type-checking at once.
	work chan struct{}

	mu sync.Mutex
	// parsed shares each file's syntax between the test variants that list it.
	parsed map[parsedKey]*parsedFile

	// modes records whether each checked package's bodies were checked. The
	// package goroutines read it, and Check writes it after they finish.
	modes map[*packages.Package]bool
}

// packagePass is one package's state during one Check.
type packagePass struct {
	// done closes once the package is checked or kept.
	done chan struct{}
	// lowered is set when the package is a lowered node, whose syntax keeps
	// its comments and function bodies.
	lowered bool
	// bodies is set when this pass checks the package's function bodies.
	bodies bool
	// checked is set when this pass checked the package instead of keeping it.
	checked bool
}

// parsedKey names one file parsed with or without its comments and function
// bodies.
type parsedKey struct {
	name string
	full bool
}

// parsedFile holds one file's syntax once ready is closed.
type parsedFile struct {
	ready chan struct{}
	file  *ast.File
	err   error
}

// check parses pkg, calls waitImports, and type-checks pkg against its
// imports, with function bodies when bodies is set. The syntax keeps comments
// and function bodies, and the type information more than the declared objects,
// only when full is set. Errors land in pkg.Errors as go/packages reports them.
func (c *packageChecker) check(ctx context.Context, pkg *packages.Package, full, bodies bool, waitImports func()) {
	// Reset the package's results. unsafe has no source to check.
	pkg.Errors, pkg.TypeErrors = nil, nil
	pkg.Fset = c.fset
	pkg.TypesSizes = c.sizes
	pkg.TypesInfo = newPackageTypesInfo(full)
	if pkg.PkgPath == "unsafe" {
		pkg.Types = types.Unsafe
		pkg.Syntax = []*ast.File{}
		return
	}
	pkg.Types = types.NewPackage(pkg.PkgPath, pkg.Name)

	// Parse every file at once, keeping the files that parse.
	files := make([]*ast.File, len(pkg.CompiledGoFiles))
	errs := make([]error, len(pkg.CompiledGoFiles))
	var wg sync.WaitGroup
	for i, name := range pkg.CompiledGoFiles {
		wg.Go(func() { files[i], errs[i] = c.parse(ctx, name, full) })
	}
	wg.Wait()
	pkg.Syntax = make([]*ast.File, 0, len(files))
	for i, file := range files {
		if errs[i] != nil {
			appendPackageError(pkg, errs[i])
		}
		if file != nil {
			pkg.Syntax = append(pkg.Syntax, file)
		}
	}

	// Type-check once the imports are complete.
	waitImports()
	if ctx.Err() != nil {
		return
	}

	// Check against the module's Go version, reporting a version that is too
	// new when it is the only error.
	conf := &types.Config{
		Importer: packageImporter(pkg),
		Error:    func(err error) { appendPackageError(pkg, err) },
		Sizes:    c.sizes,
		// IgnoreFuncBodies also skips function literal bodies and the unused
		// import check, which needs the bodies.
		IgnoreFuncBodies: !bodies,
	}
	if pkg.Module != nil && pkg.Module.GoVersion != "" {
		conf.GoVersion = "go" + pkg.Module.GoVersion
	}
	c.work <- struct{}{}
	err := types.NewChecker(conf, c.fset, pkg.Types, pkg.TypesInfo).Files(pkg.Syntax)
	<-c.work
	if err != nil && len(pkg.Errors) == 0 && len(pkg.Syntax) != 0 &&
		strings.HasPrefix(err.Error(), "package requires newer Go version") {
		appendPackageError(pkg, types.Error{Fset: c.fset, Pos: pkg.Syntax[0].Package, Msg: err.Error()})
	}
}

// newPackageTypesInfo returns the type information a check fills. Unless full
// is set, it records only the objects the package declares, which are all that
// is read of a package that is never lowered (see declaredObjects). The other
// facts would hold an entry for every expression of its variable tables.
func newPackageTypesInfo(full bool) *types.Info {
	info := &types.Info{Defs: make(map[*ast.Ident]types.Object)}
	if full {
		info.Implicits = make(map[ast.Node]types.Object)
		info.Types = make(map[ast.Expr]types.TypeAndValue)
		info.Uses = make(map[*ast.Ident]types.Object)
		info.Instances = make(map[*ast.Ident]types.Instance)
		info.Scopes = make(map[ast.Node]*types.Scope)
		info.Selections = make(map[*ast.SelectorExpr]*types.Selection)
		info.FileVersions = make(map[*ast.File]string)
	}
	return info
}

// parse returns the syntax of one file, parsing it on first use. Unless full
// is set, the syntax has no comments and each declared function's body is
// empty, keeping its braces' positions.
func (c *packageChecker) parse(ctx context.Context, name string, full bool) (*ast.File, error) {
	// Wait for a parse another package started, or claim the file.
	key := parsedKey{name: name, full: full}
	c.mu.Lock()
	parsed := c.parsed[key]
	if parsed != nil {
		c.mu.Unlock()
		<-parsed.ready
		return parsed.file, parsed.err
	}
	parsed = &parsedFile{ready: make(chan struct{})}
	c.parsed[key] = parsed
	c.mu.Unlock()

	// Read and parse the file within the work bound.
	defer close(parsed.ready)
	c.work <- struct{}{}
	defer func() { <-c.work }()
	if parsed.err = ctx.Err(); parsed.err != nil {
		return nil, parsed.err
	}
	src, err := os.ReadFile(name)
	if err != nil {
		parsed.err = err
		return nil, err
	}
	mode := parser.AllErrors | parser.SkipObjectResolution
	if full {
		mode |= parser.ParseComments
	}
	parsed.file, parsed.err = parser.ParseFile(c.fset, name, src, mode)
	if parsed.file != nil && !full {
		for _, decl := range parsed.file.Decls {
			if fn, ok := decl.(*ast.FuncDecl); ok && fn.Body != nil {
				fn.Body = &ast.BlockStmt{Lbrace: fn.Body.Lbrace, Rbrace: fn.Body.Rbrace}
			}
		}
	}
	return parsed.file, parsed.err
}

// packageImporter resolves pkg's imports to their checked packages.
func packageImporter(pkg *packages.Package) types.ImporterFrom {
	return packageImporterFunc(func(path string) (*types.Package, error) {
		// unsafe has no package of its own in the graph.
		if path == "unsafe" {
			return types.Unsafe, nil
		}

		// Accept only an import whose check completed.
		imp := pkg.Imports[path]
		if imp == nil {
			return nil, errors.New("no metadata for " + path)
		}
		if imp.Types == nil || !imp.Types.Complete() {
			return nil, errors.New("incomplete types for " + path)
		}
		return imp.Types, nil
	})
}

// packageImporterFunc adapts a function to types.ImporterFrom.
type packageImporterFunc func(path string) (*types.Package, error)

// Import returns the package for path.
func (f packageImporterFunc) Import(path string) (*types.Package, error) {
	return f(path)
}

// ImportFrom returns the package for path, ignoring the importing directory.
func (f packageImporterFunc) ImportFrom(path, _ string, _ types.ImportMode) (*types.Package, error) {
	return f(path)
}

// appendPackageError records err in pkg.Errors the way go/packages does.
func appendPackageError(pkg *packages.Package, err error) {
	var pathErr *os.PathError
	var listErr scanner.ErrorList
	var typeErr types.Error
	switch {
	case errors.As(err, &listErr):
		for _, err := range listErr {
			pkg.Errors = append(pkg.Errors, packages.Error{
				Pos:  err.Pos.String(),
				Msg:  err.Msg,
				Kind: packages.ParseError,
			})
		}
	case errors.As(err, &typeErr):
		pkg.TypeErrors = append(pkg.TypeErrors, typeErr)
		pkg.Errors = append(pkg.Errors, packages.Error{
			Pos:  typeErr.Fset.Position(typeErr.Pos).String(),
			Msg:  typeErr.Msg,
			Kind: packages.TypeError,
		})
	case errors.As(err, &pathErr):
		pkg.Errors = append(pkg.Errors, packages.Error{
			Pos:  pathErr.Path + ":1",
			Msg:  pathErr.Err.Error(),
			Kind: packages.ParseError,
		})
	default:
		pkg.Errors = append(pkg.Errors, packages.Error{
			Pos:  "-",
			Msg:  fmt.Sprint(err),
			Kind: packages.UnknownError,
		})
	}
}

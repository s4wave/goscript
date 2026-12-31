package compiler

import (
	"context"
	"go/token"
	"go/types"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"testing"
)

func TestOverrideRegistryPlansRuntimeAndOverrideDependencies(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	plan, diagnostics := owner.CopyPlan(context.Background(), &CompileRequest{
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "fmt",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}

	var packages []string
	for _, pkg := range plan.packages {
		packages = append(packages, pkg.path)
	}
	for _, pkg := range []string{"builtin", "errors", "fmt"} {
		if !slices.Contains(packages, pkg) {
			t.Fatalf("missing %s in copy plan: %v", pkg, packages)
		}
	}
	if slices.Index(packages, "errors") > slices.Index(packages, "fmt") {
		t.Fatalf("dependency order is wrong: %v", packages)
	}
}

func TestOverrideRegistryIncludesJSONText(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	req := &CompileRequest{
		OutputPath:          filepath.Join(t.TempDir(), "out"),
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}
	plan, diagnostics := owner.CopyPlan(context.Background(), req, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "encoding/json",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}

	var packages []string
	for _, pkg := range plan.packages {
		packages = append(packages, pkg.path)
	}
	jsontext := slices.Index(packages, "encoding/json/jsontext")
	json := slices.Index(packages, "encoding/json")
	if jsontext < 0 || json < 0 || jsontext > json {
		t.Fatalf("jsontext must precede encoding/json in copy plan: %v", packages)
	}

	_, diagnostics = owner.CopyPackages(context.Background(), req, plan)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy failed: %#v", diagnostics)
	}
	path := filepath.Join(req.OutputPath, "@goscript", "encoding", "json", "jsontext", "index.ts")
	if _, err := os.Stat(path); err != nil {
		t.Fatalf("expected copied jsontext index.ts: %v", err)
	}
}

func TestOverrideRegistryFactsIndexPackages(t *testing.T) {
	facts, diagnostics := NewOverrideRegistryOwner().Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}

	if !facts.IsMethodAsync("sync", "WaitGroup.Wait") {
		t.Fatalf("expected sync WaitGroup.Wait async metadata")
	}

	// A method does not take the metadata of a function that shares its name.
	httpPkg := types.NewPackage("net/http", "http")
	header := types.NewNamed(types.NewTypeName(token.NoPos, httpPkg, "Header", nil), types.NewStruct(nil, nil), nil)
	recv := types.NewVar(token.NoPos, httpPkg, "h", header)
	get := types.NewFunc(token.NoPos, httpPkg, "Get", types.NewSignatureType(nil, nil, nil, nil, nil, false))
	headerGet := types.NewFunc(token.NoPos, httpPkg, "Get", types.NewSignatureType(recv, nil, nil, nil, nil, false))
	if !facts.IsFunctionAsync(get) {
		t.Fatalf("expected net/http Get async metadata")
	}
	if facts.IsFunctionAsync(headerGet) {
		t.Fatalf("net/http Header.Get takes the metadata of Get")
	}

	if !facts.AwaitsCallback("net/http", "ServeMux.HandleFunc", "handler") {
		t.Fatalf("expected net/http ServeMux.HandleFunc to await its handler")
	}
	if !facts.AwaitsCallback("sync", "WaitGroup.Go", "f") {
		t.Fatalf("expected sync WaitGroup.Go to await its function")
	}
	if !facts.AwaitsCallback("reflect", "MakeFunc", "fn") {
		t.Fatalf("expected reflect MakeFunc to await its function")
	}
	if facts.AwaitsCallback("net/http", "ServeMux.HandleFunc", "pattern") {
		t.Fatalf("pattern is not a callback")
	}

	pkg, dependencies, ok := facts.copyPackage("fmt")
	if !ok {
		t.Fatalf("missing fmt copy package facts")
	}
	if !slices.Contains(dependencies, "errors") {
		t.Fatalf("expected fmt dependency on errors, got %v", dependencies)
	}
	if len(pkg.files) == 0 {
		t.Fatalf("expected fmt copy files")
	}
	if got := facts.parityLedger("net/http").Symbols["ServeFile"].Status; got != overrideParityStatusReal {
		t.Fatalf("expected net/http ServeFile real parity, got %q", got)
	}

	// Nil facts and packages without an override have no facts.
	for _, facts := range []*OverrideFacts{nil, facts} {
		if _, _, ok := facts.copyPackage("example.test/none"); ok || facts.HasPackage("example.test/none") {
			t.Fatalf("facts hold a package without an override")
		}
		if facts.IsMethodAsync("example.test/none", "T.M") || len(facts.parityLedger("example.test/none").Symbols) != 0 {
			t.Fatalf("a package without an override has metadata")
		}
	}
}

// TestOverrideCopyPlanStampsOwnBuildModule checks that a copy plan writes its
// graph's Go version without changing the facts that later plans share.
func TestOverrideCopyPlanStampsOwnBuildModule(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	buildModule := func(files []overrideCopyFile) string {
		idx := slices.IndexFunc(files, func(file overrideCopyFile) bool { return file.path == builtinBuildModulePath })
		if idx < 0 {
			t.Fatalf("builtin package has no %s", builtinBuildModulePath)
		}
		return string(files[idx].data)
	}
	facts, diagnostics := owner.Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}
	pkg, _, _ := facts.copyPackage("builtin")
	before := buildModule(pkg.files)

	req := &CompileRequest{RuntimeEmissionMode: RuntimeEmissionModeEmit}
	plan, diagnostics := owner.CopyPlan(context.Background(), req, &PackageGraph{GoVersion: "go9.99.9"})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}
	if got := buildModule(plan.packages[0].files); !strings.Contains(got, "go9.99.9") {
		t.Fatalf("planned build module lacks the graph's version:\n%s", got)
	}
	pkg, _, _ = facts.copyPackage("builtin")
	if got := buildModule(pkg.files); got != before {
		t.Fatalf("copy plan changed the shared build module:\n%s", got)
	}
}

func TestOverrideRegistryCopiesRuntimeAndOverrides(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	req := &CompileRequest{
		OutputPath:          filepath.Join(t.TempDir(), "out"),
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}
	plan, diagnostics := owner.CopyPlan(context.Background(), req, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "fmt",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}
	copied, diagnostics := owner.CopyPackages(context.Background(), req, plan)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy failed: %#v", diagnostics)
	}
	for _, pkg := range []string{"builtin", "errors", "fmt"} {
		if !slices.Contains(copied, pkg) {
			t.Fatalf("missing copied package %s in %v", pkg, copied)
		}
	}
	for _, path := range []string{
		"@goscript/builtin/index.ts",
		"@goscript/errors/index.ts",
		"@goscript/fmt/index.ts",
	} {
		if _, err := os.Stat(filepath.Join(req.OutputPath, filepath.FromSlash(path))); err != nil {
			t.Fatalf("expected copied file %s: %v", path, err)
		}
	}
	if _, err := os.Stat(filepath.Join(req.OutputPath, "@goscript", "fmt", "fmt.test.ts")); !os.IsNotExist(err) {
		t.Fatalf("override copy should not include test files")
	}
}

func TestOverrideRegistryCopiesExternalOverride(t *testing.T) {
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/lib/index.ts", strings.Join([]string{
		"import * as helper from '@goscript/example.test/helper/index.js'",
		"export function Run(): void { helper.Run() }",
		"",
	}, "\n"))
	writeFixtureFile(t, overrideDir, "example.test/lib/meta.json", `{"dependencies":["example.test/helper"]}`)
	writeFixtureFile(t, overrideDir, "example.test/helper/index.ts", "export function Run(): void {}\n")

	owner := NewOverrideRegistryOwner(overrideDir)
	req := &CompileRequest{
		OutputPath:          filepath.Join(t.TempDir(), "out"),
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}
	plan, diagnostics := owner.CopyPlan(context.Background(), req, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "example.test/lib",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}
	copied, diagnostics := owner.CopyPackages(context.Background(), req, plan)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy failed: %#v", diagnostics)
	}
	for _, pkg := range []string{"builtin", "example.test/helper", "example.test/lib"} {
		if !slices.Contains(copied, pkg) {
			t.Fatalf("missing copied package %s in %v", pkg, copied)
		}
	}
	for _, path := range []string{
		"@goscript/example.test/helper/index.ts",
		"@goscript/example.test/lib/index.ts",
	} {
		if _, err := os.Stat(filepath.Join(req.OutputPath, filepath.FromSlash(path))); err != nil {
			t.Fatalf("expected copied file %s: %v", path, err)
		}
	}
}

func TestOverrideRegistryReportsMissingOverridePackage(t *testing.T) {
	_, diagnostics := NewOverrideRegistryOwner().CopyPlan(context.Background(), &CompileRequest{
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "does/not/exist",
		OverrideCandidate: true,
	}}})
	requireDiagnosticCode(t, diagnostics, "goscript/overrides:missing-package")
}

func TestOverrideRegistryPlansOsOverrideDependencies(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	plan, diagnostics := owner.CopyPlan(context.Background(), &CompileRequest{
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "os",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}

	var packages []string
	for _, pkg := range plan.packages {
		packages = append(packages, pkg.path)
	}
	if !slices.Contains(packages, "os") {
		t.Fatalf("missing os in copy plan: %v", packages)
	}
	if slices.Contains(packages, "internal/poll") {
		t.Fatalf("os copy plan includes stale internal/poll dependency: %v", packages)
	}
}

// TestOverrideRegistryPlansHashInterfaceDependency requires the hash
// implementations to copy the hash package, whose interfaces their
// constructors return.
func TestOverrideRegistryPlansHashInterfaceDependency(t *testing.T) {
	for _, pkgPath := range []string{"hash/crc32", "hash/fnv", "hash/maphash"} {
		owner := NewOverrideRegistryOwner()
		plan, diagnostics := owner.CopyPlan(context.Background(), &CompileRequest{
			RuntimeEmissionMode: RuntimeEmissionModeEmit,
		}, &PackageGraph{Nodes: []*PackageGraphNode{{
			PkgPath:           pkgPath,
			OverrideCandidate: true,
		}}})
		if diagnosticsHaveErrors(diagnostics) {
			t.Fatalf("%s copy plan failed: %#v", pkgPath, diagnostics)
		}

		var packages []string
		for _, pkg := range plan.packages {
			packages = append(packages, pkg.path)
		}
		if !slices.Contains(packages, "hash") {
			t.Fatalf("%s copy plan is missing hash: %v", pkgPath, packages)
		}
	}
}

func TestOverrideRegistryPlansNestedOverrideMetadataDependencies(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	plan, diagnostics := owner.CopyPlan(context.Background(), &CompileRequest{
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	}, &PackageGraph{Nodes: []*PackageGraphNode{{
		PkgPath:           "github.com/hack-pad/safejs/internal/catch",
		OverrideCandidate: true,
	}}})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("copy plan failed: %#v", diagnostics)
	}

	var packages []string
	for _, pkg := range plan.packages {
		packages = append(packages, pkg.path)
	}

	depPkg := "syscall/js"
	nestedPkg := "github.com/hack-pad/safejs/internal/catch"
	for _, pkg := range []string{"builtin", depPkg, nestedPkg} {
		if !slices.Contains(packages, pkg) {
			t.Fatalf("missing %s in copy plan: %v", pkg, packages)
		}
	}
	if slices.Index(packages, depPkg) > slices.Index(packages, nestedPkg) {
		t.Fatalf("nested override dependency order is wrong: %v", packages)
	}
}

func TestCompilePackagesCopiesRuntimeOverrides(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod":  "module example.test/overridecopy\n\ngo 1.25.3\n",
		"main.go": "package main\nimport \"fmt\"\nfunc main() { fmt.Println(\"ok\") }\n",
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("compile failed: %v\n%#v", err, result.Diagnostics)
	}
	for _, pkg := range []string{"builtin", "errors", "fmt"} {
		if !slices.Contains(result.CopiedPackages, pkg) {
			t.Fatalf("missing copied package %s in %#v", pkg, result.CopiedPackages)
		}
	}
	for _, path := range []string{
		"@goscript/example.test/overridecopy/main.gs.ts",
		"@goscript/builtin/index.ts",
		"@goscript/fmt/index.ts",
	} {
		if _, err := os.Stat(filepath.Join(out, filepath.FromSlash(path))); err != nil {
			t.Fatalf("expected output file %s: %v", path, err)
		}
	}
}

func TestCompilePackagesAwaitsOverrideAsyncMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/overrideasync\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sync\"",
			"func main() {",
			"  var wg sync.WaitGroup",
			"  wg.Wait()",
			"}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "overrideasync", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(content), "await wg.value.Wait()") {
		t.Fatalf("override async method call was not awaited:\n%s", string(content))
	}
}

func TestCompilePackagesColorsInterfacesOfOverrideAsyncMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/overrideimpl\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/overrideimpl/impl\"",
			"type Runner interface { Run() int }",
			"func Use(r Runner) int { return r.Run() }",
			"func main() { println(Use(impl.New())) }",
			"",
		}, "\n"),
		"impl/impl.go": strings.Join([]string{
			"package impl",
			"type Impl struct{}",
			"func New() *Impl { return &Impl{} }",
			"func (i *Impl) Run() int { return 1 }",
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/overrideimpl/impl/index.ts", strings.Join([]string{
		"export class Impl {",
		"  public async Run(): Promise<number> { return 1 }",
		"}",
		"export function New(): Impl { return new Impl() }",
		"",
	}, "\n"))
	writeFixtureFile(t, overrideDir, "example.test/overrideimpl/impl/meta.json", `{"asyncMethods": {"Impl.Run": true}}`)
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:          moduleDir,
		OutputPath:   out,
		OverrideDirs: []string{overrideDir},
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "overrideimpl", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "Run(): number | globalThis.Promise<number>") {
		t.Fatalf("interface method implemented by an async override was not async:\n%s", text)
	}
}

func TestCompilePackagesPropagatesOverrideAsyncInterfaceMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/overrideasynciface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"net/http\"",
			"type client struct { rt http.RoundTripper }",
			"func (c *client) Do(req *http.Request) (*http.Response, error) {",
			"  return c.rt.RoundTrip(req)",
			"}",
			"func Ping(c *http.ClientConn, req *http.Request) error {",
			"  _, err := c.RoundTrip(req)",
			"  return err",
			"}",
			"func Use(c *client, req *http.Request) (*http.Response, error) {",
			"  return c.Do(req)",
			"}",
			"func main() {}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "overrideasynciface", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public async Do(req: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<[http.Response | $.VarRef<http.Response> | null, $.GoError]>",
		"return $.pointerValue<Exclude<http.RoundTripper, null>>($.pointerValue<client>(c).rt).RoundTrip(req)",
		"export async function Ping(",
		"let [, err] = await ",
		"export async function Use(c: client | $.VarRef<client> | null, req: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<[http.Response | $.VarRef<http.Response> | null, $.GoError]>",
		"return (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as client).Do(req) : client.prototype.Do.call(c, req))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAwaitsOverrideAsyncInterfaceMethodCalls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/overrideasyncinterfacemethod\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sync\"",
			"func Use(l sync.Locker) {",
			"  l.Lock()",
			"  l.Unlock()",
			"}",
			"func main() {}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "overrideasyncinterfacemethod", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Use(l: sync.Locker | null): globalThis.Promise<void>",
		"await (l !== null && (l as any).__isVarRef !== true && ((l as any).__goValue === undefined || (l as any).__goType?.charCodeAt(0) !== 42) ? (l as Exclude<sync.Locker, null>) : $.pointerValue<Exclude<sync.Locker, null>>(l)).Lock()",
		"(l !== null && (l as any).__isVarRef !== true && ((l as any).__goValue === undefined || (l as any).__goType?.charCodeAt(0) !== 42) ? (l as Exclude<sync.Locker, null>) : $.pointerValue<Exclude<sync.Locker, null>>(l)).Unlock()",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAwaitsNetHTTPServeHTTPOverrideMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/httpserveasync\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"net/http\"",
			"func Use(h http.Handler, hf http.HandlerFunc, mux *http.ServeMux, w http.ResponseWriter, r *http.Request) {",
			"  h.ServeHTTP(w, r)",
			"  hf.ServeHTTP(w, r)",
			"  mux.ServeHTTP(w, r)",
			"}",
			"func main() {}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "httpserveasync", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Use(",
		"await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<http.Handler, null>) : $.pointerValue<Exclude<http.Handler, null>>(h)).ServeHTTP($.pointerValueOrNil(w)!, r)",
		"await http.HandlerFunc_ServeHTTP(hf, $.pointerValueOrNil(w)!, r)",
		"await (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).ServeHTTP($.pointerValueOrNil(w)!, r) : http.ServeMux.prototype.ServeHTTP.call($.pointerValue<http.ServeMux>(mux), $.pointerValueOrNil(w)!, r))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAwaitsOverrideAsyncFunctions(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/overrideasyncfunc\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"io/fs\"",
			"  \"path/filepath\"",
			"  \"sync\"",
			")",
			"func main() {",
			"  var wg sync.WaitGroup",
			"  _ = filepath.WalkDir(\".\", func(path string, d fs.DirEntry, err error) error {",
			"    wg.Wait()",
			"    return nil",
			"  })",
			"}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "overrideasyncfunc", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(content), "await filepath.WalkDir") {
		t.Fatalf("override async function call was not awaited:\n%s", string(content))
	}
	if !strings.Contains(string(content), "$.functionValue(async") {
		t.Fatalf("walk callback was not lowered as async:\n%s", string(content))
	}
}

func TestCompilePackagesAwaitsIOFSStatOverride(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/iofsstat\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"io/fs\"",
			"type memFS struct{}",
			"func (memFS) Open(name string) (fs.File, error) { return nil, fs.ErrNotExist }",
			"func Use(fsys fs.FS) error {",
			"  _, err := fs.Stat(fsys, \"pkg\")",
			"  return err",
			"}",
			"func main() { _ = Use(memFS{}) }",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "iofsstat", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function Use(") {
		t.Fatalf("fs.Stat caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "await fs.Stat(") {
		t.Fatalf("io/fs Stat override call was not awaited:\n%s", text)
	}
}

func TestCompilePackagesAwaitsIOFSLstatOverride(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/iofslstat\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"io/fs\"",
			"type memFS struct{}",
			"func (memFS) Open(name string) (fs.File, error) { return nil, fs.ErrNotExist }",
			"func Use(fsys fs.FS) error {",
			"  _, err := fs.Lstat(fsys, \"pkg\")",
			"  return err",
			"}",
			"func main() { _ = Use(memFS{}) }",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "iofslstat", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function Use(") {
		t.Fatalf("fs.Lstat caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "await fs.Lstat(") {
		t.Fatalf("io/fs Lstat override call was not awaited:\n%s", text)
	}
}

func TestCompilePackagesReturnsIOFSSubOverrideTailCall(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/iofssub\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"io/fs\"",
			"type memFS struct{}",
			"func (memFS) Open(name string) (fs.File, error) { return nil, fs.ErrNotExist }",
			"func Use(fsys fs.FS) (fs.FS, error) {",
			"  return fs.Sub(fsys, \"pkg\")",
			"}",
			"func main() { _, _ = Use(memFS{}) }",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "iofssub", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function Use(") {
		t.Fatalf("fs.Sub caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "return fs.Sub(") {
		t.Fatalf("io/fs Sub override tail call was not returned:\n%s", text)
	}
}

func TestCompilePackagesAwaitsAsyncSlicesSortFuncComparator(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/slicesasyncsort\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"slices\"",
			"type Comparator interface { Less(a, b int) bool }",
			"func Use(c Comparator, values []int) {",
			"  slices.SortFunc(values, func(a, b int) int {",
			"    if c.Less(a, b) {",
			"      return -1",
			"    }",
			"    if c.Less(b, a) {",
			"      return 1",
			"    }",
			"    return 0",
			"  })",
			"}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "slicesasyncsort", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function Use") {
		t.Fatalf("caller was not marked async for slices.SortFunc:\n%s", text)
	}
	if !strings.Contains(text, "await slices.SortFunc") {
		t.Fatalf("slices.SortFunc call was not awaited:\n%s", text)
	}
	if !strings.Contains(text, "$.functionValue(async") {
		t.Fatalf("SortFunc comparator was not lowered as async:\n%s", text)
	}
}

func TestCompilePackagesElidesReflectValueCallTailReturn(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/reflectcallasync\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"reflect\"",
			"func Use(fn func()) []reflect.Value {",
			"  return reflect.ValueOf(fn).Call(nil)",
			"}",
			"func UseSlice(fn func(...int), args []reflect.Value) []reflect.Value {",
			"  return reflect.ValueOf(fn).CallSlice(args)",
			"}",
			"",
		}, "\n"),
	})
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: out,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "reflectcallasync", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function Use") {
		t.Fatalf("reflect.Value.Call caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, ".Call(null)") || strings.Contains(text, "return await ") {
		t.Fatalf("reflect.Value.Call tail return was not elided:\n%s", text)
	}
	if !strings.Contains(text, "export async function UseSlice") {
		t.Fatalf("reflect.Value.CallSlice caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, ".CallSlice(args)") || strings.Contains(text, "return await ") {
		t.Fatalf("reflect.Value.CallSlice tail return was not elided:\n%s", text)
	}
}

func TestOverrideParityVerifierResolvesEffectiveTypeScriptExports(t *testing.T) {
	files := map[string][]byte{
		"example.test/lib/index.ts": []byte(strings.Join([]string{
			"export { RenamedSource as Renamed } from './named.js'",
			"export type { TypeShape } from './types.js'",
			"export * from './star.js'",
			"export * from '@goscript/example.test/other/index.js'",
			"export { Picked } from '@goscript/example.test/other/index.js'",
			"export * from '@goscript/example.test/absent/index.js'",
			"",
		}, "\n")),
		"example.test/lib/named.ts":   []byte("export function RenamedSource(): void {}\n"),
		"example.test/lib/star.ts":    []byte("export class Star {}\n"),
		"example.test/lib/types.ts":   []byte("export interface TypeShape {}\n"),
		"example.test/other/index.ts": []byte("export function Other(): void {}\nexport function Picked(): void {}\n"),
	}
	exports := make(map[string]typeScriptExport)
	if err := collectTypeScriptExports("example.test/lib/index.ts", files, exports, make(map[string]bool)); err != nil {
		t.Fatal(err.Error())
	}
	for _, name := range []string{"Renamed", "TypeShape", "Star", "Other", "Picked"} {
		if !exports[name].present() {
			t.Fatalf("effective TypeScript exports missing %s: %v", name, exports)
		}
	}
	if exports["RenamedSource"].present() {
		t.Fatalf("named re-export source leaked into effective exports: %v", exports)
	}
	if !exports["Renamed"].value || exports["Renamed"].typ {
		t.Fatalf("renamed function export should be value-only: %#v", exports["Renamed"])
	}
	if !exports["TypeShape"].typ || exports["TypeShape"].value {
		t.Fatalf("type re-export should be type-only: %#v", exports["TypeShape"])
	}
	if !exports["Star"].value || !exports["Star"].typ {
		t.Fatalf("class star export should carry value and type shapes: %#v", exports["Star"])
	}
}

func TestOverrideParityVerifierValidatesNamedReExportSources(t *testing.T) {
	files := map[string][]byte{
		"example.test/lib/index.ts": []byte("export { Missing } from './named.js'\n"),
		"example.test/lib/named.ts": []byte("export function Present(): void {}\n"),
	}
	err := collectTypeScriptExports("example.test/lib/index.ts", files, make(map[string]typeScriptExport), make(map[string]bool))
	if err == nil {
		t.Fatalf("expected missing named re-export source to fail")
	}
	if !strings.Contains(err.Error(), "re-exports missing symbol Missing") {
		t.Fatalf("unexpected error: %v", err)
	}
}

func TestOverrideParityVerifierValidatesLocalNamedExportSources(t *testing.T) {
	files := map[string][]byte{
		"example.test/lib/index.ts": []byte("export { Missing }\n"),
	}
	err := collectTypeScriptExports("example.test/lib/index.ts", files, make(map[string]typeScriptExport), make(map[string]bool))
	if err == nil {
		t.Fatalf("expected missing local named export source to fail")
	}
	if !strings.Contains(err.Error(), "exports missing local value symbol Missing") {
		t.Fatalf("unexpected error: %v", err)
	}
}

func TestOverrideParityVerifierReportsStrictUnclassifiedSymbol(t *testing.T) {
	result, err := compileParityFixture(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
	}, "export function Present(): void {}\n")
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-unclassified")
}

func TestOverrideParityVerifierReportsMissingTypeScriptExport(t *testing.T) {
	result, err := compileParityFixture(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
		"Missing": {Status: overrideParityStatusReal},
	}, "export function Present(): void {}\n")
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-missing-export")
}

func TestOverrideParityVerifierRejectsTypeOnlyValueExport(t *testing.T) {
	result, err := compileParityFixture(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
		"Missing": {Status: overrideParityStatusReal},
	}, strings.Join([]string{
		"export function Present(): void {}",
		"export type Missing = unknown",
		"",
	}, "\n"))
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-missing-export")
}

func TestOverrideParityVerifierRejectsTypeOnlyStructExport(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/structparity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/structparity/lib\"",
			"func main() { _ = lib.StructExport{} }",
			"",
		}, "\n"),
		"lib/lib.go": strings.Join([]string{
			"package lib",
			"type StructExport struct{}",
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/structparity/lib/index.ts", "export type StructExport = {}\n")
	writeFixtureFile(t, overrideDir, "example.test/structparity/lib/parity.json", parityFixtureJSON(t, map[string]overrideParityEntry{
		"StructExport": {Status: overrideParityStatusReal},
	}))

	comp, err := NewCompiler(&Config{
		Dir:          moduleDir,
		OutputPath:   filepath.Join(t.TempDir(), "out"),
		OverrideDirs: []string{overrideDir},
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-missing-export")
}

func TestOverrideParityVerifierReportsBlockedTypeScriptExport(t *testing.T) {
	result, err := compileParityFixture(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
		"Missing": {Status: overrideParityStatusBlocked, Reason: "blocked by fixture"},
	}, strings.Join([]string{
		"export function Present(): void {}",
		"export function Missing(): void {}",
		"",
	}, "\n"))
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-unexpected-export")
}

func TestOverrideParityVerifierReportsBlockedGoUse(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/blockeduse\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/blockeduse/lib\"",
			"func main() { lib.Missing() }",
			"",
		}, "\n"),
		"lib/lib.go": strings.Join([]string{
			"package lib",
			"func Present() {}",
			"func Missing() {}",
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/blockeduse/lib/index.ts", "export function Present(): void {}\n")
	writeFixtureFile(t, overrideDir, "example.test/blockeduse/lib/parity.json", parityFixtureJSON(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
		"Missing": {Status: overrideParityStatusBlocked, Reason: "blocked by fixture"},
	}))

	comp, err := NewCompiler(&Config{
		Dir:          moduleDir,
		OutputPath:   filepath.Join(t.TempDir(), "out"),
		OverrideDirs: []string{overrideDir},
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err == nil {
		t.Fatalf("expected compile to fail")
	}
	requireDiagnosticCode(t, result.Diagnostics, "goscript/overrides:parity-blocked-use")
}

func TestOverrideParityVerifierAllowsDeferredMissingExports(t *testing.T) {
	result, err := compileParityFixture(t, map[string]overrideParityEntry{
		"Present": {Status: overrideParityStatusReal},
		"Missing": {Status: overrideParityStatusDeferred},
	}, "export function Present(): void {}\n")
	if err != nil {
		t.Fatalf("compile failed: %v\n%#v", err, result.Diagnostics)
	}
}

func TestOverrideParityVerifierReportsDeferredAtPhaseClose(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	facts, diagnostics := owner.Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}

	diagnostics = NewOverrideParityVerifier().VerifyNoDeferred(facts,
		"net/http",
		"net/http/httptest",
		"encoding/json",
		"mime",
		"time",
		"reflect",
		"math/bits",
		"strings",
		"strconv",
		"compress/zlib",
		"io",
		"hash",
		"internal/goarch",
		"os",
		"runtime",
		"runtime/pprof",
		"runtime/trace",
	)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override ledgers still contain deferred entries: %#v", diagnostics)
	}
}

func TestOverrideParityVerifierAcceptsPhase4Ledgers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/phase4parity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"compress/zlib\"",
			"  \"encoding/json\"",
			"  \"go/scanner\"",
			"  \"hash\"",
			"  \"io\"",
			"  \"math/bits\"",
			"  \"mime\"",
			"  \"os\"",
			"  \"reflect\"",
			"  \"strconv\"",
			"  \"strings\"",
			"  \"time\"",
			")",
			"var _ = json.Valid",
			"var _ = mime.TypeByExtension",
			"var _ = time.RFC1123",
			"var _ = reflect.VisibleFields",
			"var _ = bits.Rem32",
			"var _ = strings.ToValidUTF8",
			"var _ = strconv.FormatComplex",
			"var _ = zlib.NoCompression",
			"var _ io.ReadSeekCloser",
			"var _ = scanner.PrintError",
			"var _ hash.XOF",
			"var _ = os.ErrNoHandle",
			"func main() {}",
			"",
		}, "\n"),
	})
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: filepath.Join(t.TempDir(), "out"),
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("compile failed: %v\n%#v", err, result.Diagnostics)
	}
}

func TestOverrideParityVerifierAllowsRealFuncOfUse(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/funcparity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"reflect\"",
			"func main() {",
			"  _ = reflect.FuncOf(nil, nil, false)",
			"}",
			"",
		}, "\n"),
	})
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: filepath.Join(t.TempDir(), "out"),
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("expected reflect.FuncOf use to compile: %v\n%#v", err, result.Diagnostics)
	}
}

func TestOverrideParityVerifierAllowsRealMakeFuncUse(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/makefuncparity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"reflect\"",
			"func main() {",
			"  typ := reflect.FuncOf(nil, nil, false)",
			"  _ = reflect.MakeFunc(typ, func(args []reflect.Value) []reflect.Value { return nil })",
			"}",
			"",
		}, "\n"),
	})
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: filepath.Join(t.TempDir(), "out"),
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("expected reflect.MakeFunc use to compile: %v\n%#v", err, result.Diagnostics)
	}
}

func TestOverrideParityVerifierAllowsRealStructOfUse(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/structofparity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"reflect\"",
			"func main() {",
			"  _ = reflect.StructOf([]reflect.StructField{{Name: \"Count\", Type: reflect.TypeFor[int]()}})",
			"}",
			"",
		}, "\n"),
	})
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: filepath.Join(t.TempDir(), "out"),
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("expected reflect.StructOf use to compile: %v\n%#v", err, result.Diagnostics)
	}
}

func TestOverrideParityVerifierAllowsRealSliceAtUse(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/sliceatparity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"reflect\"",
			"  \"unsafe\"",
			")",
			"func main() {",
			"  buf := []byte{1, 2, 3}",
			"  _ = reflect.SliceAt(reflect.TypeFor[byte](), unsafe.Pointer(&buf[0]), len(buf))",
			"}",
			"",
		}, "\n"),
	})
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: filepath.Join(t.TempDir(), "out"),
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatalf("expected reflect.SliceAt use to compile: %v\n%#v", err, result.Diagnostics)
	}
}

func compileParityFixture(
	t *testing.T,
	symbols map[string]overrideParityEntry,
	index string,
) (*CompilationResult, error) {
	t.Helper()

	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/parity\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/parity/lib\"",
			"func main() { lib.Present() }",
			"",
		}, "\n"),
		"lib/lib.go": strings.Join([]string{
			"package lib",
			"func Present() {}",
			"func Missing() {}",
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/parity/lib/index.ts", index)
	writeFixtureFile(t, overrideDir, "example.test/parity/lib/index.test.ts", "import { Present } from './index.js'\nPresent()\n")
	writeFixtureFile(t, overrideDir, "example.test/parity/lib/parity.json", parityFixtureJSON(t, symbols))

	comp, err := NewCompiler(&Config{
		Dir:          moduleDir,
		OutputPath:   filepath.Join(t.TempDir(), "out"),
		OverrideDirs: []string{overrideDir},
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	return comp.CompilePackages(context.Background(), ".")
}

func parityFixtureJSON(t *testing.T, symbols map[string]overrideParityEntry) string {
	t.Helper()

	var b strings.Builder
	b.WriteString("{\"schemaVersion\":1,\"strict\":true,\"symbols\":{")
	names := make([]string, 0, len(symbols))
	for name := range symbols {
		names = append(names, name)
	}
	slices.Sort(names)
	for idx, name := range names {
		if idx != 0 {
			b.WriteByte(',')
		}
		entry := symbols[name]
		b.WriteString(strconv.Quote(name))
		b.WriteString(":{\"status\":")
		b.WriteString(strconv.Quote(string(entry.Status)))
		if entry.Reason != "" {
			b.WriteString(",\"reason\":")
			b.WriteString(strconv.Quote(entry.Reason))
		}
		if entry.Since != "" {
			b.WriteString(",\"since\":")
			b.WriteString(strconv.Quote(entry.Since))
		}
		b.WriteString("}")
	}
	b.WriteString("}}\n")
	return b.String()
}

func TestOverrideRegistryMarksDelegatedIOAsAsync(t *testing.T) {
	facts, diagnostics := NewOverrideRegistryOwner().Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}
	for pkg, methods := range map[string][]string{
		"io":            {"Reader.Read", "Writer.Write", "Closer.Close", "ReaderAt.ReadAt", "WriterAt.WriteAt", "LimitedReader.Read", "SectionReader.Read", "OffsetWriter.Write", "PipeReader.Read", "PipeWriter.Write"},
		"crypto/cipher": {"StreamReader.Read", "StreamWriter.Write", "StreamWriter.Close"},
		"crypto/ecdh":   {"Curve.GenerateKey", "x25519Curve.GenerateKey"},
		"encoding/json": {"Encoder.Encode"},
		"strings":       {"Replacer.WriteString", "replacer.WriteString"},
		"net/http":      {"Header.Write", "Response.Write", "maxBytesReader.Read", "maxBytesReader.Close"},
	} {
		metadata := facts.Metadata(pkg)
		for _, method := range methods {
			if !metadata.AsyncMethods[method] {
				t.Errorf("%s.%s can delegate asynchronous I/O but lacks async metadata", pkg, method)
			}
		}
	}
}

func TestOverrideRegistryCopiesIncrementalCodecAndMarksCompressionIO(t *testing.T) {
	owner := NewOverrideRegistryOwner()
	facts, diagnostics := owner.Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}
	for _, pkg := range []string{"compress/gzip", "compress/zlib"} {
		metadata := facts.Metadata(pkg)
		for _, method := range []string{"Writer.Write", "Writer.Flush", "Writer.Close"} {
			if !metadata.AsyncMethods[method] {
				t.Errorf("%s.%s lacks async metadata", pkg, method)
			}
		}
		if !metadata.AsyncFunctions["NewReader"] {
			t.Errorf("%s.NewReader lacks async metadata", pkg)
		}
		plan, diagnostics := owner.CopyPlan(context.Background(), &CompileRequest{RuntimeEmissionMode: RuntimeEmissionModeEmit}, &PackageGraph{Nodes: []*PackageGraphNode{{PkgPath: pkg, OverrideCandidate: true}}})
		if diagnosticsHaveErrors(diagnostics) {
			t.Fatalf("copy plan failed: %#v", diagnostics)
		}
		found := false
		for _, copied := range plan.packages {
			if copied.path == "internal/flateio" {
				found = true
				checksums := false
				for _, file := range copied.files {
					if file.path == "internal/flateio/checksum.ts" {
						checksums = true
					}
				}
				if !checksums {
					t.Errorf("%s copy plan omits codec checksums", pkg)
				}
			}
		}
		if !found {
			t.Errorf("%s copy plan omits incremental codec", pkg)
		}
	}
}

func TestOverrideRegistryReadsSyncInterfaces(t *testing.T) {
	// The embedded metadata declares some interfaces sync and not others.
	facts, diagnostics := NewOverrideRegistryOwner().Facts(context.Background())
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts failed: %#v", diagnostics)
	}
	for _, tc := range []struct {
		pkgPath, name string
		want          bool
	}{
		{pkgPath: "reflect", name: "Type", want: true},
		{pkgPath: "fmt", name: "Stringer", want: true},
		{pkgPath: "fmt", name: "State", want: true},
		{pkgPath: "sort", name: "Interface", want: true},
		{pkgPath: "io", name: "Reader"},
		// The scan state is the runtime's own and never suspends, but a
		// Scan method of a compiled type may await.
		{pkgPath: "fmt", name: "ScanState", want: true},
		{pkgPath: "fmt", name: "Scanner"},
	} {
		if got := facts.IsSyncInterface(tc.pkgPath, tc.name); got != tc.want {
			t.Errorf("IsSyncInterface(%s, %s) = %v, want %v", tc.pkgPath, tc.name, got, tc.want)
		}
	}
}

// compileSyncInterfaceOverride compiles a program that calls Getter.Get of an
// override package whose metadata declares Getter sync, with the impl
// override's extra TypeScript and metadata, and returns the main output.
func compileSyncInterfaceOverride(t *testing.T, extraGo, extraTS, asyncMethods string) string {
	t.Helper()

	// The impl package is an override with the given metadata.
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/syncover\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/syncover/impl\"",
			"func use(g impl.Getter) int { return g.Get() + 1 }",
			"func main() { println(use(impl.NewFast())) }",
			"",
		}, "\n"),
		"impl/impl.go": strings.Join([]string{
			"package impl",
			"type Getter interface { Get() int }",
			"type Fast struct{}",
			"func (Fast) Get() int { return 1 }",
			"func NewFast() Getter { return Fast{} }",
			extraGo,
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/syncover/impl/index.ts", strings.Join([]string{
		"export interface Getter { Get(): number | Promise<number> }",
		"export class Fast { public Get(): number { return 1 } }",
		"export function NewFast(): Getter { return new Fast() }",
		extraTS,
		"",
	}, "\n"))
	writeFixtureFile(t, overrideDir, "example.test/syncover/impl/meta.json",
		`{"syncInterfaces": {"Getter": true}, "asyncMethods": {`+asyncMethods+`}}`)

	// Compile the program and return its main file.
	out := filepath.Join(t.TempDir(), "out")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: out, OverrideDirs: []string{overrideDir}}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(out, "@goscript", "example.test", "syncover", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	return string(content)
}

func TestCompilePackagesClosesSyncOverrideInterfaces(t *testing.T) {
	// Every override value of Getter is sync, so use is sync and asserts the
	// result, whose TypeScript type admits a promise.
	text := compileSyncInterfaceOverride(t, "", "", "")
	if !strings.Contains(text, "export function use(g: impl.Getter | null): number") || !strings.Contains(text, ".Get() as number)") {
		t.Fatalf("a call of a sync override interface was not sync:\n%s", text)
	}

	// An override type whose metadata marks Get async makes use async.
	text = compileSyncInterfaceOverride(t,
		"type Slow struct{}\nfunc (*Slow) Get() int { return 2 }",
		"export class Slow { public async Get(): Promise<number> { return 2 } }",
		`"Slow.Get": true`)
	if !strings.Contains(text, "export async function use(g: impl.Getter | null)") {
		t.Fatalf("an async override implementation did not make the call async:\n%s", text)
	}
}

func TestScanOverrideBehaviorTestSymbolsEdgeCases(t *testing.T) {
	source := strings.Join([]string{
		"import { Foo, Bar as LocalBar, Unused } from './index.js'",
		"import type { TypeOnly } from './types.js'",
		"import * as ns from './ns.js'",
		"import { External } from 'pkg'",
		"// comment with Unused and ns.Commented",
		"const s = 'Unused ns.InString'",
		"const n = 123LocalBar",
		"const v = Foo() + LocalBar() + ns.Selected(TypeOnly, External)",
	}, "\n")
	got := scanOverrideBehaviorTestSymbols(source)
	for _, want := range []string{"Foo", "Bar", "Selected"} {
		if !got[want] {
			t.Fatalf("missing expected symbol %q in %v", want, got)
		}
	}
	for _, unwanted := range []string{"Unused", "TypeOnly", "External", "Commented", "InString"} {
		if got[unwanted] {
			t.Fatalf("unexpected symbol %q in %v", unwanted, got)
		}
	}
}

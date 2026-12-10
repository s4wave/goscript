package compiler

import (
	"context"
	"errors"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestCompilePackagesPropagatesImportedAsyncGenericInterfaceMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/importedgenericasynciface\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"import \"context\"",
			"type Watchable[T comparable] interface {",
			"  Get() T",
			"  Wait(ctx context.Context, old T) T",
			"}",
			"type Box[T comparable] struct { ch chan T; val T }",
			"func (b *Box[T]) Get() T { return b.val }",
			"func (b *Box[T]) Wait(ctx context.Context, old T) T {",
			"  select {",
			"  case v := <-b.ch:",
			"    return v",
			"  case <-ctx.Done():",
			"    return old",
			"  }",
			"}",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package importedgenericasynciface",
			"import (",
			"  \"context\"",
			"  \"example.test/importedgenericasynciface/dep\"",
			")",
			"func Use(ctx context.Context, w dep.Watchable[int], old int) int {",
			"  return w.Wait(ctx, old)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	service := NewCompileService()
	_, err := service.Compile(context.Background(), &CompileRequest{
		Patterns:            []string{".", "./dep"},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeAll,
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	})
	if err != nil {
		t.Fatal(err.Error())
	}
	depOutputFile := filepath.Join(outputDir, "@goscript", "example.test", "importedgenericasynciface", "dep", "dep.gs.ts")
	depContent, err := os.ReadFile(depOutputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	depText := string(depContent)
	for _, want := range []string{
		"Wait(__typeArgs: $.GenericTypeArgs | undefined, ctx: context.Context | null, old: any): any | globalThis.Promise<any>",
		"public async Wait(__typeArgs: $.GenericTypeArgs | undefined, ctx: context.Context | null, old: any): globalThis.Promise<any>",
	} {
		if !strings.Contains(depText, want) {
			t.Fatalf("missing %q in generated dep output:\n%s", want, depText)
		}
	}

	mainOutputFile := filepath.Join(outputDir, "@goscript", "example.test", "importedgenericasynciface", "main.gs.ts")
	mainContent, err := os.ReadFile(mainOutputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	mainText := string(mainContent)
	for _, want := range []string{
		"return $.callInterfaceMethod((w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<dep.Watchable, null>) : $.pointerValue<Exclude<dep.Watchable, null>>(w)), \"Wait\", __goscriptStatic0(), ctx, old)\n",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType(\"int\"), zero: () => 0 }})",
	} {
		if !strings.Contains(mainText, want) {
			t.Fatalf("missing %q in generated main output:\n%s", want, mainText)
		}
	}
}

func TestCompilePackagesPropagatesAsyncInterfaceMethodsFromTestImports(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/testimportasynciface\n\ngo 1.25.3\n",
		"iface/provider.go": strings.Join([]string{
			"package iface",
			"import \"context\"",
			"type Provider interface {",
			"  Create(context.Context) (string, error)",
			"}",
			"",
		}, "\n"),
		"impl/provider.go": strings.Join([]string{
			"package impl",
			"import (",
			"  \"context\"",
			"  \"example.test/testimportasynciface/iface\"",
			")",
			"type Provider struct { ch chan string }",
			"func NewProvider() iface.Provider {",
			"  return &Provider{ch: make(chan string, 1)}",
			"}",
			"func (p *Provider) Create(ctx context.Context) (string, error) {",
			"  select {",
			"  case p.ch <- \"ok\":",
			"  case <-ctx.Done():",
			"    return \"\", ctx.Err()",
			"  }",
			"  return <-p.ch, nil",
			"}",
			"",
		}, "\n"),
		"use.go": strings.Join([]string{
			"package testimportasynciface",
			"import (",
			"  \"context\"",
			"  \"example.test/testimportasynciface/iface\"",
			")",
			"func Use(ctx context.Context, p iface.Provider) (string, error) {",
			"  return p.Create(ctx)",
			"}",
			"",
		}, "\n"),
		"use_test.go": strings.Join([]string{
			"package testimportasynciface",
			"import (",
			"  \"context\"",
			"  \"testing\"",
			"  \"example.test/testimportasynciface/impl\"",
			")",
			"func TestUse(t *testing.T) {",
			"  p := impl.NewProvider()",
			"  got, err := p.Create(context.Background())",
			"  if err != nil || got != \"ok\" {",
			"    t.Fatal(got, err)",
			"  }",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	service := NewCompileService()
	_, err := service.Compile(context.Background(), &CompileRequest{
		Patterns:            []string{"."},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeAll,
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
		Tests:               true,
	})
	if err != nil {
		t.Fatal(err.Error())
	}

	ifaceOutputFile := filepath.Join(outputDir, "@goscript", "example.test", "testimportasynciface", "iface", "provider.gs.ts")
	ifaceContent, err := os.ReadFile(ifaceOutputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	ifaceText := string(ifaceContent)
	if want := "Create(_p0: context.Context | null): [string, $.GoError] | globalThis.Promise<[string, $.GoError]>"; !strings.Contains(ifaceText, want) {
		t.Fatalf("test-import implementation did not color interface method async:\n%s", ifaceText)
	}

	testOutputFile := filepath.Join(outputDir, "@goscript", "example.test", "testimportasynciface", "use_test.gs.ts")
	testContent, err := os.ReadFile(testOutputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	testText := string(testContent)
	if want := "let [got, err] = await (p !== null && (p as any).__isVarRef !== true && ((p as any).__goValue === undefined || (p as any).__goType?.charCodeAt(0) !== 42) ? (p as Exclude<iface.Provider, null>) : $.pointerValue<Exclude<iface.Provider, null>>(p)).Create(context.Background())"; !strings.Contains(testText, want) {
		t.Fatalf("test package call was not awaited:\n%s", testText)
	}
}

func TestCompilePackagesAwaitsAsyncInterfaceMethodSingleResultAssignment(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/asyncifaceassign\n\ngo 1.25.3\n",
		"iface/controller.go": strings.Join([]string{
			"package iface",
			"import \"context\"",
			"type Controller interface {",
			"  Execute(context.Context) error",
			"}",
			"",
		}, "\n"),
		"impl/controller.go": strings.Join([]string{
			"package impl",
			"import (",
			"  \"context\"",
			"  \"example.test/asyncifaceassign/iface\"",
			")",
			"type Controller struct { ch chan struct{} }",
			"func NewController() iface.Controller {",
			"  return &Controller{ch: make(chan struct{}, 1)}",
			"}",
			"func (c *Controller) Execute(ctx context.Context) error {",
			"  select {",
			"  case <-c.ch:",
			"    return nil",
			"  case <-ctx.Done():",
			"    return ctx.Err()",
			"  }",
			"}",
			"",
		}, "\n"),
		"use.go": strings.Join([]string{
			"package asyncifaceassign",
			"import (",
			"  \"context\"",
			"  \"example.test/asyncifaceassign/iface\"",
			")",
			"func Run(ctx context.Context, c iface.Controller) error {",
			"  err := c.Execute(ctx)",
			"  return err",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	service := NewCompileService()
	_, err := service.Compile(context.Background(), &CompileRequest{
		Patterns:            []string{".", "./iface", "./impl"},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeAll,
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	})
	if err != nil {
		t.Fatal(err.Error())
	}

	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "asyncifaceassign", "use.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if want := "let err = (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<iface.Controller, null>) : $.pointerValue<Exclude<iface.Controller, null>>(c)).Execute(ctx), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)"; !strings.Contains(text, want) {
		t.Fatalf("single-result async interface assignment was not awaited:\n%s", text)
	}
}

func TestCompilePackagesAwaitsInterfaceMethodCallInsideAsyncCallerWithoutKnownImplementation(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/asyncifaceunknownimpl\n\ngo 1.25.3\n",
		"iface/controller.go": strings.Join([]string{
			"package iface",
			"import \"context\"",
			"type Controller interface {",
			"  Execute(context.Context) error",
			"}",
			"",
		}, "\n"),
		"use.go": strings.Join([]string{
			"package asyncifaceunknownimpl",
			"import (",
			"  \"context\"",
			"  \"example.test/asyncifaceunknownimpl/iface\"",
			")",
			"func Run(ctx context.Context, c iface.Controller, ready <-chan struct{}) error {",
			"  select {",
			"  case <-ready:",
			"  default:",
			"  }",
			"  err := c.Execute(ctx)",
			"  return err",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	service := NewCompileService()
	_, err := service.Compile(context.Background(), &CompileRequest{
		Patterns:            []string{".", "./iface"},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeAll,
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	})
	if err != nil {
		t.Fatal(err.Error())
	}

	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "asyncifaceunknownimpl", "use.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if want := "let err = (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<iface.Controller, null>) : $.pointerValue<Exclude<iface.Controller, null>>(c)).Execute(ctx), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)"; !strings.Contains(text, want) {
		t.Fatalf("async caller did not await interface method with unknown implementation:\n%s", text)
	}
}

func TestCompilePackagesMarksNamedFunctionAsyncForInterfaceMethodCallWithoutKnownImplementation(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/syncifaceunknownimpl\n\ngo 1.25.3\n",
		"iface/controller.go": strings.Join([]string{
			"package iface",
			"import \"context\"",
			"type Controller interface {",
			"  Execute(context.Context) error",
			"}",
			"",
		}, "\n"),
		"use.go": strings.Join([]string{
			"package syncifaceunknownimpl",
			"import (",
			"  \"context\"",
			"  \"example.test/syncifaceunknownimpl/iface\"",
			")",
			"func Run(ctx context.Context, c iface.Controller) error {",
			"  err := c.Execute(ctx)",
			"  return err",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	service := NewCompileService()
	_, err := service.Compile(context.Background(), &CompileRequest{
		Patterns:            []string{".", "./iface"},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeAll,
		RuntimeEmissionMode: RuntimeEmissionModeEmit,
	})
	if err != nil {
		t.Fatal(err.Error())
	}

	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "syncifaceunknownimpl", "use.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Run(ctx: context.Context | null, c: iface.Controller | null): globalThis.Promise<$.GoError>",
		"let err = (__goscriptAwait = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<iface.Controller, null>) : $.pointerValue<Exclude<iface.Controller, null>>(c)).Execute(ctx), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesMarksSelectReturningIfElseCasesUnreachable(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/select-if-else\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"context\"",
			"func finish(ctx context.Context, ch <-chan int, client bool) (int, error) {",
			"  select {",
			"  case <-ch:",
			"    if client {",
			"      return 1, nil",
			"    } else {",
			"      return 2, nil",
			"    }",
			"  case <-ctx.Done():",
			"    return 3, ctx.Err()",
			"  }",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "select-if-else", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function finish(ctx: context.Context | null, ch: $.Channel<number> | null, client: boolean): globalThis.Promise<[number, $.GoError]>",
		"if (__goscriptSelect0HasReturn) {",
		"throw new globalThis.Error(\"unreachable select\")",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAddsUnreachableReturnFallback(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/select-named\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"context\"",
			"func wait(ctx context.Context, ch <-chan error) (rerr error) {",
			"  select {",
			"  case <-ctx.Done():",
			"    return context.Canceled",
			"  case err := <-ch:",
			"    return err",
			"  }",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "select-named", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function wait(ctx: context.Context | null, ch: $.Channel<$.GoError> | null): globalThis.Promise<$.GoError>",
		"let rerr: $.GoError = null! as $.GoError",
		"throw new globalThis.Error(\"goscript: unreachable return\")",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAnnotatesShortDeclInterfaceValues(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/interface-short-decl\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Reader interface { Read() int }",
			"type impl struct{ value int }",
			"func (i *impl) Read() int { return i.value }",
			"func replacement() Reader { return &impl{value: 2} }",
			"func use(r Reader, swap bool) int {",
			"  if r == nil {",
			"    return 0",
			"  }",
			"  current := r",
			"  if swap {",
			"    current = replacement()",
			"  }",
			"  return current.Read()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "interface-short-decl", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "let current: Reader | null = r") {
		t.Fatalf("missing interface short declaration annotation:\n%s", text)
	}
}

func TestCompilePackagesPropagatesImmediateFuncLitAsync(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/immediate-func-lit-async\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sync\"",
			"type resolver struct {",
			"  parent *resolver",
			"  mutex sync.Mutex",
			"}",
			// The mutex's address escapes, so its Lock stays async.
			"func (r *resolver) locker() sync.Locker { return &r.mutex }",
			"func (r *resolver) lookup() (int, error) {",
			"  value := func() int {",
			"    r.mutex.Lock()",
			"    defer r.mutex.Unlock()",
			"    return 7",
			"  }()",
			"  if r.parent != nil {",
			"    return r.parent.lookup()",
			"  }",
			"  return value, nil",
			"}",
			"func use(r *resolver) (int, error) {",
			"  return r.lookup()",
			"}",
			"func main() {}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "immediate-func-lit-async", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public async lookup(): globalThis.Promise<[number, $.GoError]>",
		"return resolver.prototype.lookup.call((r$ as resolver).parent)",
		"export async function use(r: resolver | $.VarRef<resolver> | null): globalThis.Promise<[number, $.GoError]>",
		"return (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as resolver).lookup() : resolver.prototype.lookup.call(r))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if strings.Contains(text, "const __goscriptReturn0 = resolver.prototype.lookup.call") {
		t.Fatalf("immediate func-literal async method call was not awaited:\n%s", text)
	}
}

func TestCompilePackagesParenthesizesAsyncFieldReceivers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/asyncfield\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Result struct { ok bool }",
			"type Box struct { ch chan int }",
			"func (b *Box) next() Result {",
			"  b.ch <- 1",
			"  return Result{ok: true}",
			"}",
			"func (b *Box) OK() bool {",
			"  return b.next().ok",
			"}",
			"func main() {",
			"  box := &Box{ch: make(chan int, 1)}",
			"  println(box.OK())",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "asyncfield", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return (await (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as Box).next() : Box.prototype.next.call(b))).ok") {
		t.Fatalf("async field receiver was not parenthesized:\n%s", text)
	}
	if strings.Contains(text, "return await Box.prototype.next.call(b).ok") {
		t.Fatalf("async field receiver selected the promise before await:\n%s", text)
	}
}

func TestCompilePackagesAwaitsAsyncMethodValuesInAssignmentsAndReceivers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/asyncmethodvalues\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package asyncmethodvalues",
			"import \"reflect\"",
			"type Entry struct { value any }",
			"type Holder struct { entry *Entry }",
			"func (e *Entry) WithField(key string, value any) *Entry {",
			"  return e.WithFields(map[string]any{key: value})",
			"}",
			"func (e *Entry) WithFields(fields map[string]any) *Entry {",
			"  for _, value := range fields {",
			"    if t := reflect.TypeOf(value); t != nil {",
			"      switch {",
			"      case t.Kind() == reflect.Func:",
			"        e.value = value",
			"      }",
			"    }",
			"  }",
			"  return e",
			"}",
			"func (e *Entry) Warn(msg string) {}",
			"func Use(entry *Entry) {",
			"  le := entry.WithField(\"first\", func(){})",
			"  h := Holder{entry: entry.WithField(\"holder\", func(){})}",
			"  _ = h",
			"  le.WithField(\"second\", func(){}).Warn(\"done\")",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "asyncmethodvalues", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public async WithField(key: string, value: any): globalThis.Promise<Entry | $.VarRef<Entry> | null>",
		"let le = await Entry.prototype.WithField.call(entry, \"first\",",
		"const __goscriptLiteralField0 = await Entry.prototype.WithField.call(entry, \"holder\",",
		"Entry.prototype.Warn.call(await Entry.prototype.WithField.call(le, \"second\",",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	for _, bad := range []string{
		"let le: Entry | $.VarRef<Entry> | null = Entry.prototype.WithField.call",
		"const __goscriptLiteralField0 = Entry.prototype.WithField.call",
		"Entry.prototype.Warn.call(Entry.prototype.WithField.call",
	} {
		if strings.Contains(text, bad) {
			t.Fatalf("async method value was consumed without await at %q:\n%s", bad, text)
		}
	}
}

func TestCompilePackagesWidensErrorInterfaceABI(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/syncerrorstring\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package syncerrorstring",
			"type wrappedError struct {",
			"  cause error",
			"  msg string",
			"}",
			"func (w *wrappedError) Error() string {",
			"  return w.msg + \": \" + w.cause.Error()",
			"}",
			"type healthError struct {",
			"  cause error",
			"  health string",
			"}",
			"type HealthError interface {",
			"  error",
			"  GetHealth() string",
			"}",
			"func (h *healthError) Error() string {",
			"  if h.cause != nil {",
			"    return h.cause.Error()",
			"  }",
			"  return h.health",
			"}",
			"func (h *healthError) GetHealth() string { return h.health }",
			"type baseError string",
			"func (b baseError) Error() string { return string(b) }",
			"func NewWrapped() error {",
			"  return &wrappedError{msg: \"load\", cause: &healthError{cause: baseError(\"missing\")}}",
			"}",
			"func ReadHealthError(h HealthError) string {",
			"  return h.Error()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "syncerrorstring", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		// The interface member carries the widened GoError ABI so any
		// implementation may render asynchronously.
		"Error(): string | globalThis.Promise<string>",
		// Concrete implementations become async and await inner error
		// dispatch whose text may resolve on the microtask queue.
		"public async Error(): globalThis.Promise<string>",
		" + (__goscriptAwait = $.pointerValue<Exclude<$.GoError, null>>((w$ as wrappedError).cause).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	for _, bad := range []string{
		// A rendered operand must never collapse into "[object Promise]" or
		// lose its await by stringifying the promise in place.
		"String(await $.pointerValue<Exclude<$.GoError, null>>($.pointerValue<wrappedError>(w).cause).Error())",
	} {
		if strings.Contains(text, bad) {
			t.Fatalf("error rendering collapsed a promise at %q:\n%s", bad, text)
		}
	}
}

func TestCompilePackagesScopesIfInitDeclarations(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/ifinit\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func pair() (string, bool) {",
			"  return \"value\", true",
			"}",
			"func main() {",
			"  if value, ok := pair(); ok {",
			"    println(value)",
			"  }",
			"  if value, ok := pair(); ok {",
			"    println(value)",
			"  }",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "ifinit", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if strings.Count(string(content), "{\n\t\tlet [value, ok] = pair()") != 2 {
		t.Fatalf("if init declarations were not block scoped:\n%s", string(content))
	}
}

func TestCompilePackagesLowersSwitchesAndFunctionValueCalls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/switchcall\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func main() {",
			"  value := 2",
			"  switch value {",
			"  case 1:",
			"    println(\"one\")",
			"  case 2, 3:",
			"    local := \"two-three\"",
			"    println(local)",
			"  default:",
			"    println(\"other\")",
			"  }",
			"  switch {",
			"  case value > 1:",
			"    println(\"positive\")",
			"  }",
			"Block:",
			"  for value > 0 {",
			"    switch value {",
			"    case 2:",
			"      value--",
			"      fallthrough",
			"    case 1:",
			"      break Block",
			"    }",
			"  }",
			"Again:",
			"  value--",
			"  if value > 0 {",
			"    goto Again",
			"  }",
			"Drive:",
			"  window := value + 1",
			"  if window < 0 {",
			"    goto Drive",
			"  }",
			"  println(window)",
			"  release := func() { println(\"release\") }",
			"  rel := &release",
			"  (*rel)()",
			"  wrapped := func() {",
			"    defer println(\"wrapped deferred\")",
			"    println(\"wrapped body\")",
			"  }",
			"  wrapped()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "switchcall", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"switch (value) {",
		"case 2:",
		"case 3:",
		"let local = \"two-three\"",
		"switch ((true as boolean)) {",
		"Block: while (value > 0)",
		"break Block",
		"Again: while (true)",
		"continue Again",
		"Drive: while (true)",
		"var window = value + 1",
		"await $.println(window)",
		"($.pointerValue<(() => void) | null>(rel))!()",
		"$.functionValue(async () => {\n\t\tawait using __defer = new $.AsyncDisposableStack()",
		"__defer.defer(async () => { await $.println(\"wrapped deferred\") })",
		"await $.println(\"wrapped body\")",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if strings.Count(text, "\t\tbreak\n") < 3 {
		t.Fatalf("switch cases were not rendered with implicit breaks:\n%s", text)
	}
	if strings.Contains(text, "fallthrough") {
		t.Fatalf("fallthrough marker leaked into generated output:\n%s", text)
	}
}

func TestCompilePackagesLowersMethodValuesWithFixedParameters(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/methodvalue\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Counter int",
			"func (c Counter) Add(n int) int {",
			"  return int(c) + n",
			"}",
			"type Runner struct{}",
			"func (r Runner) Run() {",
			"  println(\"run\")",
			"}",
			"func main() {",
			"  c := Counter(4)",
			"  add := c.Add",
			"  println(add(3))",
			"  r := Runner{}",
			"  run := r.Run",
			"  run()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "methodvalue", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"$.functionValue(((__receiver) => (n: number) => Counter_Add(__receiver, n))(c), ({ kind: $.TypeKind.Function",
		"$.functionValue(((__receiver) => () => __receiver.Run())(",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	// Only method values are checked here: named value type method
	// registrations use the generic method descriptor form.
	for line := range strings.SplitSeq(text, "\n") {
		if strings.Contains(line, "$.functionValue(") && strings.Contains(line, "...args: any[]") {
			t.Fatalf("method value lowering still uses spread args:\n%s", text)
		}
	}
}

func TestCompilePackagesLowersSortSearchCallbackAsAsyncCompatible(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/sync-callback\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sort\"",
			"type Item interface {",
			"  Name() string",
			"}",
			"type Items interface {",
			"  Len() int",
			"  Get(i int) Item",
			"}",
			"func Lookup(items Items, name string) int {",
			"  return sort.Search(items.Len(), func(i int) bool {",
			"    item := items.Get(i)",
			"    if item == nil {",
			"      return true",
			"    }",
			"    return item.Name() >= name",
			"  })",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "sync-callback", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"return sort.Search(",
		"$.functionValue(async (i: number): globalThis.Promise<boolean> => {",
		"let item = (__goscriptAwait = (items !== null && (items as any).__isVarRef !== true && ((items as any).__goValue === undefined || (items as any).__goType?.charCodeAt(0) !== 42) ? (items as Exclude<Items, null>) : $.pointerValue<Exclude<Items, null>>(items)).Get(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesQualifiesImportedTypesInSignaturesAndZeroValues(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/qualified\n\ngo 1.25.3\n",
		"lib/lib.go": strings.Join([]string{
			"package lib",
			"type Box struct {",
			"  Value int",
			"}",
			"type Header map[string][]string",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"example.test/qualified/lib\"",
			"  \"sync/atomic\"",
			")",
			"type Holder struct {",
			"  Box lib.Box",
			"  Boxes []lib.Box",
			"  Header lib.Header",
			"  Fn func(lib.Box) (lib.Box, error)",
			"  Ptr atomic.Pointer[func()]",
			"}",
			"func Use(fn func(lib.Box) (lib.Box, error), box lib.Box) (lib.Box, error) {",
			"  return fn(box)",
			"}",
			"func main() {",
			"  _ = Holder{}",
			"  _, _ = Use(func(box lib.Box) (lib.Box, error) { return box, nil }, lib.Box{})",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "qualified", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"Box: lib.Box",
		"Boxes: $.Slice<lib.Box>",
		"Header: lib.Header",
		"Fn: ((_p0: lib.Box) => [lib.Box, $.GoError] | globalThis.Promise<[lib.Box, $.GoError]>) | null",
		"Ptr: atomic.Pointer<(() => void) | null>",
		"this.Header = Header$ ?? (null! as lib.Header)",
		"new lib.Box(true)",
		"$.markAsStructValue(new atomic.Pointer<(() => void) | null>())",
		"export function Use(fn: ((_p0: lib.Box) => [lib.Box, $.GoError] | globalThis.Promise<[lib.Box, $.GoError]>) | null, box: lib.Box): [lib.Box, $.GoError]",
		"$.functionValue((box: lib.Box): [lib.Box, $.GoError] => {",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesLowersUnaryBitwiseComplement(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/unary-bitwise\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"var value = 1",
			"var wide uint64 = 1",
			"var signed int64 = 1",
			"func invert(crc uint64) uint64 {",
			"  return ^crc",
			"}",
			"func main() {",
			"  mask := 7",
			"  mask &^= 3",
			"  println(^value, ^wide, ^signed, invert(wide), value &^ 3, mask, 0700)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "unary-bitwise", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"return $.uint64Xor(crc, -1n)",
		"mask = $.intAndNot(mask, 3)",
		"$.println((-(value) - 1), $.uint64Xor(wide, -1n), $.int64Xor(signed, -1n), invert(wide), $.intAndNot(value, 3), mask, 0o700)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesParenthesizesRepeatedUnarySigns(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/unary-signs\n\ngo 1.25.3\n",
		"constants.go": strings.Join([]string{
			"package main",
			"const extOffset = -0x1000",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"type Extension int32",
			"type LoadExtension struct { Num Extension }",
			"func Decode(k int32) LoadExtension {",
			"  return LoadExtension{Num: Extension(-extOffset + k)}",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "unary-signs", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "--4096") {
		t.Fatalf("generated invalid decrement token:\n%s", text)
	}
	if !strings.Contains(text, "-(-4096) + k") {
		t.Fatalf("missing parenthesized negative constant:\n%s", text)
	}
}

func TestCompilePackagesNormalizesWideIntegerReturnTargets(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/wide-return\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"hash\"",
			"func Read(h hash.Hash64) uint64 {",
			"  return h.Sum64()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "wide-return", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<hash.Hash64, null>) : $.pointerValue<Exclude<hash.Hash64, null>>(h)).Sum64()") {
		t.Fatalf("missing uint64 return passthrough:\n%s", text)
	}
}

func TestCompilePackagesUnwrapsImportedVarRefValueMethodReceiver(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/imported-varref-receiver\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type Info struct { Count int }",
			"func (i Info) Enabled() bool { return i.Count > 0 }",
			"func addInfo(i *Info) { i.Count = 1 }",
			"var CPU Info",
			"func init() { addInfo(&CPU) }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/imported-varref-receiver/dep\"",
			"func Enabled() bool {",
			"  return dep.CPU.Enabled()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "imported-varref-receiver", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)

	// Enabled does not modify its receiver, so the value is not copied.
	if !strings.Contains(text, "$.pointerValue<dep.Info>(dep.CPU).Enabled()") {
		t.Fatalf("missing imported VarRef receiver unwrap:\n%s", text)
	}
	if strings.Contains(text, "$.cloneStructValue(dep.CPU))") {
		t.Fatalf("imported VarRef receiver stayed wrapped:\n%s", text)
	}
}

func TestCompilePackagesUnwrapsOverridePointerMethodReceiver(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/override-pointer-receiver\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sync/atomic\"",
			"func Read(active *atomic.Int32) int32 {",
			"  return active.Load()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "override-pointer-receiver", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "atomic.Int32.prototype.Load.call($.pointerValue<atomic.Int32>(active))") {
		t.Fatalf("override pointer receiver was not unwrapped:\n%s", text)
	}
	if strings.Contains(text, "atomic.Int32.prototype.Load.call(active)") {
		t.Fatalf("override pointer receiver stayed wrapped:\n%s", text)
	}
}

func TestCompilePackagesUsesRuntimeValueForAbsentSelectedReceiverType(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/selected-receiver-import\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"net/http\"",
			"func URLString(req *http.Request) string {",
			"  return req.URL.String()",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "selected-receiver-import", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "URL.prototype.String.call") {
		t.Fatalf("selected receiver method call used unqualified type:\n%s", text)
	}
	if !strings.Contains(text, "$.pointerValue<http.Request>(req).URL.String()") {
		t.Fatalf("selected receiver method call did not use runtime value method:\n%s", text)
	}
}

func TestCompilePackagesUnwrapsImportedArrayPackageVarReads(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/imported-array-var\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"var Table = [2]int{3, 5}",
			"func touch(v *[2]int) { v[0]++ }",
			"func init() { touch(&Table) }",
			"func Sum(v [2]int) int { return v[0] + v[1] }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/imported-array-var/dep\"",
			"func Read() int {",
			"  return dep.Table[1] + dep.Sum(dep.Table)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "imported-array-var", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"($.pointerValue<number[]>(dep.Table))[1]",
		"dep.Sum($.cloneArrayValue($.pointerValue<number[]>(dep.Table),",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing imported array package var read %q:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAddressesImportedArrayPackageVarsAsRefs(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/imported-array-var-address\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"var Table = [2]int{3, 5}",
			"func touch(v *[2]int) { v[0]++ }",
			"func init() { touch(&Table) }",
			"func SumPtr(v *[2]int) int { return v[0] + v[1] }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/imported-array-var-address/dep\"",
			"func Read() int {",
			"  return dep.SumPtr(&dep.Table)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "imported-array-var-address", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "dep.SumPtr(dep.Table)") {
		t.Fatalf("missing imported array package var address:\n%s", text)
	}
	if strings.Contains(text, "dep.SumPtr($.pointerValue<number[]>(dep.Table))") ||
		strings.Contains(text, "$.fieldRef(dep, \"Table\")") {
		t.Fatalf("imported array package var address was lowered as a read or field:\n%s", text)
	}
}

func TestCompilePackagesUnwrapsAliasedArrayPackageVarReads(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/aliased-array-var\n\ngo 1.25.3\n",
		"table.go": strings.Join([]string{
			"package main",
			"var Table = [2]int{3, 5}",
			"func touch(v *[2]int) { v[0]++ }",
			"func init() { touch(&Table) }",
			"func Sum(v [2]int) int { return v[0] + v[1] }",
			"",
		}, "\n"),
		"read.go": strings.Join([]string{
			"package main",
			"func Read() int {",
			"  return Table[1] + Sum(Table)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "aliased-array-var", "read.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"($.pointerValue<number[]>(__goscript_table.Table))[1]",
		"Sum($.cloneArrayValue($.pointerValue<number[]>(__goscript_table.Table),",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing aliased array package var read %q:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAddressesAliasedArrayPackageVarsAsRefs(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/aliased-array-var-address\n\ngo 1.25.3\n",
		"table.go": strings.Join([]string{
			"package main",
			"var Table = [2]int{3, 5}",
			"func touch(v *[2]int) { v[0]++ }",
			"func init() { touch(&Table) }",
			"func SumPtr(v *[2]int) int { return v[0] + v[1] }",
			"",
		}, "\n"),
		"read.go": strings.Join([]string{
			"package main",
			"func Read() int {",
			"  return SumPtr(&Table)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "aliased-array-var-address", "read.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "SumPtr(__goscript_table.Table)") {
		t.Fatalf("missing aliased array package var address:\n%s", text)
	}
	if strings.Contains(text, "SumPtr($.pointerValue<number[]>(__goscript_table.Table))") {
		t.Fatalf("aliased array package var address was lowered as a read:\n%s", text)
	}
}

func TestCompileSourceToTypeScriptCompilesSingleFile(t *testing.T) {
	output, err := CompileSourceToTypeScript("package main\nfunc main() { println(\"hi\") }\n", "main")
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(output, "$.println(\"hi\")") {
		t.Fatalf("missing println in generated output:\n%s", output)
	}
}

func TestTypeScriptEmitOwnerEmitsToMemoryOnDiskPath(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod":  "module example.test/memoryemit\n\ngo 1.25.3\n",
		"main.go": "package main\nfunc main() { println(\"memory\") }\n",
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	req := &CompileRequest{
		Patterns:            []string{"."},
		Dir:                 moduleDir,
		OutputPath:          outputDir,
		DependencyMode:      DependencyModeRequested,
		RuntimeEmissionMode: RuntimeEmissionModeReference,
	}
	service := NewCompileService()
	graph, diagnostics := service.graphOwner.Load(context.Background(), req)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("graph diagnostics: %#v", diagnostics)
	}
	files, program, diagnostics := service.CompileGraphToMemory(context.Background(), graph, LoweringOptions{})
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("memory emit diagnostics: %#v", diagnostics)
	}
	path := "@goscript/example.test/memoryemit/main.gs.ts"
	if !strings.Contains(files[path], "$.println(\"memory\")") {
		t.Fatalf("missing in-memory output: %#v", files)
	}
	if _, diagnostics := service.emitterOwner.Emit(context.Background(), req, program, nil); diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("disk emit diagnostics: %#v", diagnostics)
	}
	content, err := os.ReadFile(filepath.Join(outputDir, filepath.FromSlash(path)))
	if err != nil {
		t.Fatal(err.Error())
	}
	if string(content) != files[path] {
		t.Fatalf("disk and memory emit diverged:\n%s\n---\n%s", string(content), files[path])
	}
}

func TestCompilePackagesLowersNamedStructConversionWithTypedAsyncFact(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/namedstructconvert\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Source struct { Value int }",
			"type Target Source",
			"func Make() Source {",
			"  ch := make(chan Source, 1)",
			"  ch <- Source{Value: 7}",
			"  return <-ch",
			"}",
			"func Convert() Target {",
			"  return Target(Make())",
			"}",
			"func ConvertLiteral() Target {",
			"  return Target(func() Source {",
			"    ch := make(chan Source, 1)",
			"    ch <- Source{Value: 9}",
			"    return <-ch",
			"  }())",
			"}",
			"func main() { println(Convert().Value) }",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "namedstructconvert", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "await (async () => { const __goscriptConvert") {
		t.Fatalf("missing async named struct conversion:\n%s", text)
	}
	if !strings.Contains(text, "new Target(true, __goscriptConvert") {
		t.Fatalf("missing typed named struct conversion target:\n%s", text)
	}
	if !strings.Contains(text, "const __goscriptConvert1 = await (async ") {
		t.Fatalf("missing async fact from function literal conversion source:\n%s", text)
	}
}

func requireDiagnostic(t *testing.T, err error, code string) {
	t.Helper()

	var compileErr *CompileError
	if !errors.As(err, &compileErr) {
		t.Fatalf("expected CompileError, got %T: %v", err, err)
	}
	for _, diag := range compileErr.Diagnostics {
		if diag.Code == code {
			return
		}
	}
	t.Fatalf("missing diagnostic %q in %#v", code, compileErr.Diagnostics)
}

func TestCompilePackagesAwaitsAsyncErrorMethod(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/errasync\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"",
			"// formatter is implemented outside the compiled package, so its",
			"// methods color async through unknown-interface handling.",
			"type formatter interface {",
			"	Format() string",
			"}",
			"",
			"var active formatter",
			"",
			"type boom struct{}",
			"",
			"func (b *boom) Error() string {",
			"	return active.Format()",
			"}",
			"",
			"func main() {",
			"	var err error = &boom{}",
			"	msg := err.Error()",
			"	println(msg, len(msg))",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "errasync", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	// The concrete Error implementation must be async: it dispatches an
	// unknown-interface method that may suspend.
	if !strings.Contains(text, "async Error()") {
		t.Fatalf("expected async Error() implementation in generated output:\n%s", text)
	}
	// Dispatching Error() through the error interface must await the
	// implementation instead of storing a Promise in a string variable.
	if !strings.Contains(text, "msg = (__goscriptAwait = ") || !strings.Contains(text, "? await __goscriptAwait") || !strings.Contains(text, ".Error()") {
		t.Fatalf("error interface dispatch did not await async implementation:\n%s", text)
	}
}

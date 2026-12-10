package compiler

import (
	"context"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

func TestCompilePackagesInfersGenericTypeArgsFromNamedArgument(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/genericnamedarg\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package genericnamedarg",
			"type Source interface { Load() int }",
			"type auto struct{}",
			"func (a *auto) Load() int { return 7 }",
			"type key[T any] struct { name string }",
			"type entry struct { factory any }",
			"var entries = map[string]*entry{}",
			"func NewKey[T any](name string) key[T] {",
			"  entries[name] = &entry{}",
			"  return key[T]{name: name}",
			"}",
			"func Register[T any](key key[T], factory func() T) {",
			"  entries[key.name].factory = factory",
			"}",
			"func Get[T any](key key[T]) T {",
			"  f := entries[key.name].factory",
			"  return f.(func() T)()",
			"}",
			"type typedLoader[T any] struct { value T }",
			"func (t *typedLoader[T]) Load() T { return t.value }",
			"func GetTyped[T any](v any) T {",
			"  src := v.(interface { Load() T })",
			"  return src.Load()",
			"}",
			"var loader = NewKey[Source](\"source\")",
			"func Use() int {",
			"  Register(loader, func() Source { return &auto{} })",
			"  src := Get(loader)",
			"  return src.Load() + GetTyped[int](&typedLoader[int]{value: 5})",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "genericnamedarg", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"await Get(__goscriptStatic",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: \"genericnamedarg.Source\", zero: () => null, methods: {Load: (receiver: any) => receiver.Load()} }})",
		"return $.mustTypeAssert<(() => any | globalThis.Promise<any>) | null>(f, ({ kind: $.TypeKind.Function, params: [], results: [__typeArgs?.[\"T\"]?.type ?? { kind: $.TypeKind.Interface, methods: [] }] } as $.FunctionTypeInfo))!()",
		"$.mustTypeAssert<any>(v, { kind: $.TypeKind.Interface, methods: [{ name: \"Load\", args: [], returns: [{ name: \"_r0\", type: __typeArgs?.[\"T\"]?.type ?? { kind: $.TypeKind.Interface, methods: [] } }] }] })",
		"return (__goscriptAwait = (src !== null && (src as any).__isVarRef !== true && ((src as any).__goValue === undefined || (src as any).__goType?.charCodeAt(0) !== 42) ? (src as Exclude<Source, null>) : $.pointerValue<Exclude<Source, null>>(src)).Load(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAttachesFunctionLiteralTypeInfo(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/function-type-info\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Callback func(value int) string",
			"func call(cb Callback) string {",
			"  return cb(1)",
			"}",
			"func main() {",
			"  fn := func(value int) string {",
			"    return \"\"",
			"  }",
			"  var zero Callback",
			"  var cb Callback = nil",
			"  _ = fn",
			"  _ = zero",
			"  _ = cb",
			"  _ = call(fn)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "function-type-info", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type Callback = ((value: number) => string | globalThis.Promise<string>) | null",
		"export function call(cb: Callback | null): string {\n\treturn (cb!(1) as string)",
		"let zero: Callback | null = null! as Callback | null",
		"let cb: Callback | null = (null as Callback | null)",
		"$.functionValue((value: number): string => {",
		"kind: $.TypeKind.Function",
		"params: [/* @__PURE__ */ $.basicType(\"int\")]",
		"results: [/* @__PURE__ */ $.basicType(\"string\")]",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesEmitsRecursiveFunctionTypeInfo(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/recursive-function-type\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Handler func(Handler) Handler",
			"type Holder struct { Next Handler }",
			"func main() { _ = Holder{} }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "recursive-function-type", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type Handler = ((_p0: ((_p0: Handler | null) => Handler | null | globalThis.Promise<Handler | null>) | null) => Handler | null | globalThis.Promise<Handler | null>) | null",
		"{ name: \"Next\", key: \"Next\", type: ({ kind: $.TypeKind.Function, name: \"main.Handler\"",
		"params: [{ kind: $.TypeKind.Function, params: [], results: [] }]",
		"results: [{ kind: $.TypeKind.Function, params: [], results: [] }]",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesPacksVariadicCalls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/variadic\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Collector func(label string, parts ...string) string",
			"type Joiner interface {",
			"  Join(parts ...string) string",
			"}",
			"type Path struct{}",
			"func collect(label string, parts ...string) string {",
			"  for _, part := range parts {",
			"    if part == \"\" {",
			"      return label",
			"    }",
			"  }",
			"  return label + string(rune(len(parts)+'0'))",
			"}",
			"func maybeErr(parts ...string) error { return nil }",
			"func (Path) Join(parts ...string) string {",
			"  return collect(\"method\", parts...)",
			"}",
			"func main() {",
			"  parts := []string{\"a\", \"b\"}",
			"  collect(\"none\")",
			"  collect(\"two\", \"a\", \"b\")",
			"  collect(\"spread\", parts...)",
			"  parts = append(parts, \"c\", \"d\")",
			"  maybeErr(\"ok\")",
			"  var fn Collector = collect",
			"  fn(\"fn\", \"x\")",
			"  var joiner Joiner = Path{}",
			"  joiner.Join(\"q\", \"r\")",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "variadic", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type Collector = ((label: string, parts: $.Slice<string>) => string | globalThis.Promise<string>) | null",
		"Join(parts: $.Slice<string>): string",
		"export function collect(label: string, parts: $.Slice<string>): string",
		"let part = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)",
		"export function maybeErr(parts: $.Slice<string>): $.GoError",
		"public Join(parts: $.Slice<string>): string",
		"collect(\"none\", null)",
		"collect(\"two\", $.arrayToSlice<string>([\"a\", \"b\"]))",
		"collect(\"spread\", parts)",
		"$.appendValues(parts, undefined, \"c\", \"d\")",
		"maybeErr($.arrayToSlice<string>([\"ok\"]))",
		"fn!(\"fn\", $.arrayToSlice<string>([\"x\"]))",
		"(joiner !== null && (joiner as any).__isVarRef !== true && ((joiner as any).__goValue === undefined || (joiner as any).__goType?.charCodeAt(0) !== 42) ? (joiner as Exclude<Joiner, null>) : $.pointerValue<Exclude<Joiner, null>>(joiner)).Join($.arrayToSlice<string>([\"q\", \"r\"]))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesPacksVariadicCallsInGeneratedSubpackage(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/variadic-subpackage\n\ngo 1.25.3\n",
		"json/json.go": strings.Join([]string{
			"package json",
			"import \"fmt\"",
			"type State struct { err error }",
			"func (s *State) SetErrorf(format string, a ...any) {",
			"  s.err = fmt.Errorf(format, a...)",
			"}",
			"func (s *State) Read(key string) {",
			"  s.SetErrorf(\"bad %q\", key)",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "./json"); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "variadic-subpackage", "json", "json.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	want := "State.prototype.SetErrorf.call(s, \"bad %q\", $.arrayToSlice<any>([key]))"
	if !strings.Contains(text, want) {
		t.Fatalf("missing %q in generated output:\n%s", want, text)
	}
	if strings.Contains(text, "$.pointerValue<State>(s).SetErrorf(\"bad %q\", key)") {
		t.Fatalf("generated override subpackage call was not packed:\n%s", text)
	}
}

func TestCompilePackagesBoxesNumericVariadicInterfaceArgs(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/numeric-interface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package numericinterface",
			"func collect(values ...any) {}",
			"func main() {",
			"  var version int32 = 2",
			"  collect(version, uint32(3), rune(4))",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "numeric-interface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"$.basicInterfaceValue(version, \"int32\")",
		"$.basicInterfaceValue(3, \"uint32\")",
		"$.basicInterfaceValue(4, \"rune\", \"int32\")",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

// TestCompilePackagesAwaitsFmtWriterOverrides checks that Fprintf is awaited
// when it writes to an io.Writer, which may be a file, and not when it writes
// to a compiled writer whose Write method is sync.
func TestCompilePackagesAwaitsFmtWriterOverrides(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/fmt-writer\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package fmtwriter",
			"import (",
			"  \"fmt\"",
			"  \"io\"",
			")",
			"type writer struct { buf []byte }",
			"func (w *writer) Write(p []byte) (int, error) {",
			"  w.buf = append(w.buf, p...)",
			"  return len(p), nil",
			"}",
			"func Use(w *writer) error {",
			"  _, err := fmt.Fprintf(w, \"%s\", \"ok\")",
			"  return err",
			"}",
			"func UseWriter(w io.Writer) error {",
			"  _, err := fmt.Fprintf(w, \"%s\", \"ok\")",
			"  return err",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "fmt-writer", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export function Use(",
		"\"%s\", \"ok\") as [number, $.GoError])",
		"export async function UseWriter(",
		"await fmt.Fprintf(",
		";(w$ as writer).buf = $.appendSlice((w$ as writer).buf, p, $.byteSliceHint)",
		"return err",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if strings.Contains(text, "...(p ?? [])") {
		t.Fatalf("append with slice expansion used JavaScript argument spreading:\n%s", text)
	}
}

func TestCompilePackagesImportsSelectedExternalFieldTypes(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/selected-field-import\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type URL struct { Path string }",
			"",
		}, "\n"),
		"api/api.go": strings.Join([]string{
			"package api",
			"import \"example.test/selected-field-import/dep\"",
			"type Request struct { URL *dep.URL }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/selected-field-import/api\"",
			"func requestPath(r *api.Request) string {",
			"  return r.URL.Path",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "selected-field-import", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"import * as dep from \"@goscript/example.test/selected-field-import/dep/index.js\"",
		"$.pointerValue<dep.URL>($.pointerValue<api.Request>(r).URL).Path",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesErasesUnavailableOverrideFieldTypes(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/override-field-type\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type URL struct { Path string }",
			"",
		}, "\n"),
		"api/api.go": strings.Join([]string{
			"package api",
			"import \"example.test/override-field-type/dep\"",
			"type Request struct { URL *dep.URL }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/override-field-type/api\"",
			"func requestPath(r *api.Request) string {",
			"  return r.URL.Path",
			"}",
			"",
		}, "\n"),
	})
	overrideDir := filepath.Join(t.TempDir(), "gs")
	writeFixtureFile(t, overrideDir, "example.test/override-field-type/api/index.ts", strings.Join([]string{
		"export class Request {",
		"  public URL: any = null",
		"}",
		"",
	}, "\n"))
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{
		Dir:          moduleDir,
		OutputPath:   outputDir,
		OverrideDirs: []string{overrideDir},
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "override-field-type", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.pointerValue<any>($.pointerValue<api.Request>(r).URL).Path") {
		t.Fatalf("missing erased override field type in generated output:\n%s", text)
	}
	if strings.Contains(text, "dep.URL") || strings.Contains(text, "pointerValue<URL>") {
		t.Fatalf("generated output referenced unavailable dependency type:\n%s", text)
	}
}

func TestCompilePackagesLowersRangeOverFunctionIterators(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/iterators\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func pairs(yield func(int, string) bool) {",
			"  values := []string{\"a\", \"b\"}",
			"  for i, v := range values {",
			"    if !yield(i, v) {",
			"      break",
			"    }",
			"  }",
			"}",
			"func main() {",
			"  for i, v := range pairs {",
			"    println(i, v)",
			"  }",
			"  var last int",
			"  for last = range pairs {",
			"    println(last)",
			"  }",
			"  for i := range 3 {",
			"    if i == 1 {",
			"      continue",
			"    }",
			"    println(i)",
			"  }",
			"  ch := make(chan int, 1)",
			"  for _, outer := range backward([]int{1, 2}) {",
			"    for range backward([]int{3}) {",
			"      ch <- outer",
			"    }",
			"  }",
			"}",
			"func backward(values []int) func(func(int, int) bool) {",
			"  return func(yield func(int, int) bool) {",
			"    for i := len(values) - 1; i >= 0; i-- {",
			"      if !yield(i, values[i]) {",
			"        return",
			"      }",
			"    }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "iterators", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"if (!(__goscriptAwait = _yield!(i, v), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))",
		"break",
		"await pairs!(async (i, v) => {",
		"last = __goscriptRange",
		"return true",
		"continue",
		"await backward($.arrayToSlice<number>([1, 2]))!(async (__goscriptRange",
		"await backward($.arrayToSlice<number>([3]))!(async (__goscriptRange",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesPreservesNamedFunctionResultTypes(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/namedfuncresult\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Seq func(func(int) bool)",
			"func values() Seq {",
			"  return nil",
			"}",
			"func main() {",
			"  if values() == nil {",
			"    println(\"empty\")",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "namedfuncresult", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type Seq = ((_p0: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null) => void) | null",
		"export function values(): Seq | null",
		"return (null as Seq | null)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesLowersFunctionIteratorControlFlow(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/iterator-control\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func values(yield func(int) bool) {",
			"  for i := range 4 {",
			"    if !yield(i) {",
			"      return",
			"    }",
			"  }",
			"}",
			"func first(limit int) int {",
			"  j := 3",
			"  for i := 0; i < j; i, j = i+1, j-1 {",
			"    println(i, j)",
			"  }",
			"  for v := range values {",
			"    if v == 0 {",
			"      continue",
			"    }",
			"    for i := range 2 {",
			"      if i == 1 {",
			"        break",
			"      }",
			"    }",
			"    if v == limit {",
			"      break",
			"    }",
			"    switch v {",
			"    case 2:",
			"      return v",
			"    }",
			"    switch any(v).(type) {",
			"    case int:",
			"      if v == 3 {",
			"        return v",
			"      }",
			"    }",
			"  }",
			"  return -1",
			"}",
			"func nestedReturn(limit int) int {",
			"  for v := range values {",
			"    for i := range values {",
			"      if i == limit {",
			"        return v + i",
			"      }",
			"    }",
			"  }",
			"  return -1",
			"}",
			"func main() { println(first(3), nestedReturn(2)) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "iterator-control", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"let __goscriptRangeReturn",
		"let __goscriptRangeReturnValue",
		"return true",
		"return false",
		"__goscriptRangeReturnValue",
		"if (__goscriptRangeReturn",
		"return __goscriptRangeReturnValue",
		"for (let i = 0; i < j; [i, j] = [i + 1, j - 1])",
		"for (let i = 0; i < 2; i++)",
		"switch (v)",
		"const __goscriptTypeSwitchValue",
		"switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0()))",
		"$.typeSwitchSite([/* @__PURE__ */ $.basicType(\"int\")])",
		"break",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	nestedReturn := regexp.MustCompile(`if \(__goscriptRangeReturn\d+\) \{\n\t+__goscriptRangeReturn\d+ = true\n\t+__goscriptRangeReturnValue\d+ = __goscriptRangeReturnValue\d+!\n\t+return false\n\t+\}`)
	if !nestedReturn.MatchString(text) {
		t.Fatalf("missing nested range return propagation:\n%s", text)
	}
}

func TestCompilePackagesEmitsAsyncChannelsSelectAndDefer(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/async\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Processor interface { Process(v int) int }",
			"type Worker struct { ch chan int }",
			"func (w *Worker) Process(v int) int {",
			"  w.ch <- v",
			"  return <-w.ch",
			"}",
			"func call(p Processor) int { return p.Process(2) }",
			"func stopLoop(stop chan struct{}, done chan struct{}) {",
			"  for {",
			"    select {",
			"    case <-stop:",
			"      done <- struct{}{}",
			"      return",
			"    }",
			"  }",
			"}",
			"func main() {",
			"  ch := make(chan int, 1)",
			"  defer func() { <-ch }()",
			"  go func() { ch <- 1 }()",
			"  select {",
			"  case v := <-ch:",
			"    println(v)",
			"  default:",
			"    println(\"default\")",
			"  }",
			"  _ = call(&Worker{ch: make(chan int, 1)})",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "async", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"Process(v: number): number | globalThis.Promise<number>",
		"public async Process(v: number): globalThis.Promise<number>",
		"let ch = $.makeChannel<number>(1, 0, \"both\")",
		"await $.chanSend((w$ as Worker).ch, v)",
		"return await $.chanRecv((w$ as Worker).ch)",
		"await using __defer = new $.AsyncDisposableStack()",
		"$.go(async () => {",
		"$.selectStatement<any, void>([",
		"let v = __goscriptSelect1Result.value",
		"return $.selectVoidReturn()",
		"await call($.interfaceValue<Processor | null>(new Worker(false, $.makeChannel<number>(1, 0, \"both\")), \"*main.Worker\",",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesKeepsTailAwaitBeforeDefer(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/asyncdeferreturn\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package asyncdeferreturn",
			"type Worker struct { ch chan int }",
			"func (w *Worker) Recv() int {",
			"  return <-w.ch",
			"}",
			"func Use(w *Worker) int {",
			"  defer func() { println(\"done\") }()",
			"  return w.Recv()",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "asyncdeferreturn", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		// The deferred closure awaits an async print helper, so disposal
		// uses the async stack and still completes before Use returns.
		"await using __defer = new $.AsyncDisposableStack()",
		"return await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Worker).Recv() : Worker.prototype.Recv.call(w))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesPropagatesAsyncGenericInterfaceMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/genericasynciface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package genericasynciface",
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
			"func Use(ctx context.Context, w Watchable[int], old int) int {",
			"  return w.Wait(ctx, old)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "genericasynciface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"Wait(__typeArgs: $.GenericTypeArgs | undefined, ctx: context.Context | null, old: any): any | globalThis.Promise<any>",
		"public async Wait(__typeArgs: $.GenericTypeArgs | undefined, ctx: context.Context | null, old: any): globalThis.Promise<any>",
		"return $.callInterfaceMethod((w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<Watchable, null>) : $.pointerValue<Exclude<Watchable, null>>(w)), \"Wait\", __goscriptStatic0(), ctx, old)\n",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType(\"int\"), zero: () => 0 }})",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesKeepsProtoGeneratedMethodsSync(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/protosync\n\ngo 1.25.3\n",
		"main.go": `package protosync

type oneof interface {
	isOneof()
}

type branch struct {
	Value int
}
func (*branch) isOneof() {}

func (b *branch) CloneOneofVT() oneof {
	if b == nil {
		return (*branch)(nil)
	}
	clone := *b
	return &clone
}

func (b *branch) EqualVT(other oneof) bool {
	that, ok := other.(*branch)
	if !ok {
		return false
	}
	if b == nil || that == nil {
		return b == nil && that == nil
	}
	return b.Value == that.Value
}

func (b *branch) SizeVT() int {
	if b == nil {
		return 0
	}
	return 1
}

type unrelated struct {
	ch chan struct{}
}

func (u *unrelated) SizeVT() int {
	<-u.ch
	return 0
}

func UseUnrelated(value interface{ SizeVT() int }) int {
	return value.SizeVT()
}

type Inner struct {
	Value oneof
}

func (m *Inner) CloneVT() *Inner {
	if m == nil {
		return nil
	}
	clone := &Inner{}
	if m.Value != nil {
		clone.Value = m.Value.(interface{ CloneOneofVT() oneof }).CloneOneofVT()
	}
	return clone
}

func (m *Inner) EqualVT(that *Inner) bool {
	if m == nil || that == nil {
		return m == nil && that == nil
	}
	if m.Value == nil || that.Value == nil {
		return m.Value == nil && that.Value == nil
	}
	return m.Value.(interface{ EqualVT(oneof) bool }).EqualVT(that.Value)
}

func (m *Inner) SizeVT() int {
	if m == nil || m.Value == nil {
		return 0
	}
	if value, ok := m.Value.(interface{ SizeVT() int }); ok {
		return value.SizeVT()
	}
	return 0
}

type Outer struct {
	Value *Inner
}

func (m *Outer) CloneVT() *Outer {
	if m == nil {
		return nil
	}
	clone := &Outer{}
	if m.Value != nil {
		clone.Value = m.Value.CloneVT()
	}
	return clone
}

func (m *Outer) EqualVT(that *Outer) bool {
	if m == nil || that == nil {
		return m == nil && that == nil
	}
	if m.Value == nil || that.Value == nil {
		return m.Value == nil && that.Value == nil
	}
	return m.Value.EqualVT(that.Value)
}

func (m *Outer) SizeVT() int {
	if m == nil || m.Value == nil {
		return 0
	}
	return m.Value.SizeVT()
}

type CloneVT[T comparable] interface {
	comparable
	CloneVT() T
}

type EqualVT[T comparable] interface {
	comparable
	EqualVT(T) bool
}

type Message[T comparable] interface {
	CloneVT[T]
	EqualVT[T]
	SizeVT() int
}

func requireMessage[T comparable, M Message[T]]() {}

func init() {
	requireMessage[*Inner, *Inner]()
	requireMessage[*Outer, *Outer]()
}
`,
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}

	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "protosync", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, signature := range []string{
		"public CloneVT(): Inner | $.VarRef<Inner> | null",
		"public EqualVT(that: Inner | $.VarRef<Inner> | null): boolean",
		"public CloneVT(): Outer | $.VarRef<Outer> | null",
		"public EqualVT(that: Outer | $.VarRef<Outer> | null): boolean",
	} {
		if !strings.Contains(text, signature) {
			t.Errorf("generated output is missing synchronous signature %q:\n%s", signature, text)
		}
	}
	if count := strings.Count(text, "public SizeVT(): number"); count != 3 {
		t.Errorf("generated output has %d synchronous SizeVT methods, want 3:\n%s", count, text)
	}
	if signature := "public async SizeVT(): globalThis.Promise<number>"; !strings.Contains(text, signature) {
		t.Errorf("generated output is missing asynchronous unrelated signature %q:\n%s", signature, text)
	}
	for _, want := range []string{
		"export async function UseUnrelated(value: any): globalThis.Promise<number>",
		"return (value !== null && (value as any).__isVarRef !== true && ((value as any).__goValue === undefined || (value as any).__goType?.charCodeAt(0) !== 42) ? (value as any) : $.pointerValue<any>(value)).SizeVT()",
	} {
		if !strings.Contains(text, want) {
			t.Errorf("generated output is missing asynchronous open-interface call %q:\n%s", want, text)
		}
	}
	for _, signature := range []string{
		"public async CloneVT",
		"public async EqualVT",
	} {
		if strings.Contains(text, signature) {
			t.Errorf("generated output unexpectedly contains asynchronous method %q:\n%s", signature, text)
		}
	}
}

func TestCompilePackagesPropagatesAsyncAnonymousInterfaceMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/anonymousasynciface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package anonymousasynciface",
			"import \"context\"",
			"type Snapshot int",
			"type Watcher struct { ch chan Snapshot }",
			"func (w *Watcher) WaitValueChange(ctx context.Context, old Snapshot, errCh <-chan error) (Snapshot, error) {",
			"  select {",
			"  case v := <-w.ch:",
			"    return v, nil",
			"  case err := <-errCh:",
			"    return old, err",
			"  case <-ctx.Done():",
			"    return old, ctx.Err()",
			"  }",
			"}",
			"func Use(ctx context.Context, w interface {",
			"  WaitValueChange(context.Context, Snapshot, <-chan error) (Snapshot, error)",
			"}, old Snapshot) (Snapshot, error) {",
			"  return w.WaitValueChange(ctx, old, nil)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "anonymousasynciface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Use(ctx: context.Context | null, w: any, old: Snapshot): globalThis.Promise<[Snapshot, $.GoError]>",
		"return (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as any) : $.pointerValue<any>(w)).WaitValueChange(ctx, old, null)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesPropagatesAsyncThroughInstantiatedNamedInterface(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/instantiatedasynciface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package instantiatedasynciface",
			"import \"context\"",
			"type Snapshot int",
			"type Watchable[T any] interface {",
			"  WaitValueChange(context.Context, T, <-chan error) (T, error)",
			"}",
			"type Container[T any] struct { ch chan T }",
			"func (c *Container[T]) WaitValueChange(ctx context.Context, old T, errCh <-chan error) (T, error) {",
			"  select {",
			"  case v := <-c.ch:",
			"    return v, nil",
			"  case err := <-errCh:",
			"    return old, err",
			"  case <-ctx.Done():",
			"    return old, ctx.Err()",
			"  }",
			"}",
			"func Bind(w Watchable[Snapshot]) {}",
			"func Use(ctx context.Context, w interface {",
			"  WaitValueChange(context.Context, Snapshot, <-chan error) (Snapshot, error)",
			"}, old Snapshot) (Snapshot, error) {",
			"  return w.WaitValueChange(ctx, old, nil)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "instantiatedasynciface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Use(ctx: context.Context | null, w: any, old: Snapshot): globalThis.Promise<[Snapshot, $.GoError]>",
		"return (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as any) : $.pointerValue<any>(w)).WaitValueChange(ctx, old, null)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesKeepsOpenEmbeddedInterfaceDispatchAsync(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/openembed\n\ngo 1.25.3\n",
		"dep/open.go": strings.Join([]string{
			"package dep",
			"type Open interface { M() }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package openembed",
			"import \"example.test/openembed/dep\"",
			"type sealed interface {",
			"  dep.Open",
			"  seal()",
			"}",
			"type local struct{}",
			"func (*local) M() {}",
			"func (*local) seal() {}",
			"var _ sealed = (*local)(nil)",
			"func Use(value dep.Open) {",
			"  value.M()",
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

	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "openembed", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Use(value: dep.Open | null): globalThis.Promise<void>",
		"(__goscriptAwait = (value !== null && (value as any).__isVarRef !== true && ((value as any).__goValue === undefined || (value as any).__goType?.charCodeAt(0) !== 42) ? (value as Exclude<dep.Open, null>) : $.pointerValue<Exclude<dep.Open, null>>(value)).M(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAwaitsUnmarkedAnonymousInterfaceMethodInsideAsyncCaller(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/anonymousifaceawait\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package anonymousifaceawait",
			"import \"context\"",
			"type Snapshot int",
			"func Use(ctx context.Context, w interface {",
			"  WaitValueChange(context.Context, Snapshot, <-chan error) (Snapshot, error)",
			"}, ch <-chan struct{}, old Snapshot) (Snapshot, error) {",
			"  select {",
			"  case <-ch:",
			"  default:",
			"  }",
			"  return w.WaitValueChange(ctx, old, nil)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "anonymousifaceawait", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as any) : $.pointerValue<any>(w)).WaitValueChange(ctx, old, null)") {
		t.Fatalf("anonymous interface method tail call inside async caller was not returned:\n%s", text)
	}
}

func TestCompilePackagesDoesNotInheritAsyncIntoSyncFunctionLiteral(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/syncfunclit\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package syncfunclit",
			"type Directive struct{}",
			"func (Directive) GetDirective() any { return nil }",
			"type Bridge struct{ keep func(Directive) (bool, error) }",
			"func NewBridge(keep func(Directive) (bool, error)) *Bridge { return &Bridge{keep: keep} }",
			"func Execute(ch <-chan struct{}) error {",
			"  select {",
			"  case <-ch:",
			"  default:",
			"  }",
			"  _ = NewBridge(func(di Directive) (bool, error) {",
			"    switch di.GetDirective().(type) {",
			"    default:",
			"      return true, nil",
			"    }",
			"  })",
			"  return nil",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "syncfunclit", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "await Directive.prototype.GetDirective.call(di)") {
		t.Fatalf("sync function literal inherited async await:\n%s", text)
	}
}

func TestCompilePackagesMarksFunctionLiteralAsyncForInterfaceMethodCall(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/funclitifaceawait\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package funclitifaceawait",
			"type Ref struct{}",
			"type BlockWithRefs interface {",
			"  ApplyBlockRef(uint32, *Ref) error",
			"}",
			"func Each(cb func(BlockWithRefs) error) error { return nil }",
			"func Copy(ref *Ref) error {",
			"  return Each(func(block BlockWithRefs) error {",
			"    if err := block.ApplyBlockRef(7, ref); err != nil {",
			"      return err",
			"    }",
			"    return nil",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "funclitifaceawait", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"$.functionValue(async (block: BlockWithRefs | null): globalThis.Promise<$.GoError> => {",
		"let err = (__goscriptAwait = (block !== null && (block as any).__isVarRef !== true && ((block as any).__goValue === undefined || (block as any).__goType?.charCodeAt(0) !== 42) ? (block as Exclude<BlockWithRefs, null>) : $.pointerValue<Exclude<BlockWithRefs, null>>(block)).ApplyBlockRef(7, ref), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesMarksFunctionLiteralAsyncForSwitchCaseMethodCall(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/funclitswitchawait\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package funclitswitchawait",
			"type Worker struct{}",
			"func (w *Worker) Check() bool {",
			"  select {",
			"  default:",
			"  }",
			"  return true",
			"}",
			"func Each(cb func() error) error { return nil }",
			"func Use(w *Worker) error {",
			"  return Each(func() error {",
			"    switch {",
			"    case w.Check():",
			"      return nil",
			"    default:",
			"      return nil",
			"    }",
			"  })",
			"}",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "funclitswitchawait", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export async function Each(",
		"export async function Use(",
		"$.functionValue(async ()",
		"case await (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as Worker).Check() : Worker.prototype.Check.call(w))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesMarksFunctionLiteralAsyncForInterfaceMethodTypeSwitch(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/funclittypeswitchawait\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package funclittypeswitchawait",
			"type GetPeer struct{}",
			"type Directive interface{ GetDirective() any }",
			"type Bridge struct{ keep func(Directive) (bool, error) }",
			"func NewBridge(keep func(Directive) (bool, error)) *Bridge { return &Bridge{keep: keep} }",
			"func Build() *Bridge {",
			"  return NewBridge(func(di Directive) (bool, error) {",
			"    switch di.GetDirective().(type) {",
			"    case GetPeer:",
			"      return false, nil",
			"    }",
			"    return true, nil",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "funclittypeswitchawait", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"$.functionValue(async (di: Directive | null): globalThis.Promise<[boolean, $.GoError]> => {",
		"const __goscriptTypeSwitchValue = (__goscriptAwait = (di !== null && (di as any).__isVarRef !== true && ((di as any).__goValue === undefined || (di as any).__goType?.charCodeAt(0) !== 42) ? (di as Exclude<Directive, null>) : $.pointerValue<Exclude<Directive, null>>(di)).GetDirective(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesMarksRangeFuncAsyncWhenBodyAwaits(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/rangefuncawaitbody\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package rangefuncawaitbody",
			"type Item struct{}",
			"func (i *Item) Release(ch <-chan struct{}) {",
			"  select {",
			"  case <-ch:",
			"  default:",
			"  }",
			"}",
			"func Back(items []Item) func(func(int, Item) bool) {",
			"  return func(yield func(int, Item) bool) {",
			"    for i := len(items)-1; i >= 0; i-- {",
			"      if !yield(i, items[i]) { return }",
			"    }",
			"  }",
			"}",
			"func Use(ch <-chan struct{}, items []Item) {",
			"  defer func() {",
			"    for _, v := range Back(items) {",
			"      v.Release(ch)",
			"    }",
			"  }()",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "rangefuncawaitbody", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		";await (async () => {",
		"await v.value.Release(ch)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

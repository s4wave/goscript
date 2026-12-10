package compiler

import (
	"context"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

func TestCompilePackagesCallsCrossPackageUnexportedReceiverDynamically(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/unexportedreceiver\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type hidden struct{}",
			"func NewHidden() *hidden { return &hidden{} }",
			"func (h *hidden) Value() int { return 7 }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/unexportedreceiver/dep\"",
			"func main() {",
			"  h := dep.NewHidden()",
			"  println(h.Value())",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: outputDir,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	mainFile := filepath.Join(outputDir, "@goscript", "example.test", "unexportedreceiver", "main.gs.ts")
	mainContent, err := os.ReadFile(mainFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(mainContent), "$.pointerValue<any>(h).Value()") {
		t.Fatalf("cross-package unexported receiver method call was not dynamic:\n%s", string(mainContent))
	}
	if strings.Contains(string(mainContent), "dep.hidden.prototype.Value.call") {
		t.Fatalf("cross-package unexported receiver leaked through imported prototype:\n%s", string(mainContent))
	}
}

func TestCompilePackagesEmitsTypeOnlyLocalImports(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/typeonlylocal\n\ngo 1.25.3\n",
		"a.go": strings.Join([]string{
			"package main",
			"type Acceptor interface {",
			"  Accept(Payload)",
			"}",
			"",
		}, "\n"),
		"payload.go": strings.Join([]string{
			"package main",
			"type Payload struct {",
			"  Value string",
			"}",
			"",
		}, "\n"),
		"result.go": strings.Join([]string{
			"package main",
			"func zero() (p Payload) {",
			"  return",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: outputDir,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "typeonlylocal", "a.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "import type * as __goscript_payload from \"./payload.gs.ts\"") {
		t.Fatalf("missing type-only same-package import:\n%s", text)
	}
	if strings.Contains(text, "import \"./payload.gs.ts\"") {
		t.Fatalf("type-only same-package import should not force sibling module execution:\n%s", text)
	}

	// A named result starts at its type's zero value, which constructs it.
	content, err = os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "typeonlylocal", "result.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text = string(content)
	if !strings.Contains(text, "import * as __goscript_payload from \"./payload.gs.ts\"") {
		t.Fatalf("named result zero value needs a runtime same-package import:\n%s", text)
	}
}

func TestCompilePackagesPreservesSourceImportAliasesForAssociatedMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/sourcealiases\n\ngo 1.25.3\n",
		"dep/block/errors.go": strings.Join([]string{
			"package block",
			"import \"errors\"",
			"var ErrUnexpectedType = errors.New(\"unexpected object type\")",
			"",
		}, "\n"),
		"dep/kvtx/block/store.go": strings.Join([]string{
			"package kvtx_block",
			"type KeyValueStore struct{}",
			"",
		}, "\n"),
		"world/world.go": strings.Join([]string{
			"package world",
			"import block \"example.test/sourcealiases/dep/kvtx/block\"",
			"type World struct {",
			"  Object *block.KeyValueStore",
			"}",
			"",
		}, "\n"),
		"world/block-world.go": strings.Join([]string{
			"package world",
			"import (",
			"  block \"example.test/sourcealiases/dep/block\"",
			"  block_kvtx \"example.test/sourcealiases/dep/kvtx/block\"",
			")",
			"func (w *World) Apply(next any) error {",
			"  if _, ok := next.(*block_kvtx.KeyValueStore); !ok {",
			"    return block.ErrUnexpectedType",
			"  }",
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

	if _, err := comp.CompilePackages(context.Background(), "./world"); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "sourcealiases", "world", "world.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	matches := regexp.MustCompile(`import \* as (\w+) from "@goscript/example\.test/sourcealiases/dep/block/index\.js"`).FindStringSubmatch(text)
	if len(matches) != 2 {
		t.Fatalf("missing dep/block import in generated output:\n%s", text)
	}
	if !strings.Contains(text, "return "+matches[1]+".ErrUnexpectedType") {
		t.Fatalf("selector did not use the alias for its source package %q:\n%s", matches[1], text)
	}
}

func TestCompilePackagesEmitsSideEffectImportsForInterfaceRegistry(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/interface-registry\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/interface-registry/dep\"",
			"type localImpl struct{}",
			"func (*localImpl) Ping() string { return \"pong\" }",
			"func matchLocal(v any) bool {",
			"  switch v.(type) {",
			"  case Local:",
			"    return true",
			"  }",
			"  return false",
			"}",
			"func matchDep(v any) bool {",
			"  _, ok := v.(dep.Remote)",
			"  return ok",
			"}",
			"func main() { println(matchLocal(&localImpl{}), matchDep(nil)) }",
			"",
		}, "\n"),
		"local.go": strings.Join([]string{
			"package main",
			"type Local interface { Ping() string }",
			"",
		}, "\n"),
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type Remote interface { Remote() string }",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{
		Dir:        moduleDir,
		OutputPath: outputDir,
	}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	mainContent, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "interface-registry", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	mainText := string(mainContent)
	for _, want := range []string{
		"import * as dep from \"@goscript/example.test/interface-registry/dep/index.js\"",
		"import \"@goscript/example.test/interface-registry/dep/index.js\"",
		"import type * as __goscript_local from \"./local.gs.ts\"",
		"switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0()))",
		"$.typeSwitchSite([\"main.Local\"])",
		"$.typeAssertTuple<dep.Remote | null>(v, \"dep.Remote\")",
	} {
		if !strings.Contains(mainText, want) {
			t.Fatalf("missing %q in main output:\n%s", want, mainText)
		}
	}

	depIndexContent, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "interface-registry", "dep", "index.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(depIndexContent), "import \"./dep.gs.ts\"") {
		t.Fatalf("missing interface side-effect import in dep index:\n%s", string(depIndexContent))
	}
}

func TestCompilePackagesEmitsIndexAddressRefs(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/indexaddr\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Item struct { N int }",
			"func set(ptr *int, value int) {",
			"  *ptr = value",
			"}",
			"func Use(values []int, i int) int {",
			"  set(&values[i], 9)",
			"  return values[i]",
			"}",
			"func Items() []*Item {",
			"  return []*Item{{N: 1}}",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	_, err = comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "indexaddr", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "set($.indexRef(values!, i), 9)") {
		t.Fatalf("missing index address reference:\n%s", text)
	}
	if !strings.Contains(text, "new Item(false, 1)") {
		t.Fatalf("missing elided pointer composite literal:\n%s", text)
	}
}

func TestCompilePackagesLowersUnsafeBytePointerArithmetic(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/unsafeaddr\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"unsafe\"",
			"func Set(bits []uint64, idx uint64, mask []uint8) uint8 {",
			"  ptr := unsafe.Pointer(uintptr(unsafe.Pointer(&bits[idx>>6])) + uintptr((idx%64)>>3))",
			"  *(*uint8)(ptr) |= mask[idx%8]",
			"  return *(*uint8)(ptr)",
			"}",
			"func CopyBlock(dst []byte, words *[16]uint32) {",
			"  *(*[64]byte)(unsafe.Pointer(&dst[0])) = *(*[64]byte)(unsafe.Pointer(&words[0]))",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	_, err = comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "unsafeaddr", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.indexByteAddress(bits!, $.uint64ToNumber($.uint64Shr(idx, 6)), 8)") {
		t.Fatalf("missing byte-addressed unsafe pointer root:\n%s", text)
	}
	if !strings.Contains(text, "$.unsafePointerRef<number>(ptr, \"uint8\").value |=") {
		t.Fatalf("missing unsafe pointer storage ref:\n%s", text)
	}
	if !strings.Contains(text, "return $.uint($.unsafePointerRef<number>(ptr, \"uint8\").value, 8)") {
		t.Fatalf("missing unsafe pointer value ref:\n%s", text)
	}
	if !strings.Contains(text, "$.arrayPointerFromIndexRef<number>($.indexRef($.pointerValue<number[]>(words), 0), 64, 4, 1)") {
		t.Fatalf("missing byte-view array pointer conversion:\n%s", text)
	}
	if !strings.Contains(text, "$.assignFieldValue($.unsafePointerCast<$.VarRef<Uint8Array> | null>($.arrayPointerFromIndexRef<number>($.indexRef(dst!, 0), 64, 1, 1))!.value, ") {
		t.Fatalf("missing non-null byte-view array pointer storage:\n%s", text)
	}
}

func TestCompilePackagesEmitsStructMethodsAndPointerAssertions(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/structs\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Counter struct {",
			"  // Value counts reads.",
			"  Value int `json:\"value\"`",
			"  ID ObjectID",
			"}",
			"type ObjectID int32",
			"func (c Counter) Read() int {",
			"  return c.Value",
			"}",
			"func (c *Counter) Set(v int) {",
			"  c.Value = v",
			"}",
			"func NewCounter() *Counter {",
			"  return &Counter{Value: 3}",
			"}",
			"func main() {",
			"  original := Counter{Value: 1}",
			"",
			"  // Copy should stay readable in generated output.",
			"  copy := original",
			"  pointer := &original",
			"  pointer.Set(2)",
			"  NewCounter().Set(5)",
			"  var iface any = pointer",
			"  _, ok := iface.(*Counter)",
			"  println(copy.Read(), original.Read(), ok)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "structs", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export class Counter",
		"// Value counts reads.\n\tpublic declare Value: number",
		"public declare ID: ObjectID",
		"public clone(): Counter",
		"public Read(): number",
		"public Set(v: number): void",
		"let original = $.varRef(new Counter(true, 1))",
		"let original = $.varRef(new Counter(true, 1))\n\n\t// Copy should stay readable in generated output.\n\tlet copy",
		"let copy = (original.value).clone()",
		"let pointer = original",
		"Counter.prototype.Set.call(pointer, 2)",
		"Counter.prototype.Set.call(NewCounter(), 5)",
		"let [, ok] = $.typeAssertTuple<Counter | $.VarRef<Counter> | null>(iface, /* @__PURE__ */ $.pointerType(\"main.Counter\"))",
		"{ name: \"Value\", key: \"Value\", type: /* @__PURE__ */ $.basicType(\"int\"), tag: \"json:\\\"value\\\"\" }",
		"{ name: \"ID\", key: \"ID\", type: /* @__PURE__ */ $.basicType(\"int32\", \"main.ObjectID\") }",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesTypeInfoTrimFollowsReflectReachability(t *testing.T) {
	source := func(importReflect bool) string {
		lines := []string{
			"package main",
		}
		if importReflect {
			lines = append(lines,
				"import \"reflect\"",
				"var _ = reflect.TypeOf(Sample{})",
			)
		}
		lines = append(lines,
			"type Reader interface { Read(v int) string }",
			"type Sample struct { Name string `json:\"name\"` }",
			"func (Sample) Read(v int) string { return \"\" }",
			"func main() {}",
			"",
		)
		return strings.Join(lines, "\n")
	}

	t.Run("reflect absent trims registration payload", func(t *testing.T) {
		moduleDir := writePackageGraphFixture(t, map[string]string{
			"go.mod":  "module example.test/typeinfotrim\n\ngo 1.25.3\n",
			"main.go": source(false),
		})
		outputDir := filepath.Join(t.TempDir(), "output")
		comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
		if err != nil {
			t.Fatal(err.Error())
		}

		if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
			t.Fatal(err.Error())
		}
		content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "typeinfotrim", "main.gs.ts"))
		if err != nil {
			t.Fatal(err.Error())
		}
		text := string(content)
		for _, want := range []string{
			`args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }]`,
			`returns: [{ type: /* @__PURE__ */ $.basicType("string") }]`,
			`{ name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"name\"" }`,
		} {
			if !strings.Contains(text, want) {
				t.Fatalf("missing trimmed type-info payload %q:\n%s", want, text)
			}
		}
		for _, dropped := range []string{
			`args: [{ name: "v", type: /* @__PURE__ */ $.basicType("int") }]`,
			`returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("string") }]`,
			`index: [0]`,
			`offset: 0`,
			`exported: true`,
		} {
			if strings.Contains(text, dropped) {
				t.Fatalf("trimmed type-info payload kept %q:\n%s", dropped, text)
			}
		}
	})

	t.Run("reflect reachable keeps full registration payload", func(t *testing.T) {
		moduleDir := writePackageGraphFixture(t, map[string]string{
			"go.mod":  "module example.test/typeinfofull\n\ngo 1.25.3\n",
			"main.go": source(true),
		})
		outputDir := filepath.Join(t.TempDir(), "output")
		comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
		if err != nil {
			t.Fatal(err.Error())
		}

		if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
			t.Fatal(err.Error())
		}
		content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "typeinfofull", "main.gs.ts"))
		if err != nil {
			t.Fatal(err.Error())
		}
		text := string(content)
		for _, want := range []string{
			`$.methodSignature("Read", [["v", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("string")])`,
			`$.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true, { tag: "json:\"name\"" })`,
		} {
			if !strings.Contains(text, want) {
				t.Fatalf("missing full type-info payload %q:\n%s", want, text)
			}
		}
		if strings.Contains(text, `args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }]`) {
			t.Fatalf("reflect-reachable type-info payload was trimmed:\n%s", text)
		}
	})
}

func TestCompilePackagesEscapesReservedTypeNames(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/reservedtypes\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type static struct {",
			"  Value int",
			"}",
			"func newStatic() *static {",
			"  return &static{Value: 7}",
			"}",
			"func (s *static) Read() int {",
			"  return s.Value",
			"}",
			"func main() {",
			"  println(newStatic().Read())",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "reservedtypes", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export class _static",
		"new _static(false, 7)",
		"public Read(): number",
		"_static.prototype.Read.call(newStatic())",
		"\"main.static\"",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if strings.Contains(text, "class static") {
		t.Fatalf("reserved type name was not escaped:\n%s", text)
	}
}

func TestCompilePackagesEscapesStrictModeRestrictedIdentifiers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/strictidents\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func choose(arguments int) (eval int) {",
			"  eval = arguments + 1",
			"  arguments = eval + arguments",
			"  return",
			"}",
			"func main() {",
			"  eval := choose(1)",
			"  arguments := eval + 1",
			"  println(eval, arguments)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "strictidents", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"function choose(_arguments: number): number",
		"let _eval = 0",
		"_eval = _arguments + 1",
		"_arguments = _eval + _arguments",
		"let _eval = choose(1)",
		"let _arguments = _eval + 1",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	for _, bad := range []string{
		"let eval",
		" eval =",
		"function choose(arguments",
		"let arguments",
		" arguments =",
	} {
		if strings.Contains(text, bad) {
			t.Fatalf("strict-mode restricted identifier was not escaped, found %q:\n%s", bad, text)
		}
	}
}

func TestCompilePackagesDoesNotEmitHiddenEmbeddedMethodOverField(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/hiddenembeddedmethod\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type embedded struct{}",
			"func (embedded) Database() string {",
			"  return \"method\"",
			"}",
			"type holder struct {",
			"  Database string",
			"  embedded",
			"}",
			"func value(h holder) string {",
			"  return h.Database",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "hiddenembeddedmethod", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public declare Database: string",
		"public declare embedded: embedded",
		"return h.Database",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if got := strings.Count(text, "public Database("); got != 1 {
		t.Fatalf("expected only embedded.Database method, got %d declarations:\n%s", got, text)
	}
	holderStart := strings.Index(text, "export class holder")
	embeddedStart := strings.Index(text, "export class embedded")
	if holderStart < 0 || embeddedStart < 0 {
		t.Fatalf("missing holder or embedded class:\n%s", text)
	}
	holderText := text[holderStart:]
	if embeddedStart > holderStart {
		holderText = text[holderStart:embeddedStart]
	}
	if strings.Contains(holderText, "public Database(") {
		t.Fatalf("hidden embedded method was emitted on holder:\n%s", holderText)
	}
}

func TestCompilePackagesAvoidsPointerMethodTypeNameShadow(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/methodshadow\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type item struct {",
			"  Value int",
			"}",
			"func (i *item) read() int {",
			"  return i.Value",
			"}",
			"func total(items []*item) int {",
			"  sum := 0",
			"  for _, item := range items {",
			"    sum += item.read()",
			"  }",
			"  return sum",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "methodshadow", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.pointerValue<item>(item).read()") {
		t.Fatalf("missing direct pointer method call for shadowed type name:\n%s", text)
	}
	if strings.Contains(text, "item.prototype.read.call(item") {
		t.Fatalf("shadowed local variable used as method class:\n%s", text)
	}
}

func TestCompilePackagesErasesUnimportedTransitiveInterfaceField(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/transitivefield\n\ngo 1.25.3\n",
		"hash/hash.go": strings.Join([]string{
			"package hash",
			"type Hash interface {",
			"  Write([]byte) (int, error)",
			"}",
			"",
		}, "\n"),
		"holder/holder.go": strings.Join([]string{
			"package holder",
			"import \"example.test/transitivefield/hash\"",
			"type Hasher struct {",
			"  hash.Hash",
			"}",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/transitivefield/holder\"",
			"func write(h holder.Hasher, p []byte) error {",
			"  _, err := h.Hash.Write(p)",
			"  return err",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir, SkipDependencies: true}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "transitivefield", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.pointerValue<any>(h.Hash).Write(p)") {
		t.Fatalf("missing erased transitive interface field type:\n%s", text)
	}
	if strings.Contains(text, "Exclude<Hash") {
		t.Fatalf("unimported transitive interface type leaked into output:\n%s", text)
	}
}

func TestCompilePackagesClonesNestedStructFieldsWithCloneMethodCollision(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/nestedclone\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Box struct { Value int }",
			"func (b *Box) clone() (*Box, error) {",
			"  return &Box{Value: b.Value + 1}, nil",
			"}",
			"type Holder struct { Box Box }",
			"func copyHolder(h Holder) Holder { return h }",
			"func main() {",
			"  _ = copyHolder(Holder{Box: Box{Value: 1}})",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "nestedclone", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public __goscriptClone(): Box",
		"this.Box = Box$ ?? $.markAsStructValue(new Box())",
		"return new Holder(true, $.markAsStructValue($.cloneStructValue(this.Box)))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	if strings.Contains(text, "init.Box.clone()") || strings.Contains(text, "this.Box.clone()") {
		t.Fatalf("nested struct-field clone bypassed cloneStructValue:\n%s", text)
	}
}

func TestCompilePackagesRenamesCloneForPromotedCloneMethod(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/promotedclone\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type common struct { Level int }",
			"func (c *common) clone() *common {",
			"  return &common{Level: c.Level}",
			"}",
			"type Handler struct { *common }",
			"func main() {",
			"  h := Handler{common: &common{Level: 1}}",
			"  _ = h.clone()",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "promotedclone", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "public __goscriptClone(): Handler") {
		t.Fatalf("missing renamed Handler copy method in generated output:\n%s", text)
	}
	if strings.Contains(text, "public clone(): Handler") {
		t.Fatalf("Handler copy method collides with the promoted clone forwarder:\n%s", text)
	}
}

func TestCompilePackagesAssignsThroughAwaitedPointerResult(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/awaitedstore\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Box struct { Value int }",
			"func (b *Box) valuePtr() *int {",
			"  ch := make(chan int, 1)",
			"  ch <- 1",
			"  <-ch",
			"  return &b.Value",
			"}",
			"func main() {",
			"  b := &Box{}",
			"  *b.valuePtr() = 5",
			"  println(b.Value)",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "awaitedstore", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !regexp.MustCompile(`\(await [^\n]*valuePtr[^\n]*\)!\.value = 5`).MatchString(text) {
		t.Fatalf("store through an awaited pointer result is not parenthesized:\n%s", text)
	}
}

func TestCompilePackagesEmitsNestedPointerStorageAssertions(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/pointers\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func main() {",
			"  var x int = 10",
			"  p1 := &x",
			"  p2 := &p1",
			"  p3 := &p2",
			"  ***p3 = 12",
			"  println(x)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "pointers", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"let x = $.varRef(10)",
		"let p1 = $.varRef(x)",
		"let p2 = $.varRef(p1)",
		"let p3 = p2",
		"$.pointerValue<$.VarRef<number> | null>($.pointerValue<$.VarRef<$.VarRef<number> | null> | null>(p3))!.value = 12",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesEmitsArraySliceMapStringAndNamedMethods(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/collections\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type MyInt int",
			"func (m MyInt) Double() int { return int(m) * 2 }",
			"type MySlice []int",
			"func (s *MySlice) Add(v int) { *s = append(*s, v) }",
			"func main() {",
			"  arr := [3]int{1: 10}",
			"  slice := make([]int, 0, 2)",
			"  empty := []rune{}",
			"  literal := []int{1, 2}",
			"  literal = append(literal, 3)",
			"  slice = append(slice, 5)",
			"  slice[0] = arr[1]",
			"  m := make(map[string]int)",
			"  m[\"one\"] = 1",
			"  value, ok := m[\"missing\"]",
			"  text := \"hé\"",
			"  var list MySlice",
			"  list.Add(7)",
			"  println(arr[1], slice[0], literal[2], len(slice), cap(slice), len(empty), value, ok, text[0], text[1], MyInt(5).Double(), len(list))",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "collections", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type MyInt = number",
		"export function MyInt_Double(m: MyInt): number",
		"export type MySlice = $.Slice<number>",
		"export function MySlice_Add(s: $.VarRef<MySlice> | null, v: number): void",
		"let arr = $.arrayValue([0, 10, 0])",
		"let slice: $.Slice<number> = $.makeSlice<number>(0, 2, \"number\")",
		"let empty = $.arrayToSlice<number>([])",
		"let literal: $.Slice<number> = $.arrayToSlice<number>([1, 2])",
		"literal = $.appendOne(literal, 3)",
		"$.sliceElems(slice!)[$.sliceSlot(slice!, 0)] = arr[1]",
		"let m = $.makeMap<string, number>()",
		"$.mapSet(m, \"one\", 1)",
		"let [value, ok] = $.mapGet<string, number, number>(m, \"missing\", 0)",
		"$.sliceSlot(slice!, 0)",
		"$.plainSliceIndex(literal!, 2)",
		"let list: $.VarRef<MySlice> = $.varRef(null! as MySlice)",
		"MySlice_Add(list, 7)",
		"$.indexString(text, 0)",
		"MyInt_Double(5)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesWrapsAddressedMapRangeValue(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/maprange\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Item struct { Values []string }",
			"func (i *Item) add(v string) { i.Values = append(i.Values, v) }",
			"func Apply(m map[int]Item, values []string) {",
			"  for k, item := range m {",
			"    for _, v := range values {",
			"      item.add(v)",
			"    }",
			"    m[k] = item",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "maprange", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"let item: $.VarRef<Item> = $.varRef((__goscriptRangeValue",
		"item.value.add(v)",
		"$.mapSet(m, k, (item.value).clone())",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesLowersTupleAssignmentToMapIndexSet(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/maptupleassign\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func resolve(k string) (int, error) { return 7, nil }",
			"func Apply(keys []string) (map[string]int, error) {",
			"  out := make(map[string]int)",
			"  var err error",
			"  for _, k := range keys {",
			"    out[k], err = resolve(k)",
			"    if err != nil { return nil, err }",
			"  }",
			"  return out, nil",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "maptupleassign", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.mapSet(out, k, __goscriptTuple") {
		t.Fatalf("tuple assignment to map index did not write through mapSet:\n%s", text)
	}
	if strings.Contains(text, "$.mapGet(out, k, 0)[0] =") {
		t.Fatalf("tuple assignment still mutates mapGet tuple instead of map:\n%s", text)
	}
}

func TestCompilePackagesLowersPromotedNamedPrimitiveMethod(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/promotedprimitive\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"time\"",
			"type Lifetime struct { time.Duration }",
			"func Seconds(l Lifetime) float64 {",
			"  return l.Seconds()",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "promotedprimitive", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return time.Duration_Seconds(l.Duration)") {
		t.Fatalf("promoted named primitive method was not lowered through the owner function:\n%s", text)
	}
	if strings.Contains(text, ".Seconds()") {
		t.Fatalf("promoted named primitive method still used a JavaScript member call:\n%s", text)
	}
}

func TestCompilePackagesMarksPackageFunctionVariablesAsync(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/packagefuncvar\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"func parse(raw string) (int, error) { return len(raw), nil }",
			"func wait(raw string) (int, error) { ch := make(chan int, 1); ch <- len(raw); return <-ch, nil }",
			"var Parse = parse",
			"var Wait = wait",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/packagefuncvar/dep\"",
			"func parse() (int, error) {",
			"  return dep.Parse(\"turn\")",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "packagefuncvar", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function parse(): globalThis.Promise<[number, $.GoError]>") {
		t.Fatalf("package function variable caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "return dep.Parse!(\"turn\")") {
		t.Fatalf("package function variable tail call was not returned:\n%s", text)
	}
}

func TestCompilePackagesPropagatesImportedAsyncMethodsAndFunctions(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/importedasync\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type Host struct{ ch chan struct{} }",
			"func (h *Host) Snapshot() (int, error) { <-h.ch; return 1, nil }",
			"func Read(h *Host) (int, error) { return h.Snapshot() }",
			"",
		}, "\n"),
		"dep/dep_test.go": strings.Join([]string{
			"package dep",
			"import \"testing\"",
			"func TestHost(t *testing.T) {}",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/importedasync/dep\"",
			"func UseMethod(h *dep.Host) (int, error) {",
			"  return h.Snapshot()",
			"}",
			"func UseFunction(h *dep.Host) (int, error) {",
			"  return dep.Read(h)",
			"}",
			"",
		}, "\n"),
		"main_test.go": strings.Join([]string{
			"package main",
			"import \"testing\"",
			"func TestUse(t *testing.T) {}",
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
		Tests:               true,
	})
	if err != nil {
		t.Fatal(err.Error())
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "importedasync", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "export async function UseMethod") {
		t.Fatalf("imported async method caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "return (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as dep.Host).Snapshot() : dep.Host.prototype.Snapshot.call(h))") {
		t.Fatalf("imported async method tail call was not returned:\n%s", text)
	}
	if !strings.Contains(text, "export async function UseFunction") {
		t.Fatalf("imported async function caller was not marked async:\n%s", text)
	}
	if !strings.Contains(text, "return dep.Read(h)") {
		t.Fatalf("imported async function tail call was not returned:\n%s", text)
	}
}

func TestCompilePackagesCastsConvertedTupleCallSpreads(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/tuplecallspread\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Resolver interface { Resolve() }",
			"type relay struct{}",
			"func (*relay) Resolve() {}",
			"func NewRelay() (*relay, error) { return &relay{}, nil }",
			"func R(res Resolver, err error) ([]Resolver, error) {",
			"  if err != nil { return nil, err }",
			"  return []Resolver{res}, nil",
			"}",
			"func Use() ([]Resolver, error) {",
			"  return R(NewRelay())",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "tuplecallspread", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return R(...(() => {") ||
		!strings.Contains(text, "] as [Resolver | null, $.GoError]") {
		t.Fatalf("converted tuple call spread was not cast as a TypeScript tuple:\n%s", text)
	}
}

func TestCompilePackagesPreservesBlankNamedResultSlots(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/blankresult\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func values() (first, second bool, _ error) {",
			"  first = true",
			"  return",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "blankresult", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return [first, second, null! as $.GoError]") {
		t.Fatalf("blank named result slot was not preserved in naked return:\n%s", text)
	}
}

func TestCompilePackagesCastsGenericMethodResultAssignments(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/genericmethodresult\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"errors\"",
			"  \"sync/atomic\"",
			")",
			"func load() error {",
			"  var ptr atomic.Pointer[error]",
			"  err := errors.New(\"boom\")",
			"  ptr.Store(&err)",
			"  if errp := ptr.Load(); errp != nil {",
			"    return *errp",
			"  }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "genericmethodresult", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "(ptr.value.Load() as $.VarRef<$.GoError> | null)") {
		t.Fatalf("generic method result assignment was not cast to the target type:\n%s", text)
	}
}

func TestCompilePackagesPreservesFloatConversionLiterals(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/floatconv\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"math\"",
			"func value() float64 {",
			"  return math.Pow(float64(0.69314718056), 2)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "floatconv", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "$.int(0.69314718056)") {
		t.Fatalf("float64 literal conversion was truncated through $.int:\n%s", text)
	}
	if !strings.Contains(text, "math.Pow(0.69314718056, 2)") {
		t.Fatalf("missing direct float literal conversion:\n%s", text)
	}
}

func TestCompilePackagesLowersStringOrderingThroughRuntime(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/stringorder\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func less(left, right []byte) bool {",
			"  return string(left) < string(right)",
			"}",
			"func ordered(left, right string) bool {",
			"  return left <= right",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "stringorder", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"$.stringCompare(left, right) < 0",
		"$.stringCompare(left, right) <= 0",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesConvertsOverrideNamedStringToString(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/reflecttag\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import (",
			"  \"reflect\"",
			"  \"strings\"",
			")",
			"func tagText(st reflect.Type) string {",
			"  field := st.Field(0)",
			"  tag := field.Tag.Get(\"yaml\")",
			"  if tag == \"\" && strings.Index(string(field.Tag), \":\") < 0 {",
			"    tag = string(field.Tag)",
			"  }",
			"  return tag",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "reflecttag", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		`strings.Index(globalThis.String(field.Tag), ":")`,
		`tag = globalThis.String(field.Tag)`,
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

// TestCompilePackagesEmitsInterfacesMethodValuesTypeSwitchesAndFunctionAssertions
// checks the interface metadata and named function type contracts.
func TestCompilePackagesEmitsInterfacesMethodValuesTypeSwitchesAndFunctionAssertions(t *testing.T) {
	// Compile a package combining interface and function type assertions.
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/interfaces\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Greeter func(name string) string",
			"func greet(name string) string { return \"hello \" + name }",
			"type Reader interface { Read() string }",
			"type Closer interface { Close() string }",
			"type ReadCloser interface { Reader; Closer }",
			"type Counter struct { Value int }",
			"func (c *Counter) Inc() { c.Value++ }",
			"func (c Counter) Read() string { return \"read\" }",
			"func (c Counter) Close() string { return \"close\" }",
			"func call(fn func()) { fn() }",
			"func main() {",
			"  counter := &Counter{}",
			"  call(counter.Inc)",
			"  var rc ReadCloser = counter",
			"  _, ok := rc.(ReadCloser)",
			"  var i any = Greeter(greet)",
			"  fn, ok := i.(Greeter)",
			"  var l any = (*struct { Name string })(nil)",
			"  _, ok2 := l.(*struct { Name string })",
			"  switch v := rc.(type) {",
			"  case ReadCloser:",
			"    println(v.Read(), fn(\"gopher\"), ok, ok2)",
			"  }",
			"}",
			"",
		}, "\n"),
	})

	// Retain the compiler output for metadata inspection.
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}

	// Check the emitted interface and named function descriptors.
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "interfaces", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type Greeter = ((name: string) => string | globalThis.Promise<string>) | null",
		"export type ReadCloser = {",
		"Read(): string",
		"Close(): string",
		"$.registerInterfaceType(\n\t\"main.ReadCloser\"",
		"{ name: \"Close\", args: [], returns: [{ type: /* @__PURE__ */ $.basicType(\"string\") }] }",
		"$.namedFunction(greet, \"main.Greeter\", ({ kind: $.TypeKind.Function, name: \"main.Greeter\"",
		"params: [/* @__PURE__ */ $.basicType(\"string\")]",
		"results: [/* @__PURE__ */ $.basicType(\"string\")]",
		"$.interfaceValue(null, \"*struct{Name string}\",",
		"$.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField(\"Name\", /* @__PURE__ */ $.basicType(\"string\"), [0], 0, true)] })",
		"let fn: Greeter | null = __goscriptTuple",
		"switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic0()))",
		"$.typeSwitchSite([\"main.ReadCloser\"])",
		"let v: ReadCloser | null = $.typeAssert<ReadCloser | null>(__goscriptTypeSwitchValue, \"main.ReadCloser\").value",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAssertsInterfaceMethodReceivers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/interface-receivers\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type FileInfo interface { Name() string }",
			"type fileInfo struct { name string }",
			"func (f fileInfo) Name() string { return f.name }",
			"func stat() (FileInfo, error) { return fileInfo{name: \"demo\"}, nil }",
			"func main() {",
			"  info, err := stat()",
			"  if err == nil {",
			"    println(info.Name())",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "interface-receivers", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type FileInfo = {",
		"$.println((__goscriptAwait = (info !== null && (info as any).__isVarRef !== true && ((info as any).__goValue === undefined || (info as any).__goType?.charCodeAt(0) !== 42) ? (info as Exclude<FileInfo, null>) : $.pointerValue<Exclude<FileInfo, null>>(info)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesUsesNonNilInterfaceTypeSwitchCaseVarRefs(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/interface-switch-varref\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type rawConn interface { Control() error }",
			"type tcpConn interface {",
			"  SyscallConn() (rawConn, error)",
			"  SetLinger(int) error",
			"}",
			"type Conn struct { c rawConn }",
			"func keep(*tcpConn) {}",
			"func NewConn(c any) (*Conn, error) {",
			"  cc := &Conn{}",
			"  var err error",
			"  switch c := c.(type) {",
			"  case tcpConn:",
			"    keep(&c)",
			"    cc.c, err = c.SyscallConn()",
			"  }",
			"  return cc, err",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "interface-switch-varref", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export type tcpConn = {",
		"$.typeSwitchSite([\"main.tcpConn\"])",
		"let c: $.VarRef<tcpConn | null> = $.varRef($.typeAssert<tcpConn | null>(__goscriptTypeSwitchValue, \"main.tcpConn\").value)",
		"$.pointerValue<Exclude<tcpConn, null>>(c.value).SyscallConn()",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesBoxesTypedNilInterfaceValues(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/typed-nil-interface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Animal interface { Name() string }",
			"type Dog struct { name string }",
			"func (d *Dog) Name() string {",
			"  if d == nil {",
			"    return \"unknown dog\"",
			"  }",
			"  return d.name",
			"}",
			"func FindDog() *Dog { return nil }",
			"func FindAnimal() Animal { return Animal(FindDog()) }",
			"func main() {",
			"  animal := FindAnimal()",
			"  println(animal.Name())",
			"  var dog *Dog = nil",
			"  var a Animal = dog",
			"  println(a == nil)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "typed-nil-interface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"return $.interfaceValue<Animal | null>(FindDog(), \"*main.Dog\",",
		"$.println((__goscriptAwait = (animal !== null && (animal as any).__isVarRef !== true && ((animal as any).__goValue === undefined || (animal as any).__goType?.charCodeAt(0) !== 42) ? (animal as Exclude<Animal, null>) : $.pointerValue<Exclude<Animal, null>>(animal)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))",
		"let a: Animal | null = $.interfaceValue<Animal | null>(dog, \"*main.Dog\",",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesBoxesAliasPointerInterfacesWithTargetRuntimeType(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/alias-interface-box\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"type CloudError struct{}",
			"func (*CloudError) Error() string { return \"cloud\" }",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/alias-interface-box/dep\"",
			"type cloudError = dep.CloudError",
			"func Build() error {",
			"  return &cloudError{}",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "alias-interface-box", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.interfaceValue<$.GoError>(new dep.CloudError(), \"*dep.CloudError\",") {
		t.Fatalf("alias pointer was not boxed with target runtime type:\n%s", text)
	}
	if strings.Contains(text, "*main.cloudError") {
		t.Fatalf("alias pointer leaked alias runtime type:\n%s", text)
	}
}

func TestCompilePackagesEmitsGenericMethodsAliasesAndDictionaries(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/generics\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Stringer interface { String() string }",
			"type MyInt int",
			"func (m MyInt) String() string { return \"int\" }",
			"type Box[T any] struct { value T }",
			"func (b Box[T]) Get() T { return b.value }",
			"func NewBox[T any](value T) Box[T] { return Box[T]{value: value} }",
			"type Set[T comparable] map[T]struct{}",
			"func ZeroValue[T Stringer]() T {",
			"  var zero T",
			"  return zero",
			"}",
			"func CallString[T Stringer](v T) string { return v.String() }",
			"func Sum[T Stringer](vals ...T) T {",
			"  var zero T",
			"  return zero",
			"}",
			"func Copy[T any](vals ...T) []T {",
			"  return append([]T{}, vals...)",
			"}",
			"func main() {",
			"  box := NewBox(7)",
			"  println(box.Get())",
			"  seen := make(Set[int])",
			"  seen[1] = struct{}{}",
			"  zero := ZeroValue[MyInt]()",
			"  println(CallString(zero))",
			"  sum := Sum[MyInt]()",
			"  println(CallString(sum))",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "generics", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"public Get(__typeArgs: $.GenericTypeArgs | undefined): any",
		"export function NewBox(__typeArgs: $.GenericTypeArgs | undefined, value: any): Box",
		"export function ZeroValue(__typeArgs: $.GenericTypeArgs | undefined): any",
		// The program's only Stringer implementation is sync.
		"export function CallString(__typeArgs: $.GenericTypeArgs | undefined, v: any): string",
		"export function Sum<T>(__typeArgs: $.GenericTypeArgs | undefined, vals: $.Slice<T>): any",
		"export function Copy<T>(__typeArgs: $.GenericTypeArgs | undefined, vals: $.Slice<T>): $.Slice<T>",
		"return $.appendSlice($.arrayToSlice<T>([]), vals, $.appendZero(() => ($.genericZero(__typeArgs, \"T\", null) as T)))",
		"let seen = $.makeMap<number, {}>()",
		"$.mapSet(seen, 1, {})",
		"$.genericZero(__typeArgs, \"T\", null)",
		"return $.callGenericMethod(__typeArgs, \"T\", \"String\", v)",
		"ZeroValue(__goscriptStatic",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType(\"int\", \"main.MyInt\"), zero: () => 0, methods: {String: (receiver: any) => (MyInt_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature(\"String\", [], [/* @__PURE__ */ $.basicType(\"string\")])] }})",
		"$.println(CallString(__goscriptStatic",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType(\"int\", \"main.MyInt\"), zero: () => 0, methods: {String: (receiver: any) => (MyInt_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature(\"String\", [], [/* @__PURE__ */ $.basicType(\"string\")])] }})",
		"Sum(__goscriptStatic",
		"??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType(\"int\", \"main.MyInt\"), zero: () => 0, methods: {String: (receiver: any) => (MyInt_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))}, methodSignatures: [$.methodSignature(\"String\", [], [/* @__PURE__ */ $.basicType(\"string\")])] }})",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

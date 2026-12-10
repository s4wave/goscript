package compiler

import (
	"context"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"testing"
)

func TestConfigValidate(t *testing.T) {
	tests := []struct {
		name    string
		config  *Config
		wantErr bool
		errMsg  string
	}{
		{
			name: "valid config",
			config: &Config{
				Dir:        "/some/dir",
				OutputPath: "/output/path",
				BuildFlags: []string{"-tags", "sometag"},
			},
		},
		{
			name: "empty output path root",
			config: &Config{
				Dir:        "/some/dir",
				BuildFlags: []string{"-tags", "sometag"},
			},
		},
		{
			name:    "nil config",
			config:  nil,
			wantErr: true,
			errMsg:  "config cannot be nil",
		},
		{
			name: "valid config",
			config: &Config{
				OutputPath: "/output/path",
			},
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.config.Validate()
			if (err != nil) != tt.wantErr {
				t.Fatalf("Config.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
			if err != nil && err.Error() != tt.errMsg {
				t.Fatalf("Config.Validate() error = %q, want %q", err.Error(), tt.errMsg)
			}
		})
	}
}

func TestCompilePackagesRejectsSingleFileBeforeOutput(t *testing.T) {
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	result, err := comp.CompilePackages(context.Background(), "main.go")
	if err == nil {
		t.Fatal("expected single-file request to fail")
	}
	requireDiagnostic(t, err, "goscript/request:single-file-unsupported")
	if result == nil || len(result.Diagnostics) == 0 {
		t.Fatalf("expected structured diagnostics in result")
	}
	if _, statErr := os.Stat(outputDir); !os.IsNotExist(statErr) {
		t.Fatalf("compile wrote output directory before validation stopped: %v", statErr)
	}
}

func TestCompilePackagesEmitsSimplePackage(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/simple\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"const Greeting = \"Hello\"",
			"func Add(a int, b int) int {",
			"  return a + b",
			"}",
			"func main() {",
			"  total := Add(2, 3)",
			"  size := len(Greeting)",
			"  print(\"total:\", size)",
			"  if total == 5 {",
			"    println(Greeting, total)",
			"  }",
			"  if false {",
			"    panic(\"unreachable\")",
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

	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatal(err.Error())
	}
	if result == nil || len(result.CompiledPackages) != 1 || result.CompiledPackages[0] != "example.test/simple" {
		t.Fatalf("unexpected result: %#v", result)
	}
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "simple", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"import * as $ from \"@goscript/builtin/index.js\"",
		"export const Greeting: string = \"Hello\"",
		"export function Add(a: number, b: number): number",
		"export async function main(): globalThis.Promise<void>",
		"let size = 5",
		"$.print(\"total:\", size)",
		"$.println(\"Hello\", total)",
		"$.panic(\"unreachable\")",
		"await main()",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesSkipsPureTopLevelBlankAssertions(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/blankassert\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type named interface { Name() string }",
			"type item struct{}",
			"func (*item) Name() string { return \"item\" }",
			"var defaultItem = &item{}",
			"var _ named = defaultItem",
			"func main() { println(defaultItem.Name()) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "blankassert", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "__goscriptBlank") {
		t.Fatalf("pure top-level blank assertion emitted runtime binding:\n%s", text)
	}
	if !strings.Contains(text, "export let defaultItem") {
		t.Fatalf("missing real package variable:\n%s", text)
	}
}

func TestCompilePackagesLazilyInitializesCrossFilePackageVars(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazyvars\n\ngo 1.25.3\n",
		"a.go": strings.Join([]string{
			"package main",
			"type words []int",
			"type remote struct { n int }",
			"var one = words{1}",
			"func useTwo() int { return two.values[0] + remoteZero.n }",
			"",
		}, "\n"),
		"b.go": strings.Join([]string{
			"package main",
			"type holder struct { values words }",
			"var two = holder{one}",
			"var remoteZero remote",
			"func main() { println(useTwo(), two.values[0]) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "lazyvars", "b.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export var two: holder",
		"export function __goscript_get_two(): holder",
		"export var remoteZero: __goscript_a.remote",
		"export function __goscript_get_remoteZero(): __goscript_a.remote",
		"__goscript_a.__goscript_get_one()",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	aFile := filepath.Join(outputDir, "@goscript", "example.test", "lazyvars", "a.gs.ts")
	aContent, err := os.ReadFile(aFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(aContent), "__goscript_b.__goscript_get_two()") {
		t.Fatalf("missing lazy cross-file getter use in a.go output:\n%s", string(aContent))
	}
}

func TestCompilePackagesLazilyInitializesSameFileLaterPackageVars(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazylatervars\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type detail struct { n int }",
			"var table = []detail{{n: later.n}}",
			"var later = detail{n: 7}",
			"func main() { println(table[0].n) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "lazylatervars", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export var table: $.Slice<detail>",
		"export function __goscript_get_table(): $.Slice<detail>",
		"export let later: detail = new detail(true, 7)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesLazilyInitializesFunctionBodyPackageVarDependencies(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazybodyvars\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Point struct { n int }",
			"var first, _ = new(Point).SetBytes()",
			"func (p *Point) SetBytes() (*Point, error) {",
			"  p.n = later",
			"  return p, nil",
			"}",
			"var later = 7",
			"func main() { println(first.n) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "lazybodyvars", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"export var first: Point | $.VarRef<Point> | null",
		"export function __goscript_get_first(): Point | $.VarRef<Point> | null",
		"function __goscript_get___goscriptTuple",
		"export let later = 7",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesLazilyInitializesEffectFreeTypeForFromCrossFileInit(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazytypefor\n\ngo 1.25.3\n",
		"a.go": strings.Join([]string{
			"package main",
			"import \"reflect\"",
			"var stringType = reflect.TypeFor[string]()",
			"var _ = marker",
			"",
		}, "\n"),
		"b.go": strings.Join([]string{
			"package main",
			"func readStringType() { println(stringType != nil) }",
			"func main() {}",
			"",
		}, "\n"),
		"c.go": strings.Join([]string{
			"package main",
			"var marker = 1",
			"func init() { readStringType() }",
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
	aFile := filepath.Join(outputDir, "@goscript", "example.test", "lazytypefor", "a.gs.ts")
	aContent, err := os.ReadFile(aFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	aText := string(aContent)
	for _, want := range []string{
		"export var stringType: reflect.Type | null",
		"export function __goscript_get_stringType(): reflect.Type | null",
		"stringType = reflect.TypeFor",
	} {
		if !strings.Contains(aText, want) {
			t.Fatalf("missing %q in generated a.go output:\n%s", want, aText)
		}
	}
	bFile := filepath.Join(outputDir, "@goscript", "example.test", "lazytypefor", "b.gs.ts")
	bContent, err := os.ReadFile(bFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	bText := string(bContent)
	if !strings.Contains(bText, "__goscript_a.__goscript_get_stringType() != null") {
		t.Fatalf("missing lazy TypeFor package var getter use:\n%s", bText)
	}
	if strings.Contains(bText, "__goscript_a.stringType != null") {
		t.Fatalf("cross-file init still reads TypeFor package var directly:\n%s", bText)
	}
}

func TestCompilePackagesInitializesLazyAsyncPackageVarsBeforeInit(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazyasyncvars\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"sync\"",
			"var lock sync.Mutex",
			// The mutex's address escapes, so its Lock stays async.
			"var locker sync.Locker = &lock",
			"var first = makeFirst()",
			"func makeFirst() int {",
			"  lock.Lock()",
			"  defer lock.Unlock()",
			"  return later",
			"}",
			"var later = 7",
			"func init() { println(first) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "lazyasyncvars", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"async function __goscript_init_first(): globalThis.Promise<void>",
		"first = await makeFirst()",
		"export function __goscript_get_first(): number",
		"await __goscript_init_first()",
		"__goscriptInit0()",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAssignsLazyPackageVarsDirectly(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/lazyassign\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"var table = []int{later}",
			"var later = 1",
			"func init() {",
			"  table = append(table, 2)",
			"}",
			"func main() { println(len(table)) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "lazyassign", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "__goscript_set_table($.appendOne(__goscript_get_table(), 2))") {
		t.Fatalf("missing lazy package var assignment through setter:\n%s", text)
	}
	if strings.Contains(text, "__goscript_get_table() =") {
		t.Fatalf("lazy getter used as assignment target:\n%s", text)
	}
}

func TestCompilePackagesAssignsImportedPackageVarsThroughSetters(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/pkgvarassign\n\ngo 1.25.3\n",
		"dep/dep.go": strings.Join([]string{
			"package dep",
			"var Count int",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/pkgvarassign/dep\"",
			"func bump() {",
			"  dep.Count = 1",
			"  dep.Count += 16",
			"  dep.Count++",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "pkgvarassign", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"dep.__goscript_set_Count(1)",
		"dep.__goscript_set_Count(dep.Count + 16)",
		"dep.__goscript_set_Count(dep.Count + 1)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing imported package var setter assignment %q:\n%s", want, text)
		}
	}
	if strings.Contains(text, "dep.Count +=") || strings.Contains(text, "dep.Count++") {
		t.Fatalf("imported package var assigned directly:\n%s", text)
	}
}

func TestCompilePackagesAliasesForInitShortDeclShadow(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/forinitshadow\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func checksum(n int) int {",
			"  total := 0",
			"  for n := n - 4; total <= n; total++ {",
			"    total += n",
			"  }",
			"  return total + n",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "forinitshadow", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "for (let n = n - 4") {
		t.Fatalf("for init short declaration references itself:\n%s", text)
	}
	if !regexp.MustCompile(`let __goscriptShadow\d+ = n\s+for \(let __goscriptShadow\d+ = __goscriptShadow\d+ - 4; total <= __goscriptShadow\d+; total\+\+\)`).MatchString(text) {
		t.Fatalf("missing aliased for init shadow declaration:\n%s", text)
	}
	if !strings.Contains(text, "return total + n") {
		t.Fatalf("outer n was not preserved after the loop:\n%s", text)
	}
}

func TestCompilePackagesDoesNotAliasPackageShadowWithoutRead(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/packageshadow\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"var value = 1",
			"func main() {",
			"  value := 2",
			"  var other = 3",
			"  println(value, other)",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "packageshadow", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "let value = 2") {
		t.Fatalf("local package shadow was not emitted with its source name:\n%s", text)
	}
	if strings.Contains(text, "__goscriptShadow") {
		t.Fatalf("package shadow without initializer read should not allocate a shadow alias:\n%s", text)
	}
}

func TestCompilePackagesAliasesPackageShadowInitializerReads(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/packageshadowread\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"var value = 1",
			"func helper() int { return 4 }",
			"func main() {",
			"  println(helper())",
			"  helper := 5",
			"  println(helper)",
			"  first := value",
			"  value := value + 1",
			"  {",
			"    var first = first + value",
			"    println(first)",
			"  }",
			"  println(value)",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "packageshadowread", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "let value = value + 1") || strings.Contains(text, "let first: number = 0\n\t\tfirst = first + value") {
		t.Fatalf("initializer read was emitted through a TDZ self-reference:\n%s", text)
	}
	if strings.Contains(text, "let helper = 5") {
		t.Fatalf("same-file package function shadow was emitted with a TDZ-prone source name:\n%s", text)
	}
	if strings.Count(text, "__goscriptShadow") < 3 {
		t.Fatalf("missing shadow aliases for initializer reads:\n%s", text)
	}
}

func TestCompilePackagesLowersPackageConstBeforeLocalShadow(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/constshadow\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"const headerLength = 4",
			"func parse(buf []byte) int {",
			"  if len(buf) < headerLength {",
			"    return headerLength",
			"  }",
			"  n := len(buf)",
			"  headerLength := n",
			"  return headerLength",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "constshadow", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "Len(buf) < headerLength") || strings.Contains(text, "return headerLength\n\t}") {
		t.Fatalf("package const read was emitted through local TDZ shadow:\n%s", text)
	}
	if !strings.Contains(text, "Len(buf) < 4") || !strings.Contains(text, "return 4") {
		t.Fatalf("package const read was not lowered to a value before local shadow:\n%s", text)
	}
	if !strings.Contains(text, "let headerLength = n") {
		t.Fatalf("local shadow was not preserved:\n%s", text)
	}
}

func TestCompilePackagesPreservesNamedUint64InterfaceTypeInfo(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/nameduint64\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Pol uint64",
			"func (p Pol) String() string { return \"\" }",
			"func box() any {",
			"  var p Pol",
			"  return &p",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "nameduint64", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	want := `$.namedValueInterfaceValue<any>(p, "*main.Pol"`
	if !strings.Contains(text, want) {
		t.Fatalf("missing named interface box %q in generated output:\n%s", want, text)
	}
	want = `$.pointerType(/* @__PURE__ */ $.basicType("uint64", "main.Pol"))`
	if !strings.Contains(text, want) {
		t.Fatalf("named uint64 pointer interface box lost type metadata:\n%s", text)
	}
}

func TestCompilePackagesLowersWideIntegerConstantsForUint64Targets(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/wideconst\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Pol uint64",
			"func normalize(f Pol) Pol {",
			"  f &= Pol((1 << 54) - 1)",
			"  f |= (1 << 53) | 1",
			"  return f",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "wideconst", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{`18014398509481983n`, `9007199254740993n`} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing wide integer constant %q in generated output:\n%s", want, text)
		}
	}
}

// TestCompilePackagesLowersSizedIntegerConstantsAsLiterals keeps constant
// tables as plain literals. A generated parser table of width helper calls
// overflows the WebKit worker stack when its module loads.
func TestCompilePackagesLowersSizedIntegerConstantsAsLiterals(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/sizedconst\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"var yyAct = [...]int16{765, -1, 32767}",
			"var yyTok = []uint16{1, 65535}",
			"func take(v int8) int8 { return v }",
			"func main() { _ = take(-5) }",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "sizedconst", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{`[765, -1, 32767]`, `[1, 65535]`, `take(-5)`} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing literal sized integer constant %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesRoutesUint64BinaryOpsThroughHelpers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/wideops\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type stats struct {",
			"  heap uint64",
			"  stack uint64",
			"}",
			"func memory(s stats) uint64 {",
			"  return s.heap + s.stack",
			"}",
			"func fold(ret uint64) int32 {",
			"  ret |= ret >> 32",
			"  return int32(ret & 1)",
			"}",
			"func diff(xVal, yVal uint64) uint64 {",
			"  return yVal - xVal",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "wideops", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		`return $.uint64Add(s.heap, s.stack)`,
		`ret = $.uint64Or(ret, $.uint64Shr(ret, 32))`,
		`return $.intFromWide($.uint64And(ret, 1n), 32)`,
		`return $.uint64Sub(yVal, xVal)`,
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing helper-routed wide integer expression %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesKeepsGeneratedProtobufVTMethodsSync(t *testing.T) {
	// A generated file declares VT methods over a oneof and a String that
	// suspends.
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/protosync\n\ngo 1.25.3\n",
		"message.pb.go": strings.Join([]string{
			"package protosync",
			"type isMsg_Value interface {",
			"  CloneOneofVT() isMsg_Value",
			"  EqualVT(isMsg_Value) bool",
			"}",
			"type Msg struct { Value isMsg_Value }",
			"func (m *Msg) CloneVT() *Msg {",
			"  r := &Msg{}",
			"  if m.Value != nil {",
			"    r.Value = m.Value.(interface{ CloneOneofVT() isMsg_Value }).CloneOneofVT()",
			"  }",
			"  return r",
			"}",
			"func (m *Msg) EqualVT(other *Msg) bool {",
			"  if m.Value != nil {",
			"    return m.Value.(interface{ EqualVT(isMsg_Value) bool }).EqualVT(other.Value)",
			"  }",
			"  return other == nil || other.Value == nil",
			"}",
			"type Msg_Int struct { Int int64 }",
			"func (m *Msg_Int) CloneOneofVT() isMsg_Value { return m.CloneVT() }",
			"func (m *Msg_Int) CloneVT() *Msg_Int { return &Msg_Int{Int: m.Int} }",
			"func (m *Msg_Int) EqualVT(other isMsg_Value) bool {",
			"  o, ok := other.(*Msg_Int)",
			"  return ok && m.Int == o.Int",
			"}",
			"func describe() string {",
			"  ch := make(chan string, 1)",
			"  ch <- \"msg\"",
			"  return <-ch",
			"}",
			"func (m *Msg) String() string { return describe() }",
			"",
		}, "\n"),
	})

	// Compile the package.
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}

	// The VT methods stay synchronous.
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "protosync", "message.pb.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, bad := range []string{
		"public async CloneVT",
		"public async EqualVT",
		"await $.pointerValue<Exclude<isMsg_Value",
		"await $.pointerValue<any>",
	} {
		if strings.Contains(text, bad) {
			t.Fatalf("generated protobuf VT method should stay synchronous; found %q in:\n%s", bad, text)
		}
	}

	// A replaceable method whose body suspends keeps its async coloring.
	if !strings.Contains(text, "public async String(): globalThis.Promise<string>") {
		t.Fatalf("generated protobuf String calling a suspending function should be async in:\n%s", text)
	}
}

func TestLowerWideRelationalConstants(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/widerel\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type Signed int64",
			"type Unsigned uint64",
			"func signed(s Signed) bool {",
			"  return s < -9007199254740992 && s <= -9007199254740993 && -9007199254740992 > s && -9007199254740993 >= s",
			"}",
			"func unsigned(u Unsigned) bool {",
			"  return u < 9007199254740993 && u <= 9223372036854775808 && 9007199254740993 > u && 9223372036854775808 >= u",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "widerel", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		`s < -9007199254740992n`,
		`s <= -9007199254740993n`,
		`-9007199254740992n > s`,
		`-9007199254740993n >= s`,
		`u < 9007199254740993n`,
		`u <= 9223372036854775808n`,
		`9007199254740993n > u`,
		`9223372036854775808n >= u`,
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing lowered wide relational comparison %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesReadsShadowedVarRefStructFieldsOnce(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/shadowvarreffield\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type key struct { pad []byte }",
			"func fill(k *key) error { return nil }",
			"func size() int {",
			"  var key key",
			"  if err := fill(&key); err != nil {",
			"    return 0",
			"  }",
			"  return len(key.pad)",
			"}",
			"func main() { println(size()) }",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "shadowvarreffield", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.sliceLen(__goscriptShadow0.value.pad)") {
		t.Fatalf("missing single dereference field read:\n%s", text)
	}
	if strings.Contains(text, ".value.value.pad") {
		t.Fatalf("shadowed VarRef struct field was dereferenced twice:\n%s", text)
	}
}

func TestCompilePackagesUnwrapsAnonymousStructPointerFieldReceivers(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/anonstructptr\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package anonstructptr",
			"func mergeCore(dst, src *struct {",
			"  IsBare bool",
			"  Worktree string",
			"}) {",
			"  if src.IsBare {",
			"    dst.IsBare = true",
			"  }",
			"  if src.Worktree != \"\" {",
			"    dst.Worktree = src.Worktree",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "anonstructptr", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		`$.pointerValue<{"IsBare": boolean, "Worktree": string}>(src).IsBare`,
		`$.pointerValue<{"IsBare": boolean, "Worktree": string}>(dst).IsBare = true`,
		`$.pointerValue<{"IsBare": boolean, "Worktree": string}>(dst).Worktree = $.pointerValue<{"IsBare": boolean, "Worktree": string}>(src).Worktree`,
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
	for _, bad := range []string{
		"src.IsBare",
		"dst.IsBare",
		"src.Worktree",
		"dst.Worktree",
	} {
		if strings.Contains(text, bad) {
			t.Fatalf("anonymous struct pointer field receiver stayed wrapped at %q:\n%s", bad, text)
		}
	}
}

func TestCompilePackagesWrapsChannelSendInterfaceValues(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/chansendiface\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type item interface { Name() string }",
			"type concrete struct{}",
			"func (*concrete) Name() string { return \"ok\" }",
			"func send(ch chan item) {",
			"  v := &concrete{}",
			"  ch <- v",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "chansendiface", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "$.chanSend(ch, $.interfaceValue<item | null>(v, \"*main.concrete\",") {
		t.Fatalf("missing interface wrapper for channel send:\n%s", text)
	}
}

func TestCompilePackagesEndsImportOnlyFilesWithOneNewline(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/importonly\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package importonly",
			"import _ \"hash\"",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "importonly", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if strings.HasSuffix(string(content), "\n\n") {
		t.Fatalf("import-only generated file ended with a blank line:\n%s", content)
	}
}

func TestCompilePackagesBindsFuncLiteralVarRefParams(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/funclitvarref\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type words []int",
			"func (w *words) Add(v int) { *w = append(*w, v) }",
			"func main() {",
			"  addLen := func(w words) int {",
			"    w.Add(7)",
			"    return len(w)",
			"  }",
			"  println(addLen(nil))",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "funclitvarref", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"(__goscriptParam0: words): number => {",
		"let w: $.VarRef<words> = $.varRef(__goscriptParam0)",
		"words_Add(w, 7)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesAnnotatesNewPointerShortDecls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/newptrdecl\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"type OID []int",
			"func use(*OID) {}",
			"func main() {",
			"  oid := new(OID)",
			"  if len(*oid) == 0 {",
			"    oid = nil",
			"  }",
			"  use(oid)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "newptrdecl", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"let oid: $.VarRef<OID> | null = $.varRef<OID>(null! as OID)",
		"oid = null",
		"use(oid)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesFoldsLargeByteArrayConstants(t *testing.T) {
	const byteCount = 16 * 1024
	values := make([]string, byteCount)
	for idx := range values {
		values[idx] = strconv.Itoa(idx % 256)
	}
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod":  "module example.test/largebytearray\n\ngo 1.25.3\n",
		"main.go": "package largebytearray\nvar Table = [...]byte{" + strings.Join(values, ",") + "}\n",
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}
	if _, err := comp.CompilePackages(context.Background(), "."); err != nil {
		t.Fatal(err.Error())
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "largebytearray", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if strings.Contains(text, "$.uint(") {
		t.Fatal("constant byte array retained per-element runtime conversions")
	}
	if !strings.Contains(text, "$.bytesFromHex(\"00010203") {
		t.Fatalf("large constant byte array was not emitted as compact hex: %s", text)
	}
}

func TestCompilePackagesAnnotatesNewArrayPointerShortDecls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/newarrayptrdecl\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"func use(*[32]byte) {}",
			"func main() {",
			"  buf := new([32]byte)",
			"  use(buf)",
			"  if true {",
			"    buf = nil",
			"  }",
			"  use(buf)",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "newarrayptrdecl", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	for _, want := range []string{
		"let buf: $.VarRef<Uint8Array> | null = $.varRef<Uint8Array>($.arrayValue(new Uint8Array(32)))",
		"buf = null",
		"use(buf)",
	} {
		if !strings.Contains(text, want) {
			t.Fatalf("missing %q in generated output:\n%s", want, text)
		}
	}
}

func TestCompilePackagesEmitsShadowedBuiltinCalls(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/shadowbuiltin\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package shadowbuiltin",
			"type Value struct {",
			"  N int",
			"}",
			"func Build(new func() (*Value, error)) (*Value, error) {",
			"  return new()",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "shadowbuiltin", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, "return _new!()") {
		t.Fatalf("shadowed builtin call was not emitted as a callable tail value:\n%s", text)
	}
}

func TestCompilePackagesQuotesRawStringLiterals(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/rawstrings\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package rawstrings",
			"func Values() (string, string) {",
			"  return `\\u00`, `invalid escape char after \\`",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "rawstrings", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	text := string(content)
	if !strings.Contains(text, `return ["\\u00", "invalid escape char after \\"]`) {
		t.Fatalf("raw string literals were not quoted for TypeScript:\n%s", text)
	}
}

func TestCompilePackagesEmitsBinaryStringLiterals(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/binarystrings\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package binarystrings",
			"const DecodeMap = \"\\xff\\x80A\"",
			"func Value() string {",
			"  return DecodeMap",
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
	outputFile := filepath.Join(outputDir, "@goscript", "example.test", "binarystrings", "main.gs.ts")
	content, err := os.ReadFile(outputFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(content), `"\xff\x80A"`) {
		t.Fatalf("binary string literal was not emitted as a string of its bytes:\n%s", string(content))
	}
}

func TestCompilePackagesUsesEmbedOverride(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod":       "module example.test/embedblank\n\ngo 1.25.3\n",
		"version.txt":  "1.2.3\n",
		"version..txt": "4.5.6\n",
		"binary.bin":   string([]byte{0x00, 0xff, 0x80, 0x41}),
		"main.go": strings.Join([]string{
			"package embedblank",
			"import _ \"embed\"",
			"//go:embed version.txt",
			"var Version string",
			"//go:embed version..txt",
			"var Dotted string",
			"//go:embed binary.bin",
			"var Binary []byte",
			"func GetVersion() string {",
			"  return Version",
			"}",
			"",
		}, "\n"),
	})
	outputDir := filepath.Join(t.TempDir(), "output")
	comp, err := NewCompiler(&Config{Dir: moduleDir, OutputPath: outputDir}, nil, nil)
	if err != nil {
		t.Fatal(err.Error())
	}

	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatal(err.Error())
	}
	if !slices.Contains(result.CopiedPackages, "embed") {
		t.Fatalf("embed override was not copied: %#v", result.CopiedPackages)
	}
	if _, err := os.Stat(filepath.Join(outputDir, "@goscript", "embed", "index.ts")); err != nil {
		t.Fatalf("embed override missing from output: %v", err)
	}
	if _, err := os.Stat(filepath.Join(outputDir, "@goscript", "embed", "embed.gs.ts")); !os.IsNotExist(err) {
		t.Fatalf("stdlib embed was emitted instead of override: %v", err)
	}
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "embedblank", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(content), "export let Version = \"1.2.3\\n\"") {
		t.Fatalf("embedded string content was not emitted:\n%s", string(content))
	}
	if !strings.Contains(string(content), "export let Dotted = \"4.5.6\\n\"") {
		t.Fatalf("embedded dotted filename content was not emitted:\n%s", string(content))
	}
	if !strings.Contains(string(content), "export let Binary: $.Slice<number> = new Uint8Array([0, 255, 128, 65])") {
		t.Fatalf("embedded binary content was not emitted as byte values:\n%s", string(content))
	}
}

func TestCompilePackagesEmbedsFS(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod":             "module example.test/embedfs\n\ngo 1.25.3\n",
		"assets/config.json": `{"ok":true}`,
		"assets/nested.txt":  "nested",
		"extra.txt":          "extra",
		"main.go": strings.Join([]string{
			"package embedfs",
			"import \"embed\"",
			"//go:embed assets *.txt",
			"var StaticFS embed.FS",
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
	content, err := os.ReadFile(filepath.Join(outputDir, "@goscript", "example.test", "embedfs", "main.gs.ts"))
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(content), `export let StaticFS: embed.FS = $.markAsStructValue(new embed.FS`) {
		t.Fatalf("embedded FS was not emitted as embed.FS:\n%s", string(content))
	}
	if !strings.Contains(string(content), `["assets/config.json", new Uint8Array([123, 34, 111, 107, 34, 58, 116, 114, 117, 101, 125])]`) {
		t.Fatalf("embedded FS file content was not emitted:\n%s", string(content))
	}
	if !strings.Contains(string(content), `["assets/nested.txt", new Uint8Array([110, 101, 115, 116, 101, 100])]`) {
		t.Fatalf("embedded FS directory file content was not emitted:\n%s", string(content))
	}
	if !strings.Contains(string(content), `["extra.txt", new Uint8Array([101, 120, 116, 114, 97])]`) {
		t.Fatalf("embedded FS glob file content was not emitted:\n%s", string(content))
	}
}

func TestCompilePackagesEmitsPackageLocalImport(t *testing.T) {
	moduleDir := writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/imports\n\ngo 1.25.3\n",
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/imports/subpkg\"",
			"func main() {",
			"  var b subpkg.Builder",
			"  b.Set(\"built\")",
			"  println(b.Value)",
			"  println(subpkg.Greet(\"world\"))",
			"  println(localMessage())",
			"}",
			"",
		}, "\n"),
		"helper.go": strings.Join([]string{
			"package main",
			"func localMessage() string {",
			"  return \"from helper\"",
			"}",
			"",
		}, "\n"),
		"subpkg/subpkg.go": strings.Join([]string{
			"package subpkg",
			"type Builder struct {",
			"  Value string",
			"}",
			"func (b *Builder) Set(value string) {",
			"  b.Value = value",
			"}",
			"func Greet(name string) string {",
			"  return \"Hello, \" + name",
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

	result, err := comp.CompilePackages(context.Background(), ".")
	if err != nil {
		t.Fatal(err.Error())
	}
	if result == nil || len(result.CompiledPackages) != 2 {
		t.Fatalf("unexpected result: %#v", result)
	}
	mainFile := filepath.Join(outputDir, "@goscript", "example.test", "imports", "main.gs.ts")
	mainContent, err := os.ReadFile(mainFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if !strings.Contains(string(mainContent), "import * as subpkg from \"@goscript/example.test/imports/subpkg/index.js\"") {
		t.Fatalf("missing package-local import:\n%s", string(mainContent))
	}
	if !strings.Contains(string(mainContent), "let b: $.VarRef<subpkg.Builder> = $.varRef(new subpkg.Builder(true))") {
		t.Fatalf("missing imported struct zero value qualification:\n%s", string(mainContent))
	}
	if !strings.Contains(string(mainContent), "import * as __goscript_helper from \"./helper.gs.ts\"") ||
		!strings.Contains(string(mainContent), "$.println(__goscript_helper.localMessage())") {
		t.Fatalf("missing same-package helper import:\n%s", string(mainContent))
	}
	indexFile := filepath.Join(outputDir, "@goscript", "example.test", "imports", "subpkg", "index.ts")
	indexContent, err := os.ReadFile(indexFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if string(indexContent) != "export { Builder, Greet } from \"./subpkg.gs.ts\"\n" {
		t.Fatalf("unexpected subpkg index:\n%s", string(indexContent))
	}
	mainIndexFile := filepath.Join(outputDir, "@goscript", "example.test", "imports", "index.ts")
	mainIndexContent, err := os.ReadFile(mainIndexFile)
	if err != nil {
		t.Fatal(err.Error())
	}
	if strings.Contains(string(mainIndexContent), "localMessage") {
		t.Fatalf("unexported helper leaked into package index:\n%s", string(mainIndexContent))
	}
}

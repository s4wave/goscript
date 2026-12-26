package compiler

import (
	"go/ast"
	"go/build"
	"go/parser"
	"go/token"
	"go/types"
	"os"
	"path/filepath"
	"slices"
	"testing"
)

// TestBlankDeclBodies checks which bodies are blanked, and that a body which
// cannot be delimited is left alone.
func TestBlankDeclBodies(t *testing.T) {
	for _, tc := range []struct{ name, src, want string }{
		{"plain", "func f() { g() }", "func f() {     }"},
		{"newlines", "func f() {\n\tg()\n}\n", "func f() {\n\n}\n"},
		{"literals", "func f() { a(`}`, \"}\\\"\", '}', '\\'') /* } */ }\nvar x = 1", "func f() {                                  }\nvar x = 1"},
		{"comment", "func f() { // }\n}\nvar x = 1", "func f() {\n}\nvar x = 1"},
		{"result types", "func f() (struct{ a int }, error) { g() }", "func f() (struct{ a int }, error) {     }"},
		{"bare result type", "func f() map[string]interface{ M() } { g() }", "func f() map[string]interface{ M() } {     }"},
		{"empty result type", "func f() <-chan struct{} { g() }", "func f() <-chan struct{} {     }"},
		{"no body", "func f(x int) int\nfunc g() { h() }", "func f(x int) int\nfunc g() {     }"},
		{"method", "func (r *T[K]) f() { g() }", "func (r *T[K]) f() {     }"},
		{"one line", "package p; func f() { g() }; func h() { g() }", "package p; func f() {     }; func h() {     }"},
		{"variable", "var x = []int{1, 2}", "var x = []int{    }"},
		{"several variables", "var x, y = T{1}, &U{a: 2}", "var x, y = T{ }, &U{    }"},
		{"function variable", "var f = func() { g() }", "var f = func() {     }"},
		{"grouped variables", "var (\nf = map[int]int{1: 2}\ng = func() { h() }\n)\nvar x = T{1}", "var (\nf = map[int]int{    }\ng = func() {     }\n)\nvar x = T{ }"},
		{"variable type", "var x struct{ a int }\nvar y interface{ M() } = T{1}", "var x struct{ a int }\nvar y interface{ M() } = T{ }"},
		{"literal of type", "var x = []struct{ a int }{{1}, {2}}", "var x = []struct{ a int }{        }"},
		{"literal lines", "var x = T{\n\t1, // }\n}\nfunc f() { g() }", "var x = T{\n\n}\nfunc f() {     }"},
		{"array length", "var x = [...]T{{1}}\nvar y = T{1}", "var x = [...]T{{1}}\nvar y = T{ }"},
		{"argument", "var x = f([]int{1})", "var x = f([]int{1})"},
		{"constant", "const x = len([2]int{1})", "const x = len([2]int{1})"},
		{"last line", "func f() {\n\tg()\n\t} // }", "func f() {\n\n } "},
		{"comments", "// a\npackage p // b\n\n// c\ntype T /* d */ struct { // e\n\t/* f\n */ x int // g\n}", "// a\npackage p \n\n\ntype T         struct { \n\t\n    x int \n}"},
		{"signature comments", "func f( // a {\n\tx int, /* } */ y int,\n) { g() }", "func f( \n\tx int,         y int,\n) {     }"},
		{"comment marks in strings", "const x = `// a\n/* b */  \n` + \"/* c */\"", "const x = `// a\n/* b */  \n` + \"/* c */\""},
		{"division", "const x = 4 / 2 // 3", "const x = 4 / 2 "},
		{"line directive", "package p\n//line a.y:7\nfunc f() { g() }", "package p\n//line a.y:7\nfunc f() {     }"},
		{"unterminated", "func f() { g(", "func f() { g("},
	} {
		t.Run(tc.name, func(t *testing.T) {
			src := blankDeclBodies([]byte(tc.src))
			if string(src) != tc.want {
				t.Fatalf("got  %q\nwant %q", src, tc.want)
			}
		})
	}
}

// TestBlankDeclBodiesParity checks that packages of the standard library
// declare the same objects, with the same types at the same positions, with
// their bodies blanked.
func TestBlankDeclBodiesParity(t *testing.T) {
	for _, path := range []string{"go/ast", "go/types", "net/http", "reflect", "strconv", "unicode", "unicode/utf8"} {
		t.Run(path, func(t *testing.T) {
			pkg, err := build.Import(path, "", 0)
			if err != nil {
				t.Fatal(err)
			}
			want := declaredTypes(t, pkg, false)
			got := declaredTypes(t, pkg, true)
			if len(want) == 0 {
				t.Fatal("no declarations")
			}
			if !slices.Equal(got, want) {
				t.Errorf("blanking the bodies changed the declarations:\ngot  %q\nwant %q", got, want)
			}
		})
	}
}

// declaredTypes lists the position and type of every object pkg declares, and
// of the fields and methods of its types.
func declaredTypes(t *testing.T, pkg *build.Package, blank bool) []string {
	t.Helper()
	fset := token.NewFileSet()
	files := make([]*ast.File, len(pkg.GoFiles))
	for i, name := range pkg.GoFiles {
		name = filepath.Join(pkg.Dir, name)
		src, err := os.ReadFile(name)
		if err != nil {
			t.Fatal(err)
		}
		if blank {
			src = blankDeclBodies(src)
		}
		files[i], err = parser.ParseFile(fset, name, src, parser.AllErrors|parser.SkipObjectResolution)
		if err != nil {
			t.Fatal(err)
		}
	}

	// Imports are empty packages, so errors about their names are expected,
	// and the same for both.
	conf := types.Config{
		IgnoreFuncBodies: true,
		Importer: packageImporterFunc(func(path string) (*types.Package, error) {
			if path == "unsafe" {
				return types.Unsafe, nil
			}
			imp := types.NewPackage(path, filepath.Base(path))
			imp.MarkComplete()
			return imp, nil
		}),
		Error: func(error) {},
	}
	checked, _ := conf.Check(pkg.ImportPath, fset, files, nil)
	var declared []string
	add := func(obj types.Object) {
		declared = append(declared, fset.Position(obj.Pos()).String()+" "+obj.String())
	}
	for _, name := range checked.Scope().Names() {
		obj := checked.Scope().Lookup(name)
		add(obj)
		if named, ok := obj.Type().(*types.Named); ok && obj.Name() == named.Obj().Name() {
			add(types.NewTypeName(obj.Pos(), checked, name+" underlying", named.Underlying()))
			for method := range named.Methods() {
				add(method)
			}
		}
	}
	return declared
}

package compiler

import (
	"go/ast"
	"go/build"
	"go/parser"
	"go/token"
	"io/fs"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

// TestBlankFuncBodies checks which bodies are blanked, and that a body which
// cannot be delimited is left alone.
func TestBlankFuncBodies(t *testing.T) {
	for _, tc := range []struct{ name, src, want string }{
		{"plain", "func f() { g() }", "func f() {     }"},
		{"newlines", "func f() {\n\tg()\n}\n", "func f() {\n    \n}\n"},
		{"literals", "func f() { a(`}`, \"}\\\"\", '}', '\\'') /* } */ }\nvar x = 1", "func f() {                                  }\nvar x = 1"},
		{"comment", "func f() { // }\n}\nvar x = 1", "func f() {     \n}\nvar x = 1"},
		{"result types", "func f() (struct{ a int }, error) { g() }", "func f() (struct{ a int }, error) {     }"},
		{"bare result type", "func f() map[string]interface{ M() } { g() }", "func f() map[string]interface{ M() } {     }"},
		{"empty result type", "func f() <-chan struct{} { g() }", "func f() <-chan struct{} {     }"},
		{"no body", "func f(x int) int\nfunc g() { h() }", "func f(x int) int\nfunc g() {     }"},
		{"method", "func (r *T[K]) f() { g() }", "func (r *T[K]) f() {     }"},
		{"one line", "package p; func f() { g() }; func h() { g() }", "package p; func f() {     }; func h() {     }"},
		{"variable", "var f = func() { g() }", "var f = func() { g() }"},
		{"grouped variable", "var (\nf = map[int]int{}\ng = func() { h() }\n)", "var (\nf = map[int]int{}\ng = func() { h() }\n)"},
		{"unterminated", "func f() { g(", "func f() { g("},
	} {
		t.Run(tc.name, func(t *testing.T) {
			src := []byte(tc.src)
			blankFuncBodies(src)
			if string(src) != tc.want {
				t.Fatalf("got  %q\nwant %q", src, tc.want)
			}
		})
	}
}

// TestBlankFuncBodiesParity checks that the go directory of the standard
// library parses to the same declarations at the same positions with its
// function bodies blanked.
func TestBlankFuncBodiesParity(t *testing.T) {
	root := filepath.Join(build.Default.GOROOT, "src", "go")
	checked := 0
	err := filepath.WalkDir(root, func(name string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.Name() == "testdata" {
			return filepath.SkipDir
		}
		if !strings.HasSuffix(name, ".go") {
			return nil
		}
		src, err := os.ReadFile(name)
		if err != nil {
			return err
		}
		want := parseTestFile(t, name, src)
		for _, decl := range want.Decls {
			if fn, ok := decl.(*ast.FuncDecl); ok && fn.Body != nil {
				fn.Body.List = nil
			}
		}
		blankFuncBodies(src)
		if !reflect.DeepEqual(parseTestFile(t, name, src), want) {
			t.Errorf("%s: blanking the function bodies changed the declarations", name)
		}
		checked++
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Logf("checked %d files", checked)
}

// parseTestFile parses src without its comments.
func parseTestFile(t *testing.T, name string, src []byte) *ast.File {
	t.Helper()
	file, err := parser.ParseFile(token.NewFileSet(), name, src, parser.AllErrors|parser.SkipObjectResolution)
	if err != nil {
		t.Fatal(err)
	}
	return file
}

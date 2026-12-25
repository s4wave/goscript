package compiler

import (
	"go/ast"
	"go/parser"
	"go/token"
	"strings"
	"testing"

	"golang.org/x/tools/go/ast/astutil"
)

// TestEnclosingNodes compares the statements and functions around each node of
// a file with those that astutil finds from the root of the file.
func TestEnclosingNodes(t *testing.T) {
	src := `package p

import "fmt"

type iface interface{ Method(arg int) }

var table = map[string]func(int) int{
	"a": func(n int) int { return n },
}

func (r *recv) method(a, b int) (c int) {
	for i, v := range []int{a, b} {
		if x := i + v; x > 0 {
			go func(y int) { c += y }(x)
		}
	}
	switch v := any(a).(type) {
	case int:
		fmt.Println(v)
	}
	return c
}

func bodyless(int)

type recv struct{ field struct{ inner iface } }
`
	fset := token.NewFileSet()
	file, err := parser.ParseFile(fset, "p.go", src, 0)
	if err != nil {
		t.Fatal(err)
	}

	// The callers look for blocks, functions, range statements and types.
	keep := func(path []ast.Node) []ast.Node {
		var kept []ast.Node
		for _, node := range path {
			switch node.(type) {
			case *ast.BlockStmt, *ast.FuncDecl, *ast.FuncLit, *ast.RangeStmt, *ast.InterfaceType:
				kept = append(kept, node)
			}
		}
		return kept
	}
	check := func(pos, end token.Pos) {
		want, _ := astutil.PathEnclosingInterval(file, pos, end)
		got := keep(enclosingNodes(file, pos, end))
		if want := keep(want); len(got) != len(want) {
			t.Errorf("%s: got %d nodes, want %d", fset.Position(pos), len(got), len(want))
		} else {
			for idx := range got {
				if got[idx] != want[idx] {
					t.Errorf("%s: node %d is %T, want %T", fset.Position(pos), idx, got[idx], want[idx])
				}
			}
		}
	}
	for _, decl := range file.Decls {
		ast.Inspect(decl, func(node ast.Node) bool {
			switch typed := node.(type) {
			case *ast.Ident:
				check(typed.Pos(), typed.Pos())
			case ast.Stmt:
				check(typed.Pos(), typed.End())
			case *ast.InterfaceType:
				check(typed.Pos(), typed.Pos())
			}
			return true
		})
	}

	// Source outside every declaration has no nodes.
	for _, text := range []string{"package", "\n\nfunc bodyless"} {
		pos := file.FileStart + token.Pos(strings.Index(src, text))
		if path := enclosingNodes(file, pos, pos); len(path) != 0 {
			t.Errorf("%q: got %d nodes, want none", text, len(path))
		}
	}
}

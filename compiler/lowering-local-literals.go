package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
)

// Local slice literals.
//
// A slice literal of fixed-size numbers is held in a typed array (see
// packedSliceExpr), whose memory unsafe views share, as GPU uploads do. A
// JavaScript engine makes a small typed array several times slower than an
// array, so a literal that no code but its function's own index expressions
// can see keeps an array: it initializes a local variable of the body that
// the body only indexes, without taking the address of an element, passes to
// len or cap, ranges over or assigns to, as in
//
//	v := []float32{x, y, z}
//	sum += v[0] + v[2]
//
// Stores still wrap or round each element as Go stores it, as they do for
// any slice that is not held in a typed array.

// isLenOrCapCall reports whether call calls the builtin len or cap.
func isLenOrCapCall(info *types.Info, call *ast.CallExpr) bool {
	fun, ok := ast.Unparen(call.Fun).(*ast.Ident)
	if !ok {
		return false
	}
	builtin, ok := info.Uses[fun].(*types.Builtin)
	return ok && (builtin.Name() == "len" || builtin.Name() == "cap")
}

// isLocalLiteralUse reports whether ident, a use of a local whose path from
// the body is path, only indexes it, without taking the address of the
// element, passes it to len or cap, ranges over it or assigns to it.
func isLocalLiteralUse(info *types.Info, path []ast.Node, ident *ast.Ident) bool {
	// An index expression must not be an operand of &.
	parent := path[len(path)-1]
	switch typed := parent.(type) {
	case *ast.IndexExpr:
		if typed.X != ident {
			return false
		}
		for idx := len(path) - 2; idx >= 0; idx-- {
			switch outer := path[idx].(type) {
			case *ast.ParenExpr:
				continue
			case *ast.UnaryExpr:
				return outer.Op != token.AND
			}
			return true
		}
		return true

	// The builtins len and cap only read the length.
	case *ast.CallExpr:
		return isLenOrCapCall(info, typed)

	// A range loop reads the elements, and an assignment replaces the local.
	case *ast.RangeStmt:
		return typed.X == ident
	case *ast.AssignStmt:
		if typed.Tok != token.ASSIGN && typed.Tok != token.DEFINE {
			return false
		}
		for _, lhs := range typed.Lhs {
			if lhs == ident {
				return true
			}
		}
	}
	return false
}

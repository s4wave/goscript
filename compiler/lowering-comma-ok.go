package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
	"maps"
)

// Comma-ok reads.
//
// The comma-ok forms of a type assertion and of a map index, as in
//
//	r, ok := v.(T)
//	e, ok := m[key]
//
// yield the struct or array value that the interface or the map holds, not a
// copy. Go copies it into the variable, so a variable that the function may
// change gets a copy. One that nothing changes shares the value, since no
// statement can change a value inside an interface or a map in place: a store
// replaces it. A variable that shares its value does not own it, so its last
// read copies it instead of moving it (see collectMoves).

// isCommaOkRead reports whether expr, the source of a tuple assignment, is a
// type assertion or a map index, whose value another reference holds.
func isCommaOkRead(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := ast.Unparen(expr).(type) {
	case *ast.TypeAssertExpr:
		return true
	case *ast.IndexExpr:
		return isMapType(ctx.semPkg.source.TypesInfo.TypeOf(typed.X))
	}
	return false
}

// collectCommaOkShares returns the variables that body, the body of a function,
// and the function literals in it declare from comma-ok reads and never
// change, which share their values.
func collectCommaOkShares(ctx lowerFileContext, body *ast.BlockStmt) map[*types.Var]bool {
	// A declaration without a body shares nothing.
	if body == nil {
		return nil
	}

	// The first variable of each comma-ok declaration holds the value. Those
	// of a function literal are looked at within its own body, since a use in
	// a literal that does not declare the variable counts as a change.
	shares := make(map[*types.Var]bool)
	ast.Inspect(body, func(node ast.Node) bool {
		var name, value ast.Expr
		switch typed := node.(type) {
		case *ast.FuncLit:
			maps.Copy(shares, collectCommaOkShares(ctx, typed.Body))
			return false
		case *ast.AssignStmt:
			if typed.Tok == token.DEFINE && len(typed.Lhs) == 2 && len(typed.Rhs) == 1 {
				name, value = typed.Lhs[0], typed.Rhs[0]
			}
		case *ast.ValueSpec:
			if len(typed.Names) == 2 && len(typed.Values) == 1 {
				name, value = typed.Names[0], typed.Values[0]
			}
		}
		if name != nil && isCommaOkRead(ctx, value) {
			if obj := commaOkShare(ctx, body, name); obj != nil {
				shares[obj] = true
			}
		}
		return true
	})
	return shares
}

// commaOkShare returns the variable that name, the target of the value of a
// comma-ok read in body, declares, if body never changes it, or nil.
func commaOkShare(ctx lowerFileContext, body *ast.BlockStmt, name ast.Expr) *types.Var {
	// The declaration makes a new variable of a type that Go copies.
	ident, ok := name.(*ast.Ident)
	if !ok {
		return nil
	}
	obj, ok := ctx.semPkg.source.TypesInfo.Defs[ident].(*types.Var)
	if !ok || !holdsCopiedValue(obj.Type()) || ctx.model.objectNeedsVarRef(obj) {
		return nil
	}

	// A variable that the body may change needs a value of its own.
	if rangeValueBindingMayChange(ctx, obj, body) {
		return nil
	}
	return obj
}

// holdsCopiedValue reports whether a value of typ is, or may be, a struct or
// an array, which Go copies where it is assigned.
func holdsCopiedValue(typ types.Type) bool {
	return isValueCopyType(typ) || typeParamMayHoldValueType(typ)
}

// commaOkCopies reports whether lhs, the target of the value of rhs, must
// take a copy of it: rhs is a comma-ok read of a struct or array value, and
// lhs is a new variable that does not share the value, a package variable
// whose setter keeps the value that it is given, or a target whose in-place
// assignment does not copy every value field (such as a type parameter or a
// generic struct holding one). Other targets are assigned in place, which
// copies the value already.
func (o *LoweringOwner) commaOkCopies(ctx lowerFileContext, lhs ast.Expr, rhs ast.Expr) bool {
	// The target takes a value that another reference holds.
	if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" || !isCommaOkRead(ctx, rhs) {
		return false
	}
	info := ctx.semPkg.source.TypesInfo
	typ := info.TypeOf(lhs)
	if typ == nil || !holdsCopiedValue(typ) {
		return false
	}

	// A new variable copies the value unless it shares it.
	if ident, ok := lhs.(*ast.Ident); ok {
		if obj, ok := info.Defs[ident].(*types.Var); ok {
			return !ctx.commaOkShares[obj]
		}
	}
	if !structAssignCopiesDeeply(typ, 0) {
		return true
	}
	_, ok := o.packageVarSetterForAssignment(ctx, lhs)
	return ok
}

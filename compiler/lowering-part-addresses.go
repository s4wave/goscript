package compiler

import (
	"go/ast"
	"go/types"
	"slices"
	"strconv"
)

// lowerAddressedContainer lowers container, the struct or array, or a pointer
// or slice of ones, whose field or element of type address is taken, to the
// value that holds it. In a package that converts pointers to unsafe.Pointer,
// each struct and array on the way there is recorded as a part of the one that
// holds it, so that their addresses are consistent whichever is taken first.
// It returns false for a container that has no parts to record.
func (o *LoweringOwner) lowerAddressedContainer(ctx lowerFileContext, container ast.Expr) (string, []Diagnostic, bool) {
	if !importsUnsafe(ctx) {
		return "", nil, false
	}
	container = unwrapParenExpr(container)
	typ := ctx.semPkg.source.TypesInfo.TypeOf(container)
	if typ == nil {
		return "", nil, false
	}

	// The class of a struct that does not tell its layout leaves it behind.
	value, diagnostics, ok := o.lowerPartPath(ctx, container, typ)
	if structType := derefPointerType(typ); structUnderlyingType(structType) != nil && !o.describesLayout(structType) {
		if layout := o.storedLayoutArg(ctx, structType); layout != "" {
			if !ok {
				value, diagnostics = o.lowerFieldReceiverExpr(ctx, container)
			}
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointer) + "(" + value + ", " + layout + ")", diagnostics, true
		}
	}
	return value, diagnostics, ok
}

// lowerSlicedPart lowers the array, or pointer to one, that expr slices as
// lowerAddressedContainer does, since the elements of the slice keep the
// addresses that they have in what holds the array.
func (o *LoweringOwner) lowerSlicedPart(ctx lowerFileContext, expr *ast.SliceExpr) (string, []Diagnostic, bool) {
	typ := derefPointerType(ctx.semPkg.source.TypesInfo.TypeOf(expr.X))
	if _, ok := types.Unalias(typ).Underlying().(*types.Array); !ok || constantTableSlice(ctx, expr) {
		return "", nil, false
	}
	return o.lowerAddressedContainer(ctx, expr.X)
}

// lowerPartPath lowers container, of type typ, where a pointer, field or
// element leads to it, and records what holds it.
func (o *LoweringOwner) lowerPartPath(ctx lowerFileContext, container ast.Expr, typ types.Type) (string, []Diagnostic, bool) {
	// A pointer may refer to a field or an element.
	if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		if !holdsParts(pointer.Elem()) || convertsUnsafePointer(ctx, container) {
			return "", nil, false
		}
		value, diagnostics := o.lowerExpr(ctx, container)
		return o.pointedPartExpr(ctx, value, pointer.Elem()), diagnostics, true
	}
	if !holdsParts(typ) {
		return "", nil, false
	}
	switch expr := container.(type) {
	case *ast.StarExpr:
		pointer := unwrapParenExpr(expr.X)
		return o.lowerPartPath(ctx, pointer, ctx.semPkg.source.TypesInfo.TypeOf(pointer))
	case *ast.SelectorExpr:
		return o.lowerFieldPart(ctx, expr)
	case *ast.IndexExpr:
		return o.lowerElementPart(ctx, expr)
	}
	return "", nil, false
}

// lowerFieldPart lowers a field that holds a struct or array.
func (o *LoweringOwner) lowerFieldPart(ctx lowerFileContext, expr *ast.SelectorExpr) (string, []Diagnostic, bool) {
	// A selector of a package names a variable.
	selection := ctx.semPkg.source.TypesInfo.Selections[expr]
	if selection == nil || selection.Kind() != types.FieldVal || convertsUnsafePointer(ctx, expr.X) {
		return "", nil, false
	}
	value, diagnostics, ok := o.lowerAddressedContainer(ctx, expr.X)
	if !ok {
		value, diagnostics = o.lowerFieldReceiverExpr(ctx, expr.X)
	}

	typ := derefPointerType(ctx.semPkg.source.TypesInfo.TypeOf(expr.X))
	value, _ = o.lowerEmbeddedParts(ctx, value, typ, selection.Index())
	return value, diagnostics, true
}

// lowerEmbeddedParts selects the fields of path, each in the struct that the
// one before holds or points to, from value, a struct of type typ, and returns
// the last one with its type.
func (o *LoweringOwner) lowerEmbeddedParts(ctx lowerFileContext, value string, typ types.Type, path []int) (string, types.Type) {
	for _, index := range path {
		structType := structUnderlyingType(typ)
		if structType == nil || index >= structType.NumFields() {
			break
		}
		field := structType.Field(index)
		value, typ = o.embeddedPart(ctx, value, tsStructFieldName(field.Name(), index), field.Type())
	}
	return value, typ
}

// embeddedPart returns the struct or array in the field name, of type typ, of
// the struct value, or that a pointer in the field refers to, and its type.
func (o *LoweringOwner) embeddedPart(ctx lowerFileContext, value, name string, typ types.Type) (string, types.Type) {
	if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		return o.pointedPartExpr(ctx, value+"."+name, pointer.Elem()), pointer.Elem()
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldPart) + "(" + value + ", " + strconv.Quote(name) + ")", typ
}

// lowerElementPart lowers an element that holds a struct or array.
func (o *LoweringOwner) lowerElementPart(ctx lowerFileContext, expr *ast.IndexExpr) (string, []Diagnostic, bool) {
	// Only the elements of slices and arrays have an address.
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	switch types.Unalias(derefPointerType(typ)).Underlying().(type) {
	case *types.Array, *types.Slice:
	default:
		return "", nil, false
	}
	target, diagnostics, ok := o.lowerAddressedContainer(ctx, expr.X)
	if !ok {
		target, diagnostics = o.lowerExpr(ctx, expr.X)
		target = o.lowerIndexTarget(ctx, target, typ)
	}
	index, indexDiagnostics := o.lowerExpr(ctx, expr.Index)
	index = o.lowerNumberIndexValue(ctx, expr.Index, index)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperElementPart) + "(" + target + ", " + index + ")", append(diagnostics, indexDiagnostics...), true
}

// pointedPartExpr returns the struct or array of type elem that the pointer
// value refers to.
func (o *LoweringOwner) pointedPartExpr(ctx lowerFileContext, value string, elem types.Type) string {
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointedPart) + "<" + o.tsTypeFor(ctx, elem) + ">(" + value + ")"
}

// holdsParts reports whether typ is a struct or array type.
func holdsParts(typ types.Type) bool {
	switch types.Unalias(typ).Underlying().(type) {
	case *types.Struct, *types.Array:
		return true
	}
	return false
}

// convertsUnsafePointer reports whether expr converts an unsafe.Pointer, whose
// lowering finds the storage that it refers to itself.
func convertsUnsafePointer(ctx lowerFileContext, expr ast.Expr) bool {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	return ok && len(call.Args) == 1 && isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0]))
}

// importsUnsafe reports whether a file of the package that is lowered imports
// unsafe.
func importsUnsafe(ctx lowerFileContext) bool {
	return packageImportsUnsafe(ctx.semPkg.source.Types)
}

// packageImportsUnsafe reports whether a file of pkg imports unsafe.
func packageImportsUnsafe(pkg *types.Package) bool {
	return slices.Contains(pkg.Imports(), types.Unsafe)
}

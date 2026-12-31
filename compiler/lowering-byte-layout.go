package compiler

import (
	"go/ast"
	"go/types"
	"strconv"
	"strings"
)

// lowerUnsafeByteView lowers the conversion of the unsafe.Pointer value that
// source lowers to into a pointer of type target. The result shares the storage
// that the pointer refers to, whatever that holds.
func (o *LoweringOwner) lowerUnsafeByteView(ctx lowerFileContext, target types.Type, source ast.Expr, value string) (string, bool) {
	// Only an unsafe pointer converted to a described type needs this view.
	if !isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(source)) {
		return "", false
	}
	pointer, _ := types.Unalias(target).Underlying().(*types.Pointer)
	if pointer == nil {
		return "", false
	}

	// A pointer to a string, slice or other reference that is converted right
	// away keeps its identity.
	from := convertedPointerElem(ctx, source)
	switch types.Unalias(pointer.Elem()).Underlying().(type) {
	case *types.Array, *types.Struct:
	default:
		if byteLayoutScalarKind(pointer.Elem()) == "" && !basicKind(pointer.Elem(), types.Bool) && from != nil &&
			!typeResolvesAtRuntime(ctx, pointer.Elem()) {
			return "", false
		}
	}

	// The layout of the data that the pointer was made for tells how it is
	// stored, unless its struct class does.
	args := value + ", " + o.targetLayoutArg(ctx, pointer.Elem())
	if from != nil {
		if layout := o.storedLayoutArg(ctx, from); layout != "" {
			args += ", " + layout
		}
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafeByteView) + "<" + o.tsTypeFor(ctx, target) + ">(" + args + ")", true
}

// convertedPointerElem returns the type that the pointer p points to, for a
// conversion unsafe.Pointer(p) of a typed pointer, also as the argument of a
// function that returns it unchanged, or nil for any other expression.
func convertedPointerElem(ctx lowerFileContext, expr ast.Expr) types.Type {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return nil
	}
	if arg, ok := unsafePointerIdentityCallArg(ctx, call); ok {
		return convertedPointerElem(ctx, arg)
	}
	if !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return nil
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])
	if typ == nil {
		return nil
	}
	pointer, _ := types.Unalias(typ).Underlying().(*types.Pointer)
	if pointer == nil {
		return nil
	}
	return pointer.Elem()
}

// lowerUnsafePointerOperand lowers the unsafe.Pointer expr where what uses it
// is told the layout of the data that a typed pointer p in unsafe.Pointer(p)
// points to, and takes the address in unsafe.Pointer(addr) as it is.
func (o *LoweringOwner) lowerUnsafePointerOperand(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	// Any other expression holds an unsafe.Pointer.
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return o.lowerExpr(ctx, expr)
	}

	// Arithmetic that changes nothing leaves the pointer.
	if value, diagnostics, ok := o.lowerUnsafePointerIdentityExpr(ctx, call.Args[0]); ok {
		return "(" + value + " as any)", diagnostics
	}
	value, diagnostics := o.lowerExpr(ctx, call.Args[0])
	return "(" + value + " as any)", diagnostics
}

// lowerUnsafePointerConversion lowers the conversion of expr, a typed pointer
// or an address that lowers to value, to an unsafe.Pointer that is kept.
func (o *LoweringOwner) lowerUnsafePointerConversion(ctx lowerFileContext, expr ast.Expr, value string) (string, []Diagnostic) {
	// Arithmetic that changes nothing leaves the pointer.
	if value, diagnostics, ok := o.lowerUnsafePointerIdentityExpr(ctx, expr); ok {
		return "(" + value + " as any)", diagnostics
	}

	// An address leads back to the storage it is in.
	source := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if isUintptrType(source) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerAt) + "(" + value + ")", nil
	}

	// A typed pointer leaves the layout of its data behind, since the
	// unsafe.Pointer has no type to tell it later.
	if pointer, _ := types.Unalias(source).Underlying().(*types.Pointer); pointer != nil {
		if layout := o.storedLayoutArg(ctx, pointer.Elem()); layout != "" {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointer) + "(" + value + ", " + layout + ")", nil
		}
	}
	return "(" + value + " as any)", nil
}

// lowerUnsafeAddress lowers the conversion of the unsafe.Pointer expr to a
// uintptr.
func (o *LoweringOwner) lowerUnsafeAddress(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	args, diagnostics := o.lowerUnsafePointerOperand(ctx, expr)
	if from := convertedPointerElem(ctx, expr); from != nil {
		if layout := o.storedLayoutArg(ctx, from); layout != "" {
			args += ", " + layout
		}
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafeAddress) + "(" + args + ")", diagnostics
}

// lowerUnsafeAddArgs lowers the arguments of a call of unsafe.Add, with the
// layout of the data that its pointer points to where the pointer needs it.
func (o *LoweringOwner) lowerUnsafeAddArgs(ctx lowerFileContext, expr *ast.CallExpr, args []string) ([]string, []Diagnostic) {
	pointer, diagnostics := o.lowerUnsafePointerOperand(ctx, expr.Args[0])
	args = append([]string{pointer}, args[1:]...)
	if from := convertedPointerElem(ctx, expr.Args[0]); from != nil {
		if layout := o.storedLayoutArg(ctx, from); layout != "" {
			args = append(args, layout)
		}
	}
	return args, diagnostics
}

// targetLayoutArg returns the layout of typ, the type that a pointer is
// converted to point to: the class of a struct that describes itself, a
// descriptor for any other type, or null for a type without a known layout.
func (o *LoweringOwner) targetLayoutArg(ctx lowerFileContext, typ types.Type) string {
	if named := namedStructType(typ); named != nil && o.describesLayout(typ) {
		return namedValueExpr(ctx, named)
	}
	if typeResolvesAtRuntime(ctx, typ) {
		return o.typeArgLayoutExpr(ctx, RuntimeHelperTypeTargetLayout, typ)
	}
	layout, ok := o.byteLayoutExpr(ctx, typ)
	if !ok {
		return "null"
	}
	// Reuse a descriptor without allocating it for each executed conversion.
	if typeIsHoistable(typ) {
		return o.hoistStatic(ctx, layout)
	}
	return layout
}

// storedLayoutArg returns the descriptor of the layout of typ, the type of
// data that a pointer refers to, or an empty string where the data tells its
// own layout or has none.
func (o *LoweringOwner) storedLayoutArg(ctx lowerFileContext, typ types.Type) string {
	if o.describesLayout(typ) {
		return ""
	}
	if typeResolvesAtRuntime(ctx, typ) {
		return o.typeArgLayoutExpr(ctx, RuntimeHelperTypeStoredLayout, typ)
	}
	layout, ok := o.byteLayoutExpr(ctx, typ)
	if !ok {
		return ""
	}
	if typeIsHoistable(typ) {
		return o.hoistStatic(ctx, layout)
	}
	return layout
}

// typeResolvesAtRuntime reports whether typ is a type parameter or made of
// ones, whose type arguments are all known where ctx is lowered.
func typeResolvesAtRuntime(ctx lowerFileContext, typ types.Type) bool {
	return typeContainsTypeParam(typ) && !typeRefersTo(typ, func(typ types.Type) bool {
		typeParam, ok := typ.(*types.TypeParam)
		return ok && !typeParamInScope(ctx, typeParam)
	})
}

// typeArgLayoutExpr returns the layout that helper finds at run time for typ,
// which depends on type arguments (see typeResolvesAtRuntime).
func (o *LoweringOwner) typeArgLayoutExpr(ctx lowerFileContext, helper RuntimeHelper, typ types.Type) string {
	return o.runtimeOwner.QualifiedHelper(helper) + "(" + o.typeArgInfoExpr(ctx, typ) + ")"
}

// lowerUnsafeSize lowers a call of unsafe.Sizeof, Alignof or Offsetof that is
// not a constant, since the type of its operand depends on type arguments. Go
// does not evaluate the operand.
func (o *LoweringOwner) lowerUnsafeSize(ctx lowerFileContext, call *ast.CallExpr) (string, bool) {
	var helper RuntimeHelper
	switch {
	case unsafePackageFunction(ctx, call.Fun, "Sizeof"):
		helper = RuntimeHelperTypeSize
	case unsafePackageFunction(ctx, call.Fun, "Alignof"):
		helper = RuntimeHelperTypeAlign
	case unsafePackageFunction(ctx, call.Fun, "Offsetof"):
		helper = RuntimeHelperTypeFieldOffset
	default:
		return "", false
	}

	// The offset of a field is that in the struct that it is selected from.
	operand := ast.Unparen(call.Args[0])
	path := ""
	info := ctx.semPkg.source.TypesInfo
	if helper == RuntimeHelperTypeFieldOffset {
		selector := operand.(*ast.SelectorExpr)
		for _, index := range info.Selections[selector].Index() {
			path += ", " + strconv.Itoa(index)
		}
		operand = selector.X
	}
	typ := info.TypeOf(operand)
	if path != "" {
		typ = derefPointerType(typ)
	}
	if !typeResolvesAtRuntime(ctx, typ) {
		return "", false
	}
	return o.runtimeOwner.QualifiedHelper(helper) + "(" + o.typeArgInfoExpr(ctx, typ) + path + ")", true
}

// typeArgInfoExpr returns the type information at run time of typ, which
// depends on type arguments (see typeResolvesAtRuntime).
func (o *LoweringOwner) typeArgInfoExpr(ctx lowerFileContext, typ types.Type) string {
	if typeParam, ok := types.Unalias(typ).(*types.TypeParam); ok {
		return "__typeArgs?.[" + strconv.Quote(typeParam.Obj().Name()) + "]?.type"
	}

	// A struct declared in the function has a class for each call of it, whose
	// type information has the type arguments of that call.
	if named := namedStructType(typ); named != nil && localNamedType(named) {
		return o.tsTypeFor(ctx, named) + ".__typeInfo"
	}
	if array, ok := types.Unalias(typ).(*types.Array); ok {
		if named := namedStructType(array.Elem()); named != nil && localNamedType(named) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayType) + "(" + o.typeArgInfoExpr(ctx, named) + ", " + strconv.FormatInt(array.Len(), 10) + ")"
		}
	}

	// A type made of type arguments is described once, unless other types of
	// the same name may be declared in the function.
	info := "(" + o.runtimeTypeAssertInfoExpr(ctx, typ) + ")"
	if typeRefersTo(typ, func(typ types.Type) bool {
		named, ok := typ.(*types.Named)
		return ok && localNamedType(named)
	}) {
		return "__typeArgs && " + info
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeArgInfo) + "(__typeArgs, " + strconv.Quote(types.TypeString(typ, nil)) + ", () => " + info + ")"
}

// describesLayout reports whether the type information of the class of a
// struct type gives its Go layout: not that of a generic struct, whose type
// arguments it lacks, or of one that a hand-written package implements.
func (o *LoweringOwner) describesLayout(typ types.Type) bool {
	named := namedStructType(typ)
	return named != nil && !typeRefersTo(typ, func(typ types.Type) bool {
		named, _ := typ.(*types.Named)
		return named != nil && named.TypeArgs().Len() != 0
	}) && !o.typeStoresOverride(typ)
}

// typeStoresOverride reports whether data of typ holds a struct that a
// hand-written package implements.
func (o *LoweringOwner) typeStoresOverride(typ types.Type) bool {
	if named := namedStructType(typ); named != nil && o.typeUsesOverride(named) {
		return true
	}
	switch shape := types.Unalias(typ).Underlying().(type) {
	case *types.Array:
		return o.typeStoresOverride(shape.Elem())
	case *types.Struct:
		for field := range shape.Fields() {
			if o.typeStoresOverride(field.Type()) {
				return true
			}
		}
	}
	return false
}

// overrideSizeExpr returns the size and alignment that Go gives to the struct
// of a hand-written package that data of typ is or, if typ is an array, that its
// elements are, or an empty string for any other type. Its class does not have
// the fields that Go has.
func (o *LoweringOwner) overrideSizeExpr(typ types.Type) string {
	for {
		array, ok := types.Unalias(typ).Underlying().(*types.Array)
		if !ok {
			break
		}
		typ = array.Elem()
	}
	if named := namedStructType(typ); named == nil || !o.typeUsesOverride(named) || typeContainsTypeParam(typ) {
		return ""
	}
	sizes := goScriptTypeSizes()
	return "[" + strconv.FormatInt(sizes.Sizeof(typ), 10) + ", " + strconv.FormatInt(sizes.Alignof(typ), 10) + "]"
}

// byteLayoutExpr describes Go-sized scalar, array and struct storage recursively.
// Managed references have a size but no bytes in the JavaScript heap.
func (o *LoweringOwner) byteLayoutExpr(ctx lowerFileContext, typ types.Type) (string, bool) {
	// Use the loaded target's sizes, including field padding and array strides.
	sizes := ctx.semPkg.source.TypesSizes
	if sizes == nil || typeContainsTypeParam(typ) {
		return "", false
	}
	prefix := "{ size: " + strconv.FormatInt(sizes.Sizeof(typ), 10) + ", align: " + strconv.FormatInt(sizes.Alignof(typ), 10)

	// Scalars retain their Go numeric representation rather than their JS width.
	if kind := byteLayoutScalarKind(typ); kind != "" {
		return prefix + ", kind: \"scalar\", scalar: " + strconv.Quote(kind) + " }", true
	}
	if basicKind(typ, types.Bool) {
		return prefix + ", kind: \"scalar\", scalar: \"bool\" }", true
	}

	// A struct that a hand-written package implements has no fields to view.
	if named := namedStructType(typ); named != nil && o.typeUsesOverride(named) {
		return prefix + ", kind: \"reference\", reference: " + strconv.Quote(named.Obj().Pkg().Path()+"."+named.Obj().Name()) + " }", true
	}

	// Composite views use recursive element layouts and compiler field offsets.
	switch shape := types.Unalias(typ).Underlying().(type) {
	case *types.Array:
		element, ok := o.byteLayoutExpr(ctx, shape.Elem())
		if !ok {
			return "", false
		}
		return prefix + ", kind: \"array\", length: " + strconv.FormatInt(shape.Len(), 10) + ", element: " + element + " }", true
	case *types.Struct:
		fields := make([]*types.Var, shape.NumFields())
		for i := range fields {
			fields[i] = shape.Field(i)
		}
		offsets := sizes.Offsetsof(fields)
		entries := make([]string, len(fields))
		for i, field := range fields {
			layout, ok := o.byteLayoutExpr(ctx, field.Type())
			if !ok {
				return "", false
			}
			entries[i] = "{ key: " + strconv.Quote(tsStructFieldName(field.Name(), i)) + ", offset: " + strconv.FormatInt(offsets[i], 10) + ", layout: " + layout + " }"
		}

		// The class of a type that is only reached through the fields of other
		// types may have no import in this file, so its view is a plain object.
		create := ""
		if named := namedStructType(typ); named != nil && o.canSpellNamedType(ctx, named) {
			create = ", create: () => new " + namedValueExpr(ctx, named) + "()"
		} else if shape.NumFields() != 0 {
			create = ", create: () => " + o.lowerAnonymousStructValue("{}", shape)
		}
		return prefix + ", kind: \"struct\"" + create + ", fields: [" + strings.Join(entries, ", ") + "] }", true
	case *types.Slice:
		// A slice of pointers can also be viewed through a one-word
		// struct. Keep just this distinction, without walking recursive
		// types such as a node containing a slice of its own children.
		element := shape.Elem()
		extra := ""
		if referenceKind(element.Underlying()) == "pointer" {
			extra = ", pointerElement: true"
		} else if s, ok := element.Underlying().(*types.Struct); ok && s.NumFields() == 1 &&
			referenceKind(s.Field(0).Type().Underlying()) == "pointer" {
			if named := namedStructType(element); named != nil && !o.typeUsesOverride(named) && o.canSpellNamedType(ctx, named) {
				key := strconv.Quote(tsStructFieldName(s.Field(0).Name(), 0))
				extra = ", pointerElement: { key: " + key + ", create: () => new " + namedValueExpr(ctx, named) + "() }"
			}
		}
		return prefix + ", kind: \"reference\", reference: \"slice\"" + extra + " }", true
	default:
		kind := referenceKind(shape)
		return prefix + ", kind: \"reference\", reference: " + strconv.Quote(kind) + " }", kind != ""
	}
}

// referenceKind names what a type that JavaScript manages refers to, as the
// runtime does.
func referenceKind(typ types.Type) string {
	switch typ := typ.(type) {
	case *types.Pointer:
		return "pointer"
	case *types.Slice:
		return "slice"
	case *types.Map:
		return "map"
	case *types.Signature:
		return "func"
	case *types.Chan:
		return "chan"
	case *types.Interface:
		return "interface"
	case *types.Basic:
		switch typ.Kind() {
		case types.UnsafePointer:
			return "pointer"
		case types.String, types.Complex64, types.Complex128:
			return typ.Name()
		}
	}
	return ""
}

// byteLayoutScalarKind includes target-sized words, represented as JS numbers.
func byteLayoutScalarKind(typ types.Type) string {
	// Fixed-width integers and floats retain their existing runtime kind.
	if kind, _ := fixedSizeNumericKind(typ); kind != "" {
		return kind
	}

	// The descriptor's size comes from the loaded target rather than the host.
	basic, _ := types.Unalias(typ).Underlying().(*types.Basic)
	if basic != nil {
		switch basic.Kind() {
		case types.Int, types.Uint, types.Uintptr:
			return basic.Name()
		}
	}
	return ""
}

// unsafeStringArraySource recognizes a byte-array pointer over string data.
func unsafeStringArraySource(ctx lowerFileContext, expr ast.Expr) (ast.Expr, int64, bool) {
	// The immediate slice supplies its bounds; the declared array may be huge.
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return nil, 0, false
	}
	target := typeFromExpr(ctx, call.Fun)
	if target == nil {
		return nil, 0, false
	}
	pointer, _ := types.Unalias(target).Underlying().(*types.Pointer)
	if pointer == nil {
		return nil, 0, false
	}
	array, _ := types.Unalias(pointer.Elem()).Underlying().(*types.Array)
	if array == nil || !isByteType(array.Elem()) {
		return nil, 0, false
	}

	// Reuse the existing reflect-header data recognition without evaluating it.
	unsafeCall, ok := unwrapParenExpr(call.Args[0]).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, unsafeCall.Fun)) {
		return nil, 0, false
	}
	source, ok := stringHeaderDataSource(ctx, unsafeCall.Args[0])
	return source, array.Len(), ok
}

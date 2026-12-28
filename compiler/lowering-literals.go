package compiler

import (
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"slices"
	"strconv"
	"strings"
)

func (o *LoweringOwner) lowerSliceCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	slice *types.Slice,
) (string, []Diagnostic) {
	isByte := isByteType(slice.Elem())
	values := make([]string, 0, len(lit.Elts))
	nextIndex := 0
	var diagnostics []Diagnostic
	for _, elt := range lit.Elts {
		index := nextIndex
		valueExpr := elt
		if keyed, ok := elt.(*ast.KeyValueExpr); ok {
			valueExpr = keyed.Value
			parsed, keyConst := constIntExpr(ctx, keyed.Key)
			if keyConst {
				index = parsed
			}
			if !keyConst {
				key, keyDiagnostics := o.lowerExpr(ctx, keyed.Key)
				diagnostics = append(diagnostics, keyDiagnostics...)
				parsed, err := strconv.Atoi(key)
				if err == nil {
					index = parsed
				}
			}
		}
		for len(values) <= index {
			values = append(values, o.lowerElementZeroValueExpr(ctx, slice.Elem()))
		}
		// A constant byte element folds to its plain numeric literal: the Go
		// type checker already proved it fits uint8, so a runtime $.uint(k, 8)
		// truncation is dead work. Non-constant elements keep the runtime
		// truncation that lowerValueForTarget applies for the byte target.
		if isByte {
			if folded, ok := foldByteConstant(ctx, valueExpr); ok {
				values[index] = folded
				nextIndex = index + 1
				continue
			}
		}
		value, valueDiagnostics := o.lowerExpr(ctx, valueExpr)
		diagnostics = append(diagnostics, valueDiagnostics...)
		if isByte {
			// new Uint8Array([...]) applies ToUint8 (mod-256 two's-complement
			// truncation) to every element on construction, identical to Go's
			// byte conversion, so a non-constant element needs no $.uint(x, 8)
			// wrap here. This invariant must hold for any future change away
			// from the Uint8Array byte backing.
			values[index] = value
		} else {
			values[index] = o.lowerValueForTarget(ctx, valueExpr, slice.Elem(), value)
		}
		nextIndex = index + 1
	}
	// Byte specialization is a property of the Go element type, not the backing
	// representation: a []byte literal keeps the Uint8Array representation
	// shared by the make, conversion, and array-literal paths. The literal is
	// asserted to the wider Slice<number> type so it still flows into generic
	// Slice<unknown> parameters and clear(); a bare Uint8Array narrows too
	// tightly at those call sites. Keyed/sparse literals route here too and are
	// zero-filled in values, so the same construction covers them.
	if isByte {
		return "new Uint8Array([" + strings.Join(values, ", ") + "]) as $.Slice<" +
			o.tsSliceElemTypeFor(ctx, slice.Elem()) + ">", diagnostics
	}

	// A literal that only its function indexes keeps an array (see
	// lowering-local-literals.go).
	elemType := o.tsSliceElemTypeFor(ctx, slice.Elem())
	if ctx.localLiterals[lit] {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayToSlice) +
			"<" + elemType + ">([" + strings.Join(values, ", ") + "])", diagnostics
	}

	// Other fixed-size numeric elements are held in their typed arrays in the
	// same way, whose stores also wrap or round each element as Go stores it.
	return o.packedSliceExpr(slice.Elem(), elemType, values), diagnostics
}

func (o *LoweringOwner) lowerMapCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	mapType *types.Map,
) (string, []Diagnostic) {
	entries := make([]string, 0, len(lit.Elts))
	var diagnostics []Diagnostic
	for _, elt := range lit.Elts {
		keyed, ok := elt.(*ast.KeyValueExpr)
		if !ok {
			diagnostics = append(diagnostics, ctx.unsupportedAt(elt, "expression", ctx.semPkg.pkgPath, "unsupported map literal entry"))
			continue
		}
		key, keyDiagnostics := o.lowerExpr(ctx, keyed.Key)
		value, valueDiagnostics := o.lowerExpr(ctx, keyed.Value)
		diagnostics = append(diagnostics, keyDiagnostics...)
		diagnostics = append(diagnostics, valueDiagnostics...)
		key = o.lowerValueForTarget(ctx, keyed.Key, mapType.Key(), key)
		value = o.lowerValueForTarget(ctx, keyed.Value, mapType.Elem(), value)
		entries = append(entries, "["+key+", "+value+"]")
	}
	return o.lowerMapConstructor(ctx, mapType, "["+strings.Join(entries, ", ")+"]"), diagnostics
}

// lowerMapConstructor preserves the declared equality of pointer keys. Generic
// keys carry their runtime type so pointer instantiations use the same path.
func (o *LoweringOwner) lowerMapConstructor(ctx lowerFileContext, mapType *types.Map, entries string) string {
	args := entries
	_, generic := types.Unalias(mapType.Key()).(*types.TypeParam)
	_, pointer := types.Unalias(mapType.Key()).Underlying().(*types.Pointer)
	if generic || pointer {
		if args == "" {
			args = "undefined"
		}
		args += ", " + o.runtimeTypeAssertInfoExpr(ctx, mapType.Key())
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperMakeMap) + "<" + o.tsTypeFor(ctx, mapType.Key()) + ", " + o.tsTypeFor(ctx, mapType.Elem()) + ">(" + args + ")"
}

func tsNativeMapType(keyType, elemType string) string {
	return "globalThis.Map<" + keyType + ", " + elemType + ">"
}

func (o *LoweringOwner) lowerTypeAssertExpr(ctx lowerFileContext, expr *ast.TypeAssertExpr) (string, []Diagnostic) {
	// The generic assertion checks the value against the type's descriptor.
	value, diagnostics := o.lowerExpr(ctx, expr.X)
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Type)
	tsType := o.tsTypeAssertionTypeFor(ctx, targetType)
	assert := o.runtimeOwner.QualifiedHelper(RuntimeHelperMustTypeAssert) +
		"<" + tsType + ">(" + value + ", " + o.typeAssertTargetExpr(ctx, targetType) + ")"

	// A variable asserted to a pointer to a named struct type is first
	// checked inline against the Go type name it was boxed with (see
	// $.interfaceValue), which is much faster than the generic assertion.
	// Boxed pointer values and typed nils take the generic path.
	if name, ok := pointerAssertTypeName(targetType); ok && isPlainVariableRead(value) {
		boxed := "(" + value + " as any)"
		return "(" + boxed + "?.__goType === " + strconv.Quote(name) + " && " + boxed + ".__goValue === undefined && " +
			boxed + ".__isTypedNil !== true ? (" + boxed + " as " + tsType + ") : " + assert + ")", diagnostics
	}
	return assert, diagnostics
}

// pointerAssertTypeName returns the Go type name that $.interfaceValue boxes
// a pointer of typ with, for an unnamed pointer to a named struct type that
// is not generic.
func pointerAssertTypeName(typ types.Type) (string, bool) {
	// The type is a pointer to a named struct type.
	pointer, ok := types.Unalias(typ).(*types.Pointer)
	if !ok {
		return "", false
	}
	named := namedStructType(pointer.Elem())
	if named == nil || named.TypeArgs().Len() != 0 || named.TypeParams().Len() != 0 {
		return "", false
	}
	return goRuntimeTypeString(typ), true
}

// isPlainVariableRead reports whether value is the lowering of a read of a
// variable, which can be repeated without side effects.
func isPlainVariableRead(value string) bool {
	value = strings.TrimSuffix(value, ".value")
	if value == "" {
		return false
	}
	b := value[0]
	if !((b >= 'a' && b <= 'z') || (b >= 'A' && b <= 'Z') || b == '_' || b == '$') {
		return false
	}
	for i := 1; i < len(value); i++ {
		b = value[i]
		if !((b >= 'a' && b <= 'z') || (b >= 'A' && b <= 'Z') || (b >= '0' && b <= '9') || b == '_' || b == '$') {
			return false
		}
	}
	return true
}

func (o *LoweringOwner) lowerTupleExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	switch typed := expr.(type) {
	case *ast.TypeAssertExpr:
		value, diagnostics := o.lowerExpr(ctx, typed.X)
		targetType := ctx.semPkg.source.TypesInfo.TypeOf(typed.Type)
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeAssertTuple) +
			"<" + o.tsTypeAssertionTypeFor(ctx, targetType) + ">(" +
			value + ", " + o.typeAssertTargetExpr(ctx, targetType) + ")", diagnostics
	case *ast.IndexExpr:
		if isMapType(ctx.semPkg.source.TypesInfo.TypeOf(typed.X)) {
			target, targetDiagnostics := o.lowerExpr(ctx, typed.X)
			index, indexDiagnostics := o.lowerExpr(ctx, typed.Index)
			return o.lowerMapGetTuple(ctx, typed, target, index), append(targetDiagnostics, indexDiagnostics...)
		}
	}
	return o.lowerExpr(ctx, expr)
}

func (o *LoweringOwner) lowerMapGetValue(ctx lowerFileContext, expr *ast.IndexExpr, target string, index string) string {
	return o.lowerMapGetTuple(ctx, expr, target, index) + "[0]"
}

func (o *LoweringOwner) lowerMapGetTuple(ctx lowerFileContext, expr *ast.IndexExpr, target string, index string) string {
	// A lookup only reads its key, so a struct key of the map's key type is
	// not copied.
	if mapType, ok := coreUnderlying(ctx.semPkg.source.TypesInfo.TypeOf(expr.X)).(*types.Map); ok {
		indexType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Index)
		if !isStructValueType(mapType.Key()) || indexType == nil || !types.Identical(indexType, mapType.Key()) {
			index = o.lowerValueForTarget(ctx, expr.Index, mapType.Key(), index)
		}
	}
	return o.lowerMapGetKey(ctx, expr, target, index)
}

// lowerMapGetKey looks up key, which already has the representation of the key
// type of the map that expr indexes, in target.
func (o *LoweringOwner) lowerMapGetKey(ctx lowerFileContext, expr *ast.IndexExpr, target string, key string) string {
	helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperMapGet)
	mapType, ok := coreUnderlying(ctx.semPkg.source.TypesInfo.TypeOf(expr.X)).(*types.Map)
	if !ok {
		return helper + "(" + target + ", " + key + ", undefined)"
	}
	elem := o.tsTypeFor(ctx, mapType.Elem())
	zero := o.lowerZeroValueExprFor(ctx, mapType.Elem())
	if typeParam, ok := types.Unalias(mapType.Elem()).(*types.TypeParam); ok && typeParamInScope(ctx, typeParam) {
		// The zero value of a value of a type parameter is that of its type
		// argument, which the call passes at run time.
		zero = o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericZero) +
			"(__typeArgs, " + strconv.Quote(typeParam.Obj().Name()) + ", " + zeroValueExpr(mapType.Elem()) + ")"
	}
	return helper + "<" + o.tsTypeFor(ctx, mapType.Key()) + ", " + elem + ", " + elem + ">(" +
		target + ", " + key + ", " + zero + ")"
}

// lowerValueForTarget converts value, the lowered expr, to the representation
// of targetType.
func (o *LoweringOwner) lowerValueForTarget(
	ctx lowerFileContext,
	expr ast.Expr,
	targetType types.Type,
	value string,
) string {
	// A real value assigned to a complex type becomes a complex number.
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if isComplex64Type(targetType) {
		if isComplexType(sourceType) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + value + ")"
		}
		if isRealNumericConstantExpr(ctx, expr) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + value + ", 0)"
		}
	}
	if isComplexType(targetType) {
		if isComplexType(sourceType) {
			return value
		}
		if isRealNumericConstantExpr(ctx, expr) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex) + "(" + value + ", 0)"
		}
	}
	if isNumericType(targetType) {
		if constantValue, ok := o.lowerNumericConstantExprForTarget(ctx, expr, targetType); ok {
			return constantValue
		}
		if constantValue, ok := lowerNumberIntegerConstantExpr(ctx, expr, targetType); ok {
			// Keep a literal's own lowered spelling, such as 0o700.
			if lit, ok := unwrapParenExpr(expr).(*ast.BasicLit); ok && lit.Kind == token.INT {
				return value
			}
			return constantValue
		}
	}
	if sameIntegerRepresentation(targetType, sourceType) && isNormalizedIntegerExpr(ctx, expr) {
		return value
	}

	// A function of an override package is adapted to the calls of function
	// values: a variadic one takes a slice, and another one converts its
	// interface arguments.
	if adapted, ok := o.lowerOverrideVariadicFunctionValue(ctx, expr, value); ok {
		value = adapted
	} else if adapted, ok := o.lowerOverrideFunctionValue(ctx, expr, targetType, value); ok {
		return adapted
	}
	if isInterfaceType(targetType) {
		// A declared function boxed into an interface records its Go name,
		// which runtime.FuncForPC reports for its reflect Pointer.
		if goName := declaredFuncGoName(ctx, expr); goName != "" {
			value = o.runtimeOwner.QualifiedHelper(RuntimeHelperGoFunc) + "(" + value + ", " + strconv.Quote(goName) + ")"
		}
	}
	if converted, ok := o.genericValueForTarget(ctx, targetType, sourceType, value); ok {
		return converted
	}
	value = o.lowerValueForTargetTypes(ctx, targetType, sourceType, value, o.shouldCloneStructValue(ctx, expr))
	if typeParamMayHoldValueType(targetType) && typeParamMayHoldValueType(sourceType) && isStoredValueExpr(ctx, expr) {
		// A type parameter may be instantiated with a struct or array type,
		// which Go copies at assignment, so a stored value is copied when it
		// is one at run time.
		value = o.runtimeOwner.QualifiedHelper(RuntimeHelperCopyElement) + "(" + value + ")"
	}
	return value
}

// isStoredValueExpr reports whether expr reads a value stored in a variable,
// field, element or pointer target, rather than producing a new value.
func isStoredValueExpr(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := unwrapParenExpr(expr).(type) {
	case *ast.Ident:
		_, ok := ctx.semPkg.source.TypesInfo.ObjectOf(typed).(*types.Var)
		return ok
	case *ast.SelectorExpr:
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil {
			return selection.Kind() == types.FieldVal
		}
		_, ok := ctx.semPkg.source.TypesInfo.ObjectOf(typed.Sel).(*types.Var)
		return ok
	case *ast.IndexExpr:
		return !isFunctionType(ctx.semPkg.source.TypesInfo.TypeOf(typed))
	case *ast.StarExpr:
		return true
	}
	return false
}

// declaredFuncGoName returns the name that the Go runtime gives the
// non-generic package-level function that expr refers to, such as
// example.com/pkg.Func, or "" if expr is not such a function.
func declaredFuncGoName(ctx lowerFileContext, expr ast.Expr) string {
	// Resolve the function that expr names, directly or through its package.
	var ident *ast.Ident
	switch e := unwrapParenExpr(expr).(type) {
	case *ast.Ident:
		ident = e
	case *ast.SelectorExpr:
		ident = e.Sel
	default:
		return ""
	}

	// Only a non-generic package-level function has a fixed Go name.
	fn, ok := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Func)
	if !ok || fn.Pkg() == nil || fn.Parent() != fn.Pkg().Scope() {
		return ""
	}
	sig, ok := fn.Type().(*types.Signature)
	if !ok || sig.Recv() != nil || sig.TypeParams().Len() != 0 {
		return ""
	}
	return goRuntimePackageName(fn.Pkg()) + "." + fn.Name()
}

// methodValueGoName returns the name that the Go runtime gives the method
// value of method, such as example.com/pkg.(*T).Method-fm, or "" if its
// receiver type is not named.
func methodValueGoName(method *types.Func) string {
	// Find the named receiver type, through a pointer receiver.
	sig, ok := method.Type().(*types.Signature)
	if !ok || sig.Recv() == nil || method.Pkg() == nil {
		return ""
	}
	recv := types.Unalias(sig.Recv().Type())
	ptr, pointer := recv.(*types.Pointer)
	if pointer {
		recv = types.Unalias(ptr.Elem())
	}
	named, ok := recv.(*types.Named)
	if !ok {
		return ""
	}

	// Go elides type arguments and parenthesizes a pointer receiver.
	typeName := named.Obj().Name()
	if named.TypeParams().Len() != 0 || named.TypeArgs().Len() != 0 {
		typeName += "[...]"
	}
	if pointer {
		typeName = "(*" + typeName + ")"
	}
	return goRuntimePackageName(method.Pkg()) + "." + typeName + "." + method.Name() + "-fm"
}

// goRuntimePackageName returns the package qualifier of Go runtime function
// names: the import path, or main for the main package.
func goRuntimePackageName(pkg *types.Package) string {
	if pkg.Name() == "main" {
		return "main"
	}
	return pkg.Path()
}

// lowerOverrideVariadicFunctionValue returns value, the value of a variadic
// function of an override package, as a function that takes its variadic
// arguments as a slice, as the values of Go functions do, and passes them to
// the function as the rest arguments that its TypeScript signature takes. It
// reports false for any other value.
func (o *LoweringOwner) lowerOverrideVariadicFunctionValue(ctx lowerFileContext, expr ast.Expr, value string) (string, bool) {
	// Only a reference to a plain variadic function of an override package
	// takes rest arguments.
	expr = unwrapParenExpr(expr)
	switch expr.(type) {
	case *ast.Ident, *ast.SelectorExpr:
	default:
		return "", false
	}
	fn := calledFunction(ctx.semPkg.source, expr)
	if fn == nil || !o.callUsesOverridePackage(ctx, expr) {
		return "", false
	}
	signature := fn.Signature()
	if !signature.Variadic() || signature.Recv() != nil || signature.TypeParams().Len() > 0 {
		return "", false
	}

	// The wrapper spreads the slice of variadic arguments after the others.
	params := make([]string, 0, signature.Params().Len())
	args := make([]string, 0, signature.Params().Len())
	for idx := range signature.Params().Len() {
		name := "__goscriptArg" + strconv.Itoa(idx)
		params = append(params, name+": "+o.tsTypeFor(ctx, signature.Params().At(idx).Type()))
		args = append(args, name)
	}
	args[len(args)-1] = "...(" + args[len(args)-1] + " ?? [])"
	return "((__goscriptFn: typeof " + value + ") => (" + strings.Join(params, ", ") + ") => __goscriptFn(" +
		strings.Join(args, ", ") + "))(" + value + ")", true
}

// lowerOverrideFunctionValue adapts a function of an override package with a
// non-empty interface or callback parameter, used as a value of a function
// type. A direct call converts each interface argument with pointerValueOrNil,
// because the override takes the pointed-to value of a pointer and excludes
// null from its parameter type, and passes a callback that the override does
// not await through syncFunction, so the function value converts its arguments
// in the same way. A method value or a variadic or generic function is only
// typed as the target function type. It reports false when expr is not such a
// function.
func (o *LoweringOwner) lowerOverrideFunctionValue(
	ctx lowerFileContext,
	expr ast.Expr,
	targetType types.Type,
	value string,
) (string, bool) {
	// Only a named function reference to a function type can be adapted.
	target := signatureForType(targetType)
	if target == nil {
		return "", false
	}
	expr = unwrapParenExpr(expr)
	switch expr.(type) {
	case *ast.Ident, *ast.SelectorExpr, *ast.IndexExpr, *ast.IndexListExpr:
	default:
		return "", false
	}

	// Find an override function with an interface or synchronous callback
	// parameter.
	fn := calledFunction(ctx.semPkg.source, expr)
	if fn == nil || !o.callUsesOverridePackage(ctx, expr) {
		return "", false
	}
	signature := fn.Signature()
	params := signature.Params()
	syncCallback := func(param *types.Var) bool {
		callback := signatureForType(param.Type())
		return callback != nil && callback.Results().Len() != 0 &&
			!o.overrideCallNeedsAwait(ctx, expr) && !o.overrideAwaitsCallback(ctx, expr, param.Name())
	}
	adapts := false
	for param := range params.Variables() {
		adapts = adapts || isNonEmptyInterfaceType(param.Type()) || syncCallback(param)
	}
	if !adapts {
		return "", false
	}

	// Only a plain function can be wrapped parameter by parameter.
	if signature.Recv() != nil || signature.Variadic() || signature.TypeParams().Len() > 0 ||
		target.Params().Len() != params.Len() {
		return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")", true
	}

	// Wrap the function, converting each interface and callback argument.
	wrapperParams := make([]string, 0, params.Len())
	args := make([]string, 0, params.Len())
	for idx := range params.Len() {
		name := "__goscriptArg" + strconv.Itoa(idx)
		wrapperParams = append(wrapperParams, name+": "+o.tsTypeFor(ctx, target.Params().At(idx).Type()))
		if isNonEmptyInterfaceType(params.At(idx).Type()) {
			name = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValueOrNil) + "(" + name + ")!"
		} else if syncCallback(params.At(idx)) {
			name = o.runtimeOwner.QualifiedHelper(RuntimeHelperSyncFunction) + "(" + name + ")"
		}
		args = append(args, name)
	}
	return "((__goscriptFn: typeof " + value + ") => (" + strings.Join(wrapperParams, ", ") + ") => __goscriptFn(" +
		strings.Join(args, ", ") + "))(" + value + ")", true
}

// lowerNumberIntegerConstantExpr lowers an integer constant stored into a
// number-represented integer type as its plain literal. Go rejects a constant
// its type cannot represent, so a $.int/$.uint width helper cannot change the
// value. Literals also keep large constant tables cheap: JavaScriptCore gives
// each call element of an array literal its own register, so a generated
// parser table of helper calls overflows a worker stack when its module loads.
func lowerNumberIntegerConstantExpr(ctx lowerFileContext, expr ast.Expr, targetType types.Type) (string, bool) {
	if !isIntegerType(targetType) || isBigIntBackedType(targetType) {
		return "", false
	}
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return "", false
	}
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	if !ok || tv.Value == nil || tv.Value.Kind() != constant.Int || constant.BitLen(tv.Value) > 53 {
		return "", false
	}
	return lowerConstantValue(tv.Value)
}

func lowerRealNumericConstantExpr(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return "", false
	}
	if _, ok := objectForValueExpr(ctx, expr).(*types.Const); !ok {
		return "", false
	}
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	if !ok || tv.Value == nil {
		return "", false
	}
	switch tv.Value.Kind() {
	case constant.Int:
		if constant.BitLen(tv.Value) <= 53 {
			return "", false
		}
		return lowerConstantValue(tv.Value)
	default:
		return "", false
	}
}

func (o *LoweringOwner) lowerNumericConstantExprForTarget(ctx lowerFileContext, expr ast.Expr, targetType types.Type) (string, bool) {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return "", false
	}
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	if ok && tv.Value != nil {
		if isFloat32Type(targetType) {
			if value, ok := lowerRealNumericConstantExpr(ctx, expr); ok {
				return "globalThis.Math.fround(" + value + ")", true
			}
		}
		if isBigIntBackedType(targetType) && tv.Value.Kind() == constant.Int {
			return tv.Value.ExactString() + "n", true
		}
		if bits, ok := unsignedIntegerBits(targetType); ok && bits >= 64 {
			if value, ok := lowerWideIntegerConstantValue(tv.Value); ok {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) + "(" +
					strconv.Quote(value) + ", 64)", true
			}
		}
		if bits, ok := signedIntegerBits(targetType); ok && bits >= 64 {
			if value, ok := lowerWideIntegerConstantValue(tv.Value); ok {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) + "(" +
					strconv.Quote(value) + ", 64)", true
			}
		}
	}
	return lowerRealNumericConstantExpr(ctx, expr)
}

// numericConversionKeepsLiteral reports whether a conversion to a named
// number-represented integer type may keep the operand's already-lowered
// literal text instead of wrapping it in a runtime width helper. It holds when
// the operand is a small integer literal (not a named-const reference) and the
// target is a named integer type whose representation is a JS number: the value
// already fits, so $.int/$.uint normalization would add noise, and unlike a
// builtin int the named literal type does not need widening. Bigint-backed
// targets are excluded because they require BigInt conversion.
func (o *LoweringOwner) numericConversionKeepsLiteral(ctx lowerFileContext, expr ast.Expr, targetType types.Type) bool {
	if namedNonStructType(targetType) == nil || !isIntegerType(targetType) || isBigIntBackedType(targetType) {
		return false
	}
	if _, ok := objectForValueExpr(ctx, expr).(*types.Const); ok {
		return false
	}
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	return ok && tv.Value != nil && tv.Value.Kind() == constant.Int && constant.BitLen(tv.Value) <= 53
}

func isRealNumericConstantExpr(ctx lowerFileContext, expr ast.Expr) bool {
	if ctx.semPkg != nil && ctx.semPkg.source != nil {
		if tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]; ok && tv.Value != nil {
			switch tv.Value.Kind() {
			case constant.Int, constant.Float:
				return true
			}
		}
	}
	switch typed := expr.(type) {
	case *ast.BasicLit:
		return typed.Kind == token.INT || typed.Kind == token.FLOAT || typed.Kind == token.CHAR
	case *ast.UnaryExpr:
		return (typed.Op == token.ADD || typed.Op == token.SUB) && isRealNumericConstantExpr(ctx, typed.X)
	default:
		return false
	}
}

// lowerPrefixUnaryExpr preserves Go's identity plus and separates repeated signs.
func lowerPrefixUnaryExpr(op token.Token, value string) string {
	// JavaScript unary plus converts to number and rejects bigint operands.
	if op == token.ADD {
		return value
	}
	prefix := op.String()
	if op == token.SUB && strings.HasPrefix(value, "-") {
		return prefix + "(" + value + ")"
	}
	return prefix + value
}

func (o *LoweringOwner) lowerValueForTargetTypes(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
	cloneStructValue bool,
) string {
	if targetType == nil || sourceType == nil {
		return value
	}
	if isFunctionType(targetType) && isUntypedNilType(sourceType) {
		return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")"
	}
	if isBuiltinErrorType(targetType) {
		if wrapper := o.lowerPrimitiveErrorWrapper(ctx, sourceType, value); wrapper != "" {
			return wrapper
		}
	}
	if wrapper := o.lowerNumericInterfaceWrapper(targetType, sourceType, value); wrapper != "" {
		return wrapper
	}
	if wrapper := o.lowerTypeParamPointerInterfaceValue(ctx, targetType, sourceType, value); wrapper != "" {
		return wrapper
	}
	if isInterfaceType(targetType) && (isStructValueType(sourceType) || isSharedValueType(sourceType)) {
		// A shared value is boxed as it is, uncopied.
		if cloneStructValue && !isSharedValueType(sourceType) {
			value = o.lowerStructCloneOf(sourceType, value)
		}
		if wrapper := o.lowerNamedValueInterfaceWrapper(ctx, targetType, sourceType, value); wrapper != "" {
			return wrapper
		}
		// A named struct value is boxed by structInterfaceValue, which may
		// copy it into a box of its class.
		if namedStructType(sourceType) != nil && !typeContainsTypeParam(sourceType) {
			return o.lowerInterfaceValueCall(ctx, RuntimeHelperStructInterfaceValue, targetType, sourceType, value, o.overrideTypeInfo(ctx, sourceType, o.runtimeTypeInfoExpr(sourceType)))
		}
		return o.lowerInterfaceValueExpr(ctx, targetType, sourceType, value)
	}
	if wrapper := o.lowerNamedValueInterfaceWrapper(ctx, targetType, sourceType, value); wrapper != "" {
		return wrapper
	}
	if wrapper := o.lowerTypedInterfaceBox(ctx, targetType, sourceType, value); wrapper != "" {
		return wrapper
	}

	// An array is copied into the interface, which carries its type, so that
	// reflection sees its length, element type and name.
	if isInterfaceType(targetType) && !isInterfaceType(sourceType) && isArrayType(sourceType) {
		if cloneStructValue {
			value = o.lowerArrayClone(ctx, sourceType, value)
		}
		return o.lowerInterfaceValueExpr(ctx, targetType, sourceType, value)
	}

	if isInterfaceType(targetType) && !isInterfaceType(sourceType) && isNilableType(sourceType) {
		return o.lowerInterfaceValueExpr(ctx, targetType, sourceType, value)
	}
	if isInterfaceType(targetType) && isInterfaceType(sourceType) &&
		!types.Identical(targetType, sourceType) && types.AssignableTo(sourceType, targetType) {
		return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")"
	}

	// An unnamed struct assigned to a named struct type becomes a value of
	// the named type.
	if value, ok := o.lowerUnnamedToNamedStruct(ctx, targetType, sourceType, value); ok {
		return value
	}
	if isStructValueType(targetType) && cloneStructValue {
		return o.lowerStructCloneOf(targetType, value)
	}
	// Arrays retain value semantics at assignment, argument, and return boundaries.
	if isArrayType(targetType) && isArrayType(sourceType) && cloneStructValue {
		return o.lowerArrayClone(ctx, sourceType, value)
	}
	if isIntegerType(targetType) && isIntegerType(sourceType) {
		if isBigIntBackedType(targetType) {
			if isBigIntBackedType(sourceType) {
				return value
			}
			helper := RuntimeHelperInt64
			if _, ok := unsignedIntegerBits(targetType); ok {
				helper = RuntimeHelperUint64
			}
			return o.runtimeOwner.QualifiedHelper(helper) + "(" + value + ")"
		}
		if isBasicFixedWideIntegerType(targetType) {
			if bits, ok := unsignedIntegerBits(targetType); ok {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) +
					"(" + value + ", " + strconv.Itoa(bits) + ")"
			}
			if _, ok := signedIntegerBits(targetType); ok {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) + "(" + value + ")"
			}
		}
		if bits, ok := unsignedIntegerBits(targetType); ok && bits < 64 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) +
				"(" + value + ", " + strconv.Itoa(bits) + ")"
		}
		if bits, ok := signedIntegerBits(targetType); ok && bits < 64 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) +
				"(" + value + ", " + strconv.Itoa(bits) + ")"
		}
	}
	if named := namedNonStructType(targetType); named != nil {
		if _, ok := named.Underlying().(*types.Slice); ok {
			return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")"
		}
	}
	return value
}

// lowerTypeParamPointerInterfaceValue converts a pointer to a value of a type
// parameter in scope to an interface using the runtime type argument, so that
// the interface value has the method set of a pointer to the type argument.
func (o *LoweringOwner) lowerTypeParamPointerInterfaceValue(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
) string {
	// Only an interface target that is not itself a type parameter boxes the
	// pointer.
	if _, ok := types.Unalias(targetType).(*types.TypeParam); ok || !isInterfaceType(targetType) {
		return ""
	}
	ptr, ok := types.Unalias(sourceType).(*types.Pointer)
	if !ok {
		return ""
	}
	typeParam, ok := types.Unalias(ptr.Elem()).(*types.TypeParam)
	if !ok || !typeParamInScope(ctx, typeParam) {
		return ""
	}
	helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeParamPointerInterfaceValue)
	if target := o.tsTypeFor(ctx, targetType); target != "any" {
		helper += "<" + target + ">"
	}
	return helper + "(" + value + ", __typeArgs?.[" + strconv.Quote(typeParam.Obj().Name()) + "], " +
		strconv.Quote(goRuntimeTypeString(sourceType)) + ", " + o.runtimeTypeAssertInfoExpr(ctx, sourceType) + ")"
}

func (o *LoweringOwner) lowerInterfaceValueExpr(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
) string {
	// Type parameters in scope, such as E in []E, resolve from the runtime
	// type arguments, so that reflection sees the instantiated type rather
	// than an empty interface, and the value's dynamic type is named by it.
	if typeContainsTypeParam(sourceType) {
		return o.lowerInterfaceValueCall(ctx, RuntimeHelperGenericInterfaceValue, targetType, sourceType, value, o.runtimeTypeAssertInfoExpr(ctx, sourceType))
	}
	return o.lowerInterfaceValueCall(ctx, RuntimeHelperInterfaceValue, targetType, sourceType, value, o.overrideTypeInfo(ctx, sourceType, o.runtimeTypeInfoExpr(sourceType)))
}

// lowerInterfaceValueCall calls helper, an interfaceValue helper, to convert
// value to an interface with the type of sourceType, described by typeInfo.
func (o *LoweringOwner) lowerInterfaceValueCall(
	ctx lowerFileContext,
	helper RuntimeHelper,
	targetType types.Type,
	sourceType types.Type,
	value string,
	typeInfo string,
) string {
	// The helper names the target type when it is narrower than any.
	call := o.runtimeOwner.QualifiedHelper(helper)
	if target := o.tsTypeFor(ctx, targetType); target != "any" {
		call += "<" + target + ">"
	}
	return call + "(" + value + ", " +
		strconv.Quote(goRuntimeTypeString(sourceType)) + ", " +
		typeInfo + ")"
}

// overrideTypeInfo returns typeInfo, the type information of a value of
// sourceType converted to an interface. A struct or interface type of an
// override package, or a pointer to one, is registered by its hand-written
// TypeScript, whose method signatures may be missing or inexact, so the type
// information also gives them, from the Go types, for reflection.
func (o *LoweringOwner) overrideTypeInfo(ctx lowerFileContext, sourceType types.Type, typeInfo string) string {
	// Only a named struct or interface type of an override package, or a
	// pointer to one, is described.
	named, _ := types.Unalias(derefPointerType(sourceType)).(*types.Named)
	if named == nil || !o.typeUsesOverride(named) || named.TypeParams().Len() != 0 {
		return typeInfo
	}
	var signatures []string
	switch underlying := named.Underlying().(type) {
	case *types.Struct:
		signatures = o.overrideStructMethodSignatures(named)
	case *types.Interface:
		// Unexported methods are left out, as hand-written values may not
		// have them.
		for i := range underlying.NumMethods() {
			method := underlying.Method(i)
			if method.Exported() {
				signatures = append(signatures, o.runtimeMethodSignature(method, make(map[types.Type]bool)))
			}
		}
	}
	if len(signatures) == 0 {
		return typeInfo
	}

	// The signatures are given once per file.
	return o.hoistStatic(ctx, o.runtimeOwner.QualifiedHelper(RuntimeHelperOverrideTypeMethods)+"("+typeInfo+", "+
		strconv.Quote(runtimeNamedTypeName(named))+", () => ["+strings.Join(signatures, ", ")+"])")
}

// overrideStructMethodSignatures describes the exported methods of the method
// set of a pointer to named, marking those not in the value's method set.
func (o *LoweringOwner) overrideStructMethodSignatures(named *types.Named) []string {
	methodSet := types.NewMethodSet(types.NewPointer(named))
	valueMethods := types.NewMethodSet(named)
	signatures := make([]string, 0, methodSet.Len())
	for i := range methodSet.Len() {
		selection := methodSet.At(i)
		method, _ := selection.Obj().(*types.Func)
		if method == nil || !method.Exported() {
			continue
		}
		pointerOnly := valueMethods.Lookup(method.Pkg(), method.Name()) == nil
		signatures = append(signatures, o.runtimeReceiverMethodSignature(method, pointerOnly, make(map[types.Type]bool)))
	}
	return signatures
}

func (o *LoweringOwner) lowerNumericInterfaceWrapper(
	targetType types.Type,
	sourceType types.Type,
	value string,
) string {
	if targetType == nil || sourceType == nil || !isInterfaceType(targetType) || isInterfaceType(sourceType) {
		return ""
	}
	basic, ok := types.Unalias(sourceType).(*types.Basic)
	if !ok || basic.Info()&types.IsNumeric == 0 || basic.Info()&types.IsUntyped != 0 {
		return ""
	}
	// The box is named by the basic type itself, since byte and uint8, and rune
	// and int32, are the same type.
	args := value + ", " + strconv.Quote(basicRuntimeName(basic))
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicInterfaceValue) + "(" + args + ")"
}

func isBasicFixedWideIntegerType(typ types.Type) bool {
	basic, ok := types.Unalias(typ).(*types.Basic)
	if !ok {
		return false
	}
	switch basic.Kind() {
	case types.Int64, types.Uint64, types.Uintptr:
		return true
	default:
		return false
	}
}

// lowerGenericInstance returns expr, which makes a new instance of named,
// marked with the methods of its type (see genericInstanceMethodsExpr) when
// named is an instantiated generic struct type, so that reflect can call
// them, or expr itself otherwise.
func (o *LoweringOwner) lowerGenericInstance(ctx lowerFileContext, named *types.Named, expr string) string {
	methods := o.genericInstanceMethodsExpr(ctx, named)
	if methods == "" {
		return expr
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericInstance) + "(" + expr + ", " + methods + ")"
}

// genericInstanceMethodsExpr returns a function that describes the methods
// of a pointer to named, an instantiated generic struct type, as the method
// table that boxes it in an interface and the signatures of its methods, or
// "" if named has no methods that take type arguments.
func (o *LoweringOwner) genericInstanceMethodsExpr(ctx lowerFileContext, named *types.Named) string {
	// Only an instance of a compiled generic struct type with such methods
	// has them: the classes of override packages are written by hand.
	if named == nil || named.TypeArgs().Len() == 0 || namedStructType(named) == nil || o.typeUsesOverride(named.Origin()) {
		return ""
	}

	// The method table is the one that boxes a pointer to the instance in an
	// interface.
	pointer := types.NewPointer(named)
	if !o.hasGenericMethods(pointer) {
		return ""
	}
	methods := o.genericMethodDescriptorsForType(ctx, named, pointer, make(map[types.Type]bool))
	if methods == "" {
		return ""
	}

	// The signatures mark the methods that only a pointer has.
	valueMethods := types.NewMethodSet(named)
	var signatures []string
	pointerMethods := types.NewMethodSet(pointer)
	for i := range pointerMethods.Len() {
		selection := pointerMethods.At(i)
		if method, _ := selection.Obj().(*types.Func); method != nil {
			pointerOnly := valueMethods.Lookup(method.Pkg(), method.Name()) == nil
			signatures = append(signatures, o.genericInstanceMethodSignature(ctx, method, pointerOnly))
		}
	}
	describe := "[" + methods + ", [" + strings.Join(signatures, ", ") + "]]"

	// Without type parameters, the description is the same each time, so it
	// is made once, by the getter of a static.
	if typeIsHoistable(pointer) {
		if getter, ok := strings.CutSuffix(o.hoistStatic(ctx, describe), "()"); ok {
			return getter
		}
	}
	return "() => " + describe
}

// genericInstanceMethodSignature describes method, a method of the method
// set of a pointer to an instantiated generic struct type, as
// runtimeReceiverMethodSignature does, with the types of its parameters and
// results that are type parameters given by their type arguments.
func (o *LoweringOwner) genericInstanceMethodSignature(ctx lowerFileContext, method *types.Func, pointerOnly bool) string {
	// Each parameter and result is described in the context of the code.
	signature, _ := method.Type().(*types.Signature)
	describe := func(tuple *types.Tuple) string {
		var infos []string
		for i := range tuple.Len() {
			v := tuple.At(i)
			infos = append(infos, o.runtimeTypeAssertInfoExprWithSeen(ctx, v.Type(), make(map[types.Type]bool)))
		}
		return "[" + strings.Join(infos, ", ") + "]"
	}

	// The flags are positional, as for methodSignature.
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperMethodSignature) + "(" + strconv.Quote(method.Name()) + ", " +
		describe(signature.Params()) + ", " + describe(signature.Results()) + ", " +
		strconv.FormatBool(pointerOnly) + ", " + strconv.FormatBool(signature.Variadic()) + ")"
}

func (o *LoweringOwner) lowerNamedValueInterfaceWrapper(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
) string {
	if targetType == nil || sourceType == nil {
		return ""
	}
	if !isInterfaceType(targetType) || isInterfaceType(sourceType) {
		return ""
	}
	targetInterface, _ := types.Unalias(targetType).Underlying().(*types.Interface)
	if targetInterface == nil || !types.Implements(sourceType, targetInterface) {
		return ""
	}
	receiver, methodSetType := namedNonStructMethodSetType(sourceType)
	if receiver == nil {
		receiver, methodSetType = genericMethodSetDescriptorTarget(sourceType)
		if receiver == nil ||
			(!o.hasGenericMethods(methodSetType) && !o.hasGenericMethods(targetType)) {
			return ""
		}
	}
	methods := o.genericMethodDescriptorsForType(ctx, receiver, methodSetType, make(map[types.Type]bool))
	if methods == "" {
		return ""
	}
	signatures := o.genericMethodSignatureDescriptors(ctx, methodSetType)
	if signatures == "" {
		return ""
	}
	// A type with type parameters in scope is described by its instantiation,
	// so that a type assertion to the instantiated type matches the box.
	typeInfo := o.runtimeTypeInfoExpr(sourceType)
	if typeContainsTypeParam(sourceType) {
		typeInfo = o.runtimeTypeAssertInfoExpr(ctx, sourceType)
	}

	// Without type parameters, the method table, type info and method
	// signatures of the type are the same each time, so they are created once.
	hoistable := typeIsHoistable(sourceType) && typeIsHoistable(targetType)
	if hoistable {
		methods = o.hoistStatic(ctx, methods)
		typeInfo = o.hoistStatic(ctx, typeInfo)
		signatures = o.hoistStatic(ctx, signatures)
	}
	boxed := o.runtimeOwner.QualifiedHelper(RuntimeHelperNamedValueInterfaceValue) +
		"<" + o.tsTypeFor(ctx, targetType) + ">(" + value + ", " +
		strconv.Quote(goRuntimeTypeString(sourceType)) + ", " + methods + ", " +
		typeInfo + ", " + signatures + ")"

	// A constant, such as a bit flag passed to HasFlag, is boxed once: a box
	// is never changed, so every use can share it.
	if hoistable && isLiteralValueText(value) {
		return o.hoistStatic(ctx, boxed)
	}
	return boxed
}

// isLiteralValueText reports whether value is the lowered text of a boolean,
// number, bigint or string literal, whose evaluation has no effects and gives
// the same value each time.
func isLiteralValueText(value string) bool {
	// Booleans and numbers are matched by their text.
	if value == "true" || value == "false" || numericLiteralPattern.MatchString(value) {
		return true
	}

	// A string literal is a quoted Go string.
	_, err := strconv.Unquote(value)
	return err == nil && strings.HasPrefix(value, `"`)
}

// lowerTypedInterfaceBox boxes a value of a named basic, pointer or
// channel type, or of a type parameter that may be one, converted to an
// interface type, so that its Go type is known to type assertions and type
// switches. A raw primitive in an
// interface has an unnamed basic type. Named basic types with methods for the
// target interface are boxed by lowerNamedValueInterfaceWrapper.
func (o *LoweringOwner) lowerTypedInterfaceBox(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
) string {
	if targetType == nil || sourceType == nil || !isInterfaceType(targetType) {
		return ""
	}
	if _, ok := types.Unalias(targetType).(*types.TypeParam); ok {
		return ""
	}

	// A type parameter value is boxed at runtime from its type argument.
	if typeParam, ok := types.Unalias(sourceType).(*types.TypeParam); ok {
		if !typeParamInScope(ctx, typeParam) {
			return ""
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeParamInterfaceValue) +
			"<" + o.tsTypeFor(ctx, targetType) + ">(" +
			value + ", " + o.genericTypeDescriptorExpr(ctx, sourceType) + ")"
	}

	// A named basic, pointer or channel value is boxed with its type and no
	// methods, as is a channel of one direction or an unsafe.Pointer. A pointer
	// or channel shares its object with values of other types, so the object
	// carries only the type *T or chan T, and a box carries any other.
	if isInterfaceType(sourceType) {
		return ""
	}
	switch typed := types.Unalias(sourceType).(type) {
	case *types.Named:
		switch typed.Underlying().(type) {
		case *types.Basic, *types.Pointer, *types.Chan:
		default:
			return ""
		}
	case *types.Basic:
		if typed.Kind() != types.UnsafePointer {
			return ""
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicInterfaceValue) +
			"<" + o.tsTypeFor(ctx, targetType) + ">(" + value + ", " +
			strconv.Quote(goRuntimeTypeString(sourceType)) + ")"
	case *types.Chan:
		if typed.Dir() == types.SendRecv {
			return ""
		}
	default:
		return ""
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperNamedValueInterfaceValue) +
		"<" + o.tsTypeFor(ctx, targetType) + ">(" + value + ", " +
		strconv.Quote(goRuntimeTypeString(sourceType)) + ", {}, " +
		o.runtimeTypeInfoExpr(sourceType) + ")"
}

func (o *LoweringOwner) lowerPrimitiveErrorWrapper(ctx lowerFileContext, sourceType types.Type, value string) string {
	named, _ := types.Unalias(sourceType).(*types.Named)
	if named == nil || named.Obj() == nil {
		return ""
	}
	if _, ok := types.Unalias(named.Underlying()).(*types.Basic); !ok {
		return ""
	}
	errorType, _ := types.Universe.Lookup("error").Type().Underlying().(*types.Interface)
	if errorType == nil || !types.Implements(named, errorType) {
		return ""
	}
	method, _, _ := types.LookupFieldOrMethod(named, true, named.Obj().Pkg(), "Error")
	fn, _ := method.(*types.Func)
	if fn == nil {
		return ""
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperNamedValueInterfaceValue) +
		"<$.GoError>(" + value + ", " + strconv.Quote(goRuntimeTypeString(sourceType)) +
		", {\"Error\": " + o.methodFunctionExpr(ctx, named, fn, "Error") + "}, " +
		o.runtimeTypeInfoExpr(sourceType) + ")"
}

// lowerUnnamedToNamedStruct copies value, an unnamed struct value assigned to
// a generated struct class of the same underlying type, into a new value of
// that class, so that the target has the methods and representation of its
// type.
func (o *LoweringOwner) lowerUnnamedToNamedStruct(
	ctx lowerFileContext,
	targetType types.Type,
	sourceType types.Type,
	value string,
) (string, bool) {
	// Only an unnamed struct assigned to a generated class is rebuilt.
	target := namedStructType(targetType)
	if _, unnamed := types.Unalias(sourceType).(*types.Struct); !unnamed || !o.isGeneratedStructClass(target) {
		return "", false
	}

	// A positional class takes a copy of each field of the value.
	if o.hasGeneratedClone(target) {
		structType := target.Underlying().(*types.Struct)
		values := make([]string, structType.NumFields())
		for idx := range structType.NumFields() {
			field := structType.Field(idx)
			values[idx] = o.lowerFieldValueCopy(ctx, field.Type(), "__goscriptSource."+tsStructFieldName(field.Name(), idx))
		}
		return "((__goscriptSource) => " + o.lowerPositionalStructExpr(ctx, target, true, values) + ")(" + value + ")", true
	}

	// The class constructor copies the fields of its init value.
	return o.lowerGenericInstance(ctx, target, "new "+o.namedConstructorExpr(ctx, target)+"("+value+", true)"), true
}

func (o *LoweringOwner) lowerStructClone(value string) string {
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue) + "(" +
		o.runtimeOwner.QualifiedHelper(RuntimeHelperCloneStructValue) + "(" + value + "))"
}

// lowerStructCloneOf copies value, a struct value of type typ. A value of a
// generated struct class is copied by its own clone method, which returns a
// marked struct value, so that each copy site calls one known method.
func (o *LoweringOwner) lowerStructCloneOf(typ types.Type, value string) string {
	if o.hasGeneratedClone(namedStructType(typ)) {
		return "(" + value + ").clone()"
	}
	return o.lowerStructClone(value)
}

// isGeneratedStructClass reports whether named is a non-generic package-level
// struct type that the compiler emits as a positional class: its constructor
// takes the struct value marker and then the field values in field order, and
// its copy method is named clone.
func (o *LoweringOwner) isGeneratedStructClass(named *types.Named) bool {
	// A named, non-generic type.
	if named == nil || named.TypeParams().Len() != 0 || named.TypeArgs().Len() != 0 {
		return false
	}
	return o.hasGeneratedClassShape(named)
}

// hasGeneratedClone reports whether a struct value of type named is copied by
// the clone method of its generated positional class: a generated struct
// class (see isGeneratedStructClass), or an instance of a generic struct type
// whose class has the same shape, whose clone method copies the fields of
// type parameter types by their values at run time.
func (o *LoweringOwner) hasGeneratedClone(named *types.Named) bool {
	if named == nil || named.TypeArgs().Len() == 0 {
		return o.isGeneratedStructClass(named)
	}
	return o.hasGeneratedClassShape(named.Origin())
}

// hasGeneratedClassShape reports whether named, which may be generic, is a
// struct type declared at package level in Go source whose class has the
// clone method, which no field or method of its own takes the name of.
func (o *LoweringOwner) hasGeneratedClassShape(named *types.Named) bool {
	// A named type declared at package level in Go source.
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return false
	}
	pkg := named.Obj().Pkg()
	if named.Obj().Parent() != pkg.Scope() || o.facts.HasPackage(pkg.Path()) {
		return false
	}

	// A struct that declares no clone or protobuf field.
	structType, ok := named.Underlying().(*types.Struct)
	if !ok {
		return false
	}
	for idx := range structType.NumFields() {
		if structType.Field(idx).Name() == "clone" || strings.Contains(structType.Tag(idx), "protobuf") {
			return false
		}
	}

	// A struct with no clone method of its own.
	return !slices.ContainsFunc(o.pointerMethods(named.Origin()), func(method types.Object) bool {
		return method.Name() == "clone"
	})
}

// lowerNewStructValue returns the zero struct value of a generated struct
// class.
func (o *LoweringOwner) lowerNewStructValue(ctx lowerFileContext, named *types.Named) string {
	return o.lowerGenericInstance(ctx, named, "new "+o.namedConstructorExpr(ctx, named)+"(true)")
}

func (o *LoweringOwner) lowerNamedStructZeroValueExpr(
	ctx lowerFileContext,
	named *types.Named,
) string {
	// A struct that is not an instance has its zero values already.
	name := o.namedConstructorExpr(ctx, named)
	if named.TypeArgs().Len() == 0 {
		return "new " + name + "()"
	}

	// A positional class takes the zero values of the type parameter fields
	// of an instance in field order.
	if o.hasGeneratedClone(named) {
		return o.lowerPositionalStructExpr(ctx, named, false, o.genericStructFieldZeros(ctx, named))
	}

	// The zero values of the type parameter fields of an instance are
	// passed in, as fresh values that the constructor need not copy.
	structType := named.Underlying().(*types.Struct)
	originType, _ := named.Origin().Underlying().(*types.Struct)
	fields := make([]string, 0, structType.NumFields())
	fresh := false
	for idx := range structType.NumFields() {
		if !genericStructFieldNeedsInstantiatedZero(named, idx) {
			continue
		}
		field := structType.Field(idx)
		fields = append(
			fields,
			tsStructFieldName(field.Name(), idx)+": "+
				o.lowerDeclarationZeroValueExpr(ctx, field.Type()),
		)
		fresh = fresh || (typeParamMayHoldValueType(originType.Field(idx).Type()) && !o.typeUsesOverride(named.Origin()))
	}

	// A struct without such fields has its zero values already.
	if len(fields) == 0 {
		return o.lowerGenericInstance(ctx, named, "new "+name+"()")
	}
	if fresh {
		return o.lowerGenericInstance(ctx, named, "new "+name+"({"+strings.Join(fields, ", ")+"}, undefined, true)")
	}
	return o.lowerGenericInstance(ctx, named, "new "+name+"({"+strings.Join(fields, ", ")+"})")
}

// genericStructFieldZeros returns the zero value of each field of named, an
// instance of a generic struct type, that is of a type parameter type, and
// an empty value for each other field.
func (o *LoweringOwner) genericStructFieldZeros(ctx lowerFileContext, named *types.Named) []string {
	structType := named.Underlying().(*types.Struct)
	values := make([]string, structType.NumFields())
	for idx := range structType.NumFields() {
		if genericStructFieldNeedsInstantiatedZero(named, idx) {
			values[idx] = o.lowerDeclarationZeroValueExpr(ctx, structType.Field(idx).Type())
		}
	}
	return values
}

// lowerFieldValueCopy returns a copy of value, a value of typ stored in a
// field, for a positional constructor, which keeps the values it takes.
func (o *LoweringOwner) lowerFieldValueCopy(ctx lowerFileContext, typ types.Type, value string) string {
	switch {
	case isStructValueType(typ):
		return o.lowerStructCloneOf(typ, value)
	case isArrayType(typ):
		return o.lowerArrayClone(ctx, typ, value)
	case typeParamMayHoldValueType(typ):
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperCopyElement) + "(" + value + ")"
	default:
		return value
	}
}

// genericStructFieldNeedsInstantiatedZero reports whether the field idx of
// named, an instance of a generic struct type, is of a type parameter type or
// an array of one, whose zero value the class does not know.
func genericStructFieldNeedsInstantiatedZero(named *types.Named, idx int) bool {
	if named.TypeArgs().Len() == 0 {
		return false
	}
	originType, ok := named.Origin().Underlying().(*types.Struct)
	if !ok || idx >= originType.NumFields() {
		return false
	}
	fieldType := types.Unalias(originType.Field(idx).Type())
	for {
		if _, ok := fieldType.(*types.TypeParam); ok {
			return true
		}
		array, ok := fieldType.Underlying().(*types.Array)
		if !ok {
			return false
		}
		fieldType = types.Unalias(array.Elem())
	}
}

func (o *LoweringOwner) lowerZeroValueExprFor(ctx lowerFileContext, typ types.Type) string {
	if named := namedStructType(typ); named != nil && (isStructValueType(typ) || isSharedValueType(typ)) {
		if !o.canSpellNamedType(ctx, named) {
			return "undefined as any"
		}
		if o.isGeneratedStructClass(named) {
			return o.lowerNewStructValue(ctx, named)
		}
		if o.hasGeneratedClone(named) {
			return o.lowerPositionalStructExpr(ctx, named, true, o.genericStructFieldZeros(ctx, named))
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue) +
			"(" + o.lowerNamedStructZeroValueExpr(ctx, named) + ")"
	}

	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		if typed.Kind() == types.UnsafePointer {
			return "null"
		}
		if typed.Info()&types.IsComplex != 0 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex) + "(0, 0)"
		}
		if typed.Info()&types.IsBoolean != 0 {
			return "false"
		}
		if typed.Info()&types.IsString != 0 {
			return "\"\""
		}
		if typed.Info()&types.IsNumeric != 0 {
			switch typed.Kind() {
			case types.Int64, types.Uint64:
				return "0n"
			}
			return "0"
		}
		return "undefined"
	case *types.Array:
		if isByteType(typed.Elem()) {
			return o.lowerArrayValue("new Uint8Array("+strconv.FormatInt(typed.Len(), 10)+")", typed)
		}
		elem := o.lowerElementZeroValueExpr(ctx, typed.Elem())
		elemType := ""
		if elem == "null" {
			elemType = o.tsTypeFor(ctx, typed.Elem())
		}
		storage := zeroArrayExpr(typed.Len(), elem, elemType)
		if typeContainsTypeParam(typed) {
			return o.lowerArrayLiteralValue(ctx, storage, typed)
		}
		return o.lowerArrayValue(storage, typed)
	case *types.Struct:
		return o.lowerAnonymousStructValue(anonymousStructZeroValueExpr(typed, func(fieldType types.Type) string {
			return o.lowerZeroValueExprFor(ctx, fieldType)
		}), typed)
	default:
		return "null"
	}
}

// lowerElementZeroValueExpr returns the zero value of an array or slice element
// of type typ. That of a type parameter in scope is of its type argument.
func (o *LoweringOwner) lowerElementZeroValueExpr(ctx lowerFileContext, typ types.Type) string {
	if isTypeParamType(typ) {
		return o.lowerDeclarationZeroValueExpr(ctx, typ)
	}
	return o.lowerZeroValueExprFor(ctx, typ)
}

func (o *LoweringOwner) lowerDeclarationZeroValueExpr(ctx lowerFileContext, typ types.Type) string {
	if isFunctionType(typ) {
		return "null! as " + o.tsFunctionZeroValueTypeFor(ctx, typ)
	}
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		value := o.lowerZeroValueExprFor(ctx, typ)
		if value == "null" {
			return "null! as " + o.tsTypeFor(ctx, typ)
		}
		return value
	}
	if !typeParamInScope(ctx, typeParam) {
		return zeroValueExpr(typ)
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericZero) +
		"(__typeArgs, " + strconv.Quote(typeParam.Obj().Name()) + ", " + zeroValueExpr(typ) + ")"
}

func (o *LoweringOwner) tsFunctionZeroValueTypeFor(ctx lowerFileContext, typ types.Type) string {
	if signature := unnamedSignatureForType(typ); signature != nil {
		return o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
	}
	return o.tsTypeFor(ctx, typ)
}

func (o *LoweringOwner) runtimeTypeInfoExpr(typ types.Type) string {
	return o.runtimeTypeInfoExprWithSeen(typ, make(map[types.Type]bool))
}

// typeAssertTargetExpr returns the runtime type info that a type assertion or
// type switch checks a value against. The runtime keeps the types known to
// implement an interface with its type info, so that of an interface type is
// created once for the file where it can be.
func (o *LoweringOwner) typeAssertTargetExpr(ctx lowerFileContext, typ types.Type) string {
	info := o.runtimeTypeAssertInfoExpr(ctx, typ)
	if typ == nil || !types.IsInterface(typ) {
		return info
	}
	return o.hoistTypeInfo(ctx, typ, info)
}

func (o *LoweringOwner) runtimeTypeAssertInfoExpr(ctx lowerFileContext, typ types.Type) string {
	return o.runtimeTypeAssertInfoExprWithSeen(ctx, typ, make(map[types.Type]bool))
}

// runtimeTypeAssertInfoExprWithSeen renders the runtime type descriptor for a
// type-assertion or type-switch target. It mirrors runtimeTypeInfoExprWithSeen
// but threads ctx so a type parameter in scope resolves to its runtime
// __typeArgs entry. Keep the two structurally in sync: the named-type checks,
// the underlying switch arms, and the leaf cases must stay parallel; the only
// intended differences are the type-parameter prefix and the ctx-threaded
// recursion.
func (o *LoweringOwner) runtimeTypeAssertInfoExprWithSeen(ctx lowerFileContext, typ types.Type, seen map[types.Type]bool) string {
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if ok && typeParamInScope(ctx, typeParam) {
		return "__typeArgs?.[" + strconv.Quote(typeParam.Obj().Name()) + "]?.type ?? " +
			o.runtimeTypeInfoExpr(typeParam.Underlying())
	}

	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	if typ == nil {
		return "{ kind: " + typeKind + ".Basic, name: \"unknown\" }"
	}
	if named := o.genericStructInstanceInScope(ctx, typ); named != nil {
		return o.runtimeGenericStructTypeAssertExpr(ctx, named, seen)
	}
	typeKey := types.Unalias(typ)
	if typeKey != nil {
		if seen[typeKey] {
			return o.shallowRuntimeTypeInfoExpr(typ)
		}
		seen[typeKey] = true
		defer delete(seen, typeKey)
	}
	if named := namedStructType(typ); named != nil {
		return strconv.Quote(runtimeNamedTypeName(named))
	}
	if named := namedFunctionType(typ); named != nil {
		return o.runtimeFunctionTypeAssertInfoWithSeen(ctx, named.Underlying().(*types.Signature), runtimeNamedTypeName(named), seen)
	}
	if named := namedNonStructType(typ); named != nil {
		if basic, ok := types.Unalias(named.Underlying()).(*types.Basic); ok {
			return runtimeBasicTypeInfoExpr(o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicType), basic, runtimeNamedTypeName(named))
		}
		if slice, ok := types.Unalias(named.Underlying()).(*types.Slice); ok {
			return o.runtimeDescriptorExpr(RuntimeHelperSliceType, o.runtimeTypeAssertInfoExprWithSeen(ctx, slice.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
		}
		// A named pointer or channel type is not registered by name.
		switch underlying := types.Unalias(named.Underlying()).(type) {
		case *types.Pointer:
			return o.runtimeDescriptorExpr(RuntimeHelperPointerType, o.runtimeTypeAssertInfoExprWithSeen(ctx, underlying.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
		case *types.Chan:
			return o.runtimeDescriptorExpr(RuntimeHelperChannelType, o.runtimeTypeAssertInfoExprWithSeen(ctx, underlying.Elem(), seen), strconv.Quote(channelDirectionString(underlying.Dir())), strconv.Quote(runtimeNamedTypeName(named)))
		}
		// The registered methods of a generic interface type, and of one
		// declared in a generic function, do not know the type arguments, so
		// the descriptor of an instance carries its own.
		if iface, ok := types.Unalias(named.Underlying()).(*types.Interface); ok &&
			(named.TypeArgs().Len() != 0 || localNamedType(named) && typeContainsTypeParam(iface)) {
			return "{ kind: " + typeKind + ".Interface, name: " + strconv.Quote(runtimeNamedTypeName(named)) +
				", methods: " + o.runtimeMethodAssertSignaturesWithSeen(ctx, iface, seen) + " }"
		}
		// A local or instantiated generic map or array type is not registered
		// by name, so its descriptor carries the underlying type with the name.
		if localNamedType(named) || named.TypeArgs().Len() != 0 {
			switch underlying := types.Unalias(named.Underlying()).(type) {
			case *types.Map:
				return o.runtimeDescriptorExpr(RuntimeHelperMapType, o.runtimeTypeAssertInfoExprWithSeen(ctx, underlying.Key(), seen), o.runtimeTypeAssertInfoExprWithSeen(ctx, underlying.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
			case *types.Array:
				return o.runtimeDescriptorExpr(RuntimeHelperArrayType, o.runtimeTypeAssertInfoExprWithSeen(ctx, underlying.Elem(), seen), strconv.FormatInt(underlying.Len(), 10), strconv.Quote(runtimeNamedTypeName(named)))
			}
		}
		return strconv.Quote(runtimeNamedTypeName(named))
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		return runtimeBasicTypeInfoExpr(o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicType), typed, "")
	case *types.Pointer:
		return o.runtimeDescriptorExpr(RuntimeHelperPointerType, o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Elem(), seen))
	case *types.Struct:
		return "{ kind: " + typeKind + ".Struct, methods: " + o.runtimeAnonymousStructMethodsExpr(typed, seen) + ", fields: " + o.runtimeStructAssertFieldsExpr(ctx, typed, seen) + " }"
	case *types.Slice:
		return o.runtimeDescriptorExpr(RuntimeHelperSliceType, o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Elem(), seen))
	case *types.Array:
		return o.runtimeDescriptorExpr(RuntimeHelperArrayType, o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Elem(), seen), strconv.FormatInt(typed.Len(), 10))
	case *types.Map:
		return o.runtimeDescriptorExpr(RuntimeHelperMapType, o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Key(), seen), o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Elem(), seen))
	case *types.Chan:
		return o.runtimeDescriptorExpr(RuntimeHelperChannelType, o.runtimeTypeAssertInfoExprWithSeen(ctx, typed.Elem(), seen), strconv.Quote(channelDirectionString(typed.Dir())))
	case *types.Interface:
		typed.Complete()
		return "{ kind: " + typeKind + ".Interface, methods: " + o.runtimeMethodAssertSignaturesWithSeen(ctx, typed, seen) + " }"
	case *types.Signature:
		return o.runtimeFunctionTypeAssertInfoWithSeen(ctx, typed, "", seen)
	default:
		return o.runtimeTypeInfoExpr(typ)
	}
}

// runtimeTypeInfoExprWithSeen renders the runtime type descriptor for typ. Keep
// it structurally in sync with runtimeTypeAssertInfoExprWithSeen. A type
// parameter is described as an empty interface, which may stand for any type,
// and not by its constraint, which its type argument is not identical to.
func (o *LoweringOwner) runtimeTypeInfoExprWithSeen(typ types.Type, seen map[types.Type]bool) string {
	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	if typ == nil {
		return "{ kind: " + typeKind + ".Basic, name: \"unknown\" }"
	}
	if _, ok := types.Unalias(typ).(*types.TypeParam); ok {
		return "{ kind: " + typeKind + ".Interface, methods: [] }"
	}
	if named := o.genericStructInstance(typ); named != nil {
		return o.runtimeGenericStructTypeExpr(named, seen)
	}
	typeKey := types.Unalias(typ)
	if typeKey != nil {
		if seen[typeKey] {
			return o.shallowRuntimeTypeInfoExpr(typ)
		}
		seen[typeKey] = true
		defer delete(seen, typeKey)
	}
	if named := namedStructType(typ); named != nil {
		return strconv.Quote(runtimeNamedTypeName(named))
	}
	if named := namedFunctionType(typ); named != nil {
		return o.runtimeFunctionTypeInfoWithSeen(named.Underlying().(*types.Signature), runtimeNamedTypeName(named), seen)
	}
	if named := namedNonStructType(typ); named != nil {
		if basic, ok := types.Unalias(named.Underlying()).(*types.Basic); ok {
			return runtimeBasicTypeInfoExpr(o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicType), basic, runtimeNamedTypeName(named))
		}
		if slice, ok := types.Unalias(named.Underlying()).(*types.Slice); ok {
			return o.runtimeDescriptorExpr(RuntimeHelperSliceType, o.runtimeTypeInfoExprWithSeen(slice.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
		}
		// A named pointer or channel type is not registered by name.
		switch underlying := types.Unalias(named.Underlying()).(type) {
		case *types.Pointer:
			return o.runtimeDescriptorExpr(RuntimeHelperPointerType, o.runtimeTypeInfoExprWithSeen(underlying.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
		case *types.Chan:
			return o.runtimeDescriptorExpr(RuntimeHelperChannelType, o.runtimeTypeInfoExprWithSeen(underlying.Elem(), seen), strconv.Quote(channelDirectionString(underlying.Dir())), strconv.Quote(runtimeNamedTypeName(named)))
		}
		// A local or instantiated generic map or array type is not registered
		// by name, so its descriptor carries the underlying type with the name.
		if localNamedType(named) || named.TypeArgs().Len() != 0 {
			switch underlying := types.Unalias(named.Underlying()).(type) {
			case *types.Map:
				return o.runtimeDescriptorExpr(RuntimeHelperMapType, o.runtimeTypeInfoExprWithSeen(underlying.Key(), seen), o.runtimeTypeInfoExprWithSeen(underlying.Elem(), seen), strconv.Quote(runtimeNamedTypeName(named)))
			case *types.Array:
				return o.runtimeDescriptorExpr(RuntimeHelperArrayType, o.runtimeTypeInfoExprWithSeen(underlying.Elem(), seen), strconv.FormatInt(underlying.Len(), 10), strconv.Quote(runtimeNamedTypeName(named)))
			}
		}
		return strconv.Quote(runtimeNamedTypeName(named))
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		return runtimeBasicTypeInfoExpr(o.runtimeOwner.QualifiedHelper(RuntimeHelperBasicType), typed, "")
	case *types.Pointer:
		return o.runtimeDescriptorExpr(RuntimeHelperPointerType, o.runtimeTypeInfoExprWithSeen(typed.Elem(), seen))
	case *types.Struct:
		return "{ kind: " + typeKind + ".Struct, methods: " + o.runtimeAnonymousStructMethodsExpr(typed, seen) + ", fields: " + o.runtimeStructFieldsExpr(typed, seen) + " }"
	case *types.Slice:
		return o.runtimeDescriptorExpr(RuntimeHelperSliceType, o.runtimeTypeInfoExprWithSeen(typed.Elem(), seen))
	case *types.Array:
		return o.runtimeDescriptorExpr(RuntimeHelperArrayType, o.runtimeTypeInfoExprWithSeen(typed.Elem(), seen), strconv.FormatInt(typed.Len(), 10))
	case *types.Map:
		return o.runtimeDescriptorExpr(RuntimeHelperMapType, o.runtimeTypeInfoExprWithSeen(typed.Key(), seen), o.runtimeTypeInfoExprWithSeen(typed.Elem(), seen))
	case *types.Chan:
		return o.runtimeDescriptorExpr(RuntimeHelperChannelType, o.runtimeTypeInfoExprWithSeen(typed.Elem(), seen), strconv.Quote(channelDirectionString(typed.Dir())))
	case *types.Interface:
		typed.Complete()
		return "{ kind: " + typeKind + ".Interface, methods: " + o.runtimeMethodSignaturesWithSeen(typed, seen) + " }"
	case *types.Signature:
		return o.runtimeFunctionTypeInfoWithSeen(typed, "", seen)
	default:
		return "{ kind: " + typeKind + ".Basic, name: \"unknown\" }"
	}
}

// genericStructInstance returns typ if it is a named struct type
// instantiated with type arguments that have no type parameters, whose field
// types are known statically, or nil otherwise.
func (o *LoweringOwner) genericStructInstance(typ types.Type) *types.Named {
	// Only a generated generic struct type with concrete type arguments is one.
	named := namedStructType(typ)
	if named == nil || named.TypeArgs().Len() == 0 || o.typeUsesOverride(named.Origin()) {
		return nil
	}
	if _, ok := genericInstanceTypeName(named); !ok {
		return nil
	}
	return named
}

// runtimeGenericStructTypeExpr renders the type information of named, an
// instantiated generic struct type, with its instantiated field types, so
// that reflect sees the types of its type arguments. A use of named inside
// its own fields refers to it by its instantiated name.
func (o *LoweringOwner) runtimeGenericStructTypeExpr(named *types.Named, seen map[types.Type]bool) string {
	// A use of the type inside its own fields is its registered name.
	instanceName, _ := genericInstanceTypeName(named)
	name := strconv.Quote(instanceName)
	if seen[named] {
		return name
	}
	seen[named] = true
	defer delete(seen, named)

	// The fields are described lazily, as the registered fields of a struct are.
	fields := o.runtimeStructFieldsExpr(named.Underlying().(*types.Struct), seen)
	return o.runtimeDescriptorExpr(RuntimeHelperGenericStructType, strconv.Quote(runtimeNamedTypeName(named)), name, "() => "+fields)
}

// genericStructInstanceInScope returns typ if it is a named struct type
// instantiated with type arguments whose type parameters, if any, are in
// scope, so that its field types are known at run time, or nil otherwise.
func (o *LoweringOwner) genericStructInstanceInScope(ctx lowerFileContext, typ types.Type) *types.Named {
	// Only a generated generic struct type with type arguments is one.
	named := namedStructType(typ)
	if named == nil || named.TypeArgs().Len() == 0 || o.typeUsesOverride(named.Origin()) {
		return nil
	}
	for arg := range named.TypeArgs().Types() {
		if !typeArgResolvable(ctx, arg) {
			return nil
		}
	}
	return named
}

// typeArgResolvable reports whether the runtime type information of typ, a
// type argument, spells it as instanceTypeString does: its type parameters
// are in scope, and it is built from them only as pointer, slice, array,
// map and generic struct types are.
func typeArgResolvable(ctx lowerFileContext, typ types.Type) bool {
	// A type without type parameters is spelled statically.
	if !typeContainsTypeParam(typ) {
		_, ok := instanceTypeString(typ)
		return ok
	}

	// A type parameter resolves from the runtime type arguments.
	switch typed := types.Unalias(typ).(type) {
	case *types.TypeParam:
		return typeParamInScope(ctx, typed)
	case *types.Pointer:
		return typeArgResolvable(ctx, typed.Elem())
	case *types.Slice:
		return typeArgResolvable(ctx, typed.Elem())
	case *types.Array:
		return typeArgResolvable(ctx, typed.Elem())
	case *types.Map:
		return typeArgResolvable(ctx, typed.Key()) && typeArgResolvable(ctx, typed.Elem())
	case *types.Named:
		for arg := range typed.TypeArgs().Types() {
			if !typeArgResolvable(ctx, arg) {
				return false
			}
		}
		return namedStructType(typed) != nil
	}
	return false
}

// runtimeGenericStructTypeAssertExpr renders the type information of named
// as runtimeGenericStructTypeExpr does, resolving the type parameters in
// scope from the runtime type arguments, so that its name and field types
// are those of the instantiation in use.
func (o *LoweringOwner) runtimeGenericStructTypeAssertExpr(ctx lowerFileContext, named *types.Named, seen map[types.Type]bool) string {
	// A type without type parameters is described statically.
	if !typeContainsTypeParam(named) {
		return o.runtimeGenericStructTypeExpr(named, seen)
	}

	// The name is spelled at run time from the type arguments.
	args := make([]string, 0, named.TypeArgs().Len())
	for arg := range named.TypeArgs().Types() {
		args = append(args, o.runtimeTypeAssertInfoExprWithSeen(ctx, arg, seen))
	}
	baseName := strconv.Quote(runtimeNamedTypeName(named))
	name := o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericTypeName) + "(" + baseName + ", [" + strings.Join(args, ", ") + "])"

	// A use of the type inside its own fields is its name.
	if seen[named] {
		return name
	}
	seen[named] = true
	defer delete(seen, named)

	// The fields are described lazily, as the registered fields of a struct are.
	fields := o.runtimeStructAssertFieldsExpr(ctx, named.Underlying().(*types.Struct), seen)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericStructType) + "(" + baseName + ", " + name + ", () => " + fields + ")"
}

// runtimeDescriptorExpr keeps pure descriptor construction removable by bundlers.
func (o *LoweringOwner) runtimeDescriptorExpr(helper RuntimeHelper, args ...string) string {
	return "/* @__PURE__ */ " + o.runtimeOwner.QualifiedHelper(helper) + "(" + strings.Join(args, ", ") + ")"
}

func runtimeBasicTypeInfoExpr(helper string, basic *types.Basic, typeName string) string {
	name := "unknown"
	switch {
	case basic.Info()&types.IsBoolean != 0:
		name = "bool"
	case basic.Info()&types.IsString != 0:
		name = "string"
	case basic.Info()&types.IsNumeric != 0:
		name = basicRuntimeName(basic)
	case basic.Kind() == types.UnsafePointer:
		name = goRuntimeTypeString(basic)
	}
	parts := []string{strconv.Quote(name)}
	if typeName != "" {
		parts = append(parts, strconv.Quote(typeName))
	}
	return "/* @__PURE__ */ " + helper + "(" + strings.Join(parts, ", ") + ")"
}

// shallowRuntimeTypeInfoExpr describes a type inside its own description. It
// is marked as partial, so that the runtime does not take the parts it leaves
// out for those of the type. An interface without methods needs no mark.
func (o *LoweringOwner) shallowRuntimeTypeInfoExpr(typ types.Type) string {
	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	switch types.Unalias(typ).Underlying().(type) {
	case *types.Interface:
		return "{ kind: " + typeKind + ".Interface, methods: [] }"
	case *types.Signature:
		return "{ kind: " + typeKind + ".Function, params: [], results: [], partial: true }"
	case *types.Pointer:
		return "{ kind: " + typeKind + ".Pointer, elemType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, partial: true }"
	case *types.Struct:
		return "{ kind: " + typeKind + ".Struct, methods: [], fields: [], partial: true }"
	case *types.Slice:
		return "{ kind: " + typeKind + ".Slice, elemType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, partial: true }"
	case *types.Array:
		return "{ kind: " + typeKind + ".Array, elemType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, length: 0, partial: true }"
	case *types.Map:
		return "{ kind: " + typeKind + ".Map, keyType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, elemType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, partial: true }"
	case *types.Chan:
		return "{ kind: " + typeKind + ".Channel, direction: \"both\", elemType: { kind: " + typeKind + ".Basic, name: \"unknown\" }, partial: true }"
	default:
		return "{ kind: " + typeKind + ".Basic, name: \"unknown\" }"
	}
}

// runtimeAnonymousStructMethodsExpr describes the methods that an anonymous
// struct type promotes from its embedded fields: the method set of a pointer
// to it, a method not in the method set of the struct value marked as one
// with a pointer receiver. Each names the embedded field it is promoted from,
// through which the runtime forwards it on the values of the type, as the
// class of a named struct type declares a forwarder. A method promoted from a
// field of a named non-struct type or a generic struct type is left out: its
// method is a function taking the receiver or the type arguments, not a
// member of the field value that the forwarder can call.
func (o *LoweringOwner) runtimeAnonymousStructMethodsExpr(structType *types.Struct, seen map[types.Type]bool) string {
	// A struct without embedded fields has no methods.
	methodSet := types.NewMethodSet(types.NewPointer(structType))
	if methodSet.Len() == 0 {
		return "[]"
	}

	// Each method is described with the embedded field it is promoted from.
	valueMethodSet := types.NewMethodSet(structType)
	methods := make([]string, 0, methodSet.Len())
	for i := range methodSet.Len() {
		selection := methodSet.At(i)
		method, _ := selection.Obj().(*types.Func)
		idx := selection.Index()[0]
		field := structType.Field(idx)
		if method == nil || !embeddedFieldHasMethodMembers(field.Type()) {
			continue
		}
		pointerOnly := valueMethodSet.Lookup(method.Pkg(), method.Name()) == nil
		methods = append(methods, o.runtimeOwner.QualifiedHelper(RuntimeHelperPromotedMethod)+"("+
			strconv.Quote(tsStructFieldName(field.Name(), idx))+", "+
			o.runtimeReceiverMethodSignature(method, pointerOnly, seen)+")")
	}
	return "[" + strings.Join(methods, ", ") + "]"
}

// embeddedFieldHasMethodMembers reports whether the value of an embedded
// field of type typ has its methods as members that take no type arguments:
// an interface, or a named struct type that is not generic, or a pointer to
// one.
func embeddedFieldHasMethodMembers(typ types.Type) bool {
	if _, ok := types.Unalias(typ).Underlying().(*types.Interface); ok {
		return true
	}
	named := namedStructType(typ)
	if named == nil {
		named = pointerToNamedStructType(typ)
	}
	return named != nil && named.TypeArgs().Len() == 0
}

func (o *LoweringOwner) runtimeStructFieldsExpr(structType *types.Struct, seen map[types.Type]bool) string {
	fields := make([]string, 0, structType.NumFields())
	vars := make([]*types.Var, structType.NumFields())
	for i := range structType.NumFields() {
		vars[i] = structType.Field(i)
	}
	offsets := structFieldOffsets(goScriptTypeSizes(), vars)
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		fieldName := tsStructFieldName(field.Name(), idx)
		runtimeName := ""
		if fieldName != field.Name() {
			runtimeName = field.Name()
		}
		pkgPath := ""
		if !field.Exported() && field.Pkg() != nil {
			pkgPath = field.Pkg().Path()
		}
		fieldInfo := runtimeStructFieldInfoExpr(
			o.runtimeOwner.QualifiedHelper(RuntimeHelperStructField),
			o.runtimeTypeInfoExprWithSeen(field.Type(), seen),
			fieldName,
			runtimeName,
			structType.Tag(idx),
			pkgPath,
			o.overrideSizeExpr(field.Type()),
			field.Embedded(),
			[]int{idx},
			offsets[idx],
			field.Exported(),
		)
		fields = append(fields, fieldInfo)
	}
	return "[" + strings.Join(fields, ", ") + "]"
}

func (o *LoweringOwner) runtimeStructAssertFieldsExpr(ctx lowerFileContext, structType *types.Struct, seen map[types.Type]bool) string {
	fields := make([]string, 0, structType.NumFields())
	vars := make([]*types.Var, structType.NumFields())
	for i := range structType.NumFields() {
		vars[i] = structType.Field(i)
	}
	offsets := structFieldOffsets(goScriptTypeSizes(), vars)
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		fieldName := tsStructFieldName(field.Name(), idx)
		runtimeName := ""
		if fieldName != field.Name() {
			runtimeName = field.Name()
		}
		pkgPath := ""
		if !field.Exported() && field.Pkg() != nil {
			pkgPath = field.Pkg().Path()
		}
		fieldInfo := runtimeStructFieldInfoExpr(
			o.runtimeOwner.QualifiedHelper(RuntimeHelperStructField),
			o.runtimeTypeAssertInfoExprWithSeen(ctx, field.Type(), seen),
			fieldName,
			runtimeName,
			structType.Tag(idx),
			pkgPath,
			o.overrideSizeExpr(field.Type()),
			field.Embedded(),
			[]int{idx},
			offsets[idx],
			field.Exported(),
		)
		fields = append(fields, fieldInfo)
	}
	return "[" + strings.Join(fields, ", ") + "]"
}

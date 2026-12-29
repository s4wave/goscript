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

func runtimeStructFieldInfoExpr(
	helper string,
	runtimeType string,
	storageKey string,
	runtimeName string,
	tag string,
	pkgPath string,
	goSize string,
	anonymous bool,
	index []int,
	offset int64,
	exported bool,
) string {
	name := runtimeName
	if name == "" {
		name = storageKey
	}
	args := []string{
		strconv.Quote(name),
		runtimeType,
		runtimeStructFieldIndexExpr(index),
		strconv.FormatInt(offset, 10),
		strconv.FormatBool(exported),
	}
	var options []string
	if name != storageKey {
		options = append(options, "key: "+strconv.Quote(storageKey))
	}
	if runtimeName != "" || pkgPath != "" {
		options = append(options, "pkgPath: "+strconv.Quote(pkgPath))
	}
	if tag != "" {
		options = append(options, "tag: "+lowerGoStringLiteral(tag))
	}
	if anonymous {
		options = append(options, "anonymous: true")
	}
	if goSize != "" {
		options = append(options, "goSize: "+goSize)
	}
	if len(options) != 0 {
		args = append(args, "{ "+strings.Join(options, ", ")+" }")
	}
	return "/* @__PURE__ */ " + helper + "(" + strings.Join(args, ", ") + ")"
}

func runtimeStructFieldIndexExpr(index []int) string {
	values := make([]string, 0, len(index))
	for _, value := range index {
		values = append(values, strconv.Itoa(value))
	}
	return "[" + strings.Join(values, ", ") + "]"
}

func (o *LoweringOwner) runtimeFunctionTypeInfo(signature *types.Signature, name string) string {
	return o.runtimeFunctionTypeInfoWithSeen(signature, name, make(map[types.Type]bool))
}

func (o *LoweringOwner) runtimeFunctionTypeInfoWithSeen(signature *types.Signature, name string, seen map[types.Type]bool) string {
	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	parts := []string{"kind: " + typeKind + ".Function"}
	if name != "" {
		parts = append(parts, "name: "+strconv.Quote(name))
	}
	parts = append(parts, "params: "+o.runtimeSignatureTypes(signature.Params(), seen))
	parts = append(parts, "results: "+o.runtimeSignatureTypes(signature.Results(), seen))
	if signature.Variadic() {
		parts = append(parts, "isVariadic: true")
	}
	runtimePackage := strings.TrimSuffix(typeKind, ".TypeKind")
	return "({ " + strings.Join(parts, ", ") + " } as " + runtimePackage + ".FunctionTypeInfo)"
}

func (o *LoweringOwner) runtimeFunctionTypeAssertInfoWithSeen(
	ctx lowerFileContext,
	signature *types.Signature,
	name string,
	seen map[types.Type]bool,
) string {
	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	parts := []string{"kind: " + typeKind + ".Function"}
	if name != "" {
		parts = append(parts, "name: "+strconv.Quote(name))
	}
	parts = append(parts, "params: "+o.runtimeTypeAssertSignatureTypes(ctx, signature.Params(), seen))
	parts = append(parts, "results: "+o.runtimeTypeAssertSignatureTypes(ctx, signature.Results(), seen))
	if signature.Variadic() {
		parts = append(parts, "isVariadic: true")
	}
	runtimePackage := strings.TrimSuffix(typeKind, ".TypeKind")
	return "({ " + strings.Join(parts, ", ") + " } as " + runtimePackage + ".FunctionTypeInfo)"
}

func (o *LoweringOwner) runtimeSignatureTypes(tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	types := make([]string, 0, tuple.Len())
	for v := range tuple.Variables() {
		types = append(types, o.runtimeTypeInfoExprWithSeen(v.Type(), seen))
	}
	return "[" + strings.Join(types, ", ") + "]"
}

func (o *LoweringOwner) runtimeTypeAssertSignatureTypes(ctx lowerFileContext, tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	types := make([]string, 0, tuple.Len())
	for v := range tuple.Variables() {
		types = append(types, o.runtimeTypeAssertInfoExprWithSeen(ctx, v.Type(), seen))
	}
	return "[" + strings.Join(types, ", ") + "]"
}

func tsStructFieldName(name string, idx int) string {
	// A blank field gets a name of its own.
	if name == "_" {
		return "_blank" + strconv.Itoa(idx)
	}

	// A field is an own property of its struct object, and an own property
	// named __proto__ would set the object's prototype instead.
	if name == "__proto__" {
		return "_" + name
	}
	return safeIdentifier(name)
}

// shouldCloneStructValue reports whether a struct value expr must be copied
// where Go copies it. A composite literal is a new value, and so is the
// result of a call of a function or concrete method compiled from Go, since
// each return copies a stored struct value (see lowerNamedResultValue). The
// last read of a local that nothing reads afterwards moves its value (see
// collectMoves).
func (o *LoweringOwner) shouldCloneStructValue(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := ast.Unparen(expr).(type) {
	case *ast.CompositeLit:
		return false
	case *ast.CallExpr:
		return !o.isFreshStructCallResult(ctx, typed)
	default:
		return !movedLocalValue(ctx, expr)
	}
}

// isFreshStructCallResult reports whether call returns a struct value no other
// storage refers to: a call of a function or concrete method compiled from Go
// source. Conversions, function values, interface methods and hand-written
// override packages may return stored values.
func (o *LoweringOwner) isFreshStructCallResult(ctx lowerFileContext, call *ast.CallExpr) bool {
	// The call is of a declared function or method, not a conversion or builtin.
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	info := ctx.semPkg.source.TypesInfo
	if tv, ok := info.Types[call.Fun]; !ok || tv.IsType() || tv.IsBuiltin() {
		return false
	}
	fn := calledFunction(ctx.semPkg.source, ast.Unparen(call.Fun))
	if fn == nil || fn.Pkg() == nil {
		return false
	}

	// An interface method may return a stored value.
	signature, _ := fn.Type().(*types.Signature)
	if signature == nil {
		return false
	}
	if recv := signature.Recv(); recv != nil && types.IsInterface(recv.Type()) {
		return false
	}

	// A generic function returns a value of a type parameter as it is.
	if origin, _ := fn.Origin().Type().(*types.Signature); origin != nil {
		for result := range origin.Results().Variables() {
			if _, ok := types.Unalias(result.Type()).(*types.TypeParam); ok {
				return false
			}
		}
	}

	// A method expression passes its receiver along, so the result may be it.
	if selector, ok := ast.Unparen(call.Fun).(*ast.SelectorExpr); ok {
		if selection := info.Selections[selector]; selection != nil && selection.Kind() != types.MethodVal {
			return false
		}
	}

	// Hand-written override packages may return stored values.
	return !o.facts.HasPackage(fn.Pkg().Path())
}

func constIntExpr(ctx lowerFileContext, expr ast.Expr) (int, bool) {
	// Read the constant value the type checker recorded.
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	if !ok || tv.Value == nil {
		return 0, false
	}
	value, ok := constant.Int64Val(tv.Value)
	if !ok {
		return 0, false
	}
	return int(value), true
}

// foldByteConstant folds a compile-time constant byte element to its plain
// numeric TypeScript literal. The Go type checker has already validated the
// value is representable as uint8, so the folded literal needs no runtime
// $.uint(x, 8) truncation. Non-constant elements return ok=false so the caller
// keeps the runtime truncation wrapping.
func foldByteConstant(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]
	if !ok || tv.Value == nil {
		return "", false
	}
	value, ok := constant.Uint64Val(constant.ToInt(tv.Value))
	if !ok {
		return "", false
	}
	return strconv.FormatUint(value&0xff, 10), true
}

func (o *LoweringOwner) tsSignatureParamsFor(ctx lowerFileContext, signature *types.Signature, asyncCompatibleFunctionParams bool) string {
	if signature == nil || signature.Params() == nil || signature.Params().Len() == 0 {
		return ""
	}
	params := make([]string, 0, signature.Params().Len())
	for idx := range signature.Params().Len() {
		param := signature.Params().At(idx)
		params = append(params, safeParamName(param, idx)+": "+o.tsFuncParamTypeFor(ctx, param.Type(), asyncCompatibleFunctionParams))
	}
	return strings.Join(params, ", ")
}

func (o *LoweringOwner) tsSignatureResultFor(ctx lowerFileContext, signature *types.Signature) string {
	if signature == nil || signature.Results() == nil || signature.Results().Len() == 0 {
		return "void"
	}
	if signature.Results().Len() == 1 {
		return o.tsSignatureResultTypeFor(ctx, signature.Results().At(0).Type())
	}
	results := make([]string, 0, signature.Results().Len())
	for result := range signature.Results().Variables() {
		results = append(results, o.tsSignatureResultTypeFor(ctx, result.Type()))
	}
	return "[" + strings.Join(results, ", ") + "]"
}

func (o *LoweringOwner) tsSignatureResultTypeFor(ctx lowerFileContext, typ types.Type) string {
	if named, ok := types.Unalias(typ).(*types.Named); ok {
		if _, ok := types.Unalias(named.Underlying()).(*types.Signature); ok {
			return o.tsTypeFor(ctx, typ)
		}
	}
	if signature := signatureForType(typ); ctx.functionTypeDepth == 0 && signature != nil {
		return o.tsAsyncCompatibleFunctionResultTypeFor(ctx, signature)
	}
	return o.tsTypeFor(ctx, typ)
}

func funcSignatureNeedsAsyncFunctionParamCalls(signature *types.Signature) bool {
	if signature == nil || signature.Params() == nil {
		return false
	}
	for param := range signature.Params().Variables() {
		paramSignature := signatureForType(param.Type())
		if paramSignature != nil && paramSignature.Results() != nil && paramSignature.Results().Len() != 0 {
			return true
		}
	}
	return false
}

func funcLiteralNeedsAsyncFunctionParamCalls(signature *types.Signature) bool {
	if signature == nil || signature.Params() == nil {
		return false
	}
	if signature.Results() == nil || signature.Results().Len() == 0 {
		return false
	}
	return funcSignatureNeedsAsyncFunctionParamCalls(signature)
}

func unnamedSignatureForType(typ types.Type) *types.Signature {
	if typ == nil {
		return nil
	}
	if _, ok := types.Unalias(typ).(*types.Named); ok {
		return nil
	}
	signature, _ := types.Unalias(typ).Underlying().(*types.Signature)
	return signature
}

func asyncResultType(result string, async bool) string {
	if !async {
		return result
	}
	return tsPromiseType(result)
}

func asyncCompatibleResultType(result string) string {
	if result == "void" {
		return result
	}
	return result + " | " + tsPromiseType(result)
}

func asyncCompatibleMethodResultType(result string, async bool) string {
	if !async {
		return result
	}
	return asyncCompatibleResultType(result)
}

func tsPromiseType(result string) string {
	return "globalThis.Promise<" + result + ">"
}

func (o *LoweringOwner) tsVariableTypeFor(ctx lowerFileContext, typ types.Type, needsVarRef bool) string {
	valueType := o.tsTypeFor(ctx, typ)
	if needsVarRef {
		return "$.VarRef<" + valueType + ">"
	}
	return valueType
}

func (o *LoweringOwner) tsFuncParamTypeFor(ctx lowerFileContext, typ types.Type, asyncCompatible bool) string {
	if !asyncCompatible {
		return o.tsTypeFor(ctx, typ)
	}
	signature, _ := types.Unalias(typ).Underlying().(*types.Signature)
	if signature == nil {
		return o.tsTypeFor(ctx, typ)
	}
	signatureCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
	return "((" + o.tsSignatureParamsFor(signatureCtx, signature, false) + ") => " +
		asyncCompatibleResultType(o.tsSignatureResultFor(signatureCtx, signature)) + ") | null"
}

func (o *LoweringOwner) tsTypeAssertionTypeFor(ctx lowerFileContext, typ types.Type) string {
	if signature := signatureForType(typ); signature != nil {
		return o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
	}
	return o.tsTypeFor(ctx, typ)
}

func (o *LoweringOwner) tsAsyncCompatibleFunctionTypeFor(ctx lowerFileContext, signature *types.Signature) string {
	signatureCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
	return "((" + o.tsSignatureParamsFor(signatureCtx, signature, true) + ") => " +
		asyncCompatibleResultType(o.tsSignatureResultFor(signatureCtx, signature)) + ") | null"
}

func (o *LoweringOwner) tsAsyncCompatibleFunctionResultTypeFor(ctx lowerFileContext, signature *types.Signature) string {
	signatureCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
	return "((" + o.tsSignatureParamsFor(signatureCtx, signature, false) + ") => " +
		asyncCompatibleResultType(o.tsSignatureResultFor(signatureCtx, signature)) + ") | null"
}

func (o *LoweringOwner) tsTypeFor(ctx lowerFileContext, typ types.Type) string {
	// Handle nil and unaliased basic types without touching the per-file cache.
	if typ == nil {
		return "unknown"
	}
	if basic, ok := typ.(*types.Basic); ok {
		return tsBasicTypeFor(basic)
	}
	cacheable := ctx.lowerFileShared != nil && len(ctx.typeParams) == 0 && len(ctx.staticTypeParams) == 0 && ctx.functionTypeDepth == 0
	if cacheable {
		if cached, ok := ctx.tsTypes[typ]; ok {
			return cached
		}
	}
	result := o.tsTypeForUncached(ctx, typ)
	if cacheable {
		if ctx.tsTypes == nil {
			ctx.tsTypes = make(map[types.Type]string)
		}
		ctx.tsTypes[typ] = result
	}
	return result
}

func tsBasicTypeFor(typed *types.Basic) string {
	// Map basic Go kinds directly to their TypeScript equivalents.
	if typed.Kind() == types.UnsafePointer {
		return "any"
	}
	if typed.Kind() == types.UntypedNil {
		return "null"
	}
	if typed.Info()&types.IsComplex != 0 {
		return "$.Complex"
	}
	if typed.Info()&types.IsBoolean != 0 {
		return "boolean"
	}
	if typed.Info()&types.IsString != 0 {
		return "string"
	}
	if typed.Info()&types.IsNumeric != 0 {
		switch typed.Kind() {
		case types.Int64, types.Uint64:
			return "bigint"
		}
		return "number"
	}
	return "unknown"
}

func (o *LoweringOwner) tsTypeForUncached(ctx lowerFileContext, typ types.Type) string {
	// Resolve aliases and the builtin error interface before switching on underlying types.
	if alias, ok := typ.(*types.Alias); ok {
		return o.aliasTypeExpr(ctx, alias)
	}
	if isBuiltinErrorType(typ) {
		return "$.GoError"
	}
	if isUnsafePointerType(typ) {
		return "any"
	}
	if _, ok := types.Unalias(typ).(*types.TypeParam); ok {
		return "any"
	}
	if named, ok := types.Unalias(typ).(*types.Named); ok {
		if !o.canSpellNamedType(ctx, named) {
			return "any"
		}
		name := o.namedTypeExpr(ctx, named)
		if _, ok := named.Underlying().(*types.Interface); ok {
			return name + " | null"
		}
		if _, ok := types.Unalias(named.Underlying()).(*types.Signature); ok {
			return name + " | null"
		}
		return name
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		return tsBasicTypeFor(typed)
	case *types.Array:
		if isByteType(typed.Elem()) {
			return "Uint8Array"
		}
		if isTypeParamType(typed.Elem()) {
			// The type argument decides between a byte array and any other.
			return "any"
		}
		return tsArrayType(o.tsTypeFor(ctx, typed.Elem()))
	case *types.Slice:
		return "$.Slice<" + o.tsSliceElemTypeFor(ctx, typed.Elem()) + ">"
	case *types.Map:
		return tsNativeMapType(o.tsTypeFor(ctx, typed.Key()), o.tsTypeFor(ctx, typed.Elem())) + " | null"
	case *types.Chan:
		return "$.Channel<" + o.tsTypeFor(ctx, typed.Elem()) + "> | null"
	case *types.Struct:
		return o.tsAnonymousStructTypeFor(ctx, typed)
	case *types.Pointer:
		if isBuiltinErrorType(typed.Elem()) {
			return "$.VarRef<$.GoError> | null"
		}
		if _, ok := types.Unalias(typed.Elem()).(*types.TypeParam); ok {
			return "any"
		}
		if named := namedNonStructType(typed.Elem()); named != nil {
			if !o.canSpellNamedType(ctx, named) {
				return "any"
			}
			if _, ok := named.Underlying().(*types.Interface); ok {
				return "$.VarRef<" + o.tsTypeFor(ctx, typed.Elem()) + "> | null"
			}
			if _, ok := types.Unalias(named.Underlying()).(*types.Signature); ok {
				return "$.VarRef<" + o.tsTypeFor(ctx, typed.Elem()) + "> | null"
			}
			return "$.VarRef<" + o.namedTypeExpr(ctx, named) + "> | null"
		}
		if named := namedStructType(typed.Elem()); named != nil {
			if !o.canSpellNamedType(ctx, named) {
				return "any"
			}
			name := o.namedTypeExpr(ctx, named)
			return name + " | $.VarRef<" + name + "> | null"
		}
		return "$.VarRef<" + o.tsTypeFor(ctx, typed.Elem()) + "> | null"
	case *types.Interface:
		return "any"
	case *types.Signature:
		signatureCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
		return "((" + o.tsSignatureParamsFor(signatureCtx, typed, true) + ") => " +
			asyncCompatibleResultType(o.tsSignatureResultFor(signatureCtx, typed)) + ") | null"
	default:
		return "unknown"
	}
}

func (o *LoweringOwner) tsSliceElemTypeFor(ctx lowerFileContext, typ types.Type) string {
	if typeParam, ok := types.Unalias(typ).(*types.TypeParam); ok && staticTypeParamInScope(ctx, typeParam) {
		return safeIdentifier(typeParam.Obj().Name())
	}
	if pointer, ok := types.Unalias(typ).(*types.Pointer); ok {
		if typeParam, ok := types.Unalias(pointer.Elem()).(*types.TypeParam); ok && staticTypeParamInScope(ctx, typeParam) {
			name := safeIdentifier(typeParam.Obj().Name())
			return name + " | $.VarRef<" + name + "> | null"
		}
	}
	return o.tsTypeFor(ctx, typ)
}

func (o *LoweringOwner) tsNonNilTypeFor(ctx lowerFileContext, typ types.Type) string {
	if isBuiltinErrorType(typ) {
		return "Exclude<$.GoError, null>"
	}
	if named, ok := types.Unalias(typ).(*types.Named); ok {
		if _, ok := named.Underlying().(*types.Interface); ok {
			if !o.canSpellNamedType(ctx, named) {
				return "any"
			}
			return "Exclude<" + o.namedTypeExpr(ctx, named) + ", null>"
		}
	}
	return strings.TrimSuffix(o.tsTypeFor(ctx, typ), " | null")
}

// aliasTypeExpr spells a reference to a Go type alias by its declared name.
func (o *LoweringOwner) aliasTypeExpr(ctx lowerFileContext, alias *types.Alias) string {
	// An alias the file cannot name lowers to its right-hand side or any.
	if alias == nil || alias.Obj() == nil {
		return "unknown"
	}
	if !ctx.canReferenceObjectPackage(alias.Obj()) {
		return "any"
	}
	if alias.Obj().Pkg() == nil {
		return o.tsTypeFor(ctx, alias.Rhs())
	}

	// Qualify the escaped name by the package it is imported from.
	baseName := safeIdentifier(alias.Obj().Name())
	if localAlias := ctx.localAlias(alias.Obj()); localAlias != "" {
		baseName = localAlias + "." + baseName
	} else if importAlias := ctx.importPaths[alias.Obj().Pkg().Path()]; importAlias != "" {
		baseName = importAlias + "." + baseName
	}

	// Override packages can export an interface shape for a Go alias. Keep
	// its nil value in generated uses, just as for a named Go interface.
	if _, ok := types.Unalias(alias).Underlying().(*types.Interface); ok {
		return baseName + " | null"
	}
	return baseName
}

// crossPackageUnexportedNamedType reports whether named is an unexported type
// defined in a different package than ctx's file.
func crossPackageUnexportedNamedType(ctx lowerFileContext, named *types.Named) bool {
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil || ctx.semPkg == nil {
		return false
	}
	return named.Obj().Pkg().Path() != ctx.semPkg.pkgPath && !ast.IsExported(named.Obj().Name())
}

// canSpellNamedType reports whether named can be written by name in the
// generated TypeScript for ctx's file. It combines import visibility with the
// barrel-export rule: a generated package barrel re-exports every named type, so
// even an unexported type is spellable through it, but a hand-written override
// package barrel exports only the Go-exported API, so an unexported type from an
// override package stays unspellable and must lower to any.
func (o *LoweringOwner) canSpellNamedType(ctx lowerFileContext, named *types.Named) bool {
	if !ctx.canReferenceNamedType(named) {
		return false
	}
	if named == nil || named.Obj() == nil {
		return true
	}
	if !ast.IsExported(named.Obj().Name()) && o.typeUsesOverride(named) {
		return false
	}
	return true
}

func tsArrayType(elem string) string {
	if strings.Contains(elem, "|") {
		return "(" + elem + ")[]"
	}
	return elem + "[]"
}

func (o *LoweringOwner) tsAnonymousStructTypeFor(ctx lowerFileContext, structType *types.Struct) string {
	fields := make([]string, 0, structType.NumFields())
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		fields = append(fields, strconv.Quote(tsStructFieldName(field.Name(), idx))+": "+o.tsStructFieldTypeFor(ctx, field.Type()))
	}
	return "{" + strings.Join(fields, ", ") + "}"
}

func (o *LoweringOwner) tsStructFieldTypeFor(ctx lowerFileContext, typ types.Type) string {
	signature, _ := types.Unalias(typ).Underlying().(*types.Signature)
	if signature == nil {
		return o.tsTypeFor(ctx, typ)
	}
	return "((" + o.tsSignatureParamsFor(ctx, signature, true) + ") => " +
		asyncCompatibleResultType(o.tsSignatureResultFor(ctx, signature)) + ") | null"
}

func appendZeroNeedsStaticHint(typ types.Type) bool {
	if namedStructType(typ) != nil && isStructValueType(typ) {
		return false
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		return typed.Kind() == types.UnsafePointer || typed.Info()&types.IsComplex != 0
	case *types.Array:
		return appendZeroNeedsStaticHint(typed.Elem())
	default:
		return true
	}
}

func zeroValueExpr(typ types.Type) string {
	if typ == nil {
		return "undefined"
	}
	if named := namedStructType(typ); named != nil && isStructValueType(typ) {
		return "new " + safeIdentifier(named.Obj().Name()) + "()"
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		if typed.Kind() == types.UnsafePointer {
			return "null"
		}
		if typed.Info()&types.IsComplex != 0 {
			return "({ real: 0, imag: 0 })"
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
			return "new Uint8Array(" + strconv.FormatInt(typed.Len(), 10) + ")"
		}
		return zeroArrayExpr(typed.Len(), zeroValueExpr(typed.Elem()), "")
	case *types.Struct:
		return anonymousStructZeroValueExpr(typed, zeroValueExpr)
	default:
		return "null"
	}
}

// zeroArrayExpr returns an array of length zero values elem. A primitive or
// null fills the array, which is many times faster than a call for each
// element, and any other value is made for each element, as each is its own.
// elemType is the TypeScript type of a null elem, or "" if it is not known.
func zeroArrayExpr(length int64, elem string, elemType string) string {
	switch elem {
	case "0":
		elemType = "number"
	case "0n":
		elemType = "bigint"
	case "false":
		elemType = "boolean"
	case `""`:
		elemType = "string"
	}
	count := strconv.FormatInt(length, 10)
	if elemType != "" {
		return "new globalThis.Array<" + elemType + ">(" + count + ").fill(" + elem + ")"
	}
	return "globalThis.Array.from({ length: " + count + " }, () => " + arrowBodyExpr(elem) + ")"
}

func anonymousStructZeroValueExpr(structType *types.Struct, zero func(types.Type) string) string {
	fields := make([]string, 0, structType.NumFields())
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		fields = append(fields, strconv.Quote(tsStructFieldName(field.Name(), idx))+": "+zero(field.Type()))
	}
	return "{" + strings.Join(fields, ", ") + "}"
}

func arrowBodyExpr(expr string) string {
	if strings.HasPrefix(expr, "{") {
		return "(" + expr + ")"
	}
	return expr
}

func namedStructType(typ types.Type) *types.Named {
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil {
		return nil
	}
	if _, ok := named.Underlying().(*types.Struct); !ok {
		return nil
	}
	return named
}

func pointerToNamedStructType(typ types.Type) *types.Named {
	pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer)
	if !ok {
		return nil
	}
	return namedStructType(pointer.Elem())
}

func namedNonStructType(typ types.Type) *types.Named {
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil {
		return nil
	}
	if _, ok := named.Underlying().(*types.Struct); ok {
		return nil
	}
	return named
}

// localNamedType reports whether named is declared inside a function, where
// its Go type string can name other types too, so it has no registration.
func localNamedType(named *types.Named) bool {
	obj := named.Obj()
	return obj != nil && obj.Pkg() != nil && obj.Parent() != obj.Pkg().Scope()
}

func namedFunctionType(typ types.Type) *types.Named {
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil {
		return nil
	}
	if _, ok := named.Underlying().(*types.Signature); !ok {
		return nil
	}
	return named
}

func overrideNamedStringType(ctx lowerFileContext, owner *LoweringOwner, typ types.Type) bool {
	named, _ := types.Unalias(typ).(*types.Named)
	return named != nil && isStringType(named) && owner.typeUsesOverride(named)
}

func isBuiltinErrorType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil || named.Obj() == nil {
		return false
	}
	return named.Obj().Pkg() == nil && named.Obj().Name() == "error"
}

func receiverTypeParam(typ types.Type) *types.TypeParam {
	for {
		pointer, ok := typ.(*types.Pointer)
		if !ok {
			break
		}
		typ = pointer.Elem()
	}
	typeParam, _ := types.Unalias(typ).(*types.TypeParam)
	return typeParam
}

func genericReceiverTypeParams(typ types.Type) []*types.TypeParam {
	named := receiverNamedType(typ)
	if named == nil {
		return nil
	}
	params := named.TypeParams()
	if (params == nil || params.Len() == 0) && named.Origin() != nil {
		params = named.Origin().TypeParams()
	}

	if params == nil {
		return nil
	}
	result := make([]*types.TypeParam, 0, params.Len())
	for param := range params.TypeParams() {
		result = append(result, param)
	}
	return result
}

func (o *LoweringOwner) genericTypeArgsLiteral(entries []string) string {
	// The marker value is a GenericTypeDescriptor-shaped brand so the marker
	// property satisfies the GenericTypeArgs index signature now that the
	// marker key is a string constant (minifier-safe; a Symbol key threw
	// "Cannot convert a Symbol value to a string" when a minifier inlined the
	// descriptor's consumer and stringified the computed key).
	return "{[" + o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericTypeArgsMarker) +
		"]: " + o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericTypeArgsBrand) +
		", " + strings.Join(entries, ", ") + "}"
}

// genericReceiverTypeArgsExprForMethod returns the type arguments literal for
// calling method, declared on a generic receiver, as a member of the method
// set of methodSetType, or "" if the receiver is not generic.
func (o *LoweringOwner) genericReceiverTypeArgsExprForMethod(
	ctx lowerFileContext,
	method *types.Func,
	methodSetType types.Type,
	seen map[types.Type]bool,
) string {
	// Bind the declared receiver's type parameters, preferring the method set
	// type's arguments over the declared receiver's own.
	if method == nil || methodSetType == nil {
		return ""
	}
	signature, _ := method.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return ""
	}
	params := genericReceiverTypeParams(signature.Recv().Type())
	return o.receiverTypeArgsLiteral(ctx, params, seen, receiverNamedType(methodSetType), methodReceiverNamedType(method))
}

// receiverTypeArgsLiteral binds the receiver type parameters params to the
// type arguments of the first candidate with one argument per parameter. It
// returns "" if params is empty or no candidate matches.
func (o *LoweringOwner) receiverTypeArgsLiteral(
	ctx lowerFileContext,
	params []*types.TypeParam,
	seen map[types.Type]bool,
	candidates ...*types.Named,
) string {
	if len(params) == 0 {
		return ""
	}

	// Bind each parameter to the matching candidate's argument.
	for _, receiver := range candidates {
		if receiver == nil || receiver.TypeArgs().Len() != len(params) {
			continue
		}
		entries := make([]string, 0, len(params))
		static := true
		for idx, param := range params {
			if !typeIsHoistable(receiver.TypeArgs().At(idx)) {
				static = false
			}
			entries = append(entries, param.Obj().Name()+": "+o.genericTypeDescriptorExprWithSeen(ctx, receiver.TypeArgs().At(idx), seen))
		}
		if static {
			return o.hoistStatic(ctx, o.genericTypeArgsLiteral(entries))
		}
		return o.genericTypeArgsLiteral(entries)
	}
	return ""
}

// genericTypeArgsExprForNamed returns the generic type arguments literal of
// an instantiated named type, or "" if it is not generic.
func (o *LoweringOwner) genericTypeArgsExprForNamed(
	ctx lowerFileContext,
	named *types.Named,
	seen map[types.Type]bool,
) string {
	if named == nil {
		return ""
	}
	return o.receiverTypeArgsLiteral(ctx, genericReceiverTypeParams(named), seen, named)
}

// genericReceiverTypeArgsExpr returns the type arguments literal for the
// generic receiver of a selected method, or "" if the receiver is not generic.
func (o *LoweringOwner) genericReceiverTypeArgsExpr(ctx lowerFileContext, selection *types.Selection) string {
	if selection == nil || selection.Obj() == nil {
		return ""
	}
	declared := methodReceiverNamedType(selection.Obj())
	params := genericReceiverTypeParams(declared)
	return o.receiverTypeArgsLiteral(ctx, params, make(map[types.Type]bool), receiverNamedType(selection.Recv()), declared)
}

func (o *LoweringOwner) methodSelectionUsesOverridePackage(ctx lowerFileContext, selection *types.Selection) bool {
	// The method uses an override when no compiled package declares it and an
	// override package owns it.
	if selection == nil || selection.Obj() == nil {
		return false
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil || method.Pkg() == nil {
		return false
	}
	if ctx.model.hasCompiledFunction(method) {
		return false
	}
	return o.facts.HasPackage(method.Pkg().Path())
}

func signatureHasTypeParam(signature *types.Signature, target *types.TypeParam) bool {
	if signature == nil || target == nil {
		return false
	}
	typeParams := signature.TypeParams()
	if typeParams == nil {
		return false
	}
	for typeParam := range typeParams.TypeParams() {
		if typeParam == target || typeParam.Obj() == target.Obj() {
			return true
		}
	}
	return false
}

// basicTypeSet reports whether the type set of the given constraint is
// restricted to basic types, such as ~int32 | ~int64, so that a conversion
// to a type parameter with that constraint can change a value's representation.
func basicTypeSet(constraint types.Type) bool {
	var terms []types.Type
	if !collectTypeSetTerms(constraint, &terms) || len(terms) == 0 {
		return false
	}
	return !slices.ContainsFunc(terms, func(term types.Type) bool {
		_, basic := types.Unalias(term).Underlying().(*types.Basic)
		return !basic
	})
}

// genericNumericTypeParamName returns the name of the type parameter that typ
// is, when the parameter is in scope and the type set of its constraint holds
// a numeric type other than float64, the only one whose operators JavaScript
// has as they are. An operation on a value of such a parameter depends on the
// type argument at run time, so it lowers to a runtime operator helper.
func genericNumericTypeParamName(ctx lowerFileContext, typ types.Type) (string, bool) {
	if typ == nil {
		return "", false
	}
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok || !typeParamInScope(ctx, typeParam) {
		return "", false
	}
	var terms []types.Type
	if !collectTypeSetTerms(typeParam.Constraint(), &terms) {
		return "", false
	}
	for _, term := range terms {
		if basic, ok := types.Unalias(term).Underlying().(*types.Basic); ok &&
			basic.Info()&types.IsNumeric != 0 && basic.Kind() != types.Float64 {
			return typeParam.Obj().Name(), true
		}
	}
	return "", false
}

// isFloatTypeParam reports whether typ is a type parameter whose type set holds
// only float types, whose values are all JavaScript numbers.
func isFloatTypeParam(typ types.Type) bool {
	if typ == nil {
		return false
	}
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return false
	}
	var terms []types.Type
	collectTypeSetTerms(typeParam.Constraint(), &terms)
	return len(terms) != 0 && !slices.ContainsFunc(terms, func(term types.Type) bool {
		return !isFloatType(term)
	})
}

// isIntegerTypeParam reports whether typ is a type parameter whose type set
// holds an integer type, whose values may be numbers or bigints at run time.
func isIntegerTypeParam(ctx lowerFileContext, typ types.Type) bool {
	_, ok := genericNumericTypeParamName(ctx, typ)
	return ok
}

// genericConcreteBasicName returns the Go name of the basic numeric or string
// type that typ is, or "" for any other type, which a conversion of a value of
// a type parameter converts to at run time.
func genericConcreteBasicName(typ types.Type) string {
	if typ == nil {
		return ""
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok || basic.Info()&(types.IsNumeric|types.IsString) == 0 {
		return ""
	}
	return basicRuntimeName(basic)
}

func typeParamInScope(ctx lowerFileContext, target *types.TypeParam) bool {
	if target == nil {
		return false
	}
	if signatureHasTypeParam(ctx.signature, target) {
		return true
	}
	return ctx.typeParams[target.Obj().Name()]
}

func staticTypeParamInScope(ctx lowerFileContext, target *types.TypeParam) bool {
	if target == nil || !typeParamInScope(ctx, target) {
		return false
	}
	return ctx.staticTypeParams[target.Obj().Name()]
}

func signatureTypeParamNames(signature *types.Signature) []string {
	if signature == nil || signature.TypeParams() == nil {
		return nil
	}
	typeParams := signature.TypeParams()
	names := make([]string, 0, typeParams.Len())
	for typeParam := range typeParams.TypeParams() {
		if !signatureUsesTypeParamAsSliceElem(signature, typeParam) {
			continue
		}
		names = append(names, safeIdentifier(typeParam.Obj().Name()))
	}
	return names
}

func signatureUsesTypeParamAsSliceElem(signature *types.Signature, target *types.TypeParam) bool {
	if signature == nil || target == nil {
		return false
	}
	return tupleUsesTypeParamAsSliceElem(signature.Params(), target) ||
		tupleUsesTypeParamAsSliceElem(signature.Results(), target)
}

func tupleUsesTypeParamAsSliceElem(tuple *types.Tuple, target *types.TypeParam) bool {
	if tuple == nil {
		return false
	}
	for variable := range tuple.Variables() {
		if typeUsesTypeParamAsSliceElem(variable.Type(), target) {
			return true
		}
	}
	return false
}

func typeUsesTypeParamAsSliceElem(typ types.Type, target *types.TypeParam) bool {
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Slice:
		if typeParam, ok := types.Unalias(typed.Elem()).(*types.TypeParam); ok &&
			(typeParam == target || typeParam.Obj() == target.Obj()) {
			return true
		}
		return typeUsesTypeParamAsSliceElem(typed.Elem(), target)
	case *types.Array:
		return typeUsesTypeParamAsSliceElem(typed.Elem(), target)
	case *types.Pointer:
		return typeUsesTypeParamAsSliceElem(typed.Elem(), target)
	case *types.Map:
		return typeUsesTypeParamAsSliceElem(typed.Key(), target) ||
			typeUsesTypeParamAsSliceElem(typed.Elem(), target)
	case *types.Chan:
		return typeUsesTypeParamAsSliceElem(typed.Elem(), target)
	case *types.Signature:
		return tupleUsesTypeParamAsSliceElem(typed.Params(), target) ||
			tupleUsesTypeParamAsSliceElem(typed.Results(), target)
	default:
		return false
	}
}

func sameNamedTypeOrigin(a *types.Named, b *types.Named) bool {
	if a == nil || b == nil {
		return false
	}
	return a == b || a.Origin() == b.Origin()
}

func namedNonInterfaceNonStructType(named *types.Named) bool {
	if named == nil {
		return false
	}
	switch named.Underlying().(type) {
	case *types.Interface, *types.Struct:
		return false
	default:
		return true
	}
}

// isStructValueType reports whether typ is a named struct or a nonempty
// anonymous struct, which Go copies by value. An empty anonymous struct has no
// state to copy, so it stays a plain object.
// typeParamMayHoldValueType reports whether typ is a type parameter whose
// type set may include a struct or array type, which Go copies by value.
func typeParamMayHoldValueType(typ types.Type) bool {
	// Only a type parameter can stand for a type chosen by the caller.
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return false
	}

	// A method-set constraint admits any type, including a struct.
	iface, ok := typeParam.Constraint().Underlying().(*types.Interface)
	if !ok || iface.IsMethodSet() {
		return true
	}
	return typeSetMayHoldValueType(iface)
}

// typeParamHasString reports whether typ is a type parameter whose type set
// includes a string type, such as ~string | ~[]byte. Go indexes and slices
// its values as strings or byte slices, which have their own helpers.
func typeParamHasString(typ types.Type) bool {
	// Only a type parameter with type terms can hold a string or a slice.
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return false
	}

	// Inspect the constraint terms, including embedded interfaces.
	iface, ok := typeParam.Constraint().Underlying().(*types.Interface)
	if !ok {
		return false
	}
	return typeSetHasString(iface)
}

// typeSetHasString reports whether the type terms of iface include a string
// type, including those of the interfaces that it embeds.
func typeSetHasString(iface *types.Interface) bool {
	for i := range iface.NumEmbeddeds() {
		switch embedded := types.Unalias(iface.EmbeddedType(i)).(type) {
		case *types.Union:
			for j := range embedded.Len() {
				if isStringType(embedded.Term(j).Type()) {
					return true
				}
			}
		default:
			if inner, ok := embedded.Underlying().(*types.Interface); ok {
				if typeSetHasString(inner) {
					return true
				}
				continue
			}
			if isStringType(embedded) {
				return true
			}
		}
	}
	return false
}

// typeSetMayHoldValueType reports whether the type terms of iface may include
// a struct or array type.
func typeSetMayHoldValueType(iface *types.Interface) bool {
	for i := range iface.NumEmbeddeds() {
		switch embedded := types.Unalias(iface.EmbeddedType(i)).(type) {
		case *types.Union:
			for j := range embedded.Len() {
				switch embedded.Term(j).Type().Underlying().(type) {
				case *types.Struct, *types.Array, *types.Interface:
					return true
				}
			}
		default:
			if inner, ok := embedded.Underlying().(*types.Interface); ok {
				if typeSetMayHoldValueType(inner) {
					return true
				}
				continue
			}
			switch embedded.Underlying().(type) {
			case *types.Struct, *types.Array:
				return true
			}
		}
	}
	return false
}

// makeSliceElemNeedsZeroFactory reports whether make([]T, n) must build each
// element with a zero-value factory: T is a struct with fields, named or not,
// an array type or a complex type, whose zero value is an object, not null.
func makeSliceElemNeedsZeroFactory(elem types.Type) bool {
	// A type parameter has its own factory.
	if _, ok := types.Unalias(elem).(*types.TypeParam); ok {
		return false
	}

	// Struct values, arrays and complex numbers are objects.
	if isStructValueType(elem) || basicInfo(elem, types.IsComplex) {
		return true
	}
	_, isArray := types.Unalias(elem).Underlying().(*types.Array)
	return isArray
}

func isStructValueType(typ types.Type) bool {
	if isSharedValueType(typ) {
		return false
	}
	if namedStructType(typ) != nil {
		return true
	}
	structType, ok := types.Unalias(typ).(*types.Struct)
	return ok && structType.NumFields() != 0
}

func isStructComparableType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	if _, ok := types.Unalias(typ).Underlying().(*types.Struct); !ok {
		return false
	}
	return types.Comparable(typ)
}

func isPointerToStructType(typ types.Type) bool {
	pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer)
	if !ok {
		return false
	}
	return structUnderlyingType(pointer.Elem()) != nil
}

func derefPointerType(typ types.Type) types.Type {
	if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		return pointer.Elem()
	}
	return typ
}

func structUnderlyingType(typ types.Type) *types.Struct {
	typed, _ := types.Unalias(typ).Underlying().(*types.Struct)
	return typed
}

func pointerToArrayType(typ types.Type) *types.Array {
	if typ == nil {
		return nil
	}
	pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer)
	if !ok {
		return nil
	}
	array, _ := types.Unalias(pointer.Elem()).Underlying().(*types.Array)
	return array
}

func isMapType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := coreUnderlying(typ).(*types.Map)
	return ok
}

func indexElementType(typ types.Type) types.Type {
	if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		typ = pointer.Elem()
	}
	switch typed := coreUnderlying(typ).(type) {
	case *types.Slice:
		return typed.Elem()
	case *types.Array:
		return typed.Elem()
	default:
		return nil
	}
}

func goScriptElementByteSize(ctx lowerFileContext, typ types.Type) int64 {
	if typ == nil {
		return 1
	}
	if sizes := ctx.semPkg.source.TypesSizes; sizes != nil {
		if size := sizes.Sizeof(typ); size > 0 {
			return size
		}
	}
	if bits, ok := integerBits(typ); ok && bits > 0 {
		return int64((bits + 7) / 8)
	}
	if isFloatType(typ) {
		basic, _ := types.Unalias(typ).Underlying().(*types.Basic)
		if basic != nil && basic.Kind() == types.Float32 {
			return 4
		}
		return 8
	}
	return 1
}

func isChannelType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Chan)
	return ok
}

// basicKind reports whether typ's underlying type is a basic type of the given
// kind. It is nil-safe and returns false for a nil type.
func basicKind(typ types.Type, kind types.BasicKind) bool {
	if typ == nil {
		return false
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	return ok && basic.Kind() == kind
}

// basicInfo reports whether typ's underlying type is a basic type whose info
// flags include the given flag. It is nil-safe and returns false for a nil type.
func basicInfo(typ types.Type, flag types.BasicInfo) bool {
	if typ == nil {
		return false
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	return ok && basic.Info()&flag != 0
}

func isComplexType(typ types.Type) bool {
	return basicInfo(typ, types.IsComplex)
}

func isPointerType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Pointer)
	return ok
}

// isComparedPointerType reports whether == compares values of typ as
// pointers, by the storage they point to.
func isComparedPointerType(typ types.Type) bool {
	return isPointerType(typ) || isUnsafePointerType(typ)
}

func isUnsafePointerType(typ types.Type) bool {
	return basicKind(typ, types.UnsafePointer)
}

func isUintptrType(typ types.Type) bool {
	return basicKind(typ, types.Uintptr)
}

func channelDirectionString(dir types.ChanDir) string {
	switch dir {
	case types.SendOnly:
		return "send"
	case types.RecvOnly:
		return "receive"
	default:
		return "both"
	}
}

func isNilExpr(expr ast.Expr) bool {
	ident, ok := expr.(*ast.Ident)
	return ok && ident.Name == "nil"
}

func unwrapParenExpr(expr ast.Expr) ast.Expr {
	for {
		paren, ok := expr.(*ast.ParenExpr)
		if !ok {
			return expr
		}
		expr = paren.X
	}
}

func isStringType(typ types.Type) bool {
	return basicInfo(typ, types.IsString)
}

func isNumericType(typ types.Type) bool {
	return basicInfo(typ, types.IsNumeric)
}

func isIntegerType(typ types.Type) bool {
	return basicInfo(typ, types.IsInteger)
}

func isFloatType(typ types.Type) bool {
	return basicInfo(typ, types.IsFloat)
}

func isFloat32Type(typ types.Type) bool {
	return basicKind(typ, types.Float32)
}

func isComplex64Type(typ types.Type) bool {
	return basicKind(typ, types.Complex64)
}

func isFloatBinaryArithmeticOperator(tok token.Token) bool {
	switch tok {
	case token.ADD, token.SUB, token.MUL, token.QUO:
		return true
	default:
		return false
	}
}

// isNarrowIntegerArithmetic reports whether expr is a non-constant
// arithmetic expression, which can overflow its integer type.
func isNarrowIntegerArithmetic(ctx lowerFileContext, expr ast.Expr) bool {
	expr = ast.Unparen(expr)
	if tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]; !ok || tv.Value != nil {
		return false
	}
	switch e := expr.(type) {
	case *ast.BinaryExpr:
		switch e.Op {
		case token.ADD, token.SUB, token.MUL, token.SHL:
			return true
		}
	case *ast.UnaryExpr:
		// The complement ^x is wrapped where it is lowered.
		return e.Op == token.SUB
	}
	return false
}

func unsignedIntegerBits(typ types.Type) (int, bool) {
	if typ == nil {
		return 0, false
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok || basic.Info()&types.IsUnsigned == 0 {
		return 0, false
	}
	switch basic.Kind() {
	case types.Uint8:
		return 8, true
	case types.Uint16:
		return 16, true
	case types.Uint32:
		return 32, true
	default:
		return 64, true
	}
}

// integerConversionKeepsValue reports whether converting a value of the
// integer type source to the integer type target keeps every value, so that
// the conversion needs no wrapping: the target has at least the bits of a
// source of the same signedness, or more bits than an unsigned source. Both
// must be represented as numbers, not bigints.
func integerConversionKeepsValue(source types.Type, target types.Type) bool {
	// Only number-represented integer types qualify.
	if isBigIntBackedType(source) || isBigIntBackedType(target) {
		return false
	}

	// A signed source fits a signed target at least as wide.
	sourceBits, sourceSigned := signedIntegerBits(source)
	targetBits, targetSigned := signedIntegerBits(target)
	if sourceSigned && targetSigned {
		return sourceBits <= targetBits
	}

	// An unsigned source fits an unsigned target at least as wide, or a
	// signed target that is wider.
	sourceBits, sourceUnsigned := unsignedIntegerBits(source)
	if !sourceUnsigned {
		return false
	}
	if targetSigned {
		return sourceBits < targetBits
	}
	targetBits, targetUnsigned := unsignedIntegerBits(target)
	return targetUnsigned && sourceBits <= targetBits
}

func signedIntegerBits(typ types.Type) (int, bool) {
	if typ == nil {
		return 0, false
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok || basic.Info()&types.IsInteger == 0 || basic.Info()&types.IsUnsigned != 0 {
		return 0, false
	}
	switch basic.Kind() {
	case types.Int8:
		return 8, true
	case types.Int16:
		return 16, true
	case types.Int32:
		return 32, true
	default:
		return 64, true
	}
}

func integerBits(typ types.Type) (int, bool) {
	if bits, ok := unsignedIntegerBits(typ); ok {
		return bits, true
	}
	return signedIntegerBits(typ)
}

func isWideIntegerType(typ types.Type) bool {
	bits, ok := integerBits(typ)
	return ok && bits > 32
}

func isFixedWideIntegerType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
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

// sameIntegerRepresentation reports whether target and source are integer
// types of the same kind, whose values need no conversion between them.
func sameIntegerRepresentation(target types.Type, source types.Type) bool {
	// An unknown type has no representation to share.
	if target == nil || source == nil {
		return false
	}

	// Both types are integers of one kind.
	targetBasic, ok := types.Unalias(target).Underlying().(*types.Basic)
	if !ok || targetBasic.Info()&types.IsInteger == 0 || targetBasic.Info()&types.IsUntyped != 0 {
		return false
	}
	sourceBasic, ok := types.Unalias(source).Underlying().(*types.Basic)
	return ok && sourceBasic.Kind() == targetBasic.Kind()
}

// isNormalizedIntegerExpr reports whether expr reads an integer value that is
// already wrapped to the width of its type: a stored value or the result of a
// call or conversion, which each assignment, return and conversion wraps, but
// not the result of arithmetic, which may be wrapped by the conversion at its
// use.
func isNormalizedIntegerExpr(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := ast.Unparen(expr).(type) {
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
		// An element of an array that a converted pointer reinterprets may
		// hold another type's value.
		_, conversion := ast.Unparen(typed.X).(*ast.CallExpr)
		return !conversion
	case *ast.StarExpr:
		_, conversion := ast.Unparen(typed.X).(*ast.CallExpr)
		return !conversion
	case *ast.CallExpr:
		// A conversion to an integer type wraps its value too.
		return true
	}
	return false
}

// isBigIntBackedType reports whether typ lowers to a TypeScript bigint. Only the
// fixed 64-bit Go integer types int64 and uint64 are represented as bigint to
// preserve full-width precision and Go overflow semantics. The platform-width
// uint and uintptr, plain int, and the narrower fixed-width integers stay number
// so they remain usable as array indices; uint/uintptr arithmetic still routes
// through the int64/uint64 runtime helpers and the result flows through
// coerceWideHelperResult, which keeps values above 2^53 as a runtime bigint to
// preserve full 64-bit width, matching design/SPEC_DIFFERENCES.md which maps
// int64/uint64 to bigint and uint/uintptr to the number representation.
func isBigIntBackedType(typ types.Type) bool {
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok {
		return false
	}
	switch basic.Kind() {
	case types.Int64, types.Uint64:
		return true
	default:
		return false
	}
}

func isFixedSignedWideIntegerType(typ types.Type) bool {
	return basicKind(typ, types.Int64)
}

func isRuntimeWideIntegerType(typ types.Type) bool {
	if isFixedWideIntegerType(typ) {
		return true
	}
	bits, ok := unsignedIntegerBits(typ)
	return ok && bits > 32
}

func isRuneSliceType(typ types.Type) bool {
	slice, ok := types.Unalias(typ).Underlying().(*types.Slice)
	return ok && isRuneType(slice.Elem())
}

func isByteSliceType(typ types.Type) bool {
	slice, ok := types.Unalias(typ).Underlying().(*types.Slice)
	return ok && isByteType(slice.Elem())
}

func isRuneType(typ types.Type) bool {
	return basicKind(typ, types.Int32)
}

func isByteType(typ types.Type) bool {
	return basicKind(typ, types.Uint8)
}

func sliceTypeHint(typ types.Type) string {
	if _, hint := typedSliceArray(typ); hint != "" {
		return hint
	}
	switch {
	case isStringType(typ):
		return "string"
	case isBigIntBackedType(typ):
		return "bigint"
	case isIntegerType(typ):
		return "number"
	case isBoolType(typ):
		return "boolean"
	default:
		return ""
	}
}

// typedSliceArray returns the JavaScript typed array that holds the slices of
// elements of type typ and the runtime hint that names it, or two empty
// strings for elements held in plain arrays. Fixed-size numeric elements up to
// 32 bits and float64 have typed arrays, whose stores wrap and round as Go
// does. int, uint and uintptr hold 53-bit numbers and the 64-bit integers
// bigints, which no typed array represents.
func typedSliceArray(typ types.Type) (array, hint string) {
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok {
		return "", ""
	}
	switch basic.Kind() {
	case types.Uint8:
		return "Uint8Array", "byte"
	case types.Int8:
		return "Int8Array", "int8"
	case types.Int16:
		return "Int16Array", "int16"
	case types.Uint16:
		return "Uint16Array", "uint16"
	case types.Int32:
		return "Int32Array", "int32"
	case types.Uint32:
		return "Uint32Array", "uint32"
	case types.Float32:
		return "Float32Array", "float32"
	case types.Float64:
		return "Float64Array", "float64"
	default:
		return "", ""
	}
}

func typeFromExpr(ctx lowerFileContext, expr ast.Expr) types.Type {
	if expr == nil || ctx.semPkg == nil || ctx.semPkg.source == nil || ctx.semPkg.source.TypesInfo == nil {
		return nil
	}
	if tv, ok := ctx.semPkg.source.TypesInfo.Types[expr]; ok && tv.IsType() {
		return tv.Type
	}
	return nil
}

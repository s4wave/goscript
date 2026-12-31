package compiler

import (
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"strconv"
	"strings"
)

func (o *LoweringOwner) lowerConversionExpr(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	targetType types.Type,
) (string, []Diagnostic) {
	// A conversion lowers its single operand.
	if len(expr.Args) != 1 {
		return "undefined", []Diagnostic{ctx.unsupportedAt(expr, "call", ctx.semPkg.pkgPath, "unsupported conversion arity")}
	}
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0])
	lowerOperand := o.lowerExpr
	if isUnsafePointerType(sourceType) {
		lowerOperand = o.lowerUnsafePointerOperand
	}
	value, diagnostics := lowerOperand(ctx, expr.Args[0])

	// Arithmetic on an integer type narrower than 64 bits is computed on
	// JavaScript numbers without wrapping, so the result wraps to its own
	// width before it is converted, as uint16(a+b) does in Go.
	if isNumericType(targetType) && isNarrowIntegerArithmetic(ctx, expr.Args[0]) {
		if bits, ok := unsignedIntegerBits(sourceType); ok && bits < 64 {
			value = o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) + "(" + value + ", " + strconv.Itoa(bits) + ")"
		} else if bits, ok := signedIntegerBits(sourceType); ok && bits < 64 {
			value = o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) + "(" + value + ", " + strconv.Itoa(bits) + ")"
		}
	}

	// A conversion that keeps the JavaScript value returns its operand
	// unchanged, so a binary operand must stay grouped where the conversion
	// is itself an operand, as in float64(n) / float64(a*b).
	grouped := value
	if _, ok := ast.Unparen(expr.Args[0]).(*ast.BinaryExpr); ok {
		grouped = "(" + value + ")"
	}

	// Unsafe pointer conversions keep pointer identity or resolve addresses.
	if isNumericType(targetType) && isUnsafePointerType(sourceType) {
		if value, addressDiagnostics, ok := o.lowerUnsafePointerIntegerExpr(ctx, expr.Args[0]); ok {
			return value, append(diagnostics, addressDiagnostics...)
		}
		if isUintptrType(targetType) {
			if value, addressDiagnostics, ok := o.lowerNumericPointerByteAddress(ctx, expr.Args[0]); ok {
				return value, append(diagnostics, addressDiagnostics...)
			}
			value, addressDiagnostics := o.lowerUnsafeAddress(ctx, expr.Args[0])
			return value, append(diagnostics, addressDiagnostics...)
		}
	}
	if helper, addressDiagnostics, ok := o.lowerReflectHeaderPointerConversion(ctx, targetType, expr.Args[0]); ok {
		return helper, append(diagnostics, addressDiagnostics...)
	}
	if helper, ok := o.lowerUnsafeByteView(ctx, targetType, expr.Args[0], value); ok {
		return helper, diagnostics
	}
	if helper, addressDiagnostics, ok := o.lowerUnsafeArrayPointerConversion(ctx, targetType, expr.Args[0]); ok {
		return helper, append(diagnostics, addressDiagnostics...)
	}
	if isUnsafePointerType(targetType) {
		converted, conversionDiagnostics := o.lowerUnsafePointerConversion(ctx, expr.Args[0], value)
		return converted, append(diagnostics, conversionDiagnostics...)
	}
	if isNilExpr(expr.Args[0]) && isPointerType(targetType) {
		return "null", diagnostics
	}

	// Type parameter and interface targets convert by their runtime type.
	if typeParam, ok := types.Unalias(targetType).(*types.TypeParam); ok &&
		typeParamInScope(ctx, typeParam) && !types.Identical(targetType, sourceType) &&
		basicTypeSet(typeParam.Constraint()) {
		// The type argument determines the representation of a numeric value,
		// such as a bigint for int64, so the conversion happens at runtime.
		// A constant beyond the safe integers of JavaScript keeps its exact
		// value, which the conversion of the type argument then rounds to its
		// own width.
		if exact := genericIntegerConstantLiteral(ctx, expr.Args[0]); exact != "" {
			value = exact
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericConvert) +
			"<" + o.tsSliceElemTypeFor(ctx, targetType) + ">(__typeArgs, " +
			strconv.Quote(typeParam.Obj().Name()) + ", " + value + ")", diagnostics
	}
	if isInterfaceType(targetType) {
		return o.lowerValueForTarget(ctx, expr.Args[0], targetType, value), diagnostics
	}

	// A value of an integer type parameter converts to a concrete basic type
	// by the representation and width of its type argument, and to a string as
	// the encoding of the low 32 bits of its value as a rune.
	if converted, ok := o.genericConvertFromExpr(ctx, sourceType, targetType, value); ok {
		return converted, diagnostics
	}

	// String, rune slice and byte slice conversions copy through runtime helpers.
	if isStringType(targetType) {
		switch {
		case isRuneSliceType(sourceType):
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperRunesToString) + "(" + value + ")", diagnostics
		case isByteSliceType(sourceType):
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperBytesToString) + "(" + value + ")", diagnostics
		case overrideNamedStringType(ctx, o, sourceType):
			return "globalThis.String(" + value + ")", diagnostics
		case isStringType(sourceType):
			return grouped, diagnostics
		case isNumericType(sourceType):
			// An invalid rune converts to U+FFFD, where String.fromCodePoint throws
			// or keeps a surrogate.
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperRuneToString) + "(" + value + ")", diagnostics
		default:
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericBytesOrStringToString) + "(" + value + ")", diagnostics
		}
	}
	if isRuneSliceType(targetType) && isStringType(sourceType) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToRunes) + "(" + value + ")", diagnostics
	}
	if isByteSliceType(targetType) && isStringType(sourceType) {
		if literal, ok := lowerConstantStringByteSlice(ctx, expr.Args[0]); ok {
			return literal, diagnostics
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToBytes) + "(" + value + ")", diagnostics
	}

	// Slice to array and array pointer conversions copy or alias the elements.
	if array := pointerToArrayType(targetType); array != nil {
		if slice, ok := coreUnderlying(sourceType).(*types.Slice); ok && types.Identical(array.Elem(), slice.Elem()) {
			result := o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceToArrayPointer) +
				"<" + o.tsTypeFor(ctx, array.Elem()) + ">(" +
				value + ", " + strconv.FormatInt(array.Len(), 10)
			if isByteType(array.Elem()) {
				result += `, "byte"`
			}
			result += ")"
			if isByteType(array.Elem()) {
				result = "(" + result + " as " + o.tsTypeFor(ctx, targetType) + ")"
			}
			return result, diagnostics
		}
	}
	if array, ok := types.Unalias(targetType).Underlying().(*types.Array); ok {
		if slice, ok := coreUnderlying(sourceType).(*types.Slice); ok && types.Identical(array.Elem(), slice.Elem()) {
			result := o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceToArray) +
				"<" + o.tsTypeFor(ctx, array.Elem()) + ">(" +
				value + ", " + strconv.FormatInt(array.Len(), 10)
			if isByteType(array.Elem()) {
				result += `, "byte"`
			}
			result += ")"
			if isByteType(array.Elem()) {
				result = "(" + result + " as " + o.tsTypeFor(ctx, targetType) + ")"
			}
			return result, diagnostics
		}
	}

	// Struct conversions between identical layouts keep or copy the value.
	if target := pointerToNamedStructType(targetType); target != nil {
		source := pointerToNamedStructType(sourceType)
		if source != nil && !types.Identical(target, source) &&
			types.IdenticalIgnoreTags(target.Underlying(), source.Underlying()) {
			args := value + ", " + namedValueExpr(ctx, target)
			if (o.opaqueStructBase(ctx, source) != nil) != (o.opaqueStructBase(ctx, target) != nil) {
				args += ", " + strconv.Quote(opaqueStructField)
			}
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerCast) +
				"<" + o.tsTypeFor(ctx, targetType) + ">(" + args + ")", diagnostics
		}
	}
	if target, source := namedStructType(targetType), namedStructType(sourceType); target != nil && source != nil && !types.Identical(target, source) {
		// A defined type has its own method set. Copy the override's value,
		// rather than pretending the source's clone has the target's methods.
		to, from := o.opaqueStructBase(ctx, target), o.opaqueStructBase(ctx, source)
		if from != nil {
			value = "(" + value + ")." + opaqueStructField
		}
		if to != nil {
			copy := o.runtimeOwner.QualifiedHelper(RuntimeHelperCloneStructValue) + "(" + value + ")"
			return o.lowerPositionalStructExpr(ctx, target, true, []string{copy}), diagnostics
		}
	}
	if conversion, ok := o.lowerNamedStructConversion(ctx, expr.Args[0], targetType, sourceType, value); ok {
		return renderNamedStructConversion(conversion), diagnostics
	}

	// Complex targets and numeric literals keep their constant form.
	if isComplex64Type(targetType) {
		if isComplexType(sourceType) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + value + ")", diagnostics
		}
		if isIntegerType(sourceType) || isFloatType(sourceType) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + value + ", 0)", diagnostics
		}
	}
	if isComplexType(targetType) && (isIntegerType(sourceType) || isFloatType(sourceType)) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex) + "(" + value + ", 0)", diagnostics
	}
	if isComplexType(targetType) && isComplexType(sourceType) {
		if constantValue, ok := o.lowerNumericConstantExprForTarget(ctx, expr.Args[0], targetType); ok {
			return constantValue, diagnostics
		}
		return grouped, diagnostics
	}
	if isNumericType(targetType) {
		if constantValue, ok := o.lowerNumericConstantExprForTarget(ctx, expr.Args[0], targetType); ok {
			return constantValue, diagnostics
		}
		// A small integer literal converted to a named number-represented type
		// (e.g. MyInt(5)) is just its already-lowered literal: the value fits a
		// JS number, so a $.int/$.uint width helper would add noise. Builtin int
		// conversions still widen below so their literal type does not narrow,
		// and named-const references keep flowing through as their symbol.
		if o.numericConversionKeepsLiteral(ctx, expr.Args[0], targetType) {
			return grouped, diagnostics
		}
	}

	// Named function and non-numeric named types wrap or keep the value.
	if named := namedFunctionType(targetType); named != nil {
		typeName := runtimeNamedTypeName(named)
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperNamedFunction) +
			"(" + value + ", " + strconv.Quote(typeName) + ", " +
			o.functionValueTypeInfo(ctx, named, typeName) + ")", diagnostics
	}
	if named := namedNonStructType(targetType); named != nil && !isNumericType(named) {
		if _, ok := named.Underlying().(*types.Slice); ok {
			return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")", diagnostics
		}
		return grouped, diagnostics
	}

	// An integer converted to an integer type that holds all its values,
	// such as int(r) of a rune, keeps its value.
	if integerConversionKeepsValue(sourceType, targetType) {
		return grouped, diagnostics
	}

	// A 64-bit integer converted to a narrower integer, as uint32(f.Int64()),
	// keeps the low bits of its bigint.
	if isBigIntBackedType(sourceType) {
		if bits, ok := unsignedIntegerBits(targetType); ok && bits < 64 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUintFromWide) +
				"(" + value + ", " + strconv.Itoa(bits) + ")", diagnostics
		}
		if bits, ok := signedIntegerBits(targetType); ok && bits < 64 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperIntFromWide) +
				"(" + value + ", " + strconv.Itoa(bits) + ")", diagnostics
		}
	}

	// Numeric conversions round to the target representation.
	if isNumericType(targetType) {
		if isFloatType(targetType) {
			converted := grouped
			if isBigIntBackedType(sourceType) {
				converted = wideToNumber(o.runtimeOwner, sourceType, value)
			}
			// A float32 value is already rounded.
			if isFloat32Type(targetType) && !isFloat32Type(sourceType) {
				converted = "globalThis.Math.fround(" + converted + ")"
			}
			return converted, diagnostics
		}
		if isBigIntBackedType(targetType) {
			// A bigint of the same signedness, as int64(f) of a named int64
			// type, already has the value.
			_, targetUnsigned := unsignedIntegerBits(targetType)
			_, sourceUnsigned := unsignedIntegerBits(sourceType)
			if isBigIntBackedType(sourceType) && targetUnsigned == sourceUnsigned {
				return grouped, diagnostics
			}

			// Other values are converted to the 64 bits of the target.
			helper := RuntimeHelperInt64
			if targetUnsigned {
				helper = RuntimeHelperUint64
			}
			return o.runtimeOwner.QualifiedHelper(helper) + "(" + value + ")", diagnostics
		}
		if bits, ok := unsignedIntegerBits(targetType); ok {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) +
				"(" + value + ", " + strconv.Itoa(bits) + ")", diagnostics
		}
		if bits, ok := signedIntegerBits(targetType); ok && bits < 64 {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) +
				"(" + value + ", " + strconv.Itoa(bits) + ")", diagnostics
		}

		// An int of a 64-bit integer is the number of its signed 64 bits, as
		// int(x) of a uint64 is negative from 1<<63.
		if isBigIntBackedType(sourceType) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt64ToNumber) + "(" + value + ")", diagnostics
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperInt) + "(" + value + ")", diagnostics
	}

	// The unsafe functions that return pointers, such as unsafe.Add, return
	// unknown values, which keep their values as pointers of the target type.
	call, isCall := ast.Unparen(expr.Args[0]).(*ast.CallExpr)
	if isCall && !ctx.semPkg.source.TypesInfo.Types[call.Fun].IsType() &&
		isUnsafePointerType(sourceType) && isPointerType(targetType) {
		return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")", diagnostics
	}
	return grouped, diagnostics
}

// coerceWideHelperResult coerces a bigint result from the int64*/uint64* runtime
// family back to resultType's representation. int64/uint64 results stay bigint.
// Unsigned number-typed wide results (uint, uintptr) flow through $.uint(_, 64),
// which keeps values above 2^53 as a runtime bigint so full 64-bit width
// survives; a precision-losing Number() wrap would truncate values like
// ^uint(0). Signed platform int converts to the nearest number through the
// words of its 64 bits (accepted precision loss above 2^53, matching Model A's
// int->number mapping): $.uint on a signed value would reinterpret its sign bit
// as magnitude.
func coerceWideHelperResult(runtimeOwner *RuntimeContractOwner, resultType types.Type, call string) string {
	if isBigIntBackedType(resultType) {
		return call
	}
	if _, ok := unsignedIntegerBits(resultType); ok {
		return runtimeOwner.QualifiedHelper(RuntimeHelperUint) + "(" + call + ", 64)"
	}
	return runtimeOwner.QualifiedHelper(RuntimeHelperInt64ToNumber) + "(" + call + ")"
}

// wideToNumber converts a value of the bigint-backed type typ to the nearest
// number, through the words of its 64 bits, which V8 compiles to machine
// operations where it does not compile Number of a bigint.
func wideToNumber(runtimeOwner *RuntimeContractOwner, typ types.Type, value string) string {
	// The words are read as signed or unsigned as the type is.
	helper := RuntimeHelperInt64ToNumber
	if _, unsigned := unsignedIntegerBits(typ); unsigned {
		helper = RuntimeHelperUint64ToNumber
	}
	return runtimeOwner.QualifiedHelper(helper) + "(" + value + ")"
}

func (o *LoweringOwner) lowerWideIntegerBinaryExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	// Only operations with a wide result or left operand use the helpers.
	resultType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	resultWide := isRuntimeWideIntegerType(resultType)
	leftWide := isRuntimeWideIntegerType(ctx.semPkg.source.TypesInfo.TypeOf(expr.X))
	if !resultWide && !leftWide {
		return "", false
	}

	// The signedness picks the helper family, and constant operands are
	// bigint literals, or numbers for uint and uintptr when they fit.
	signed := isFixedSignedWideIntegerType(resultType) ||
		isFixedSignedWideIntegerType(ctx.semPkg.source.TypesInfo.TypeOf(expr.X))
	numberConstants := isWideUintType(resultType)
	left = lowerWideIntegerOperand(ctx, expr.X, left, numberConstants)
	right = lowerWideIntegerOperand(ctx, expr.Y, right, numberConstants)

	// Wide helpers coerce both operands before using JS bigint operators. Even
	// int64/uint64 results route through them because overrides and generated
	// fields can present number-typed operands for Go wide-integer expressions.
	wrap := func(call string) string {
		return coerceWideHelperResult(o.runtimeOwner, resultType, call)
	}
	helperCall := func(helper RuntimeHelper) string {
		return wideIntegerHelperCall(o.runtimeOwner, resultType, helper, left, right)
	}

	// Each operator has its helper, with simpler forms for some operands.
	switch expr.Op {
	case token.SHL, token.SHR:
		return o.lowerWideShiftExpr(ctx, expr, signed, left, right, wrap), true
	case token.MUL:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Mul, RuntimeHelperInt64Mul)), true
	case token.QUO:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Div, RuntimeHelperInt64Div)), true
	case token.REM:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Mod, RuntimeHelperInt64Mod)), true
	case token.ADD:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Add, RuntimeHelperInt64Add)), true
	case token.SUB:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Sub, RuntimeHelperInt64Sub)), true
	case token.AND:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64And, RuntimeHelperInt64And)), true
	case token.AND_NOT:
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64AndNot, RuntimeHelperInt64AndNot)), true
	case token.XOR:
		if isZeroIntegerExpr(ctx, expr.Y) {
			return left, true
		}
		if isZeroIntegerExpr(ctx, expr.X) {
			return right, true
		}
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Xor, RuntimeHelperInt64Xor)), true
	case token.OR:
		shift, ok := wideLeftShiftExpr(ctx, expr.X)
		if ok && !signed {
			if bits, ok := lowIntegerBits(ctx, expr.Y); ok && bits <= shift {
				return helperCall(RuntimeHelperUint64Add), true
			}
		}
		return helperCall(wideIntegerHelper(signed, RuntimeHelperUint64Or, RuntimeHelperInt64Or)), true
	default:
		return "", false
	}
}

// lowerWideShiftExpr lowers a shift of a wide integer, whose result wrap
// converts to the representation of the result type.
func (o *LoweringOwner) lowerWideShiftExpr(ctx lowerFileContext, expr *ast.BinaryExpr, signed bool, left string, right string, wrap func(string) string) string {
	// The helper is picked by the operator and the signedness.
	helper := RuntimeHelperUint64Shr
	if expr.Op == token.SHL {
		helper = RuntimeHelperUint64Shl
	}
	if signed {
		helper = RuntimeHelperInt64Shr
		if expr.Op == token.SHL {
			helper = RuntimeHelperInt64Shl
		}
	}

	// A constant count is a number, which the helpers take as a shared
	// bigint count or power of two from a table.
	amount, constantAmount := constantShiftAmount(ctx, expr.Y)
	if constantAmount {
		right = strconv.Itoa(amount)
	}

	// One shifted left by a variable count, as a bit flag mask 1<<f, is a
	// single bit, which the runtime takes from a table of bigints.
	if !constantAmount && expr.Op == token.SHL && isOneIntegerExpr(ctx, expr.X) {
		bit := wideIntegerHelper(signed, RuntimeHelperUint64Bit, RuntimeHelperInt64Bit)
		return wrap(o.runtimeOwner.QualifiedHelper(bit) + "(" + right + ")")
	}

	// Other shifts call the helper.
	return wideIntegerHelperCall(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(expr), helper, left, right)
}

// lowerWideIntegerOperand returns a constant operand of a wide integer
// operation as a bigint literal, or as a number literal when numbers is set
// and it fits in one, or fallback for other operands.
func lowerWideIntegerOperand(ctx lowerFileContext, expr ast.Expr, fallback string, numbers bool) string {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	if value == nil || value.Kind() != constant.Int {
		return fallback
	}
	if exact, ok := constant.Uint64Val(value); numbers && ok && exact <= maxSafeInteger {
		return value.ExactString()
	}
	return value.ExactString() + "n"
}

// maxSafeInteger is the largest integer that every smaller integer and it
// are exact numbers in JavaScript, 2^53 - 1.
const maxSafeInteger = 1<<53 - 1

// isWideUintType reports whether typ is uint or uintptr: 64 bits wide, and a
// number up to 2^53 - 1 and a bigint above at run time (see uint).
func isWideUintType(typ types.Type) bool {
	bits, ok := unsignedIntegerBits(typ)
	return ok && bits == 64 && !isBigIntBackedType(typ)
}

// wideUintHelpers are the helpers of the operations of uint and uintptr, by
// the uint64 helpers of the operations.
var wideUintHelpers = map[RuntimeHelper]RuntimeHelper{
	RuntimeHelperUint64Add:    RuntimeHelperWideUintAdd,
	RuntimeHelperUint64Sub:    RuntimeHelperWideUintSub,
	RuntimeHelperUint64Mul:    RuntimeHelperWideUintMul,
	RuntimeHelperUint64Div:    RuntimeHelperWideUintDiv,
	RuntimeHelperUint64Mod:    RuntimeHelperWideUintMod,
	RuntimeHelperUint64And:    RuntimeHelperWideUintAnd,
	RuntimeHelperUint64AndNot: RuntimeHelperWideUintAndNot,
	RuntimeHelperUint64Or:     RuntimeHelperWideUintOr,
	RuntimeHelperUint64Xor:    RuntimeHelperWideUintXor,
	RuntimeHelperUint64Shl:    RuntimeHelperWideUintShl,
	RuntimeHelperUint64Shr:    RuntimeHelperWideUintShr,
}

// wideIntegerHelperCall calls helper, an int64 or uint64 helper, with left
// and right, converting its result to resultType. A uint or uintptr result
// calls the wideUint helper of the operation instead, which computes numbers
// as numbers rather than converting them to bigints and back.
func wideIntegerHelperCall(runtimeOwner *RuntimeContractOwner, resultType types.Type, helper RuntimeHelper, left string, right string) string {
	if wide, ok := wideUintHelpers[helper]; ok && isWideUintType(resultType) {
		return runtimeOwner.QualifiedHelper(wide) + "(" + left + ", " + right + ")"
	}
	return coerceWideHelperResult(runtimeOwner, resultType, runtimeOwner.QualifiedHelper(helper)+"("+left+", "+right+")")
}

func wideIntegerHelper(signed bool, unsigned RuntimeHelper, signedHelper RuntimeHelper) RuntimeHelper {
	if signed {
		return signedHelper
	}
	return unsigned
}

func constantShiftAmount(ctx lowerFileContext, expr ast.Expr) (int, bool) {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	if value == nil {
		return 0, false
	}
	amount, ok := constant.Int64Val(value)
	if !ok || amount < 0 || amount > int64(strconv.IntSize) {
		return 0, false
	}
	return int(amount), true
}

func wideLeftShiftExpr(ctx lowerFileContext, expr ast.Expr) (int, bool) {
	binary, ok := unwrapParenExpr(expr).(*ast.BinaryExpr)
	if !ok || binary.Op != token.SHL || !isWideIntegerType(ctx.semPkg.source.TypesInfo.TypeOf(binary.X)) {
		return 0, false
	}
	amount, ok := constantShiftAmount(ctx, binary.Y)
	if !ok || amount < 32 {
		return 0, false
	}
	return amount, true
}

func lowIntegerBits(ctx lowerFileContext, expr ast.Expr) (int, bool) {
	if call, ok := unwrapParenExpr(expr).(*ast.CallExpr); ok && len(call.Args) == 1 {
		if bits, ok := integerBits(ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])); ok {
			return bits, true
		}
	}
	return integerBits(ctx.semPkg.source.TypesInfo.TypeOf(expr))
}

// isOneIntegerExpr reports whether expr is the integer constant 1.
func isOneIntegerExpr(ctx lowerFileContext, expr ast.Expr) bool {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	return value != nil && value.Kind() == constant.Int && constant.Compare(value, token.EQL, constant.MakeInt64(1))
}

func isZeroIntegerExpr(ctx lowerFileContext, expr ast.Expr) bool {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	return value != nil && value.Kind() == constant.Int && constant.Sign(value) == 0
}

func (o *LoweringOwner) lowerNamedStructConversion(
	ctx lowerFileContext,
	sourceExpr ast.Expr,
	targetType types.Type,
	sourceType types.Type,
	value string,
) (*loweredNamedStructConversionExpr, bool) {
	// The target is a named struct and the source a different named or an
	// unnamed struct of the same underlying type.
	target := namedStructType(targetType)
	source := namedStructType(sourceType)
	unnamedSource, _ := types.Unalias(sourceType).(*types.Struct)
	if target == nil || (source == nil && unnamedSource == nil) ||
		(source != nil && types.Identical(target, source)) ||
		!types.IdenticalIgnoreTags(target.Underlying(), sourceType.Underlying()) {
		return nil, false
	}

	// An override struct is only cast.
	if o.typeUsesOverride(target) || o.typeUsesOverride(source) {
		return &loweredNamedStructConversionExpr{
			value: loweredExpr{
				text:  value,
				async: o.conversionValueNeedsAwait(ctx, sourceExpr),
			},
			castOnly:   true,
			castTarget: o.tsTypeFor(ctx, targetType),
		}, true
	}
	structType, _ := target.Underlying().(*types.Struct)
	temp := ctx.tempName("Convert")
	fields := make([]loweredConversionField, 0, structType.NumFields())
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		name := tsStructFieldName(field.Name(), idx)
		fields = append(fields, loweredConversionField{name: name, copy: o.lowerFieldValueCopy(ctx, field.Type(), temp+"."+name)})
	}
	return &loweredNamedStructConversionExpr{
		positional: o.hasGeneratedClone(target),
		value: loweredExpr{
			text:  value,
			async: o.conversionValueNeedsAwait(ctx, sourceExpr),
		},
		target: namedValueExpr(ctx, target),
		temp:   temp,
		helper: o.runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue),
		fields: fields,
	}, true
}

func (o *LoweringOwner) conversionValueNeedsAwait(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := expr.(type) {
	case *ast.CallExpr:
		if o.callExprNeedsAwait(ctx, typed) || o.conversionValueNeedsAwait(ctx, typed.Fun) {
			return true
		}
		for _, arg := range typed.Args {
			if o.conversionValueNeedsAwait(ctx, arg) {
				return true
			}
		}
		return false
	case *ast.ParenExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X)
	case *ast.UnaryExpr:
		return typed.Op == token.ARROW || o.conversionValueNeedsAwait(ctx, typed.X)
	case *ast.BinaryExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X) || o.conversionValueNeedsAwait(ctx, typed.Y)
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			if o.conversionValueNeedsAwait(ctx, elt) {
				return true
			}
		}
		return false
	case *ast.FuncLit:
		return ctx.model != nil && ctx.semPkg != nil && ctx.semPkg.source != nil &&
			exprMayNeedAwait(ctx.model, ctx.semPkg.source, typed)
	case *ast.IndexExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X) || o.conversionValueNeedsAwait(ctx, typed.Index)
	case *ast.IndexListExpr:
		if o.conversionValueNeedsAwait(ctx, typed.X) {
			return true
		}
		for _, index := range typed.Indices {
			if o.conversionValueNeedsAwait(ctx, index) {
				return true
			}
		}
		return false
	case *ast.KeyValueExpr:
		return o.conversionValueNeedsAwait(ctx, typed.Key) || o.conversionValueNeedsAwait(ctx, typed.Value)
	case *ast.SelectorExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X)
	case *ast.SliceExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X) ||
			o.conversionValueNeedsAwait(ctx, typed.Low) ||
			o.conversionValueNeedsAwait(ctx, typed.High) ||
			o.conversionValueNeedsAwait(ctx, typed.Max)
	case *ast.StarExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X)
	case *ast.TypeAssertExpr:
		return o.conversionValueNeedsAwait(ctx, typed.X)
	default:
		return false
	}
}

// opaqueStructField names the field of a generated class that holds the value
// of the override that its type is defined from (see opaqueStructBase). The
// runtime compares values through the same name.
const opaqueStructField = "__goscriptBacking"

// opaqueStructBase returns the override struct type that named is defined
// from, directly or through other types, when all of its fields are private,
// or nil. Code cannot name those fields, and the override's storage can differ
// from the Go layout, so the generated class keeps the override's value whole.
func (o *LoweringOwner) opaqueStructBase(ctx lowerFileContext, named *types.Named) *types.Named {
	if !o.hasGeneratedClassShape(named) {
		return nil
	}
	for decl := ctx.model.semanticTypeOrOrigin(named); decl != nil && decl.definedFrom != nil; decl = ctx.model.semanticTypeOrOrigin(decl.definedFrom) {
		base := decl.definedFrom
		if !o.typeUsesOverride(base) {
			continue
		}
		fields := structUnderlyingType(base)
		if fields == nil || fields.NumFields() == 0 {
			return nil
		}
		for f := range fields.Fields() {
			if f.Exported() {
				return nil
			}
		}
		return base
	}
	return nil
}

func (o *LoweringOwner) typeUsesOverride(named *types.Named) bool {
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return false
	}
	return o.facts.HasPackage(named.Obj().Pkg().Path())
}

func (o *LoweringOwner) lowerNamedReceiverMethodCall(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	args []string,
	diagnostics []Diagnostic,
) (string, []Diagnostic) {
	// Resolve the named type that declares the method.
	selector := expr.Fun.(*ast.SelectorExpr)
	selection := ctx.semPkg.source.TypesInfo.Selections[selector]
	receiver := methodReceiverNamedType(selection.Obj())
	if receiver == nil {
		receiver = selectedReceiverNamedType(ctx.semPkg.source, selector, selection)
	}

	// Call the method function with the receiver as its first argument. A
	// transient pointer receiver takes a new reference to a field.
	var receiverExpr string
	var receiverDiagnostics []Diagnostic
	if field, fieldSelection := o.transientReceiverField(ctx, selector, selection); field != nil {
		receiverExpr, receiverDiagnostics = o.lowerTransientFieldAddress(ctx, field, fieldSelection)
	} else {
		receiverExpr, receiverDiagnostics = o.lowerNamedReceiverForMethod(ctx, selector.X, selection)
	}
	diagnostics = append(diagnostics, receiverDiagnostics...)
	allArgs := append([]string{receiverExpr}, args...)
	call := o.methodFunctionExpr(ctx, receiver, selection.Obj(), selector.Sel.Name) + "(" + strings.Join(allArgs, ", ") + ")"
	return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
}

// lowerPointerReceiverMethodCall dispatches a direct pointer method. An empty
// receiverExpr lowers selector.X; a closure supplies its captured receiver.
func (o *LoweringOwner) lowerPointerReceiverMethodCall(
	ctx lowerFileContext,
	selector *ast.SelectorExpr,
	selection *types.Selection,
	args []string,
	receiverExpr string,
) (string, []Diagnostic, bool) {
	// Ordinary calls use a direct struct pointer. Bound closures already
	// resolved any embedded fields and may supply their final pointer here.
	if receiverExpr == "" && (len(selection.Index()) != 1 || !isPointerToStructType(ctx.semPkg.source.TypesInfo.TypeOf(selector.X))) {
		return "", nil, false
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return "", nil, false
	}
	signature, _ := method.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return "", nil, false
	}

	// The receiver's named type, and the name of the method, or of its twin.
	if !isPointerToStructType(signature.Recv().Type()) {
		return "", nil, false
	}
	receiver := receiverNamedType(signature.Recv().Type())
	if receiver == nil {
		return "", nil, false
	}
	name := reflectTwinCallName(ctx, selector, selector.Sel.Name)

	// Lower an ordinary call's receiver once, preserving a bound closure's value.
	var diagnostics []Diagnostic
	if receiverExpr == "" {
		receiverExpr, diagnostics = o.lowerExpr(ctx, selector.X)
	}

	// An override method takes its receiver unwrapped, since hand-written
	// methods do not unwrap a variable reference or a boxed pointer.
	localReceiver := receiverExpr
	nilSafeOverride := isNilReceiverOverrideMethod(receiver, method.Name())
	override := o.receiverUsesOverridePackage(signature.Recv().Type())
	if override {
		if nilSafeOverride {
			receiverExpr = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValueOrNil) + "(" + receiverExpr + ")"
		} else {
			receiverExpr = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
				"<" + o.tsTypeFor(ctx, signature.Recv().Type().(*types.Pointer).Elem()) + ">(" + receiverExpr + ")"
		}
	}

	// Format the argument list once and check for a value-typed receiver match.
	joinedArgs := joinCallArgs(args)
	receiverType := o.namedTypeExpr(ctx, receiver)
	if receiverExpr == receiverType {
		call := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
			"<" + receiverType + ">(" + receiverExpr + ")." +
			methodMemberName(name) + "(" + joinedArgs + ")"
		return call, diagnostics, true
	}

	// An absent receiver package has no class to import. A field of an
	// override type holds the override's own class, not the Go type's, so the
	// Go type's prototype would run the wrong implementation.
	if receiver != nil && receiver.Obj() != nil && receiver.Obj().Pkg() != nil {
		pkgPath := receiver.Obj().Pkg().Path()
		absent := ctx.importPaths[pkgPath] == "" && !o.hasGeneratedImportPackage(ctx.model, pkgPath)
		// A nil-safe override method is called through its prototype, since
		// its receiver may be nil, which has no methods to call.
		if !absent && nilSafeOverride {
			call := namedValueExpr(ctx, receiver) + ".prototype." + name + ".call(" + joinReceiverCallArgs(receiverExpr, joinedArgs) + ")"
			return call, diagnostics, true
		}
		if absent || o.isOverrideFieldValue(ctx, selector.X) {
			call := receiverExpr + "." + methodMemberName(name) + "(" + joinedArgs + ")"
			return call, diagnostics, true
		}
	}

	// A cross-package unexported receiver keeps a dynamic dispatch: never import
	// the foreign package's prototype for an unexported type, even though its
	// barrel re-exports the type name. The imported class identity must not leak
	// across the package boundary, so dispatch through the runtime value helper.
	if crossPackageUnexportedNamedType(ctx, receiver) {
		call := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
			"<any>(" + receiverExpr + ")." + methodMemberName(name) +
			"(" + joinedArgs + ")"
		return call, diagnostics, true
	}

	// The method is called directly on a plain receiver, and otherwise
	// through its prototype. The guard reads the local receiver itself, which
	// an override receiver's $.pointerValue returns unchanged when the guard
	// holds.
	call := namedValueExpr(ctx, receiver) + ".prototype." + name + ".call(" + joinReceiverCallArgs(receiverExpr, joinedArgs) + ")"
	if override {
		receiverExpr = localReceiver
	}
	return directPointerMethodCall(receiverExpr, receiverType, name, joinedArgs, call), diagnostics, true
}

func joinCallArgs(args []string) string {
	switch len(args) {
	case 0:
		return ""
	case 1:
		return args[0]
	default:
		return strings.Join(args, ", ")
	}
}

func joinReceiverCallArgs(receiverExpr, joinedArgs string) string {
	if joinedArgs == "" {
		return receiverExpr
	}
	return receiverExpr + ", " + joinedArgs
}

// directPointerMethodCall returns a call of the pointer method name on the
// local receiver, which calls the method on the receiver directly when it is
// a plain struct, and otherwise makes call, which calls the method through
// its prototype and so takes a nil receiver, a variable reference or a
// boxed pointer. Calling through the prototype is much slower in V8 than a
// direct method call, which it can inline. Only one of the two calls runs,
// so the arguments are evaluated once; long arguments keep the prototype
// call alone, so as not to double the code.
func directPointerMethodCall(receiver, receiverType, name, joinedArgs, call string) string {
	// Only a plain local receiver can be read more than once.
	if !isPlainLocalName(receiver) || len(joinedArgs) > maxDirectCallArgsLen {
		return call
	}

	// The receiver is checked as interfaceMethodReceiver checks it.
	value := "(" + receiver + " as any)"
	member := methodMemberName(name)
	if !strings.HasPrefix(member, "[") {
		member = "." + member
	}
	direct := "(" + value + " as " + receiverType + ")" + member + "(" + joinedArgs + ")"
	return "(" + receiver + " !== null && " + value + ".__isVarRef !== true && " +
		value + ".__goValue === undefined ? " + direct + " : " + call + ")"
}

// maxDirectCallArgsLen is the longest argument list, in characters, that a
// direct pointer method call repeats (see directPointerMethodCall).
const maxDirectCallArgsLen = 120

// transientReceiverField returns the field selection x.f of a call x.f.M()
// of a pointer method whose receiver is transient, which takes a new
// reference to the field.
func (o *LoweringOwner) transientReceiverField(ctx lowerFileContext, selector *ast.SelectorExpr, selection *types.Selection) (*ast.SelectorExpr, *types.Selection) {
	// Only a method declared on the field's own type, not a promoted one.
	method, _ := selection.Obj().(*types.Func)
	if method == nil || len(selection.Index()) != 1 || !methodHasPointerReceiver(method) {
		return nil, nil
	}

	// The receiver is the address of the field when the field is no pointer.
	if isPointerType(ctx.semPkg.source.TypesInfo.TypeOf(selector.X)) {
		return nil, nil
	}
	semFn := ctx.model.semanticFunctionFor(method)
	if semFn == nil || !semFn.receiverTransient {
		return nil, nil
	}
	return fieldSelectionOperand(ctx, selector.X)
}

func (o *LoweringOwner) lowerNamedReceiverForMethod(
	ctx lowerFileContext,
	expr ast.Expr,
	selection *types.Selection,
) (string, []Diagnostic) {
	method, _ := selection.Obj().(*types.Func)
	receiverPointer := false
	var receiverType types.Type
	if method != nil {
		signature, _ := method.Type().(*types.Signature)
		if signature != nil && signature.Recv() != nil {
			receiverType = signature.Recv().Type()
			_, receiverPointer = receiverType.(*types.Pointer)
		}
	}
	if receiverPointer {
		// A pointer method promoted from an embedded field takes a reference
		// to that field.
		exprType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
		if index := selection.Index(); len(index) > 1 && !o.receiverUsesOverridePackage(exprType) {
			return o.lowerPromotedFieldAddress(ctx, expr, index[:len(index)-1])
		}
		if isPointerType(exprType) {
			return o.lowerExpr(ctx, expr)
		}
		if ident, ok := expr.(*ast.Ident); ok {
			if obj := objectForIdent(ctx, ident); obj != nil && ctx.model.objectNeedsVarRef(obj) {
				return o.lowerIdent(ctx, ident, true), nil
			}
		}
		return o.lowerAddressExpr(ctx, expr)
	}
	receiver, diagnostics := o.lowerMethodReceiverExpr(ctx, expr, selection)
	selectedType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if index := selection.Index(); len(index) > 1 && !o.receiverUsesOverridePackage(selectedType) {
		selectedType = promotedMethodReceiverType(selectedType, index[:len(index)-1])
	}
	if receiverType != nil && isPointerType(selectedType) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + "<" + o.tsTypeFor(ctx, receiverType) + ">(" + receiver + ")", diagnostics
	}
	return receiver, diagnostics
}

// lowerPromotedFieldAddress returns a reference to the embedded field that
// fields, a path of embedded field indices, selects from expr, as the
// receiver of a pointer method promoted from the field.
func (o *LoweringOwner) lowerPromotedFieldAddress(ctx lowerFileContext, expr ast.Expr, fields []int) (string, []Diagnostic) {
	// Select the struct that holds the last embedded field.
	exprType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	base, diagnostics, isPart := o.lowerAddressedContainer(ctx, expr)
	if isPart {
		return o.lowerPromotedFieldAddressValue(ctx, base, exprType, fields), diagnostics
	}
	if isPointerToStructType(exprType) {
		base, diagnostics = o.lowerPointerValueExpr(ctx, expr)
	} else {
		base, diagnostics = o.lowerExpr(ctx, expr)
		base = parenthesizeAwaitedExpr(base)
	}
	return o.lowerPromotedFieldAddressValue(ctx, base, exprType, fields), diagnostics
}

// lowerPromotedFieldAddressValue resolves an embedded field's address from
// an already evaluated struct, preserving a final embedded pointer as-is.
func (o *LoweringOwner) lowerPromotedFieldAddressValue(ctx lowerFileContext, base string, exprType types.Type, fields []int) string {
	// Traverse intermediate structs before selecting the final receiver field.
	path := fields[:len(fields)-1]
	parent, parentType := o.lowerPromotedMethodReceiver(ctx, base, exprType, path)
	if importsUnsafe(ctx) {
		parent, parentType = o.lowerEmbeddedParts(ctx, base, derefPointerType(exprType), path)
	}

	// An embedded pointer is the reference; a value field is referenced.
	structType := structUnderlyingType(derefPointerType(parentType))
	last := fields[len(fields)-1]
	if structType == nil || last < 0 || last >= structType.NumFields() {
		return base
	}
	field := structType.Field(last)
	name := tsStructFieldName(field.Name(), last)
	if isPointerType(field.Type()) {
		return parent + "." + name
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldRef) + "(" + parent + ", " + strconv.Quote(name) + ")"
}

// lowerSelectorExpr resolves package exports, methods, and field selections.
func (o *LoweringOwner) lowerSelectorExpr(ctx lowerFileContext, expr *ast.SelectorExpr) (string, []Diagnostic) {
	// An imported untyped integer can be a bigint in its defining package
	// and a float at this use. Use the rounded Go constant in that case.
	info := ctx.semPkg.source.TypesInfo
	if tv := info.Types[expr]; tv.Value != nil && isFloatType(tv.Type) {
		if c, ok := info.Uses[expr.Sel].(*types.Const); ok && c.Val().Kind() == constant.Int && constant.BitLen(c.Val()) > 53 {
			if literal, ok := lowerConstantValueForType(tv.Value, tv.Type); ok {
				return literal, nil
			}
		}
	}
	// Resolve package exports and retain deferred initialization results.
	if ident, ok := expr.X.(*ast.Ident); ok {
		if pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName); pkgName != nil {
			if alias := importAliasForPkgName(ctx, pkgName); alias != "" {
				value := alias + "." + expr.Sel.Name
				if fn, ok := ctx.semPkg.source.TypesInfo.Uses[expr.Sel].(*types.Func); ok && ctx.model.functionDeferred(fn) && !ctx.model.hasDeferredPackage(ctx.semPkg.pkgPath) {
					source := strconvQuote("@goscript/" + pkgName.Imported().Path() + "/index.js")
					load := o.runtimeOwner.QualifiedHelper(RuntimeHelperLoadDeferredPackage) + "(" + source + ", () => import(" + source + "))"
					return "(async (...__args: Parameters<typeof " + value + ">) => (await " + load + ")." + expr.Sel.Name + "(...__args))", nil
				}

				// Initialize lazy package variables before exposing their values.
				obj, _ := ctx.semPkg.source.TypesInfo.Uses[expr.Sel].(*types.Var)
				if packageVarIsLazy(ctx, ctx.semPkg.source.TypesInfo.Uses[expr.Sel]) {
					value = o.lazyPackageVarRead(ctx, alias+".", obj)
				}
				if obj != nil && packageVarReadNeedsPointerValue(obj.Type()) {
					value = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
						"<" + o.tsNonNilTypeFor(ctx, obj.Type()) + ">(" + value + ")"
				} else if obj != nil && ctx.model.objectNeedsVarRef(obj) {
					// A variable whose address is taken is stored in a pointer box.
					value += ".value"
				}
				return value, nil
			}
		}
	}

	// Resolve receiver methods and promoted fields through semantic selections.
	if selection := ctx.semPkg.source.TypesInfo.Selections[expr]; selection != nil {
		switch selection.Kind() {
		case types.MethodVal:
			namedReceiver := methodReceiverNamedType(selection.Obj())
			if namedReceiver == nil {
				namedReceiver = selectedReceiverNamedType(ctx.semPkg.source, expr, selection)
			}
			if namedNonInterfaceNonStructType(namedReceiver) {
				receiverExpr, diagnostics := o.lowerNamedReceiverForMethod(ctx, expr.X, selection)
				methodExpr := o.methodFunctionExpr(ctx, namedReceiver, selection.Obj(), expr.Sel.Name)
				return o.lowerMethodValueClosure(ctx, expr, selection, receiverExpr, methodExpr, true), diagnostics
			}
			// Pointer methods retain their resolved address, including a nil
			// final embedded pointer, rather than dereferencing it at capture.
			if methodHasPointerReceiver(selection.Obj()) {
				receiver, diagnostics := o.lowerNamedReceiverForMethod(ctx, expr.X, selection)
				return o.lowerMethodValueClosure(ctx, expr, selection, receiver, "__receiver."+expr.Sel.Name, false), diagnostics
			}
			// The method value is called later, so it gets a copy of a value
			// receiver even for a method that only reads it.
			receiverCtx := ctx
			receiverCtx.copyValues = true
			receiver, diagnostics := o.lowerMethodReceiverExpr(receiverCtx, expr.X, selection)
			return o.lowerMethodValueClosure(ctx, expr, selection, receiver, "__receiver."+expr.Sel.Name, false), diagnostics
		case types.MethodExpr:
			if receiver := receiverNamedType(selection.Recv()); namedNonInterfaceNonStructType(receiver) {
				return o.methodFunctionExpr(ctx, receiver, selection.Obj(), expr.Sel.Name), nil
			}
			return o.lowerMethodExpressionClosure(ctx, expr, selection), nil
		case types.FieldVal:
			return o.lowerFieldSelectionExpr(ctx, expr, selection, false)
		}
	}

	// Preserve member access precedence for awaited receiver expressions.
	left, diagnostics := o.lowerExpr(ctx, expr.X)
	left = parenthesizeAwaitedExpr(left)
	return left + "." + expr.Sel.Name, diagnostics
}

func packageVarSelectorNeedsPointerValue(ctx lowerFileContext, expr ast.Expr) bool {
	selector, ok := ast.Unparen(expr).(*ast.SelectorExpr)
	if !ok || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	if selection := ctx.semPkg.source.TypesInfo.Selections[selector]; selection != nil {
		return false
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	if importAliasForPkgName(ctx, pkgName) == "" {
		return false
	}
	obj, _ := ctx.semPkg.source.TypesInfo.Uses[selector.Sel].(*types.Var)
	return obj != nil && packageVarReadNeedsPointerValue(obj.Type())
}

func packageVarReadNeedsPointerValue(typ types.Type) bool {
	if typ == nil || isPointerType(typ) {
		return false
	}
	if isStructValueType(typ) {
		return true
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Array)
	return ok
}

func (o *LoweringOwner) packageVarSetterForAssignment(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	if ident, ok := unwrapParenExpr(expr).(*ast.Ident); ok {
		obj, _ := objectForIdent(ctx, ident).(*types.Var)
		if obj == nil {
			return "", false
		}
		alias := ctx.localValueAlias(obj)
		if alias != "" {
			return alias + "." + packageVarSetterName(ident.Name), true
		}
		if ctx.lazyPackageVars[obj] {
			return packageVarSetterName(ident.Name), true
		}
		return "", false
	}
	selector, ok := unwrapParenExpr(expr).(*ast.SelectorExpr)
	if !ok {
		return "", false
	}
	ident, ok := selector.X.(*ast.Ident)
	if !ok {
		return "", false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	if pkgName == nil {
		return "", false
	}
	alias := importAliasForPkgName(ctx, pkgName)
	if alias == "" {
		return "", false
	}
	obj, _ := ctx.semPkg.source.TypesInfo.Uses[selector.Sel].(*types.Var)
	if obj == nil || obj.Pkg() == nil {
		return "", false
	}
	return alias + "." + packageVarSetterName(selector.Sel.Name), true
}

// packageVarAssignmentValue returns the value that the assignment lhs tok
// right gives the package variable lhs of another package, which is set
// through its setter, and whether lhs lowers.
// A compound assignment computes its value as one to any other target does.
func (o *LoweringOwner) packageVarAssignmentValue(
	ctx lowerFileContext,
	lhs ast.Expr,
	targetType types.Type,
	right string,
	tok token.Token,
	smallConst bool,
) (string, bool) {
	if tok == token.ASSIGN {
		return right, true
	}
	left, diagnostics := o.lowerExpr(ctx, lhs)
	if len(diagnostics) != 0 {
		return "", false
	}
	if value, ok := o.genericCompoundAssignValue(ctx, targetType, left, right, tok); ok {
		return value, true
	}
	return lowerCompoundAssignValue(o.runtimeOwner, targetType, left, right, tok, smallConst), true
}

func (o *LoweringOwner) tsPackageVarSetterValueTypeFor(ctx lowerFileContext, typ types.Type) string {
	if signature := unnamedSignatureForType(typ); signature != nil {
		return o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
	}
	return o.tsTypeFor(ctx, typ)
}

func (o *LoweringOwner) lowerFieldSelectionExpr(
	ctx lowerFileContext,
	expr *ast.SelectorExpr,
	selection *types.Selection,
	address bool,
) (string, []Diagnostic) {
	// Only the address of this field may be transient, not those its
	// receiver takes.
	transient := ctx.transientAddress
	ctx.transientAddress = false
	if value, diagnostics, ok := o.lowerUnsafeStructFieldSelectionExpr(ctx, expr, selection, address); ok {
		return value, diagnostics
	}

	// A direct field is selected on the lowered receiver.
	var receiver string
	var diagnostics []Diagnostic
	var isPart bool
	if address {
		receiver, diagnostics, isPart = o.lowerAddressedContainer(ctx, expr.X)
	}
	if !isPart {
		receiver, diagnostics = o.lowerFieldReceiverExpr(ctx, expr.X)
		receiver = parenthesizeAwaitedExpr(receiver)
	}
	index := selection.Index()
	if len(index) == 0 {
		fieldName := tsStructFieldName(expr.Sel.Name, 0)
		if address {
			return o.lowerFieldAddressExpr(receiver, fieldName, transient), diagnostics
		}
		return receiver + "." + fieldName, diagnostics
	}

	// An embedded field path selects each field in turn.
	typ := derefPointerType(ctx.semPkg.source.TypesInfo.TypeOf(expr.X))
	for idx, fieldIndex := range index {
		// A path through a type that is not a struct selects the name.
		structType := structUnderlyingType(typ)
		if structType == nil || fieldIndex < 0 || fieldIndex >= structType.NumFields() {
			fieldName := tsStructFieldName(expr.Sel.Name, 0)
			if address {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldRef) + "(" + receiver + ", " + strconv.Quote(fieldName) + ")", diagnostics
			}
			return receiver + "." + fieldName, diagnostics
		}

		// The last field of the path is the selected one.
		field := structType.Field(fieldIndex)
		name := tsStructFieldName(field.Name(), fieldIndex)
		if idx == len(index)-1 {
			if address {
				return o.lowerFieldAddressExpr(receiver, name, transient), diagnostics
			}
			value := receiver + "." + name
			// The class stores a []T field as Slice<any>, which also admits
			// typed arrays. Recover the instantiated element type on a read,
			// keeping the original slice and its backing store.
			if instantiatedSliceField(typ, fieldIndex, field.Type()) {
				value = "(" + value + " as " + o.tsTypeFor(ctx, field.Type()) + ")"
			}
			return value, diagnostics
		}

		// An embedded field is the receiver of the next, through a pointer.
		typ = field.Type()
		if address && importsUnsafe(ctx) {
			receiver, typ = o.embeddedPart(ctx, receiver, name, typ)
			continue
		}
		receiver += "." + name
		if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
			receiver = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
				"<" + o.tsTypeFor(ctx, pointer.Elem()) + ">(" + receiver + ")"
			typ = pointer.Elem()
		}
	}

	// A path that runs out of struct types selects the name.
	if address {
		return o.lowerFieldAddressExpr(receiver, tsStructFieldName(expr.Sel.Name, 0), transient), diagnostics
	}
	return receiver + "." + tsStructFieldName(expr.Sel.Name, 0), diagnostics
}

// instantiatedSliceField reports whether field idx of typ, an instance of a
// generic struct type, is declared as a slice of a type parameter and has the
// concrete slice type actual.
func instantiatedSliceField(typ types.Type, idx int, actual types.Type) bool {
	named := namedStructType(typ)
	if named == nil || named.TypeArgs().Len() == 0 {
		return false
	}
	concrete, ok := actual.Underlying().(*types.Slice)
	if !ok || isTypeParamType(concrete.Elem()) {
		return false
	}
	decl := structUnderlyingType(named.Origin())
	slice, ok := decl.Field(idx).Type().Underlying().(*types.Slice)
	return ok && isTypeParamType(slice.Elem())
}

// lowerFieldAddressExpr returns the reference to the field of the struct
// that receiver evaluates to, whose fields are its own properties: the stable
// one, or a new one when transient.
func (o *LoweringOwner) lowerFieldAddressExpr(receiver string, fieldName string, transient bool) string {
	// A transient parameter takes a new reference.
	helper := RuntimeHelperFieldRef
	if transient {
		helper = RuntimeHelperTransientFieldRef
	}
	return o.runtimeOwner.QualifiedHelper(helper) + "(" + receiver + ", " + strconv.Quote(fieldName) + ")"
}

func (o *LoweringOwner) lowerUnsafeStructFieldSelectionExpr(
	ctx lowerFileContext,
	expr *ast.SelectorExpr,
	selection *types.Selection,
	address bool,
) (string, []Diagnostic, bool) {
	index := selection.Index()
	if len(index) != 1 {
		return "", nil, false
	}
	targetCall, ok := unwrapParenExpr(expr.X).(*ast.CallExpr)
	if !ok || len(targetCall.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, targetCall.Fun)
	if targetType == nil {
		return "", nil, false
	}
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil {
		return "", nil, false
	}
	targetStruct := structUnderlyingType(targetPointer.Elem())
	if targetStruct == nil || index[0] < 0 || index[0] >= targetStruct.NumFields() {
		return "", nil, false
	}
	unsafeCall, ok := unwrapParenExpr(targetCall.Args[0]).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, unsafeCall.Fun)) {
		return "", nil, false
	}
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(unsafeCall.Args[0])
	if sourceType == nil {
		return "", nil, false
	}
	sourcePointer, _ := types.Unalias(sourceType).Underlying().(*types.Pointer)
	if sourcePointer == nil {
		return "", nil, false
	}
	sourceStruct := structUnderlyingType(sourcePointer.Elem())
	if sourceStruct == nil || index[0] >= sourceStruct.NumFields() {
		return "", nil, false
	}
	targetField := targetStruct.Field(index[0])
	sourceField := sourceStruct.Field(index[0])
	if !unsafeStructFieldLayoutCompatible(targetField, sourceField) {
		return "", nil, false
	}
	receiver, diagnostics := o.lowerFieldReceiverExpr(ctx, unsafeCall.Args[0])
	fieldName := tsStructFieldName(sourceField.Name(), index[0])
	if address {
		return o.lowerFieldAddressExpr(receiver, fieldName, false), diagnostics, true
	}
	return receiver + "." + fieldName, diagnostics, true
}

func unsafeStructFieldLayoutCompatible(target *types.Var, source *types.Var) bool {
	if target == nil || source == nil || target.Name() != source.Name() {
		return false
	}
	return unsafeFieldTypeLayoutCompatible(target.Type(), source.Type())
}

func unsafeFieldTypeLayoutCompatible(left types.Type, right types.Type) bool {
	if types.Identical(left, right) {
		return true
	}
	leftUnderlying := types.Unalias(left).Underlying()
	rightUnderlying := types.Unalias(right).Underlying()
	return types.Identical(leftUnderlying, rightUnderlying)
}

// lowerMethodValueClosure lowers the method value of selection to a closure
// that binds receiver once and calls callee with the method's arguments.
func (o *LoweringOwner) lowerMethodValueClosure(
	ctx lowerFileContext,
	selector *ast.SelectorExpr,
	selection *types.Selection,
	receiver string,
	callee string,
	includeReceiver bool,
) string {
	// The closure takes the method's parameters.
	signature, _ := selection.Type().(*types.Signature)
	var params []string
	var args []string
	if signature != nil && signature.Params() != nil {
		params = make([]string, 0, signature.Params().Len())
		args = make([]string, 0, signature.Params().Len())
		for idx := range signature.Params().Len() {
			param := signature.Params().At(idx)
			name := safeParamName(param, idx)
			params = append(params, name+": "+o.tsTypeFor(ctx, param.Type()))
			args = append(args, name)
		}
	}

	// A generic receiver passes its type arguments, through
	// callInterfaceMethod for an interface receiver.
	callArgs := make([]string, 0, len(args)+3)
	genericArgs := ""
	if !o.methodSelectionUsesOverridePackage(ctx, selection) {
		genericArgs = o.genericReceiverTypeArgsExpr(ctx, selection)
	}
	interfaceGeneric := genericArgs != "" && isInterfaceType(selection.Recv())
	if interfaceGeneric {
		callArgs = append(callArgs, "__receiver", strconv.Quote(selection.Obj().Name()), genericArgs)
		callee = o.runtimeOwner.QualifiedHelper(RuntimeHelperCallInterfaceMethod)
	} else {
		if includeReceiver {
			callArgs = append(callArgs, "__receiver")
		}
		if genericArgs != "" {
			callArgs = append(callArgs, genericArgs)
		}
	}

	// An override method takes its variadic arguments as a rest parameter.
	if len(args) != 0 && signature.Variadic() && o.methodSelectionUsesOverridePackage(ctx, selection) {
		args[len(args)-1] = "...(" + args[len(args)-1] + " ?? [])"
	}
	callArgs = append(callArgs, args...)

	// Bound pointer methods use the same dispatch as an immediate call.
	call := callee + "(" + strings.Join(callArgs, ", ") + ")"
	if pointerCall, _, ok := o.lowerPointerReceiverMethodCall(ctx, selector, selection, callArgs, "__receiver"); ok {
		call = pointerCall
	}
	closure := "((__receiver) => (" + strings.Join(params, ", ") + ") => " + call + ")(" + receiver + ")"
	if signature == nil {
		return closure
	}

	// The function value carries its Go type and the name Go gives the
	// method value.
	valueInfo := o.functionValueTypeInfo(ctx, signature, "")
	if method, ok := selection.Obj().(*types.Func); ok {
		if name := methodValueGoName(method); name != "" {
			valueInfo += ", " + strconv.Quote(name)
		}
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFunctionValue) + "(" + closure + ", " + valueInfo + ")"
}

// lowerMethodExpressionClosure passes its explicit receiver through the same
// dispatch rules as a direct call when the resulting function is invoked.
func (o *LoweringOwner) lowerMethodExpressionClosure(ctx lowerFileContext, selector *ast.SelectorExpr, selection *types.Selection) string {
	// Read the method expression's signature and declaration.
	signature, _ := selection.Type().(*types.Signature)
	if signature == nil || signature.Params() == nil || signature.Params().Len() == 0 {
		return "undefined"
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return "undefined"
	}

	// The first parameter supplies the receiver; the rest are method arguments.
	receiver := receiverNamedType(selection.Recv())
	receiverName := safeParamName(signature.Params().At(0), 0)
	args := make([]string, 0, signature.Params().Len()-1)
	for idx := 1; idx < signature.Params().Len(); idx++ {
		args = append(args, safeParamName(signature.Params().At(idx), idx))
	}

	// Preserve the receiver's generic type arguments.
	methodArgs := args
	genericArgs := ""
	if !o.methodSelectionUsesOverridePackage(ctx, selection) {
		genericArgs = o.genericReceiverTypeArgsExpr(ctx, selection)
	}

	// Interface generics retain dynamic dispatch; concrete methods use the class.
	call := ""
	if genericArgs != "" && isInterfaceType(selection.Recv()) {
		methodArgs = append([]string{receiverName, strconv.Quote(method.Name()), genericArgs}, methodArgs...)
		call = o.runtimeOwner.QualifiedHelper(RuntimeHelperCallInterfaceMethod) +
			"(" + strings.Join(methodArgs, ", ") + ")"
	} else {
		if genericArgs != "" {
			methodArgs = append([]string{genericArgs}, methodArgs...)
		}
		call = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
			"<" + o.namedTypeExpr(ctx, receiver) + ">(" + receiverName + ")." +
			method.Name() + "(" + strings.Join(methodArgs, ", ") + ")"
	}

	// Resolve promoted pointer receivers when the expression is invoked. Only
	// outer and intermediate pointers are dereferenced; the final one may be nil.
	boundReceiver := receiverName
	if methodHasPointerReceiver(method) && len(selection.Index()) > 1 {
		if isPointerToStructType(selection.Recv()) {
			boundReceiver = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + "<" + o.tsNonNilTypeFor(ctx, selection.Recv()) + ">(" + boundReceiver + ")"
		}
		index := selection.Index()
		boundReceiver = o.lowerPromotedFieldAddressValue(ctx, boundReceiver, selection.Recv(), index[:len(index)-1])
	}
	if pointerCall, _, ok := o.lowerPointerReceiverMethodCall(ctx, selector, selection, methodArgs, boundReceiver); ok {
		call = pointerCall
	}

	// Preserve the method's asynchronous result in the function value.
	async := o.functionAsync(ctx, method) || overrideMethodAsync(o.facts, method)
	prefix := ""
	if async {
		prefix = "async "
		call = "await " + call
	}
	functionCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
	function := prefix + "(" + o.tsSignatureParamsFor(functionCtx, signature, async) + "): " +
		asyncResultType(o.tsSignatureResultFor(functionCtx, signature), async) + " => " + call
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFunctionValue) +
		"(" + function + ", " + o.functionValueTypeInfo(ctx, signature, "") + ")"
}

func (o *LoweringOwner) lowerFieldReceiverExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if isPointerToStructType(ctx.semPkg.source.TypesInfo.TypeOf(expr)) {
		return o.lowerPointerValueExpr(ctx, expr)
	}
	value, diagnostics := o.lowerExpr(ctx, expr)
	value = parenthesizeAwaitedExpr(value)
	if obj := objectForValueExpr(ctx, expr); obj != nil &&
		objectNeedsVarRef(ctx, obj) &&
		isStructValueType(obj.Type()) &&
		!packageVarSelectorNeedsPointerValue(ctx, expr) &&
		fieldReceiverNeedsVarRefValue(ctx, expr, obj) {
		return value + ".value", diagnostics
	}
	return value, diagnostics
}

func fieldReceiverNeedsVarRefValue(ctx lowerFileContext, expr ast.Expr, obj types.Object) bool {
	if _, ok := expr.(*ast.Ident); !ok {
		return true
	}
	// Identifier aliases already lower to the dereferenced value.
	if ctx.identAliases[obj] != "" {
		return false
	}
	if ctx.localAlias(obj) != "" {
		if varObj, ok := obj.(*types.Var); ok && packageVarReadNeedsPointerValue(varObj.Type()) {
			return false
		}
		return !ctx.lazyPackageVars[obj]
	}
	return false
}

func (o *LoweringOwner) lowerMethodReceiverExpr(
	ctx lowerFileContext,
	expr ast.Expr,
	selection *types.Selection,
) (string, []Diagnostic) {
	fn, _ := selection.Obj().(*types.Func)
	receiverPointer := false
	if fn != nil {
		signature, _ := fn.Type().(*types.Signature)
		if signature != nil && signature.Recv() != nil {
			_, receiverPointer = signature.Recv().Type().(*types.Pointer)
		}
	}

	var receiver string
	var diagnostics []Diagnostic
	if isPointerToStructType(ctx.semPkg.source.TypesInfo.TypeOf(expr)) {
		receiver, diagnostics = o.lowerPointerValueExpr(ctx, expr)
	} else {
		receiver, diagnostics = o.lowerExpr(ctx, expr)
		receiver = parenthesizeAwaitedExpr(receiver)
	}
	receiverType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if !receiverPointer {
		if obj := objectForValueExpr(ctx, expr); obj != nil &&
			objectNeedsVarRef(ctx, obj) &&
			isStructValueType(obj.Type()) &&
			!packageVarSelectorNeedsPointerValue(ctx, expr) &&
			fieldReceiverNeedsVarRefValue(ctx, expr, obj) {
			receiver += ".value"
		}
	}
	if index := selection.Index(); len(index) > 1 && !o.receiverUsesOverridePackage(receiverType) {
		receiver, receiverType = o.lowerPromotedMethodReceiver(ctx, receiver, receiverType, index[:len(index)-1])
	}
	if receiverPointer {
		if obj := objectForValueExpr(ctx, expr); obj != nil &&
			objectNeedsVarRef(ctx, obj) &&
			isStructValueType(obj.Type()) &&
			fieldReceiverNeedsVarRefValue(ctx, expr, obj) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
				"<" + o.tsNonNilTypeFor(ctx, receiverType) + ">(" + receiver + ")", diagnostics
		}
		return receiver, diagnostics
	}
	if isStructValueType(receiverType) || isPointerToStructType(receiverType) {
		// A struct without fields has nothing to copy.
		if structWithoutFields(receiverType) {
			return receiver, diagnostics
		}

		// A method that does not modify its value receiver, and does not
		// suspend while other code could modify the caller's value, is
		// passed the value without a copy.
		if method, _ := selection.Obj().(*types.Func); method != nil && !ctx.copyValues {
			if semFn := ctx.model.semanticFunctionFor(method); semFn != nil &&
				valueReadOnlyArg(ctx, semFn.receiverReadOnly, o.functionAsync(ctx, method), expr) {
				return receiver, diagnostics
			}
		}
		return o.lowerStructClone(receiver), diagnostics
	}
	if isInterfaceType(receiverType) {
		return o.interfaceMethodReceiver(ctx, receiver, receiverType), diagnostics
	}
	return receiver, diagnostics
}

// structWithoutFields reports whether typ is a struct type that has no fields,
// or a pointer to one.
func structWithoutFields(typ types.Type) bool {
	structType := structUnderlyingType(derefPointerType(typ))
	return structType != nil && structType.NumFields() == 0
}

// interfaceMethodReceiver returns the value that a method of the interface
// value receiver is called on. A local holding a plain object, the common
// case, is checked inline and called directly; nil, a variable reference and
// a boxed pointer go through $.pointerValue, which panics for nil.
func (o *LoweringOwner) interfaceMethodReceiver(ctx lowerFileContext, receiver string, receiverType types.Type) string {
	// Only a plain local can be read more than once.
	nonNil := o.tsNonNilTypeFor(ctx, receiverType)
	slow := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + "<" + nonNil + ">(" + receiver + ")"
	if !isPlainLocalName(receiver) {
		return slow
	}

	// The object is its own receiver unless it is nil, a variable reference
	// or a boxed pointer, whose type name starts with "*" (code 42). A box
	// of a named value, such as a bit flag constant, is its own receiver.
	value := "(" + receiver + " as any)"
	return "(" + receiver + " !== null && " + value + ".__isVarRef !== true && (" +
		value + ".__goValue === undefined || " + value + ".__goType?.charCodeAt(0) !== 42) ? (" +
		receiver + " as " + nonNil + ") : " + slow + ")"
}

// isPlainLocalName reports whether s is a JavaScript identifier, the lowered
// form of a local variable that can be read more than once without side effects.
func isPlainLocalName(s string) bool {
	if s == "" || !isJSIdentifierStartByte(s[0]) {
		return false
	}
	for i := 1; i < len(s); i++ {
		if !isJSIdentifierPartByte(s[i]) {
			return false
		}
	}
	return true
}

// isOverrideFieldValue reports whether expr selects a struct field declared by
// an override package type.
func (o *LoweringOwner) isOverrideFieldValue(ctx lowerFileContext, expr ast.Expr) bool {
	selector, _ := ast.Unparen(expr).(*ast.SelectorExpr)
	if selector == nil {
		return false
	}
	selection := ctx.semPkg.source.TypesInfo.Selections[selector]
	return selection != nil && selection.Kind() == types.FieldVal && o.receiverUsesOverridePackage(selection.Recv())
}

// nilReceiverOSFileMethods are the *os.File methods that Go defines for a nil
// receiver (reporting os.ErrInvalid as Go's checkValid does).
var nilReceiverOSFileMethods = map[string]bool{
	"Chdir":            true,
	"Chmod":            true,
	"Chown":            true,
	"Close":            true,
	"Fd":               true,
	"Read":             true,
	"ReadAt":           true,
	"ReadDir":          true,
	"ReadFrom":         true,
	"Readdir":          true,
	"Readdirnames":     true,
	"Seek":             true,
	"SetDeadline":      true,
	"SetReadDeadline":  true,
	"SetWriteDeadline": true,
	"Stat":             true,
	"Sync":             true,
	"SyscallConn":      true,
	"Truncate":         true,
	"Write":            true,
	"WriteAt":          true,
	"WriteString":      true,
	"WriteTo":          true,
}

// isNilReceiverOverrideMethod reports whether a pointer-receiver method of an
// override package type is defined for a nil receiver, without formatting the
// full method name.
func isNilReceiverOverrideMethod(receiver *types.Named, methodName string) bool {
	if receiver == nil || receiver.Obj() == nil || receiver.Obj().Pkg() == nil {
		return false
	}
	switch receiver.Obj().Pkg().Path() {
	case "runtime":
		return receiver.Obj().Name() == "Func" && methodName == "Name"
	case "bytes":
		return receiver.Obj().Name() == "Buffer" && methodName == "String"
	case "os":
		return receiver.Obj().Name() == "File" && nilReceiverOSFileMethods[methodName]
	default:
		return false
	}
}

func (o *LoweringOwner) receiverUsesOverridePackage(typ types.Type) bool {
	named, _ := types.Unalias(derefPointerType(typ)).(*types.Named)
	return named != nil && named.Obj() != nil && named.Obj().Pkg() != nil &&
		o.facts.HasPackage(named.Obj().Pkg().Path())
}

func (o *LoweringOwner) lowerPromotedMethodReceiver(
	ctx lowerFileContext,
	receiver string,
	typ types.Type,
	index []int,
) (string, types.Type) {
	typ = derefPointerType(typ)
	for _, fieldIndex := range index {
		structType := structUnderlyingType(typ)
		if structType == nil || fieldIndex < 0 || fieldIndex >= structType.NumFields() {
			return receiver, typ
		}
		field := structType.Field(fieldIndex)
		receiver += "." + tsStructFieldName(field.Name(), fieldIndex)
		typ = field.Type()
		if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
			receiver = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
				"<" + o.tsTypeFor(ctx, pointer.Elem()) + ">(" + receiver + ")"
			typ = pointer.Elem()
		}
	}
	return receiver, typ
}

func promotedMethodReceiverType(typ types.Type, index []int) types.Type {
	typ = derefPointerType(typ)
	for _, fieldIndex := range index {
		structType := structUnderlyingType(typ)
		if structType == nil || fieldIndex < 0 || fieldIndex >= structType.NumFields() {
			return typ
		}
		typ = structType.Field(fieldIndex).Type()
		if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
			typ = pointer.Elem()
		}
	}
	return typ
}

func (o *LoweringOwner) lowerAssignmentTarget(
	ctx lowerFileContext,
	expr ast.Expr,
	declare bool,
) (string, []Diagnostic) {
	switch typed := unwrapParenExpr(expr).(type) {
	case *ast.Ident:
		if declare {
			return o.lowerIdent(ctx, typed, true), nil
		}
		if obj := objectForIdent(ctx, typed); obj != nil && ctx.lazyPackageVars[obj] {
			target := o.lowerIdent(ctx, typed, true)
			if ctx.model.objectNeedsVarRef(obj) {
				target += ".value"
			}
			return target, nil
		}
		return o.lowerIdent(ctx, typed, false), nil
	case *ast.StarExpr:
		return o.lowerPointerValueExpr(ctx, typed.X)
	case *ast.IndexExpr:
		// Assignment targets need an assignable JS reference (target[index]); the
		// read path wraps array/slice indexing in a bounds-checked helper, which
		// is not assignable. Map and string targets keep their own paths.
		targetType := ctx.semPkg.source.TypesInfo.TypeOf(typed.X)
		if isStringType(targetType) || isMapType(targetType) {
			return o.lowerExpr(ctx, expr)
		}
		if element, ok := rangeWindowElement(ctx, typed); ok {
			return element, nil
		}
		if element, diagnostics, ok := o.loopWindowElement(ctx, typed); ok {
			return element, diagnostics
		}

		// The target and index lower as values.
		target, targetDiagnostics := o.lowerExpr(ctx, typed.X)
		index, indexDiagnostics := o.lowerExpr(ctx, typed.Index)
		diagnostics := append(targetDiagnostics, indexDiagnostics...)

		// A slice element is written in its backing array; an array element
		// in the array itself.
		if _, ok := coreUnderlying(targetType).(*types.Slice); ok {
			return o.lowerSliceElementTarget(ctx, typed, target, targetType, index), diagnostics
		}
		array := pointerToArrayType(targetType)
		if array == nil {
			array, _ = coreUnderlying(targetType).(*types.Array)
		}
		if array != nil {
			index = o.lowerArrayElementIndex(ctx, typed.Index, index, array.Len())
		} else {
			index = o.lowerNumberIndexValue(ctx, typed.Index, index)
		}
		return o.lowerIndexTarget(ctx, target, targetType) + "[" + index + "]", diagnostics
	default:
		return o.lowerExpr(ctx, expr)
	}
}

// lowerSliceElementTarget returns the assignable reference to element index of
// the slice target: the slot of its backing array at its offset in the
// slice's window.
func (o *LoweringOwner) lowerSliceElementTarget(ctx lowerFileContext, expr *ast.IndexExpr, target string, targetType types.Type, index string) string {
	slice := o.lowerIndexTarget(ctx, target, targetType)
	indexValue := o.lowerNumberIndexValue(ctx, expr.Index, index)

	// A slice that can be evaluated twice names its backing array and slot.
	if isSimpleLoweredOperand(target) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceElems) + "(" + slice + ")[" +
			o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceSlot) + "(" + slice + ", " + indexValue + ")]"
	}

	// Any other slice is evaluated once, through a reference to the element.
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexRef) + "(" + slice + ", " + indexValue + ").value"
}

func (o *LoweringOwner) lowerAddressExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if value, ok := o.lowerPackageVarAddressExpr(ctx, expr); ok {
		return value, nil
	}
	switch typed := unwrapParenExpr(expr).(type) {
	case *ast.Ident:
		return o.lowerIdent(ctx, typed, true), nil
	case *ast.CompositeLit:
		value, diagnostics := o.lowerCompositeLit(ctx, typed, false)
		if namedStructType(ctx.semPkg.source.TypesInfo.TypeOf(typed)) != nil {
			return value, diagnostics
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")", diagnostics
	case *ast.SelectorExpr:
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil && selection.Kind() == types.FieldVal {
			return o.lowerFieldSelectionExpr(ctx, typed, selection, true)
		}
		receiver, diagnostics := o.lowerFieldReceiverExpr(ctx, typed.X)
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldRef) + "(" + receiver + ", " + strconv.Quote(typed.Sel.Name) + ")", diagnostics
	case *ast.IndexExpr:
		return o.lowerIndexAddressExpr(ctx, typed)
	case *ast.StarExpr:
		// &*p is the identity address-of-dereference: it yields the original
		// pointer, not a copy, so emit the pointer expression directly.
		return o.lowerExpr(ctx, typed.X)
	default:
		return "undefined", []Diagnostic{ctx.unsupportedAt(typed, "expression", ctx.semPkg.pkgPath, "unsupported address expression")}
	}
}

func (o *LoweringOwner) lowerPackageVarAddressExpr(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	switch typed := unwrapParenExpr(expr).(type) {
	case *ast.Ident:
		obj, _ := objectForIdent(ctx, typed).(*types.Var)
		if obj == nil || !objectNeedsVarRef(ctx, obj) {
			return "", false
		}
		// A lazily initialized variable in the same file is initialized by
		// its getter, which returns its VarRef (other files use an alias,
		// which lowerIdent already reads through the getter).
		if ctx.lazyPackageVars[obj] && ctx.localAlias(obj) == "" && ctx.identAliases[obj] == "" {
			return o.lazyPackageVarRead(ctx, "", obj), true
		}
		return o.lowerIdent(ctx, typed, true), true
	case *ast.SelectorExpr:
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil {
			return "", false
		}
		ident, ok := unwrapParenExpr(typed.X).(*ast.Ident)
		if !ok {
			return "", false
		}
		pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
		if pkgName == nil {
			return "", false
		}
		alias := importAliasForPkgName(ctx, pkgName)
		if alias == "" {
			return "", false
		}
		obj, _ := ctx.semPkg.source.TypesInfo.Uses[typed.Sel].(*types.Var)
		if obj == nil {
			return "", false
		}
		// A hand-written override package exports its variables as plain
		// values, so the address refers to the variable's current value.
		if obj.Pkg() != nil && o.facts.HasPackage(obj.Pkg().Path()) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + alias + "." + typed.Sel.Name + ")", true
		}
		if !objectNeedsVarRef(ctx, obj) {
			return "", false
		}
		// A lazily initialized variable is initialized by its getter, which
		// returns its VarRef.
		if packageVarIsLazy(ctx, obj) {
			return o.lazyPackageVarRead(ctx, alias+".", obj), true
		}
		return alias + "." + typed.Sel.Name, true
	default:
		return "", false
	}
}

func importAliasForPkgName(ctx lowerFileContext, pkgName *types.PkgName) string {
	if pkgName == nil {
		return ""
	}
	if alias := ctx.importObjects[pkgName]; alias != "" {
		return alias
	}
	if imported := pkgName.Imported(); imported != nil {
		if alias := ctx.importPaths[imported.Path()]; alias != "" {
			return alias
		}
	}
	return ctx.importNames[pkgName.Name()]
}

func (o *LoweringOwner) lowerIndexAddressExpr(ctx lowerFileContext, expr *ast.IndexExpr) (string, []Diagnostic) {
	target, targetDiagnostics, isPart := o.lowerAddressedContainer(ctx, expr.X)
	if !isPart {
		target, targetDiagnostics = o.lowerExpr(ctx, expr.X)
	}
	index, indexDiagnostics := o.lowerExpr(ctx, expr.Index)
	diagnostics := append(targetDiagnostics, indexDiagnostics...)
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	if isStringType(targetType) || isMapType(targetType) {
		return "undefined", append(diagnostics, ctx.unsupportedAt(expr, "expression", ctx.semPkg.pkgPath, "unsupported address expression"))
	}
	if !isPart {
		target = o.lowerIndexTarget(ctx, target, targetType)
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexRef) + "(" + target + ", " + o.lowerNumberIndexValue(ctx, expr.Index, index) + ")", diagnostics
}

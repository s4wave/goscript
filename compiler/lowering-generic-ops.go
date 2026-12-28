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

// The generic operator lowering routes an operation on a value of a type
// parameter whose type set holds a numeric type other than float64 to a
// runtime helper. The
// type argument the code passes at run time selects the representation, the
// width, the wraparound and the traps of the instantiation, so the result of
// the operation matches the result the same operation on the concrete type
// has. An operation that no type parameter of the operation contributes
// such a type to keeps the lowering of its concrete types.
//
// Each helper takes the type parameters of the enclosing generic function or
// method, the name of the type parameter, and for a binary or unary operator
// its Go spelling, such as "+" or "&^".

// lowerGenericNumericBinaryExpr lowers the binary operation expr, whose
// lowered operands are left and right, to the runtime helper of the type
// parameter that contributes an integer type to the operation, and reports
// whether the operation has such a parameter.
func (o *LoweringOwner) lowerGenericNumericBinaryExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	info := ctx.semPkg.source.TypesInfo

	// A shift shifted by a type parameter keeps the type of its left operand,
	// so only that operand decides the type the shift computes in.
	name, ok := genericNumericTypeParamName(ctx, info.TypeOf(expr.X))
	if !ok && expr.Op != token.SHL && expr.Op != token.SHR {
		// The result of an operation with one untyped constant operand has
		// the type of the other operand.
		name, ok = genericNumericTypeParamName(ctx, info.TypeOf(expr.Y))
	}
	if !ok {
		return "", false
	}
	if isFloatTypeParam(info.TypeOf(expr.X)) || isFloatTypeParam(info.TypeOf(expr.Y)) {
		return o.lowerGenericFloatBinaryExpr(ctx, expr, name, left, right)
	}
	left = genericConstantOperand(ctx, expr.X, left)
	right = genericConstantOperand(ctx, expr.Y, right)
	switch expr.Op {
	case token.ADD, token.SUB, token.MUL, token.QUO, token.REM,
		token.AND, token.OR, token.XOR, token.AND_NOT, token.SHL, token.SHR:
		return genericOperatorCall(o, RuntimeHelperGenericBinary, name, expr.Op.String(), left, right), true
	case token.EQL:
		return genericOperatorCall(o, RuntimeHelperGenericEqual, name, "", left, right), true
	case token.NEQ:
		return "!" + genericOperatorCall(o, RuntimeHelperGenericEqual, name, "", left, right), true
	case token.LSS, token.LEQ, token.GTR, token.GEQ:
		return genericOperatorCall(o, RuntimeHelperGenericCompare, name, expr.Op.String(), left, right), true
	}
	return "", false
}

// lowerGenericFloatBinaryExpr lowers the binary operation expr on the type
// parameter name, whose type arguments are floats, to the JavaScript operator,
// whose result the runtime rounds for float32. It reports false for a
// comparison, which rounds nothing.
func (o *LoweringOwner) lowerGenericFloatBinaryExpr(ctx lowerFileContext, expr *ast.BinaryExpr, name string, left string, right string) (string, bool) {
	switch expr.Op {
	case token.ADD, token.SUB, token.MUL, token.QUO:
	default:
		return "", false
	}
	if binaryOperandUsesTypeParam(ctx, expr.X) {
		left = "(" + left + " as any)"
	}
	if binaryOperandUsesTypeParam(ctx, expr.Y) {
		right = "(" + right + " as any)"
	}
	return genericOperatorCall(o, RuntimeHelperGenericFloat, name, "", left+" "+expr.Op.String()+" "+right), true
}

// lowerGenericNumericUnaryExpr lowers the unary operation expr, whose lowered
// operand is value, to the runtime helper of the type parameter that
// contributes an integer type to the operation, and reports whether the
// operation has such a parameter.
func (o *LoweringOwner) lowerGenericNumericUnaryExpr(ctx lowerFileContext, expr *ast.UnaryExpr, value string) (string, bool) {
	switch expr.Op {
	case token.ADD, token.SUB, token.XOR:
	default:
		return "", false
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	name, ok := genericNumericTypeParamName(ctx, typ)
	if !ok || isFloatTypeParam(typ) {
		return "", false
	}
	return genericOperatorCall(o, RuntimeHelperGenericUnary, name, expr.Op.String(), value), true
}

// genericCompoundAssignValue returns the value that the compound assignment
// left op= right assigns to a target of the type parameter targetType, when
// the type set of the parameter holds an integer type, as the runtime helper
// of the operator computes it.
func (o *LoweringOwner) genericCompoundAssignValue(ctx lowerFileContext, targetType types.Type, left string, right string, tok token.Token) (string, bool) {
	switch tok {
	case token.ADD_ASSIGN, token.SUB_ASSIGN, token.MUL_ASSIGN, token.QUO_ASSIGN,
		token.REM_ASSIGN, token.AND_ASSIGN, token.OR_ASSIGN, token.XOR_ASSIGN,
		token.AND_NOT_ASSIGN, token.SHL_ASSIGN, token.SHR_ASSIGN:
	default:
		return "", false
	}
	name, ok := genericNumericTypeParamName(ctx, targetType)
	if !ok {
		return "", false
	}
	op := strings.TrimSuffix(tok.String(), "=")
	if isFloatTypeParam(targetType) {
		return genericOperatorCall(o, RuntimeHelperGenericFloat, name, "", "("+left+" as any) "+op+" ("+right+" as any)"), true
	}
	return genericOperatorCall(o, RuntimeHelperGenericBinary, name, op, left, right), true
}

// genericOperatorCall renders a call of the runtime operator helper with the
// type parameters, the type parameter name and, when the helper takes one,
// the operator.
func genericOperatorCall(o *LoweringOwner, helper RuntimeHelper, name string, op string, operands ...string) string {
	args := make([]string, 0, len(operands)+3)
	args = append(args, "__typeArgs", strconv.Quote(name))
	if op != "" {
		args = append(args, strconv.Quote(op))
	}
	args = append(args, operands...)
	return o.runtimeOwner.QualifiedHelper(helper) + "(" + strings.Join(args, ", ") + ")"
}

// genericConvertFromExpr converts a value of the integer type parameter name
// to the concrete basic type that target names, as the conversion of the
// instantiation applies it, and reports whether the conversion happens at run
// time.
func (o *LoweringOwner) genericConvertFromExpr(ctx lowerFileContext, sourceType types.Type, targetType types.Type, value string) (string, bool) {
	name, ok := genericNumericTypeParamName(ctx, sourceType)
	if !ok {
		return "", false
	}
	target := genericConcreteBasicName(targetType)
	if target == "" {
		return "", false
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericConvertFrom) +
		"(__typeArgs, " + strconv.Quote(name) + ", " + strconv.Quote(target) + ", " + value + ")", true
}

// genericValueForTarget converts value, a constant or another value assigned
// to a target of the integer type parameter name, to the representation the
// type argument has at run time, and reports whether the target is such a
// parameter whose type differs from the source's.
func (o *LoweringOwner) genericValueForTarget(ctx lowerFileContext, targetType types.Type, sourceType types.Type, value string) (string, bool) {
	if sourceType != nil && types.Identical(targetType, sourceType) {
		return "", false
	}
	name, ok := genericNumericTypeParamName(ctx, targetType)
	if !ok {
		return "", false
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericConvert) +
		"<" + o.tsSliceElemTypeFor(ctx, targetType) + ">(__typeArgs, " + strconv.Quote(name) + ", " + value + ")", true
}

// genericIntegerConstantLiteral returns the exact value of the integer
// constant expr as a bigint literal when the value is beyond the integers a
// JavaScript number represents exactly, or "" for any other expression. It is
// the one rule by which a constant beyond 2^53 keeps its bits where it enters
// a type parameter context: a declaration, an assignment, an argument, a
// result, an element, an operand, a conversion or a comparison.
func genericIntegerConstantLiteral(ctx lowerFileContext, expr ast.Expr) string {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]
	if !ok || tv.Value == nil || tv.Value.Kind() != constant.Int {
		return ""
	}
	exact, ok := lowerLargeIntegerConstantValue(tv.Value)
	if !ok {
		return ""
	}
	return exact + "n"
}

// genericNumericConstantExpr returns the lowered form of the constant expr when
// its type is a numeric type parameter whose type arguments represent the value
// differently (see genericConstantVaries): the runtime converts it to the
// representation of the type argument. Any other expression returns fallback.
func (o *LoweringOwner) genericNumericConstantExpr(ctx lowerFileContext, expr ast.Expr, fallback string) string {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]
	if !ok || tv.Value == nil {
		return fallback
	}
	name, ok := genericNumericTypeParamName(ctx, tv.Type)
	if !ok || !genericConstantVaries(tv.Type, tv.Value, false) {
		return fallback
	}
	value := genericIntegerConstantLiteral(ctx, expr)
	if value == "" {
		value, _ = lowerConstantValue(tv.Value)
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericConvert) +
		"<" + o.tsSliceElemTypeFor(ctx, tv.Type) + ">(__typeArgs, " + strconv.Quote(name) + ", " + value + ")"
}

// genericConstantOperand returns the operand expr of a runtime operator
// helper, whose lowered form is lowered. The helper converts a constant that
// the type arguments only represent differently, so that one stays a literal.
func genericConstantOperand(ctx lowerFileContext, expr ast.Expr, lowered string) string {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]
	if !ok || tv.Value == nil || genericConstantVaries(tv.Type, tv.Value, true) {
		return lowered
	}
	if value, ok := lowerConstantValue(tv.Value); ok {
		return value
	}
	return lowered
}

// genericConstantVaries reports whether the constant value of the type
// parameter typ depends on the type argument: an integer beyond the safe
// integers of JavaScript, or a value that float32 or complex64 rounds. Unless
// it is the operand of a runtime operator helper, so does any constant of a
// type set with an int64, uint64 or complex type, which numbers do not hold.
func genericConstantVaries(typ types.Type, value constant.Value, operand bool) bool {
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return false
	}
	if _, large := lowerLargeIntegerConstantValue(value); large {
		return true
	}
	var terms []types.Type
	collectTypeSetTerms(typeParam.Constraint(), &terms)
	return slices.ContainsFunc(terms, func(term types.Type) bool {
		if !operand && (isComplexType(term) || isBigIntBackedType(term)) {
			return true
		}
		return (isFloat32Type(term) || isComplex64Type(term)) &&
			(roundsToFloat32(constant.Real(value)) || roundsToFloat32(constant.Imag(value)))
	})
}

// roundsToFloat32 reports whether float32 does not hold the numeric constant
// value as float64 does.
func roundsToFloat32(value constant.Value) bool {
	exact, _ := constant.Float64Val(constant.ToFloat(value))
	return float64(float32(exact)) != exact
}

// genericSwitchCaseExpr lowers the constant or value case of a switch whose
// tag is the integer type parameter name. The case compares through the
// runtime equality of the parameter, and a constant beyond the safe integers
// keeps all its bits as a bigint.
func (o *LoweringOwner) genericSwitchCaseExpr(ctx lowerFileContext, name string, caseExpr ast.Expr, compareValue string, lowered string) string {
	lowered = genericConstantOperand(ctx, caseExpr, lowered)
	return genericOperatorCall(o, RuntimeHelperGenericEqual, name, "", compareValue, lowered)
}

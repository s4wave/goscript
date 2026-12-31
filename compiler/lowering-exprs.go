package compiler

import (
	"bytes"
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"slices"
	"strconv"
	"strings"

	"github.com/pkg/errors"
)

func (o *LoweringOwner) lowerExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	// An operand already evaluated into a temporary reads it.
	if temp, ok := ctx.exprTemps[unwrapParenExpr(expr)]; ok {
		return temp, nil
	}
	// Assignment, return and argument contexts can instantiate a function
	// without an index expression. Its Go signature has no dictionary
	// parameter. Bind the arguments inferred by go/types just as for F[T].
	if instantiatedTypeArgs(ctx, expr) != nil {
		if sig := genericFunctionSignature(ctx, expr); sig != nil {
			return o.lowerGenericFunctionValue(ctx, expr, nil, sig)
		}
	}
	return o.lowerUnboundExpr(ctx, expr)
}

// lowerUnboundExpr is lowerExpr for the function of a direct generic call or
// an explicit instantiation. Those supply the type arguments themselves, so it
// does not bind the inferred ones to the function.
func (o *LoweringOwner) lowerUnboundExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if tv := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]; tv.Value != nil {
		// A constant of a type parameter's type takes the representation of the
		// type argument, and keeps its exact value until then when it is an
		// integer beyond the safe integers of JavaScript.
		if constantValue := o.genericNumericConstantExpr(ctx, expr, ""); constantValue != "" {
			return constantValue, nil
		}
		if tv.Value.Kind() == constant.Complex {
			if constantValue, ok := lowerConstantValue(tv.Value); ok {
				return constantValue, nil
			}
		}
		if isFloat32Type(tv.Type) {
			if constantValue, ok := lowerFloat32ConstantValue(tv.Value); ok {
				return constantValue, nil
			}
		}

		// A constant uintptr call, such as unsafe.Sizeof, unsafe.Alignof or
		// unsafe.Offsetof, lowers to its value: those calls have no runtime
		// implementation, and Go computes them at compile time. So does the
		// constant len or cap of an array or string, whose operand Go does
		// not evaluate.
		if call, ok := unwrapParenExpr(expr).(*ast.CallExpr); ok && (isUintptrType(tv.Type) || isLenOrCapCall(ctx.semPkg.source.TypesInfo, call)) {
			if constantValue, ok := lowerConstantValue(tv.Value); ok {
				return constantValue, nil
			}
		}
	}
	switch typed := expr.(type) {
	case *ast.BasicLit:
		return lowerBasicLit(typed), nil
	case *ast.Ident:
		return o.lowerIdent(ctx, typed, false), nil
	case *ast.BinaryExpr:
		if tv := ctx.semPkg.source.TypesInfo.Types[typed]; tv.Value != nil {
			// A folded shift or wide integer can flow straight into an
			// interface. Preserve its representation before boxing it.
			value := tv.Value
			if (typed.Op == token.SHL || typed.Op == token.SHR || isBigIntBackedType(tv.Type)) &&
				(value.Kind() == constant.Int || value.Kind() == constant.Float) {
				if constantValue, ok := lowerConstantValueForType(value, tv.Type); ok {
					return constantValue, nil
				}
			}
			if constantValue, ok := lowerLargeIntegerConstantValue(value); ok {
				return constantValue, nil
			}
			// Go computes a constant exactly, and rounds only its value.
			if basic, ok := tv.Type.Underlying().(*types.Basic); ok && basic.Info()&types.IsFloat != 0 {
				if constantValue, ok := lowerConstantValueForType(value, basic); ok {
					return constantValue, nil
				}
			}
		}
		if isEqualityOperator(typed.Op) {
			if value, diagnostics, ok := o.lowerAddressEqualityExpr(ctx, typed); ok {
				return value, diagnostics
			}
			if value, diagnostics, ok := o.lowerStringSliceEqualityExpr(ctx, typed); ok {
				return value, diagnostics
			}
		}
		left, leftDiagnostics := o.lowerExpr(ctx, typed.X)
		right, rightDiagnostics := o.lowerExpr(ctx, typed.Y)
		// An operation of a value of an integer type parameter dispatches on
		// the type argument at run time, before any operator of the concrete
		// types applies.
		if value, ok := o.lowerGenericNumericBinaryExpr(ctx, typed, left, right); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		// A string concatenation lowers to a JavaScript +, so a chain of them
		// needs no parentheses.
		if x, ok := typed.X.(*ast.BinaryExpr); ok && (!isStringConcat(ctx, typed) || !isStringConcat(ctx, x)) {
			left = "(" + left + ")"
		}
		if _, ok := typed.Y.(*ast.BinaryExpr); ok {
			right = "(" + right + ")"
		}
		if value, ok := o.lowerComplexArithmeticExpr(ctx, typed, left, right); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if typed.Op == token.AND_NOT {
			// Wide (int64/uint64) operands lower to bigint, and a Go constant like
			// 1<<63 lowers to a JS number whose raw ~ collapses to -1, so the raw
			// "left & ~(right)" mixes bigint and number at runtime. Route wide
			// AND-NOT through the typed helper; narrow operands keep raw JS.
			if value, ok := o.lowerWideIntegerBinaryExpr(ctx, typed, left, right); ok {
				return value, append(leftDiagnostics, rightDiagnostics...)
			}
			if value, ok := lowerIntBitwiseValue(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(typed), typed.Op, left, right, false); ok {
				return value, append(leftDiagnostics, rightDiagnostics...)
			}
			value := left + " & ~(" + right + ")"
			if wrapped, ok := wrapNarrowIntegerResult(ctx.semPkg.source.TypesInfo, typed, typed.Op, value); ok {
				value = wrapped
			}
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if isEqualityOperator(typed.Op) {
			if value, ok := o.lowerTypedEqualityExpr(ctx, typed, left, right); ok {
				return value, append(leftDiagnostics, rightDiagnostics...)
			}
			left, right = o.lowerEqualityOperands(ctx, typed, left, right)
		} else if isRelationalOperator(typed.Op) {
			left, right = o.lowerNumericComparisonOperands(ctx, typed, left, right)
		}
		if typed.Op == token.MUL {
			if value, ok := lower32BitIntegerMultiplicationValue(ctx.semPkg.source.TypesInfo.TypeOf(typed), left, right); ok {
				return value, append(leftDiagnostics, rightDiagnostics...)
			}
		}
		if value, ok := o.lowerWideIntegerBinaryExpr(ctx, typed, left, right); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if value, ok := lowerIntegerQuotientValue(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(typed), typed.Op, left, right, isInt32Mask(ctx, typed.Y)); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if typed.Op == token.SHR {
			if bits, ok := unsignedIntegerBits(ctx.semPkg.source.TypesInfo.TypeOf(typed.X)); ok && bits <= 32 {
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperUintShr) +
					"(" + left + ", " + right + ", " + strconv.Itoa(bits) + ")", append(leftDiagnostics, rightDiagnostics...)
			}
		}
		// A shift count of a type parameter may be a bigint at run time, which
		// the number helpers and JavaScript shifts count as its number does.
		if (typed.Op == token.SHL || typed.Op == token.SHR) && isIntegerTypeParam(ctx, ctx.semPkg.source.TypesInfo.TypeOf(typed.Y)) {
			right = o.runtimeOwner.QualifiedHelper(RuntimeHelperShiftCount) + "(" + right + ")"
		}
		if (typed.Op == token.SHL || typed.Op == token.SHR) && isBigIntBackedType(ctx.semPkg.source.TypesInfo.TypeOf(typed.Y)) {
			// Go decouples a shift's result type from its count type, so a number
			// result can be shifted by an int64/uint64 count. That count lowers to
			// bigint while the base stays a number, and a raw JS << / >> on the
			// pair throws "Cannot mix BigInt and other types". The wide-result and
			// uintShr paths above already ran, so the base here is number-backed:
			// coerce the bigint count to a number to match Go's count semantics.
			right = wideToNumber(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(typed.Y), right)
		}

		// The bitwise operators on ints keep their bits above 32, except for
		// an & with a mask.
		mask := isInt32Mask(ctx, typed.X) || isInt32Mask(ctx, typed.Y)
		if value, ok := lowerIntBitwiseValue(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(typed), typed.Op, left, right, mask); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		// Narrow integers shifted by counts that may be 32 or more shift all bits out.
		if value, ok := o.lowerNarrowShiftExpr(ctx, typed, left, right); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if value, ok := wrapNarrowIntegerResult(ctx.semPkg.source.TypesInfo, typed, typed.Op, left+" "+typed.Op.String()+" "+right); ok {
			return value, append(leftDiagnostics, rightDiagnostics...)
		}
		if value, diagnostics, ok := o.lowerStringOrderExpr(ctx, typed, left, right, leftDiagnostics, rightDiagnostics); ok {
			return value, diagnostics
		}
		if binaryOperandUsesTypeParam(ctx, typed.X) {
			left = "(" + left + " as any)"
		}
		if binaryOperandUsesTypeParam(ctx, typed.Y) {
			right = "(" + right + " as any)"
		}
		value := left + " " + typed.Op.String() + " " + right
		if isFloat32Type(ctx.semPkg.source.TypesInfo.TypeOf(typed)) && isFloatBinaryArithmeticOperator(typed.Op) {
			value = "globalThis.Math.fround(" + value + ")"
		}
		return value, append(leftDiagnostics, rightDiagnostics...)
	case *ast.UnaryExpr:
		if typed.Op == token.AND {
			return o.lowerAddressExpr(ctx, typed.X)
		}
		if typed.Op == token.ARROW {
			value, diagnostics := o.lowerExpr(ctx, typed.X)
			return "await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecv) + "(" + value + ")", diagnostics
		}
		value, diagnostics := o.lowerExpr(ctx, typed.X)
		if value, ok := o.lowerGenericNumericUnaryExpr(ctx, typed, value); ok {
			return value, diagnostics
		}
		if typed.Op == token.SUB {
			if resultType := ctx.semPkg.source.TypesInfo.TypeOf(typed); isComplexType(resultType) {
				return complexHelperCall(o.runtimeOwner, resultType, RuntimeHelperComplexNeg, value), diagnostics
			}
		}
		if resultType := ctx.semPkg.source.TypesInfo.TypeOf(typed); typed.Op == token.SUB &&
			ctx.semPkg.source.TypesInfo.Types[typed].Value == nil && isRuntimeWideIntegerType(resultType) {
			// The negation wraps, as that of the least int64 or of a uint64 does.
			helper := wideIntegerHelper(isFixedSignedWideIntegerType(resultType), RuntimeHelperUint64Sub, RuntimeHelperInt64Sub)
			return wideIntegerHelperCall(o.runtimeOwner, resultType, helper, "0n", value), diagnostics
		}
		if typed.Op == token.NOT || typed.Op == token.SUB || typed.Op == token.ADD {
			value = lowerPrefixUnaryExpr(typed.Op, value)
			if typed.Op != token.SUB {
				return value, diagnostics
			}
			if wrapped, ok := wrapNarrowIntegerResult(ctx.semPkg.source.TypesInfo, typed, typed.Op, value); ok {
				value = wrapped
			}
			return value, diagnostics
		}
		if typed.Op == token.XOR {
			resultType := ctx.semPkg.source.TypesInfo.TypeOf(typed)
			// The int64*/uint64* family returns bigint; number-typed wide results
			// (uint, uintptr) keep full 64-bit width through coerceWideHelperResult.
			wideComplement := func(helper RuntimeHelper) string {
				return coerceWideHelperResult(o.runtimeOwner, resultType,
					o.runtimeOwner.QualifiedHelper(helper)+"("+value+", -1n)")
			}
			if bits, ok := unsignedIntegerBits(resultType); ok {
				if bits <= 32 {
					return o.runtimeOwner.QualifiedHelper(RuntimeHelperUint) +
						"(~" + value + ", " + strconv.Itoa(bits) + ")", diagnostics
				}
				return wideComplement(RuntimeHelperUint64Xor), diagnostics
			}
			if isBigIntBackedType(resultType) {
				return wideComplement(RuntimeHelperInt64Xor), diagnostics
			}

			// The complement of an int, a number exact to 2^53, is -x - 1,
			// which keeps its bits above 32, where ~ keeps only 32.
			if bits, ok := signedIntegerBits(resultType); ok && bits > 32 {
				return "(-(" + value + ") - 1)", diagnostics
			}
			return "~" + value, diagnostics
		}
		return value, append(diagnostics, ctx.unsupportedAt(typed, "expression", ctx.semPkg.pkgPath, "unsupported unary operator"))
	case *ast.StarExpr:
		return o.lowerPointerValueExpr(ctx, typed.X)
	case *ast.ParenExpr:
		value, diagnostics := o.lowerExpr(ctx, typed.X)
		return "(" + value + ")", diagnostics
	case *ast.CallExpr:
		return o.lowerCallExpr(ctx, typed)
	case *ast.FuncLit:
		value, _, diagnostics := o.lowerFuncLit(ctx, typed)
		return value, diagnostics
	case *ast.SelectorExpr:
		return o.lowerSelectorExpr(ctx, typed)
	case *ast.IndexExpr:
		return o.lowerIndexExpr(ctx, typed)
	case *ast.SliceExpr:
		return o.lowerSliceExpr(ctx, typed)
	case *ast.CompositeLit:
		return o.lowerCompositeLit(ctx, typed, true)
	case *ast.TypeAssertExpr:
		return o.lowerTypeAssertExpr(ctx, typed)
	case *ast.IndexListExpr:
		// A generic function instantiated with several type arguments, used
		// as a value, keeps them, as lowerIndexExpr does for one.
		if signature := genericFunctionSignature(ctx, typed.X); signature != nil {
			return o.lowerGenericFunctionValue(ctx, typed.X, typed.Indices, signature)
		}
		return o.lowerExpr(ctx, typed.X)
	default:
		return "undefined", []Diagnostic{ctx.unsupportedAt(typed, "expression", ctx.semPkg.pkgPath, "unsupported expression kind")}
	}
}

func lowerBasicLit(lit *ast.BasicLit) string {
	if lit.Kind == token.CHAR {
		value, err := strconv.Unquote(lit.Value)
		if err != nil || value == "" {
			return "0"
		}
		return strconv.FormatInt(int64([]rune(value)[0]), 10)
	}
	if lit.Kind == token.STRING {
		value, err := strconv.Unquote(lit.Value)
		if err != nil {
			return strconv.Quote(lit.Value)
		}
		return lowerGoStringLiteral(value)
	}
	if lit.Kind == token.INT && isLegacyOctalLiteral(lit.Value) {
		digits := strings.TrimLeft(strings.ReplaceAll(lit.Value, "_", ""), "0")
		if digits == "" {
			digits = "0"
		}
		return "0o" + digits
	}
	if lit.Kind == token.INT && len(lit.Value) > 2 && lit.Value[2] == '_' && lit.Value[0] == '0' {
		// Go allows a separator right after a base prefix (0x_ff) and
		// TypeScript does not.
		return lit.Value[:2] + lit.Value[3:]
	}
	if lit.Kind == token.FLOAT {
		return lowerFloatLiteral(lit.Value)
	}
	return lit.Value
}

// lowerFloatLiteral returns the TypeScript form of the given Go floating-point
// literal. Hexadecimal floats (0x1p-52) and decimal floats with leading zeros
// (01.5, 0_1.5) are not valid TypeScript, so they are written as decimal numbers.
func lowerFloatLiteral(value string) string {
	hex := len(value) > 1 && value[0] == '0' && (value[1] == 'x' || value[1] == 'X')
	leadingZero := len(value) > 1 && value[0] == '0' && (value[1] == '_' || value[1] >= '0' && value[1] <= '9')
	if !hex && !leadingZero {
		return value
	}
	number, _ := constant.Float64Val(constant.MakeFromLiteral(value, token.FLOAT, 0))
	return strconv.FormatFloat(number, 'g', -1, 64)
}

func isStringLiteralExpr(expr ast.Expr) bool {
	lit, ok := unwrapParenExpr(expr).(*ast.BasicLit)
	return ok && lit.Kind == token.STRING
}

func isLegacyOctalLiteral(value string) bool {
	if len(value) < 2 || value[0] != '0' {
		return false
	}
	if len(value) >= 2 {
		switch value[1] {
		case 'x', 'X', 'o', 'O', 'b', 'B':
			return false
		}
	}
	for _, char := range value[1:] {
		if char == '_' {
			continue
		}
		return char >= '0' && char <= '7'
	}
	return false
}

func (o *LoweringOwner) lowerFuncLit(ctx lowerFileContext, lit *ast.FuncLit) (string, bool, []Diagnostic) {
	return o.lowerFuncLitWithAsyncCalls(ctx, lit, true)
}

func (o *LoweringOwner) lowerFuncLitForTarget(
	ctx lowerFileContext,
	lit *ast.FuncLit,
	targetType types.Type,
	allowAsyncOverrideCallback bool,
) (string, bool, []Diagnostic) {
	allowAsyncCalls := allowAsyncOverrideCallback || signatureForType(targetType) == nil
	return o.lowerFuncLitWithAsyncCalls(ctx, lit, allowAsyncCalls)
}

func (o *LoweringOwner) lowerFuncLitWithAsyncCalls(
	ctx lowerFileContext,
	lit *ast.FuncLit,
	allowAsyncCalls bool,
) (string, bool, []Diagnostic) {
	function, async, signature, diagnostics := o.lowerFuncLitArrowWithAsyncCalls(ctx, lit, allowAsyncCalls)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFunctionValue) +
		"(" + function + ", " + o.functionValueTypeInfo(ctx, signature, "") + ")", async, diagnostics
}

// functionValueTypeInfo returns the runtime type info of a function value of
// typ, a function type, with the given type name, if it has one. A function
// literal makes a new value each time it runs, so the file makes the info once
// for all of the values of the type. A package variable is initialized once,
// so its info is made in place, and so is that of a type that refers to type
// parameters, which it resolves from the type arguments of the call.
func (o *LoweringOwner) functionValueTypeInfo(ctx lowerFileContext, typ types.Type, typeName string) string {
	// The type arguments are only known where the value is made.
	signature := typ.Underlying().(*types.Signature)
	if typeContainsTypeParam(typ) {
		return o.runtimeFunctionTypeAssertInfoWithSeen(ctx, signature, typeName, make(map[types.Type]bool))
	}

	// Other info is the same each time.
	info := o.runtimeFunctionTypeInfo(signature, typeName)
	if ctx.topLevel {
		return info
	}
	return o.hoistTypeInfo(ctx, typ, info)
}

func (o *LoweringOwner) lowerFuncLitCallCallee(ctx lowerFileContext, lit *ast.FuncLit) (string, bool, []Diagnostic) {
	function, async, _, diagnostics := o.lowerFuncLitArrowWithAsyncCalls(ctx, lit, true)
	if async && ctx.syncDirectiveFunction {
		diagnostics = append(diagnostics, ctx.syncDirectiveSuspendsAt(lit.Pos(), "a function literal it calls may suspend"))
	}
	return function, async, diagnostics
}

// syncDirectiveSuspendsAt returns the error for code at pos that may suspend
// in a function that //goscript:sync marks.
func (ctx lowerFileContext) syncDirectiveSuspendsAt(pos token.Pos, detail string) Diagnostic {
	return Diagnostic{
		Severity: DiagnosticSeverityError,
		Code:     "goscript/directive:sync-suspends",
		Message:  "function marked " + syncDirectiveLine + ", but " + detail,
		Position: ctx.diagnosticPosition(pos),
	}
}

func (o *LoweringOwner) lowerFuncLitArrowWithAsyncCalls(
	ctx lowerFileContext,
	lit *ast.FuncLit,
	allowAsyncCalls bool,
) (string, bool, *types.Signature, []Diagnostic) {
	signature, _ := ctx.semPkg.source.TypesInfo.TypeOf(lit).(*types.Signature)
	deferState := newDeferState(lit.Body)
	bodyCtx := ctx.withSignature(signature).withAsyncFunction(false).withDeferState(deferState).withoutRangeBranch().
		withSyncDirectiveFunction(false).withCallSiteFunction(false)
	var nested []string
	bodyCtx.nestedFunctions = &nested
	litAsync := allowAsyncCalls && (ctx.model == nil || ctx.model.funcLitAsync(lit.Pos()))
	asyncCompatibleParams := litAsync && funcLiteralNeedsAsyncFunctionParamCalls(signature)
	if litAsync {
		bodyCtx = bodyCtx.withAsyncFunction(true)
	}
	var params []loweredParam
	var paramBindings []loweredStmt
	if signature != nil && signature.Params() != nil {
		for idx := range signature.Params().Len() {
			param := signature.Params().At(idx)
			params, paramBindings = o.appendLoweredParam(ctx, params, paramBindings, param, idx, asyncCompatibleParams)
		}
	}
	bodyCtx, recovering := o.recoveringLocal(bodyCtx, lit.Body)
	body, diagnostics := o.lowerBlock(bodyCtx, lit.Body)
	litFn := &loweredFunction{body: slices.Concat(recovering, body), deferState: deferState}
	if deferState.used {
		litFn.recoverReturn = o.recoverReturnStmt(bodyCtx, signature)
	}
	var rendered bytes.Buffer
	renderStmts(&rendered, paramBindings, 1)
	renderNamedResults(&rendered, o.lowerNamedResults(ctx, signature), 1)
	renderBodyWithDefer(&rendered, litFn, 1)

	// The analysis decides whether the literal is async. Its lowered text
	// holds the awaits of its own body, apart from the literals nested in it,
	// and only a literal lowered for a synchronous override callback consults
	// it.
	async := bodyCtx.asyncFunction || deferState.async || (!allowAsyncCalls && stmtsContainAwait(body, nested))
	prefix := ""
	if async {
		prefix = "async "
	}

	// A literal without results needs no result annotation: TypeScript
	// infers void, or a Promise of void when the literal is async.
	resultType := ""
	if signature != nil && signature.Results().Len() != 0 {
		resultType = ": " + asyncResultType(o.tsSignatureResultFor(ctx, signature), async)
	}
	function := prefix + "(" + renderLoweredParams(params) + ")" + resultType + " => {\n" +
		rendered.String() + "}"

	// The enclosing literal and the calls through a fixed local read the
	// lowered literal.
	if ctx.nestedFunctions != nil {
		*ctx.nestedFunctions = append(*ctx.nestedFunctions, function)
	}
	if ctx.funcLitAsync != nil {
		ctx.funcLitAsync[lit] = async
	}
	return function, async, signature, diagnostics
}

func renderLoweredParams(params []loweredParam) string {
	if len(params) == 0 {
		return ""
	}
	rendered := make([]string, 0, len(params))
	for _, param := range params {
		rendered = append(rendered, param.name+": "+param.typ)
	}
	return strings.Join(rendered, ", ")
}

// stmtsContainAwait reports whether the lowered statements await, outside
// the nested function literals they contain.
func stmtsContainAwait(stmts []loweredStmt, nested []string) bool {
	for _, stmt := range stmts {
		if textAwaits(stmt.text, nested) ||
			stmtsContainAwait(stmt.children, nested) ||
			stmtsContainAwait(stmt.elseBody, nested) {
			return true
		}
		if stmt.rangeFunc != nil && (stmt.rangeFunc.async || stmtsContainAwait(stmt.rangeFunc.body, nested)) {
			return true
		}
		if stmt.switchStmt != nil {
			if textAwaits(stmt.switchStmt.value, nested) {
				return true
			}
			for _, switchCase := range stmt.switchStmt.cases {
				for _, value := range switchCase.values {
					if textAwaits(value, nested) {
						return true
					}
				}
				if stmtsContainAwait(switchCase.body, nested) {
					return true
				}
			}
		}
		if stmt.typeSwitch != nil {
			if textAwaits(stmt.typeSwitch.value, nested) {
				return true
			}
			for _, switchCase := range stmt.typeSwitch.cases {
				if stmtsContainAwait(switchCase.body, nested) {
					return true
				}
			}
			if stmtsContainAwait(stmt.typeSwitch.defaultBody, nested) {
				return true
			}
		}
	}
	return false
}

// withNestedFunctions returns ctx collecting the function literals lowered
// in it, and a function that returns those lowered since this call, for
// textAwaits.
func (ctx lowerFileContext) withNestedFunctions() (lowerFileContext, func() []string) {
	if ctx.nestedFunctions == nil {
		ctx.nestedFunctions = new([]string)
	}
	collected, start := ctx.nestedFunctions, len(*ctx.nestedFunctions)
	return ctx, func() []string { return (*collected)[start:] }
}

// textAwaits reports whether the lowered text awaits outside the nested
// function literals it contains.
func textAwaits(text string, nested []string) bool {
	if !strings.Contains(text, "await ") {
		return false
	}
	for _, function := range nested {
		text = strings.ReplaceAll(text, function, "")
	}
	return strings.Contains(text, "await ")
}

func lowerIdent(ident *ast.Ident) string {
	switch ident.Name {
	case "nil":
		return "null"
	case "true", "false":
		return ident.Name
	default:
		return safeIdentifier(ident.Name)
	}
}

// lowerIdent lowers an identifier in an expression. Unless raw, a variable
// stored in a pointer box is read through its value.
func (o *LoweringOwner) lowerIdent(ctx lowerFileContext, ident *ast.Ident, raw bool) string {
	// Keep the predeclared literals, unless a declaration shadows them.
	value := lowerIdent(ident)
	obj := objectForIdent(ctx, ident)
	if ident.Name == "nil" || ident.Name == "true" || ident.Name == "false" {
		if obj == nil || obj.Parent() == types.Universe {
			return value
		}
		value = safeIdentifier(ident.Name)
	}

	// Resolve aliases, constants, and imported objects.
	if alias := ctx.identAliases[obj]; alias != "" {
		if !raw && obj != nil && ctx.identAliasRefs[obj] && ctx.model.objectNeedsVarRef(obj) {
			return alias + ".value"
		}
		return alias
	}
	if constObj, ok := obj.(*types.Const); ok && !raw {
		if constValue, ok := lowerConstantValueForType(constObj.Val(), constObj.Type()); ok {
			return constValue
		}
	}
	if imported, ok := o.lowerImportedIdent(ctx, obj, value, raw); ok {
		return imported
	}

	// Read a variable declared in another file of this package through
	// that file's module alias.
	if alias := ctx.localValueAlias(obj); alias != "" {
		qualified := alias + "." + value
		if ctx.lazyPackageVars[obj] {
			qualified = o.lazyPackageVarRead(ctx, alias+".", obj)
		}
		if raw {
			return qualified
		}
		return o.lowerPackageVarReadValue(ctx, obj, qualified)
	}

	// Read a variable of this file, unboxed unless raw.
	if raw {
		return value
	}
	if ctx.lazyPackageVars[obj] {
		return o.lowerPackageVarReadValue(ctx, obj, o.lazyPackageVarRead(ctx, "", obj))
	}
	if obj != nil && ctx.model.objectNeedsVarRef(obj) {
		return value + ".value"
	}
	return value
}

// lowerImportedIdent lowers obj when it belongs to an imported package,
// qualifying value by the import alias.
func (o *LoweringOwner) lowerImportedIdent(ctx lowerFileContext, obj types.Object, value string, raw bool) (string, bool) {
	// Find the import alias of the object's package.
	if obj == nil || obj.Pkg() == nil || ctx.semPkg == nil || obj.Pkg().Path() == ctx.semPkg.pkgPath {
		return "", false
	}
	alias := ctx.importPaths[obj.Pkg().Path()]
	if alias == "" {
		return "", false
	}

	// Qualify the object, reading a lazy variable through its getter.
	qualified := alias + "." + value
	if packageVarIsLazy(ctx, obj) {
		qualified = o.lazyPackageVarRead(ctx, alias+".", obj)
	}
	if raw {
		return qualified, true
	}
	return o.lowerPackageVarReadValue(ctx, obj, qualified), true
}

func (o *LoweringOwner) lowerPackageVarReadValue(ctx lowerFileContext, obj types.Object, value string) string {
	if obj == nil || ctx.model == nil || !ctx.model.objectNeedsVarRef(obj) {
		return value
	}
	if varObj, ok := obj.(*types.Var); ok && packageVarReadNeedsPointerValue(varObj.Type()) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
			"<" + o.tsNonNilTypeFor(ctx, varObj.Type()) + ">(" + value + ")"
	}
	return value + ".value"
}

func objectForIdent(ctx lowerFileContext, ident *ast.Ident) types.Object {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil
	}
	if obj := ctx.semPkg.source.TypesInfo.Uses[ident]; obj != nil {
		return obj
	}
	return ctx.semPkg.source.TypesInfo.Defs[ident]
}

func objectForValueExpr(ctx lowerFileContext, expr ast.Expr) types.Object {
	switch typed := expr.(type) {
	case *ast.Ident:
		return objectForIdent(ctx, typed)
	case *ast.SelectorExpr:
		if ctx.semPkg == nil || ctx.semPkg.source == nil {
			return nil
		}
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil {
			return nil
		}
		return ctx.semPkg.source.TypesInfo.Uses[typed.Sel]
	default:
		return nil
	}
}

func objectNeedsVarRef(ctx lowerFileContext, obj types.Object) bool {
	if obj == nil || ctx.model == nil {
		return false
	}
	if ctx.model.objectNeedsVarRef(obj) {
		return true
	}
	if obj.Pkg() == nil {
		return false
	}
	semPkg := ctx.model.packageByPath(obj.Pkg().Path())
	return semPkg != nil && semPkg.varRefNames[obj.Name()]
}

func (o *LoweringOwner) lowerCallExpr(ctx lowerFileContext, expr *ast.CallExpr) (string, []Diagnostic) {
	// Lower built-in constructors and explicit conversions before ordinary calls.
	if ident, ok := expr.Fun.(*ast.Ident); ok && isBuiltinCallTarget(ctx, ident) {
		switch ident.Name {
		case "make":
			return o.lowerMakeExpr(ctx, expr)
		case "new":
			return o.lowerNewExpr(ctx, expr)
		case "copy":
			if call, diagnostics, ok := o.lowerByteCopyRanges(ctx, expr); ok {
				return call, diagnostics
			}
		}
	}
	if targetType := typeFromExpr(ctx, expr.Fun); targetType != nil {
		return o.lowerConversionExpr(ctx, expr, targetType)
	}

	// A call that passes a callback parameter on calls the twin of its callee.
	args, diagnostics := o.lowerCallArgs(ctx, expr, callTargetSignature(ctx, expr.Fun))
	ctx.twinCallee = reflectTwinCallee(ctx, expr)
	if fun, ok := unwrapParenExpr(expr.Fun).(*ast.FuncLit); ok {
		callee, async, calleeDiagnostics := o.lowerFuncLitCallCallee(ctx, fun)
		call := "(" + callee + ")(" + strings.Join(args, ", ") + ")"
		if async {
			call = "await " + call
			if ctx.deferState != nil {
				ctx.deferState.async = true
			}
		}
		return call, append(diagnostics, calleeDiagnostics...)
	}

	// Dispatch the remaining calls according to their callee's syntax.
	switch fun := expr.Fun.(type) {
	case *ast.Ident:
		if isBuiltinCallTarget(ctx, fun) {
			switch fun.Name {
			case "println", "print":
				helper := RuntimeHelperPrintln
				if fun.Name == "print" {
					helper = RuntimeHelperPrint
				}
				// The print helpers render operands through the async
				// MaybePromise convention, so the write is awaited to keep
				// host output in Go call order relative to other awaited
				// writers.
				if ctx.deferState != nil {
					ctx.deferState.async = true
				}
				args = o.lowerPrintArgs(ctx, expr, args)
				return "await " + o.runtimeOwner.QualifiedHelper(helper) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "append":
				// Appended values copy at the argument boundary, before callers
				// can reuse a struct or array used to build the slice. The
				// helper copies those of a type parameter.
				if len(expr.Args) > 0 {
					if slice, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0])).Underlying().(*types.Slice); ok && !isTypeParamType(slice.Elem()) {
						for idx := 1; idx < len(args); idx++ {
							if expr.Ellipsis != token.NoPos && idx == len(args)-1 {
								continue
							}
							args[idx] = o.lowerValueForTarget(ctx, expr.Args[idx], slice.Elem(), args[idx])
						}
					}
				}
				appendHelper := o.runtimeOwner.QualifiedHelper(RuntimeHelperAppend)
				// Values of a type that the arguments above already copied, and
				// that is not a byte, append without the general helper: one
				// value with appendOne, and more with appendValues, which takes
				// the element hint before them.
				hintFirst := false
				if expr.Ellipsis == token.NoPos && len(args) >= 2 {
					if slice, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Slice); ok &&
						!isByteType(slice.Elem()) && !isTypeParamType(slice.Elem()) {
						appendHelper = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendOne)
						if len(args) > 2 {
							appendHelper = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendValues)
							hintFirst = true
						}
					}
				}
				if expr.Ellipsis != token.NoPos && len(args) > 1 {
					last := len(args) - 1
					spread := args[last]
					if isStringType(ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[len(expr.Args)-1])) {
						spread = o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToBytes) + "(" + spread + ")"
					}
					args[last] = spread
					appendHelper = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendSlice)
				}
				if len(args) > 0 && args[0] == "null" {
					if slice, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Slice); ok {
						appendHelper += "<" + o.tsTypeFor(ctx, slice.Elem()) + ">"
					}
				}
				// Most zeros are inferred from appended values. Carry static
				// metadata only when the dynamic value can differ from the Go
				// slice element zero.
				elemHint := ""
				if slice, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Slice); ok {
					if isByteType(slice.Elem()) {
						elemHint = o.runtimeOwner.QualifiedHelper(RuntimeHelperByteSliceHint)
					} else if _, hint := typedSliceArray(slice.Elem()); hint != "" {
						elemHint = o.runtimeOwner.QualifiedHelper(RuntimeHelperTypedSliceHints) + "." + hint
					} else if appendZeroNeedsStaticHint(slice.Elem()) {
						zero := o.lowerDeclarationZeroValueExpr(ctx, slice.Elem())
						zeroHint := ""
						switch {
						case zero == "null" || strings.HasPrefix(zero, "null as ") || strings.HasPrefix(zero, "null! as "):
							zeroHint = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendZeros) + ".nil"
						case isComplexType(slice.Elem()):
							zeroHint = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendZeros) + ".complex"
						default:
							zeroFactory := "() => (" + zero + " as " + o.tsSliceElemTypeFor(ctx, slice.Elem()) + ")"
							zeroHint = o.runtimeOwner.QualifiedHelper(RuntimeHelperAppendZero) +
								"(" + zeroFactory + ")"
						}
						elemHint = zeroHint
					}
				}

				// The hint follows the values, or precedes them for appendValues.
				switch {
				case hintFirst && elemHint == "":
					args = slices.Insert(args, 1, "undefined")
				case hintFirst:
					args = slices.Insert(args, 1, elemHint)
				case elemHint != "":
					args = append(args, elemHint)
				}
				return appendHelper + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "cap":
				if len(expr.Args) == 1 {
					args[0] = o.lowerArrayPointerTarget(ctx, args[0], ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0]))
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperCap) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "clear":
				// A factory gives the zero value of the element type, which
				// the runtime cannot tell from the elements: a struct or
				// array element is cleared to a zero value of its own, and a
				// 64 bit word held as a bigint to the number zero.
				if sliceType, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0])).Underlying().(*types.Slice); ok && !isTypeParamType(sliceType.Elem()) {
					args = append(args, "() => "+o.lowerZeroValueExprFor(ctx, sliceType.Elem()))
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperClear) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "copy":
				// Struct elements are copied in place, as Go copies memory.
				if sliceType, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0])).Underlying().(*types.Slice); ok && isStructValueType(sliceType.Elem()) {
					args = append(args, "true")
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperCopy) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "delete":
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperDeleteMapEntry) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "len":
				if len(expr.Args) == 1 {
					argType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Args[0])
					args[0] = o.lowerArrayPointerTarget(ctx, args[0], argType)
					// The length of a string or slice, known by its static
					// type, is read without the general len dispatch.
					if _, isTypeParam := types.Unalias(argType).(*types.TypeParam); !isTypeParam && argType != nil {
						switch underlying := types.Unalias(argType).Underlying().(type) {
						case *types.Basic:
							if underlying.Info()&types.IsString != 0 {
								return o.runtimeOwner.QualifiedHelper(RuntimeHelperStringLen) + "(" + args[0] + ")", diagnostics
							}
						case *types.Slice:
							if length, ok := loopWindowLen(ctx, expr.Args[0]); ok {
								return length, diagnostics
							}
							return o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceLen) + "(" + args[0] + ")", diagnostics
						}
					}
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperLen) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "max":
				return o.lowerMinMaxBuiltin(ctx, expr, args, true), diagnostics
			case "min":
				return o.lowerMinMaxBuiltin(ctx, expr, args, false), diagnostics
			case "complex":
				if isComplex64Type(ctx.semPkg.source.TypesInfo.TypeOf(expr)) && len(args) == 2 {
					return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + strings.Join(args, ", ") + ")", diagnostics
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperComplex) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "real":
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperReal) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "imag":
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperImag) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "panic":
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperPanic) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "recover":
				if ctx.recoveringPanic {
					args = []string{recoveringPanicLocal}
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperRecover) + "(" + strings.Join(args, ", ") + ")", diagnostics
			case "close":
				if len(args) != 1 {
					return "undefined", append(diagnostics, ctx.unsupportedAt(expr, "call", ctx.semPkg.pkgPath, "close requires one argument"))
				}
				if isMadeLocal(ctx, expr.Args[0]) {
					return args[0] + ".close()", diagnostics
				}
				return o.runtimeOwner.QualifiedHelper(RuntimeHelperCloseChannel) + "(" + args[0] + ")", diagnostics
			}
		}
		if genericFunctionSignature(ctx, fun) != nil && o.calleeTakesTypeArgs(ctx, fun) {
			args = append([]string{o.genericTypeArgsExpr(ctx, fun, nil)}, args...)
		}
		args = o.appendSlicesGrowZeroFactory(ctx, fun, expr, args)
		callee := o.lowerCallableExpr(ctx, fun, reflectTwinCallName(ctx, fun, o.lowerIdent(ctx, fun, false)))
		call := callee + "(" + strings.Join(args, ", ") + ")"
		return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
	case *ast.SelectorExpr:
		if selection := ctx.semPkg.source.TypesInfo.Selections[fun]; selection != nil && selection.Kind() == types.MethodVal {
			if typeParam := receiverTypeParam(selection.Recv()); typeParam != nil {
				receiverExpr, receiverDiagnostics := o.lowerExpr(ctx, fun.X)
				diagnostics = append(diagnostics, receiverDiagnostics...)
				if !typeParamInScope(ctx, typeParam) {
					call := receiverExpr + "." + fun.Sel.Name + "(" + strings.Join(args, ", ") + ")"
					return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
				}
				methodArgs := append([]string{"__typeArgs", strconv.Quote(typeParam.Obj().Name()), strconv.Quote(fun.Sel.Name), receiverExpr}, args...)
				call := o.runtimeOwner.QualifiedHelper(RuntimeHelperCallGenericMethod) + "(" + strings.Join(methodArgs, ", ") + ")"
				return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
			}
			// A generic method on a plain receiver takes its own type dictionary.
			if genericFunctionSignature(ctx, fun) != nil &&
				len(genericReceiverTypeParams(selection.Recv())) == 0 &&
				!o.callUsesOverridePackage(ctx, fun) {
				args = append([]string{o.genericTypeArgsExpr(ctx, fun, nil)}, args...)
			}
			if genericArgs := o.genericReceiverTypeArgsExpr(ctx, selection); genericArgs != "" &&
				!o.callUsesOverridePackage(ctx, fun) {
				if isInterfaceType(selection.Recv()) {
					receiverExpr, receiverDiagnostics := o.lowerMethodReceiverExpr(ctx, fun.X, selection)
					diagnostics = append(diagnostics, receiverDiagnostics...)
					callArgs := []string{receiverExpr, strconv.Quote(fun.Sel.Name), genericArgs}
					callArgs = append(callArgs, args...)
					call := o.runtimeOwner.QualifiedHelper(RuntimeHelperCallInterfaceMethod) +
						"(" + strings.Join(callArgs, ", ") + ")"
					return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
				}
				args = append([]string{genericArgs}, args...)
			}
			receiver := methodReceiverNamedType(selection.Obj())
			if receiver == nil {
				receiver = receiverNamedType(selection.Recv())
			}
			if namedNonInterfaceNonStructType(receiver) {
				return o.lowerNamedReceiverMethodCall(ctx, expr, args, diagnostics)
			}
			if call, callDiagnostics, ok := o.lowerPointerReceiverMethodCall(ctx, fun, selection, args, ""); ok {
				return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, callDiagnostics...)
			}
			// A method that observes its receiver takes the address of a
			// struct value.
			if call, callDiagnostics, ok := o.lowerIdentityReceiverMethodCall(ctx, fun, selection, args); ok {
				return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, callDiagnostics...)
			}
			receiverExpr, receiverDiagnostics := o.lowerMethodReceiverExpr(ctx, fun.X, selection)
			diagnostics = append(diagnostics, receiverDiagnostics...)
			call := receiverExpr + "." + reflectTwinCallName(ctx, fun, fun.Sel.Name) + "(" + strings.Join(args, ", ") + ")"
			return o.awaitCallIfNeeded(ctx, expr, call), diagnostics
		}
		if size, ok := o.lowerUnsafeSize(ctx, expr); ok {
			return size, nil
		}
		selector, selectorDiagnostics := o.lowerSelectorExpr(ctx, fun)
		selector = reflectTwinCallName(ctx, fun, selector)
		if genericFunctionSignature(ctx, fun) != nil && o.calleeTakesTypeArgs(ctx, fun) {
			args = append([]string{o.genericTypeArgsExpr(ctx, fun, nil)}, args...)
		}
		args = o.appendSlicesGrowZeroFactory(ctx, fun, expr, args)
		if unsafePackageFunction(ctx, fun, "Add") {
			addArgs, addDiagnostics := o.lowerUnsafeAddArgs(ctx, expr, args)
			args = addArgs
			diagnostics = append(diagnostics, addDiagnostics...)
		}
		// unsafe.Slice of typed array elements views the memory that its
		// pointer points into as those elements, so it is told their kind, or
		// the layout of other elements that do not tell theirs.
		if unsafePackageFunction(ctx, fun, "Slice") {
			if slice, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Slice); ok {
				if _, hint := typedSliceArray(slice.Elem()); hint != "" {
					args = append(args, strconv.Quote(hint))
				} else if layout := o.storedLayoutArg(ctx, slice.Elem()); layout != "" {
					args = append(args, "undefined", layout)
				}
			}
		}
		call := o.lowerCallableExpr(ctx, fun, selector) + "(" + strings.Join(args, ", ") + ")"
		if unsafePackageFunction(ctx, fun, "Slice") {
			call = "(" + call + " as " + o.tsTypeFor(ctx, ctx.semPkg.source.TypesInfo.TypeOf(expr)) + ")"
		}
		return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, selectorDiagnostics...)
	case *ast.IndexExpr:
		if signature := callTargetSignature(ctx, fun); signature != nil {
			if callTargetSignature(ctx, fun.X) != nil {
				callee, calleeDiagnostics := o.lowerUnboundExpr(ctx, fun.X)
				if o.calleeTakesTypeArgs(ctx, fun.X) {
					args = append([]string{o.genericTypeArgsExpr(ctx, fun.X, []ast.Expr{fun.Index})}, args...)
				}
				args = o.appendSlicesGrowZeroFactory(ctx, fun.X, expr, args)
				call := o.lowerCallableExpr(ctx, fun.X, callee) + "(" + strings.Join(args, ", ") + ")"
				return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, calleeDiagnostics...)
			}
			callee, calleeDiagnostics := o.lowerExpr(ctx, fun)
			call := o.lowerCallableExpr(ctx, fun, callee) + "(" + strings.Join(args, ", ") + ")"
			return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, calleeDiagnostics...)
		}
	case *ast.IndexListExpr:
		if signature, _ := ctx.semPkg.source.TypesInfo.TypeOf(fun).(*types.Signature); signature != nil {
			callee, calleeDiagnostics := o.lowerUnboundExpr(ctx, fun.X)
			if o.calleeTakesTypeArgs(ctx, fun.X) {
				args = append([]string{o.genericTypeArgsExpr(ctx, fun.X, fun.Indices)}, args...)
			}
			args = o.appendSlicesGrowZeroFactory(ctx, fun.X, expr, args)
			call := o.lowerCallableExpr(ctx, fun.X, callee) + "(" + strings.Join(args, ", ") + ")"
			return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, calleeDiagnostics...)
		}
	case *ast.CallExpr:
		callee, calleeDiagnostics := o.lowerCallExpr(ctx, fun)
		if strings.HasPrefix(callee, "await ") {
			callee = "(" + callee + ")"
		}
		callee = o.lowerCallableExpr(ctx, fun, callee)
		call := callee + "(" + strings.Join(args, ", ") + ")"
		if strings.HasPrefix(callee, "(await ") && ctx.deferState != nil {
			ctx.deferState.async = true
		}
		return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, calleeDiagnostics...)
	default:
		if callTargetSignature(ctx, expr.Fun) != nil {
			callee, calleeDiagnostics := o.lowerExpr(ctx, expr.Fun)
			if strings.HasPrefix(callee, "await ") {
				callee = "(" + callee + ")"
			}
			call := o.lowerCallableExpr(ctx, expr.Fun, callee) + "(" + strings.Join(args, ", ") + ")"
			return o.awaitCallIfNeeded(ctx, expr, call), append(diagnostics, calleeDiagnostics...)
		}
		return "undefined", append(diagnostics, ctx.unsupportedAt(expr.Fun, "call", ctx.semPkg.pkgPath, errors.Errorf("unsupported call target %T", expr.Fun).Error()))
	}
	return "undefined", append(diagnostics, ctx.unsupportedAt(expr.Fun, "call", ctx.semPkg.pkgPath, errors.Errorf("unsupported call target %T", expr.Fun).Error()))
}

func (o *LoweringOwner) lowerCallableExpr(ctx lowerFileContext, expr ast.Expr, callee string) string {
	if callTargetNeedsNonNull(ctx, expr) {
		return callee + "!"
	}
	return callee
}

// lowerCallArgs lowers the arguments of a call against the callee's
// signature. Variadic arguments are packed into a slice, except for calls to
// override packages, which take them as TypeScript rest parameters.
func (o *LoweringOwner) lowerCallArgs(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	signature *types.Signature,
) ([]string, []Diagnostic) {
	// An ordinary call keeps its arguments in place, passes its position to
	// a function that takes it (see callSiteArg), and asks for the results it
	// may borrow (see collectBorrowCalls).
	if ctx.hoistArgsCall != expr || ctx.hoistedArgs == nil {
		if args, diagnostics, ok := o.lowerSliceBoundsCallArgs(ctx, expr, signature); ok {
			return args, diagnostics
		}
		args, diagnostics := o.lowerCallArgValues(ctx, expr, signature, o.callUsesOverridePackage(ctx, expr.Fun))
		if site, ok := o.callSiteArg(ctx, expr); ok {
			args = append(args, site)
		}
		if flag, ok := borrowCallArg(ctx, expr); ok {
			args = append(args, flag)
		}
		return args, diagnostics
	}

	// The arguments of a deferred or go call are evaluated where the
	// statement runs, so each is stored in a temporary that the call reads.
	hoisted := ctx.hoistedArgs
	overrideCall := !ctx.hoistedCallee && o.callUsesOverridePackage(ctx, expr.Fun)
	ctx.hoistArgsCall, ctx.hoistedArgs, ctx.hoistedCallee = nil, nil, false
	args, diagnostics := o.lowerCallArgValues(ctx, expr, signature, overrideCall)

	// A literal needs no temporary; the others are stored, a spread keeping
	// its marker on the temporary.
	for idx, arg := range args {
		if isHoistFreeArg(arg) {
			continue
		}
		spread := strings.HasPrefix(arg, "...")
		value := arg
		if spread {
			value = strings.TrimPrefix(arg, "...")
		}
		temp := ctx.tempName("DeferArg")
		*hoisted = append(*hoisted, "const "+temp+" = "+value)
		if spread {
			temp = "..." + temp
		}
		args[idx] = temp
	}
	return args, diagnostics
}

// isHoistFreeArg reports whether a lowered argument is a literal, whose value
// does not depend on when it is evaluated.
func isHoistFreeArg(arg string) bool {
	if arg == "null" || arg == "undefined" || arg == "true" || arg == "false" {
		return true
	}
	if _, err := strconv.ParseFloat(arg, 64); err == nil {
		return true
	}
	if len(arg) >= 2 && arg[0] == '"' && arg[len(arg)-1] == '"' && !strings.ContainsAny(arg[1:len(arg)-1], "\\\"") {
		return true
	}
	return false
}

// lowerCallArgValues lowers the arguments of a call (see lowerCallArgs).
// overrideCall is whether the call is made directly to an override package,
// whose TypeScript signatures differ from the Go shape.
func (o *LoweringOwner) lowerCallArgValues(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	signature *types.Signature,
	overrideCall bool,
) ([]string, []Diagnostic) {
	// Override callbacks may suspend only when the override awaits them.
	allowAsyncOverrideCallback := !overrideCall ||
		o.overrideCallNeedsAwait(ctx, expr.Fun) ||
		o.callbackOverrideCallNeedsAwait(ctx, expr)

	// Spread tuple arguments and special override shapes have their own paths.
	if args, diagnostics, ok := o.lowerTupleCallArgs(ctx, expr, signature, overrideCall); ok {
		return args, diagnostics
	}
	if overrideCall && isProtobufTextWriteStringerCall(ctx, expr.Fun) {
		return o.lowerProtobufTextWriteStringerArgs(ctx, expr, signature, allowAsyncOverrideCallback)
	}
	if signature == nil || !signature.Variadic() || isBuiltinCallTarget(ctx, expr.Fun) {
		return o.lowerFixedCallArgs(ctx, expr, signature, overrideCall, allowAsyncOverrideCallback)
	}
	if overrideCall {
		return o.lowerOverrideVariadicCallArgs(ctx, expr, signature, allowAsyncOverrideCallback)
	}

	// Lower the fixed arguments in place and collect the variadic ones.
	params := signature.Params()
	fixedCount := params.Len() - 1
	variadicType := params.At(fixedCount).Type()
	args := make([]string, 0, params.Len())
	var variadicArgs []string
	var diagnostics []Diagnostic
	for idx, arg := range expr.Args {
		targetType := variadicType
		if idx < fixedCount {
			targetType = params.At(idx).Type()
		}
		lowered, argDiagnostics := o.lowerCallArgExpr(ctx, arg, targetType, allowAsyncOverrideCallback)
		diagnostics = append(diagnostics, argDiagnostics...)
		if idx < fixedCount {
			args = append(args, o.lowerCallArgForTarget(ctx, arg, targetType, lowered, false))
			continue
		}
		if expr.Ellipsis != token.NoPos && idx == len(expr.Args)-1 {
			lowered = o.lowerCallArgForTarget(ctx, arg, targetType, lowered, false)
			// A slice of a named type, such as a generic named slice whose
			// TypeScript type has an any element, is passed as the variadic
			// parameter's slice type.
			if argType := ctx.semPkg.source.TypesInfo.TypeOf(arg); argType != nil && !types.Identical(argType, variadicType) {
				lowered = "(" + lowered + " as " + o.tsTypeFor(ctx, variadicType) + ")"
			}
			args = append(args, lowered)
			continue
		}
		if slice, ok := types.Unalias(variadicType).Underlying().(*types.Slice); ok {
			lowered = o.lowerCallArgForTarget(ctx, arg, slice.Elem(), lowered, false)
		}
		variadicArgs = append(variadicArgs, lowered)
	}

	// Pack the variadic arguments, unless a slice was passed with ellipsis.
	if len(expr.Args) < fixedCount || (expr.Ellipsis != token.NoPos && len(args) == params.Len()) {
		return args, diagnostics
	}
	if len(variadicArgs) == 0 {
		return append(args, "null"), diagnostics
	}
	if slice, ok := types.Unalias(variadicType).Underlying().(*types.Slice); ok {
		return append(args, o.packedSliceExpr(slice.Elem(), o.tsTypeFor(ctx, slice.Elem()), variadicArgs)), diagnostics
	}
	args = append(args, o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayToSlice)+
		"<any>(["+strings.Join(variadicArgs, ", ")+"])")
	return args, diagnostics
}

// packedSliceExpr returns a new slice of the lowered values, of elements of
// type elem spelled elemType, held in the typed array of such elements other
// than bytes if there is one, as a slice literal is. The typed array's cast is
// parenthesized, so an index or a non-null assertion applies to the slice.
func (o *LoweringOwner) packedSliceExpr(elem types.Type, elemType string, values []string) string {
	if typedArray, hint := typedSliceArray(elem); typedArray != "" && hint != "byte" {
		return "(" + o.runtimeOwner.QualifiedHelper(RuntimeHelperTypedSliceOf) +
			"(" + typedArray + ", [" + strings.Join(values, ", ") + "]) as $.Slice<" + elemType + ">)"
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayToSlice) +
		"<" + elemType + ">([" + strings.Join(values, ", ") + "])"
}

// lowerOverrideVariadicCallArgs lowers the arguments of a variadic call to an
// override package, whose TypeScript signature takes the variadic arguments as
// a rest parameter. A function value passed to a fixed callback parameter that
// the override calls without awaiting is adapted to return synchronously.
func (o *LoweringOwner) lowerOverrideVariadicCallArgs(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	signature *types.Signature,
	allowAsyncOverrideCallback bool,
) ([]string, []Diagnostic) {
	// Each argument after the fixed ones targets the variadic element type.
	params := signature.Params()
	fixedCount := params.Len() - 1
	elemType := params.At(fixedCount).Type()
	if slice, ok := types.Unalias(elemType).Underlying().(*types.Slice); ok {
		elemType = slice.Elem()
	}

	// Lower each argument and spread a slice passed with ellipsis.
	args := make([]string, 0, len(expr.Args))
	var diagnostics []Diagnostic
	for idx, arg := range expr.Args {
		param := params.At(min(idx, fixedCount))
		allowAsyncCallback := allowAsyncOverrideCallback || o.overrideAwaitsCallback(ctx, expr.Fun, param.Name())
		lowered, argDiagnostics := o.lowerCallArgExpr(ctx, arg, param.Type(), allowAsyncCallback)
		diagnostics = append(diagnostics, argDiagnostics...)
		switch {
		case idx < fixedCount:
			lowered = o.lowerCallArgForTarget(ctx, arg, param.Type(), lowered, true)
			if !allowAsyncCallback {
				lowered = o.lowerSyncCallbackArg(ctx, arg, param.Type(), lowered)
			}
		case expr.Ellipsis != token.NoPos && idx == len(expr.Args)-1:
			lowered = "...(" + o.lowerCallArgForTarget(ctx, arg, param.Type(), lowered, true) + " ?? [])"
		default:
			lowered = o.lowerCallArgForTarget(ctx, arg, elemType, lowered, true)
		}
		args = append(args, lowered)
	}
	return args, diagnostics
}

// lowerTupleCallArgs lowers a call whose only argument is a call returning
// several values, as in f(g()). The results fill the parameters in order,
// each converted to its parameter type. For a variadic f the results past the
// fixed parameters are packed into the variadic slice, or passed as rest
// arguments to an override package.
func (o *LoweringOwner) lowerTupleCallArgs(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	signature *types.Signature,
	overrideCall bool,
) ([]string, []Diagnostic, bool) {
	// Only a lone multi-value call argument spreads over the parameters.
	if signature == nil || len(expr.Args) != 1 || expr.Ellipsis != token.NoPos ||
		isBuiltinCallTarget(ctx, expr.Fun) {
		return nil, nil, false
	}
	sourceResults := tupleResultTypes(ctx, expr.Args[0])
	if sourceResults == nil || sourceResults.Len() < 2 {
		return nil, nil, false
	}

	// The results must cover the fixed parameters, and match them exactly
	// for a non-variadic callee, which an override does not take as a tuple.
	params := signature.Params()
	variadic := signature.Variadic()
	fixedCount := params.Len()
	var elemType types.Type
	if variadic {
		fixedCount--
		elemType = params.At(fixedCount).Type().Underlying().(*types.Slice).Elem()
	}
	if variadic && sourceResults.Len() < fixedCount ||
		!variadic && (overrideCall || sourceResults.Len() != params.Len()) {
		return nil, nil, false
	}

	// Convert each result, read from the tuple placeholder, to its target.
	value, diagnostics := o.lowerTupleExpr(ctx, expr.Args[0])
	var parts, partTypes, packed []string
	changed := false
	for idx := range sourceResults.Len() {
		target := elemType
		if idx < fixedCount {
			target = params.At(idx).Type()
		}
		part := "__goscriptTupleArg[" + strconv.Itoa(idx) + "]"
		converted := o.lowerValueForTargetTypes(ctx, target, sourceResults.At(idx).Type(), part, false)
		changed = changed || converted != part
		if idx >= fixedCount && !overrideCall {
			packed = append(packed, converted)
			continue
		}
		parts = append(parts, converted)
		partTypes = append(partTypes, o.tsTypeFor(ctx, target))
	}

	// A non-override variadic call takes the rest as one slice argument.
	if variadic && !overrideCall {
		slice := "null"
		if len(packed) > 0 {
			slice = o.packedSliceExpr(elemType, o.tsTypeFor(ctx, elemType), packed)
		}
		parts = append(parts, slice)
		partTypes = append(partTypes, o.tsTypeFor(ctx, params.At(fixedCount).Type()))
	}

	// Results that fill the parameters with no conversion spread directly.
	if !variadic && !changed {
		return []string{"...(" + o.parenthesizedTupleCast(ctx, value, params) + ")"}, diagnostics, true
	}
	temp := ctx.tempName("TupleArg")
	for idx, part := range parts {
		parts[idx] = strings.ReplaceAll(part, "__goscriptTupleArg", temp)
	}
	body := "const " + temp + " = " + value + "; return [" + strings.Join(parts, ", ") + "] as [" + strings.Join(partTypes, ", ") + "]"
	if o.nodeAwaits(ctx, expr.Args[0]) {
		return []string{"...(await (async () => { " + body + " })())"}, diagnostics, true
	}
	return []string{"...(() => { " + body + " })()"}, diagnostics, true
}

func (o *LoweringOwner) parenthesizedTupleCast(ctx lowerFileContext, value string, params *types.Tuple) string {
	if strings.HasPrefix(value, "await ") {
		return "(" + value + ") as " + o.tupleTypeForParams(ctx, params)
	}
	return value + " as " + o.tupleTypeForParams(ctx, params)
}

func (o *LoweringOwner) tupleTypeForParams(ctx lowerFileContext, params *types.Tuple) string {
	if params == nil || params.Len() == 0 {
		return "[]"
	}
	parts := make([]string, 0, params.Len())
	for v := range params.Variables() {
		parts = append(parts, o.tsTypeFor(ctx, v.Type()))
	}
	return "[" + strings.Join(parts, ", ") + "]"
}

func (o *LoweringOwner) lowerProtobufTextWriteStringerArgs(
	ctx lowerFileContext,
	expr *ast.CallExpr,
	signature *types.Signature,
	allowAsyncOverrideCallback bool,
) ([]string, []Diagnostic) {
	var params *types.Tuple
	if signature != nil {
		params = signature.Params()
	}
	args := make([]string, 0, len(expr.Args))
	var diagnostics []Diagnostic
	for idx, arg := range expr.Args {
		var targetType types.Type
		if params != nil && idx < params.Len() {
			targetType = params.At(idx).Type()
		}
		if idx == 1 {
			if sourceSignature := sourceFunctionSignatureForCall(ctx, expr.Fun); sourceSignature != nil && sourceSignature.Params() != nil && sourceSignature.Params().Len() > idx {
				if constraint := typeParamInterfaceConstraint(sourceSignature.Params().At(idx).Type()); constraint != nil {
					targetType = constraint
				}
			}
		}
		lowered, argDiagnostics := o.lowerCallArgExpr(ctx, arg, targetType, allowAsyncOverrideCallback)
		diagnostics = append(diagnostics, argDiagnostics...)
		if targetType != nil {
			lowered = o.lowerCallArgForTarget(ctx, arg, targetType, lowered, true)
		}
		args = append(args, lowered)
	}
	return args, diagnostics
}

func isProtobufTextWriteStringerCall(ctx lowerFileContext, fun ast.Expr) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	fn := calledFunction(ctx.semPkg.source, fun)
	return fn != nil &&
		fn.Pkg() != nil &&
		fn.Pkg().Path() == "github.com/aperturerobotics/protobuf-go-lite" &&
		fn.Name() == "TextWriteStringer"
}

// lowerFixedCallArgs lowers each argument against its parameter, if any. A
// function value passed to an override callback parameter that the override
// calls without awaiting is adapted to return synchronously.
func (o *LoweringOwner) lowerFixedCallArgs(
	ctx lowerFileContext,
	call *ast.CallExpr,
	signature *types.Signature,
	overrideCall bool,
	allowAsyncOverrideCallback bool,
) ([]string, []Diagnostic) {
	// A call without a known signature lowers its arguments untyped.
	var params *types.Tuple
	if signature != nil {
		params = signature.Params()
	}

	// A struct parameter that the called function only reads takes the
	// caller's value without a copy (see funcParamsReadOnly), and a
	// transient pointer parameter a new reference to a field (see
	// markTransientPointers).
	var paramsReadOnly []valueReadOnlyKind
	var paramsTransient []bool
	calleeAsync := false
	if fn := calledFunction(ctx.semPkg.source, ast.Unparen(call.Fun)); fn != nil && !overrideCall {
		if semFn := ctx.model.semanticFunctionFor(fn); semFn != nil {
			paramsReadOnly = semFn.paramsReadOnly
			calleeAsync = o.functionAsync(ctx, fn)
			if !isMethodExprCall(ctx.semPkg.source, call) {
				paramsTransient = semFn.paramsTransient
			}
		}
	}

	// Lower each argument against its parameter.
	args := make([]string, 0, len(call.Args))
	var diagnostics []Diagnostic
	for idx, expr := range call.Args {
		// An argument without a parameter lowers untyped, as does a call that
		// passes each of its results to a builtin such as println.
		_, tuple := ctx.semPkg.source.TypesInfo.TypeOf(expr).(*types.Tuple)
		if tuple || idx >= params.Len() {
			lowered, exprDiagnostics := o.lowerCallArgExpr(ctx, expr, nil, allowAsyncOverrideCallback)
			diagnostics = append(diagnostics, exprDiagnostics...)
			if tuple {
				lowered = "..." + lowered
			}
			args = append(args, lowered)
			continue
		}

		// Other arguments lower against their parameters, and a read-only
		// struct parameter shares the value.
		param := params.At(idx)
		allowAsyncCallback := allowAsyncOverrideCallback || o.overrideAwaitsCallback(ctx, call.Fun, param.Name())
		lowered, exprDiagnostics := o.lowerFixedCallArg(ctx, expr, param.Type(), allowAsyncCallback, idx < len(paramsTransient) && paramsTransient[idx])
		diagnostics = append(diagnostics, exprDiagnostics...)
		if idx < len(paramsReadOnly) && !ctx.copyValues &&
			types.Identical(ctx.semPkg.source.TypesInfo.TypeOf(expr), param.Type()) &&
			valueReadOnlyArg(ctx, paramsReadOnly[idx], calleeAsync, expr) {
			args = append(args, lowered)
			continue
		}
		lowered = o.lowerCallArgForTarget(ctx, expr, param.Type(), lowered, overrideCall)
		if !allowAsyncCallback {
			lowered = o.lowerSyncCallbackArg(ctx, expr, param.Type(), lowered)
		}
		args = append(args, lowered)
	}
	return args, diagnostics
}

// lowerFixedCallArg lowers the argument expr of a parameter of type
// targetType. The address of a field passed to a transient parameter is a
// new reference to the field.
func (o *LoweringOwner) lowerFixedCallArg(ctx lowerFileContext, expr ast.Expr, targetType types.Type, overrideCall bool, transient bool) (string, []Diagnostic) {
	if transient {
		if selector, selection := fieldAddressOperand(ctx, expr); selector != nil {
			return o.lowerTransientFieldAddress(ctx, selector, selection)
		}
	}
	return o.lowerCallArgExpr(ctx, expr, targetType, overrideCall)
}

// fieldAddressOperand returns the field selection x.f of expr when it is
// the address &x.f of a field, which a transient parameter may take as a new
// reference.
func fieldAddressOperand(ctx lowerFileContext, expr ast.Expr) (*ast.SelectorExpr, *types.Selection) {
	// Only the address of a selected field.
	unary, ok := ast.Unparen(expr).(*ast.UnaryExpr)
	if !ok || unary.Op != token.AND {
		return nil, nil
	}
	return fieldSelectionOperand(ctx, unary.X)
}

// fieldSelectionOperand returns expr as a field selection x.f, if it is one.
func fieldSelectionOperand(ctx lowerFileContext, expr ast.Expr) (*ast.SelectorExpr, *types.Selection) {
	// Only a selector that selects a field.
	selector, ok := ast.Unparen(expr).(*ast.SelectorExpr)
	if !ok {
		return nil, nil
	}
	selection := ctx.semPkg.source.TypesInfo.Selections[selector]
	if selection == nil || selection.Kind() != types.FieldVal {
		return nil, nil
	}
	return selector, selection
}

// lowerTransientFieldAddress lowers the address of the field of selector,
// passed to a transient pointer parameter, as a new reference to the field.
func (o *LoweringOwner) lowerTransientFieldAddress(ctx lowerFileContext, selector *ast.SelectorExpr, selection *types.Selection) (string, []Diagnostic) {
	// A field of a named struct type is its own struct object, which needs no
	// reference. A pointer to an anonymous struct is always a reference.
	if namedStructType(ctx.semPkg.source.TypesInfo.TypeOf(selector)) != nil {
		return o.lowerFieldSelectionExpr(ctx, selector, selection, false)
	}

	// Any other field takes a new reference.
	ctx.transientAddress = true
	return o.lowerFieldSelectionExpr(ctx, selector, selection, true)
}

func (o *LoweringOwner) lowerCallArgExpr(
	ctx lowerFileContext,
	expr ast.Expr,
	targetType types.Type,
	overrideCall bool,
) (string, []Diagnostic) {
	if lit, ok := ast.Unparen(expr).(*ast.FuncLit); ok && targetType != nil {
		value, _, diagnostics := o.lowerFuncLitForTarget(ctx, lit, targetType, overrideCall)
		return value, diagnostics
	}
	return o.lowerExpr(ctx, expr)
}

func (o *LoweringOwner) lowerCallArgForTarget(
	ctx lowerFileContext,
	expr ast.Expr,
	targetType types.Type,
	value string,
	overrideCall bool,
) string {
	if overrideCall {
		if constraint := typeParamInterfaceConstraint(targetType); constraint != nil {
			targetType = constraint
		}
	}
	value = o.lowerValueForTarget(ctx, expr, targetType, value)
	if !overrideCall || !isNonEmptyInterfaceType(targetType) {
		return value
	}

	// Override parameters typed as a non-empty interface exclude null. A nilable
	// source collapses a typed nil first; a converted concrete value is never nil
	// but its interface wrapper is typed nullable, so it only needs the assertion.
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if isInterfaceType(sourceType) || isNilableType(sourceType) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValueOrNil) + "(" + value + ")!"
	}
	return parenthesizeAwaitedExpr(value) + "!"
}

// lowerSyncCallbackArg adapts a function value passed to a synchronous
// callback parameter of an override. A function variable, field, or result
// has an async-compatible type, because it may hold an async function, but
// the override calls it without awaiting, so each call must return its result
// synchronously. Function literals and declared functions already have the
// exact type, and a callback without results has nothing to await.
func (o *LoweringOwner) lowerSyncCallbackArg(
	ctx lowerFileContext,
	expr ast.Expr,
	targetType types.Type,
	value string,
) string {
	// Only a callback with results can hand a pending promise to its caller.
	signature := signatureForType(targetType)
	if signature == nil || signature.Results().Len() == 0 {
		return value
	}

	// Nil, literals, and declared functions already have the exact type.
	pkg := ctx.semPkg.source
	if tv, ok := pkg.TypesInfo.Types[expr]; ok && tv.IsNil() {
		return "null"
	}
	switch e := ast.Unparen(expr).(type) {
	case *ast.FuncLit:
		return value
	case *ast.Ident:
		if _, ok := pkg.TypesInfo.Uses[e].(*types.Func); ok {
			return value
		}
	case *ast.SelectorExpr:
		if _, ok := pkg.TypesInfo.Uses[e.Sel].(*types.Func); ok {
			return value
		}
	}

	return o.runtimeOwner.QualifiedHelper(RuntimeHelperSyncFunction) + "(" + value + ")"
}

func typeParamInterfaceConstraint(typ types.Type) types.Type {
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return nil
	}
	iface, ok := types.Unalias(typeParam.Constraint()).Underlying().(*types.Interface)
	if !ok {
		return nil
	}
	iface.Complete()
	if iface.NumMethods() == 0 {
		return nil
	}
	return iface
}

func callTargetSignature(ctx lowerFileContext, expr ast.Expr) *types.Signature {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if typ == nil {
		return nil
	}
	if signature, ok := typ.(*types.Signature); ok {
		return signature
	}
	signature, _ := types.Unalias(typ).Underlying().(*types.Signature)
	return signature
}

func callTargetNeedsNonNull(ctx lowerFileContext, expr ast.Expr) bool {
	if callTargetSignature(ctx, expr) == nil {
		return false
	}
	switch typed := expr.(type) {
	case *ast.FuncLit:
		return false
	case *ast.Ident:
		switch obj := objectForIdent(ctx, typed).(type) {
		case *types.Func, *types.Builtin:
			return false
		case *types.Var:
			return fixedFuncLocal(ctx, obj) == nil
		default:
			return true
		}
	case *ast.SelectorExpr:
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil && selection.Kind() == types.MethodVal {
			return false
		}
		if _, ok := objectForIdent(ctx, typed.Sel).(*types.Func); ok {
			return false
		}
		return true
	default:
		return true
	}
}

func isBuiltinCallTarget(ctx lowerFileContext, expr ast.Expr) bool {
	ident, ok := expr.(*ast.Ident)
	if !ok {
		return false
	}
	_, ok = objectForIdent(ctx, ident).(*types.Builtin)
	return ok
}

// funcBodyUsesRecover reports whether body calls the builtin recover, in a
// function literal too if literals is set. A call without type information, as
// in a package whose bodies were not checked, counts as one of the builtin.
func funcBodyUsesRecover(info *types.Info, body ast.Node, literals bool) bool {
	found := false
	ast.Inspect(body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.FuncLit:
			return literals && !found
		case *ast.CallExpr:
			if ident, ok := typed.Fun.(*ast.Ident); ok && ident.Name == "recover" {
				obj := info.Uses[ident]
				_, builtin := obj.(*types.Builtin)
				found = found || builtin || obj == nil
			}
		}
		return !found
	})
	return found
}

// deferCallMayRecover reports whether a deferred call may recover the panic of
// the function that defers it: the function it calls contains a recover. An
// interface method is taken not to, and a function value to do so, except one
// of a type that an override package declares, such as context.CancelFunc.
func (o *LoweringOwner) deferCallMayRecover(ctx lowerFileContext, call *ast.CallExpr) bool {
	info := ctx.semPkg.source.TypesInfo
	if lit, ok := ast.Unparen(call.Fun).(*ast.FuncLit); ok {
		return funcBodyUsesRecover(info, lit.Body, true)
	}
	if fn := functionOriginOrSelf(calledFunction(ctx.semPkg.source, call.Fun)); fn != nil {
		if fn.Pkg() == nil {
			return false
		}
		semPkg := ctx.model.packages[fn.Pkg().Path()]
		decl := functionDeclForObject(semPkg, fn)
		return decl != nil && decl.Body != nil && funcBodyUsesRecover(semPkg.source.TypesInfo, decl.Body, true)
	}
	if info.Types[call.Fun].IsBuiltin() {
		return false
	}
	named, _ := types.Unalias(info.TypeOf(call.Fun)).(*types.Named)
	return named == nil || named.Obj().Pkg() == nil || !o.facts.HasPackage(named.Obj().Pkg().Path())
}

// recoveringPanicLocal is the local that holds the panic that an async
// function may recover.
const recoveringPanicLocal = "__goscriptPanic"

// recoveringLocal returns the context to lower the body of a function in, and
// the statement it starts with, if any. An async function that calls recover
// itself reads the panic that it may recover before its first await.
func (o *LoweringOwner) recoveringLocal(ctx lowerFileContext, body *ast.BlockStmt) (lowerFileContext, []loweredStmt) {
	ctx.recoveringPanic = ctx.asyncFunction && funcBodyUsesRecover(ctx.semPkg.source.TypesInfo, body, false)
	if !ctx.recoveringPanic {
		return ctx, nil
	}
	return ctx, []loweredStmt{{
		text: "const " + recoveringPanicLocal + " = " + o.runtimeOwner.QualifiedHelper(RuntimeHelperRecovering) + "()",
	}}
}

func (o *LoweringOwner) callUsesOverridePackage(ctx lowerFileContext, expr ast.Expr) bool {
	// A call uses an override when it calls a function that no compiled
	// package declares and an override package owns.
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	fn := calledFunction(ctx.semPkg.source, expr)
	if fn == nil || fn.Pkg() == nil {
		return false
	}
	if ctx.model.hasCompiledFunction(fn) {
		return false
	}
	return o.facts.HasPackage(fn.Pkg().Path())
}

// calleeTakesTypeArgs reports whether callee, a generic function, takes its type
// arguments at run time. A compiled function does. One of a hand-written
// package does if its metadata says so, or if its arguments do not determine
// them, as those of reflect.TypeFor, however the call writes them.
func (o *LoweringOwner) calleeTakesTypeArgs(ctx lowerFileContext, callee ast.Expr) bool {
	if !o.callUsesOverridePackage(ctx, callee) {
		return true
	}
	fn := calledFunction(ctx.semPkg.source, callee)
	return o.facts.TakesTypeArgs(fn) || !paramsDetermineTypeArgs(fn.Signature())
}

// paramsDetermineTypeArgs reports whether a call of signature can leave out all
// of its type arguments, since its parameters, or the constraints of the type
// parameters that they mention, mention each one.
func paramsDetermineTypeArgs(signature *types.Signature) bool {
	mentioned := make(map[*types.TypeParam]bool)
	seen := make(map[types.Type]bool)
	var visit func(typ types.Type)
	visitTuple := func(tuple *types.Tuple) {
		for variable := range tuple.Variables() {
			visit(variable.Type())
		}
	}
	visit = func(typ types.Type) {
		typ = types.Unalias(typ)
		if seen[typ] {
			return
		}
		seen[typ] = true
		switch typed := typ.(type) {
		case *types.TypeParam:
			mentioned[typed] = true
			visit(typed.Constraint())
		case *types.Named:
			for arg := range typed.TypeArgs().Types() {
				visit(arg)
			}
		case *types.Interface:
			for embedded := range typed.EmbeddedTypes() {
				visit(embedded)
			}
		case *types.Union:
			for term := range typed.Terms() {
				visit(term.Type())
			}
		case *types.Signature:
			visitTuple(typed.Params())
			visitTuple(typed.Results())
		case *types.Map:
			visit(typed.Key())
			visit(typed.Elem())
		case interface{ Elem() types.Type }:
			visit(typed.Elem())
		}
	}
	visitTuple(signature.Params())
	return len(mentioned) == signature.TypeParams().Len()
}

// callUsesSlicesOverride reports whether expr resolves to the handwritten
// slices package, whose TypeScript generic functions do not accept descriptors.
func (o *LoweringOwner) callUsesSlicesOverride(ctx lowerFileContext, expr ast.Expr) bool {
	if !o.callUsesOverridePackage(ctx, expr) {
		return false
	}
	fn := calledFunction(ctx.semPkg.source, expr)
	return fn != nil && fn.Pkg() != nil && fn.Pkg().Path() == "slices"
}

// slicesZeroFactoryFunctions are the functions of the slices override that
// take the zero value factory of the element type as their last argument:
// Grow for the elements it exposes, and the others for the elements they
// free at the end of the slice, which Go zeroes.
var slicesZeroFactoryFunctions = map[string]bool{
	"Compact":     true,
	"CompactFunc": true,
	"Delete":      true,
	"DeleteFunc":  true,
	"Grow":        true,
}

// appendSlicesGrowZeroFactory appends the zero value factory that slices.Grow
// needs to fill the capacity it adds, and that Delete, Compact and their Func
// variants need to zero the elements they free: Go zeroes them, and a slice
// resliced into them must read zeros, not nil or the absent value of an
// untyped array.
func (o *LoweringOwner) appendSlicesGrowZeroFactory(
	ctx lowerFileContext,
	callee ast.Expr,
	expr *ast.CallExpr,
	args []string,
) []string {
	if !o.callUsesSlicesOverride(ctx, callee) || !slicesZeroFactoryFunctions[calledFunction(ctx.semPkg.source, callee).Name()] {
		return args
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if typ == nil {
		return args
	}
	slice, ok := types.Unalias(typ).Underlying().(*types.Slice)
	if !ok {
		return args
	}
	zeroFactory := "() => (" + o.lowerDeclarationZeroValueExpr(ctx, slice.Elem()) +
		" as " + o.tsSliceElemTypeFor(ctx, slice.Elem()) + ")"
	return append(args, zeroFactory)
}

func unsafePackageFunction(ctx lowerFileContext, expr ast.Expr, name string) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	selector, ok := expr.(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != name {
		return false
	}
	ident, ok := selector.X.(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	return pkgName != nil && pkgName.Imported() != nil && pkgName.Imported().Path() == "unsafe"
}

func (o *LoweringOwner) lowerMakeExpr(ctx lowerFileContext, expr *ast.CallExpr) (string, []Diagnostic) {
	if len(expr.Args) < 1 {
		return "undefined", []Diagnostic{ctx.unsupportedAt(expr, "call", ctx.semPkg.pkgPath, "make requires a type argument")}
	}
	targetType := typeFromExpr(ctx, expr.Args[0])
	if targetType == nil {
		return "undefined", []Diagnostic{ctx.unsupportedAt(expr.Args[0], "call", ctx.semPkg.pkgPath, "make requires a type expression")}
	}
	// A type parameter such as S ~[]E makes a value of its core type.
	switch typed := coreUnderlying(targetType).(type) {
	case *types.Slice:
		length := "0"
		capacity := ""
		var diagnostics []Diagnostic
		if len(expr.Args) >= 2 {
			var lengthDiagnostics []Diagnostic
			length, lengthDiagnostics = o.lowerExpr(ctx, expr.Args[1])
			length = o.lowerNumberIndexValue(ctx, expr.Args[1], length)
			diagnostics = append(diagnostics, lengthDiagnostics...)
		}
		if len(expr.Args) >= 3 {
			var capacityDiagnostics []Diagnostic
			capacity, capacityDiagnostics = o.lowerExpr(ctx, expr.Args[2])
			capacity = o.lowerNumberIndexValue(ctx, expr.Args[2], capacity)
			diagnostics = append(diagnostics, capacityDiagnostics...)
		}
		args := []string{length}
		if capacity != "" {
			args = append(args, capacity)
		}
		if hint := sliceTypeHint(typed.Elem()); hint != "" {
			if capacity == "" {
				args = append(args, "undefined")
			}
			args = append(args, strconv.Quote(hint))
		}
		if typeParam, ok := types.Unalias(typed.Elem()).(*types.TypeParam); ok && typeParamInScope(ctx, typeParam) {
			if capacity == "" {
				args = append(args, "undefined")
			}
			// The type argument picks the typed array of fixed-size numbers.
			if len(args) < 3 {
				args = append(args, o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericSliceTypeHint)+
					"(__typeArgs, "+strconv.Quote(typeParam.Obj().Name())+")")
			}
			args = append(args, "() => ("+o.lowerDeclarationZeroValueExpr(ctx, typed.Elem())+" as "+o.tsSliceElemTypeFor(ctx, typed.Elem())+")")
		}
		// Struct and array elements get their zero values from a factory,
		// as each element is a value of its own.
		if makeSliceElemNeedsZeroFactory(typed.Elem()) {
			if capacity == "" {
				args = append(args, "undefined")
			}
			if len(args) < 3 {
				args = append(args, "undefined")
			}
			args = append(args, "() => "+o.lowerZeroValueExprFor(ctx, typed.Elem()))
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperMakeSlice) +
			"<" + o.tsSliceElemTypeFor(ctx, typed.Elem()) + ">(" + strings.Join(args, ", ") + ")", diagnostics
	case *types.Map:
		return o.lowerMapConstructor(ctx, typed, ""), nil
	case *types.Chan:
		capacity := "0"
		var diagnostics []Diagnostic
		if len(expr.Args) >= 2 {
			var capacityDiagnostics []Diagnostic
			capacity, capacityDiagnostics = o.lowerExpr(ctx, expr.Args[1])
			capacity = o.lowerNumberIndexValue(ctx, expr.Args[1], capacity)
			diagnostics = append(diagnostics, capacityDiagnostics...)
		}
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperMakeChannel) +
			"<" + o.tsTypeFor(ctx, typed.Elem()) + ">(" + capacity + ", " +
			o.lowerDeclarationZeroValueExpr(ctx, typed.Elem()) + ", " + strconv.Quote(channelDirectionString(typed.Dir())) + ")", diagnostics
	default:
		return "undefined", []Diagnostic{ctx.unsupportedAt(expr.Args[0], "call", ctx.semPkg.pkgPath, "unsupported make type")}
	}
}

// lowerNewExpr lowers new(T) to a pointer to the zero value of T, and new(x)
// to a pointer to the value of x.
func (o *LoweringOwner) lowerNewExpr(ctx lowerFileContext, expr *ast.CallExpr) (string, []Diagnostic) {
	// new takes a single type or value.
	if len(expr.Args) != 1 {
		return "undefined", []Diagnostic{ctx.unsupportedAt(expr, "call", ctx.semPkg.pkgPath, "new requires one argument")}
	}

	// A value argument is allocated as a VarRef holding that value.
	argument := expr.Args[0]
	typ := typeFromExpr(ctx, argument)
	if typ == nil {
		if ctx.semPkg == nil || ctx.semPkg.source == nil || ctx.semPkg.source.TypesInfo == nil {
			return "undefined", []Diagnostic{ctx.unsupportedAt(argument, "call", "new", "missing type information for new expression argument")}
		}
		typ = types.Default(ctx.semPkg.source.TypesInfo.TypeOf(argument))
		if typ == nil || isUntypedNilType(typ) {
			return "undefined", []Diagnostic{ctx.unsupportedAt(argument, "call", ctx.semPkg.pkgPath, "missing type information for new expression argument")}
		}
		value, diagnostics := o.lowerExpr(ctx, argument)
		value = o.lowerValueForTarget(ctx, argument, typ, value)
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) +
			"<" + o.tsTypeFor(ctx, typ) + ">(" + value + ")", diagnostics
	}

	// A pointer to a struct is the struct instance itself, so new of a
	// struct allocates its zero instance, and new of a type parameter lets
	// the runtime type argument decide whether to allocate a VarRef.
	if named := namedStructType(typ); named != nil {
		return o.lowerNamedStructZeroValueExpr(ctx, named), nil
	}
	if typeParam, ok := types.Unalias(typ).(*types.TypeParam); ok && typeParamInScope(ctx, typeParam) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericNew) +
			"(__typeArgs, " + strconv.Quote(typeParam.Obj().Name()) + ", " + zeroValueExpr(typ) + ")", nil
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) +
		"<" + o.tsTypeFor(ctx, typ) + ">(" + o.lowerDeclarationZeroValueExpr(ctx, typ) + ")", nil
}

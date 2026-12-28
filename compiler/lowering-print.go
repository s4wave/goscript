package compiler

import (
	"go/ast"
	"go/types"
	"strconv"
	"strings"
)

// lowerPrintArgs returns the lowered arguments args of the print or println
// call expr with those of a float or complex type converted to the text that
// Go prints. A float is a JavaScript number like an int, so the runtime
// cannot tell from the value how Go formats it.
func (o *LoweringOwner) lowerPrintArgs(ctx lowerFileContext, expr *ast.CallExpr, args []string) []string {
	// A call that returns several values is the only argument, and spreads.
	info := ctx.semPkg.source.TypesInfo
	if len(expr.Args) == 1 && len(args) == 1 {
		if tuple, ok := info.TypeOf(expr.Args[0]).(*types.Tuple); ok {
			return []string{o.lowerPrintTuple(tuple, args[0])}
		}
	}
	if len(args) != len(expr.Args) {
		return args
	}

	// Each other argument is one operand.
	printed := make([]string, len(args))
	for idx, arg := range args {
		printed[idx] = arg
		typ := info.TypeOf(expr.Args[idx])
		if kind := printedNumberKind(typ); kind != "" {
			printed[idx] = o.runtimeOwner.QualifiedHelper(RuntimeHelperPrintNumber) + "(" + arg + ", " + strconv.Quote(kind) + ")"
		} else if name, ok := printedTypeParamName(ctx, typ); ok {
			printed[idx] = genericOperatorCall(o, RuntimeHelperPrintGeneric, name, "", arg)
		}
	}
	return printed
}

// lowerPrintTuple returns the spread argument arg, the results of a call of
// the types in tuple, with the float and complex results converted to text.
func (o *LoweringOwner) lowerPrintTuple(tuple *types.Tuple, arg string) string {
	// Results without such a type print as they are.
	kinds := make([]string, tuple.Len())
	found := false
	for idx := range kinds {
		kind := printedNumberKind(tuple.At(idx).Type())
		kinds[idx] = strconv.Quote(kind)
		found = found || kind != ""
	}
	values, spread := strings.CutPrefix(arg, "...")
	if !found || !spread {
		return arg
	}
	return "..." + o.runtimeOwner.QualifiedHelper(RuntimeHelperPrintNumbers) + "(" + values + ", [" + strings.Join(kinds, ", ") + "])"
}

// printedNumberKind returns the name of the basic type under typ when it is
// a float or complex type, or the empty string for any other type.
func printedNumberKind(typ types.Type) string {
	if typ == nil || !isFloatType(typ) && !isComplexType(typ) {
		return ""
	}
	basic, ok := types.Default(types.Unalias(typ).Underlying()).(*types.Basic)
	if !ok {
		return ""
	}
	return basic.Name()
}

// printedTypeParamName returns the name of the type parameter typ when a
// type argument of it may be a float or complex type.
func printedTypeParamName(ctx lowerFileContext, typ types.Type) (string, bool) {
	// Only a type parameter in scope has a type argument at run time.
	if typ == nil {
		return "", false
	}
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok || !typeParamInScope(ctx, typeParam) {
		return "", false
	}

	// A constraint without a type set, such as any, allows every type.
	var terms []types.Type
	if !collectTypeSetTerms(typeParam.Constraint(), &terms) {
		return typeParam.Obj().Name(), true
	}
	for _, term := range terms {
		if printedNumberKind(term) != "" {
			return typeParam.Obj().Name(), true
		}
	}
	return "", false
}

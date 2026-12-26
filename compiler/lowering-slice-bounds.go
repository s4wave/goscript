package compiler

import (
	"go/ast"
	"go/types"
	"slices"
)

// Slice bounds: a call such as utf8.DecodeRune(b[i:]) makes a slice only for
// the callee to read through it. A handwritten function that override metadata
// lists in SliceBoundsFunctions takes the bounds after its parameters instead,
// so such a call passes b, undefined for a bound left out, and makes no slice.
// The callee panics on bounds out of range as the slice expression does.

// lowerSliceBoundsCallArgs lowers the arguments of a call whose callee takes
// the bounds of its first argument, a slice expression. It reports false for
// any other call.
func (o *LoweringOwner) lowerSliceBoundsCallArgs(
	ctx lowerFileContext,
	call *ast.CallExpr,
	signature *types.Signature,
) ([]string, []Diagnostic, bool) {
	// The callee takes the bounds of a slice or string sliced without a
	// capacity. An array, or a pointer to one, is sliced as its storage.
	if len(call.Args) == 0 || !o.callUsesOverridePackage(ctx, call.Fun) ||
		!o.facts.TakesSliceBounds(calledFunction(ctx.semPkg.source, ast.Unparen(call.Fun))) {
		return nil, nil, false
	}
	slice, ok := ast.Unparen(call.Args[0]).(*ast.SliceExpr)
	if !ok || slice.Slice3 || constantTableSlice(ctx, slice) {
		return nil, nil, false
	}
	switch typ := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(slice.X)); typ.Underlying().(type) {
	case *types.Slice, *types.Basic:
	default:
		return nil, nil, false
	}

	// The bounds are evaluated after the other arguments, which is the same
	// unless one of them calls a function.
	for _, expr := range append([]ast.Expr{slice.Low, slice.High}, call.Args[1:]...) {
		if expr != nil && exprHasSideEffects(ctx, expr) {
			return nil, nil, false
		}
	}

	// The sliced value takes the place of the slice expression.
	direct := *call
	direct.Args = slices.Clone(call.Args)
	direct.Args[0] = slice.X
	args, diagnostics := o.lowerCallArgValues(ctx, &direct, signature, true)

	// The bounds follow the arguments.
	low, lowDiagnostics := o.lowerOptionalExpr(ctx, slice.Low)
	high, highDiagnostics := o.lowerOptionalExpr(ctx, slice.High)
	diagnostics = append(append(diagnostics, lowDiagnostics...), highDiagnostics...)
	args = append(args, o.lowerNumberIndexValue(ctx, slice.Low, low))
	if slice.High != nil {
		args = append(args, o.lowerNumberIndexValue(ctx, slice.High, high))
	}
	return args, diagnostics, true
}

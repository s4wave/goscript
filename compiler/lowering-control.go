package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
	"slices"
	"strconv"
	"strings"
)

func (o *LoweringOwner) lowerRangeStmt(ctx lowerFileContext, stmt *ast.RangeStmt) (loweredStmt, []Diagnostic) {
	rangeValue, diagnostics := o.lowerExpr(ctx, stmt.X)
	aliases := o.lowerRangeDeclShadowAliases(ctx, stmt)
	bodyCtx := ctx.withoutLoopLabel()
	loopPrefix := ""
	if !ctx.noGoto && stmtsWrapGotoLoop(stmt.Body.List, true) {
		loopLabel := ctx.tempName("Loop")
		loopPrefix = loopLabel + ": "
		bodyCtx = bodyCtx.withLoopLabel(loopLabel)
	}
	if len(aliases) != 0 {
		bodyCtx = bodyCtx.withIdentRefAliases(aliases)
	}

	keyName := rangeKeyNameFor(ctx, stmt.Key, aliases)
	valueName := rangeKeyNameFor(ctx, stmt.Value, aliases)
	rangeType := typeParamCoreType(ctx.semPkg.source.TypesInfo.TypeOf(stmt.X))

	// A range that assigns existing variables, fields or elements instead of
	// declaring its key and value loops over temporaries of its own, which
	// each iteration assigns to them first, as Go does.
	var assigns []loweredStmt
	if stmt.Tok == token.ASSIGN && !isMapType(rangeType) && !isFunctionType(rangeType) {
		var keyAssigns, valueAssigns []loweredStmt
		var keyDiagnostics, valueDiagnostics []Diagnostic
		keyName, keyAssigns, keyDiagnostics = o.lowerRangeAssignment(ctx, stmt.Key, "RangeKey")
		valueName, valueAssigns, valueDiagnostics = o.lowerRangeAssignment(ctx, stmt.Value, "RangeValue")
		assigns = append(keyAssigns, valueAssigns...)
		diagnostics = append(append(diagnostics, keyDiagnostics...), valueDiagnostics...)
	}
	lowerBody := func(bodyCtx lowerFileContext) ([]loweredStmt, []Diagnostic) {
		body, bodyDiagnostics := o.lowerBlock(bodyCtx, stmt.Body)
		return append(slices.Clone(assigns), body...), bodyDiagnostics
	}

	if isChannelType(rangeType) {
		body, bodyDiagnostics := lowerBody(bodyCtx.withoutRangeLoopBranches())
		diagnostics = append(diagnostics, bodyDiagnostics...)
		tempName := ctx.tempName("Range")
		children := []loweredStmt{
			{text: "let " + tempName + " = await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecvWithOk) + "(" + rangeValue + ")"},
			{text: "if (!" + tempName + ".ok)", children: []loweredStmt{{text: "break"}}},
		}
		if keyName != "" {
			children = append(children, loweredStmt{text: "let " + keyName + " = " + tempName + ".value"})
		}
		children = append(children, body...)
		return loweredStmt{
			hasBlock: true,
			text:     loopPrefix + "while (true)",
			children: children,
		}, diagnostics
	}
	if isIntegerRangeType(rangeType) {
		// The slices that the loop indexes read their windows once (see
		// loopSliceWindows).
		windows, windowDecls := o.loopSliceWindows(ctx, stmt, nil, "", stmt.Key, stmt.Value, stmt.Body)
		intCtx := bodyCtx.withoutRangeLoopBranches().withLoopSliceWindows(windows)
		body, bodyDiagnostics := lowerBody(intCtx)
		diagnostics = append(diagnostics, bodyDiagnostics...)
		if keyName == "" {
			keyName = "__rangeIndex"
		}
		counter, body := o.rangeCounter(ctx, stmt, keyName, body)

		// The counter takes the range type's representation. Go evaluates
		// the count once, so a count that is not constant is held in a temp.
		init := counter + " = 0"
		if isBigIntBackedType(rangeType) {
			init += "n"
		}
		bound := rangeValue
		if ctx.semPkg.source.TypesInfo.Types[stmt.X].Value == nil {
			bound = ctx.tempName("RangeCount")
			init = bound + " = " + rangeValue + ", " + init
		}
		init = strings.Join(append(windowDecls, init), ", ")
		return loweredStmt{
			hasBlock: true,
			text:     loopPrefix + "for (let " + init + "; " + counter + " < " + bound + "; " + counter + "++)",
			children: body,
		}, diagnostics
	}
	if isMapType(rangeType) {
		body, bodyDiagnostics := o.lowerBlock(bodyCtx.withoutRangeLoopBranches(), stmt.Body)
		diagnostics = append(diagnostics, bodyDiagnostics...)
		rangeTarget := rangeValue
		if strings.HasPrefix(rangeTarget, "await ") {
			rangeTarget = "(" + rangeTarget + ")"
		}
		key, keyBindings, keyDiagnostics := o.lowerMapRangeBinding(ctx, stmt.Key, keyName, "__rangeKey", "RangeKey", stmt.Tok == token.DEFINE, stmt.Body)
		value, valueBindings, valueDiagnostics := o.lowerMapRangeBinding(ctx, stmt.Value, valueName, "__rangeValue", "RangeValue", stmt.Tok == token.DEFINE, stmt.Body)
		diagnostics = append(diagnostics, keyDiagnostics...)
		diagnostics = append(diagnostics, valueDiagnostics...)
		binding := "const"
		if rangeBindingAssignedInBody(ctx, stmt.Key, stmt.Body) ||
			rangeBindingAssignedInBody(ctx, stmt.Value, stmt.Body) {
			binding = "let"
		}
		children := append(keyBindings, valueBindings...)
		children = append(children, body...)
		return loweredStmt{
			hasBlock: true,
			text:     loopPrefix + "for (" + binding + " [" + key + ", " + value + "] of " + rangeTarget + "?.entries() ?? [])",
			children: children,
		}, diagnostics
	}
	if isStringType(rangeType) {
		// The body is lowered first, and the key and value get names.
		body, bodyDiagnostics := lowerBody(bodyCtx.withoutRangeLoopBranches())
		diagnostics = append(diagnostics, bodyDiagnostics...)
		key := keyName
		if key == "" {
			key = "__rangeIndex"
		}
		value := valueName
		if value == "" {
			value = "__rangeRune"
		}

		// The key and value are constants unless the body assigns them.
		binding := "const"
		if rangeBindingAssignedInBody(ctx, stmt.Key, stmt.Body) ||
			rangeBindingAssignedInBody(ctx, stmt.Value, stmt.Body) {
			binding = "let"
		}

		// The runes are read from an iterator that allocates nothing for
		// each rune, and bound to the key and value at the start of the body.
		runes := ctx.tempName("Runes")
		var bindings []loweredStmt
		if keyName != "" {
			bindings = append(bindings, loweredStmt{text: binding + " " + key + " = " + runes + ".index"})
		}
		if valueName != "" {
			bindings = append(bindings, loweredStmt{text: binding + " " + value + " = " + runes + ".rune"})
		}
		return loweredStmt{
			hasBlock: true,
			text:     loopPrefix + "for (let " + runes + " = " + o.runtimeOwner.QualifiedHelper(RuntimeHelperStringRunes) + "(" + rangeValue + "); " + runes + ".next(); )",
			children: append(bindings, body...),
		}, diagnostics
	}
	if isFunctionType(rangeType) {
		signature := rangeFunctionSignature(rangeType)
		if signature == nil {
			return loweredStmt{}, append(diagnostics, ctx.unsupportedAt(stmt, "statement", ctx.semPkg.pkgPath, "unsupported function range signature"))
		}
		// An async call that returns the iterator is awaited before the
		// iterator is called.
		lowered, funcDiagnostics := o.lowerRangeFuncStmt(ctx, stmt, parenthesizeAwaitedExpr(rangeValue), signature, aliases)
		diagnostics = append(diagnostics, funcDiagnostics...)
		return lowered, diagnostics
	}

	// The window of the slice or array is read once, as Go evaluates the
	// length once, and its elements are read from its backing array
	// directly, which is much faster than through a slice proxy.
	rangeWindow := ctx.tempName("RangeWindow")
	indexName := keyName
	if indexName == "" {
		indexName = "__rangeIndex"
	}
	loopCtx := bodyCtx.withoutRangeLoopBranches()
	if access, ok := rangeElementAccessFor(ctx, stmt, rangeType, rangeWindow, indexName); ok {
		loopCtx.rangeElements = append(append([]rangeElementAccess(nil), ctx.rangeElements...), access)
	}

	// The slices that the loop indexes read their windows once (see
	// loopSliceWindows); the slice ranged over uses the loop's window.
	var ranged types.Object
	if ident, ok := ast.Unparen(stmt.X).(*ast.Ident); ok {
		if _, isSlice := types.Unalias(rangeType).Underlying().(*types.Slice); isSlice {
			ranged = ctx.semPkg.source.TypesInfo.Uses[ident]
		}
	}
	windows, windowDecls := o.loopSliceWindows(ctx, stmt, ranged, rangeWindow, stmt.Key, stmt.Value, stmt.Body)
	loopCtx = loopCtx.withLoopSliceWindows(windows)

	// The body reads the elements through the range target's window.
	body, bodyDiagnostics := lowerBody(loopCtx)
	diagnostics = append(diagnostics, bodyDiagnostics...)
	rangeTarget := ctx.tempName("RangeTarget")
	rangeTargetValue := o.lowerArrayPointerTarget(ctx, rangeValue, rangeType)
	if rangeCopiesArray(ctx, stmt, rangeType) {
		rangeTargetValue = o.lowerValueForTargetTypes(ctx, rangeType, rangeType, rangeTargetValue, true)
	}
	counter, children := o.rangeCounter(ctx, stmt, indexName, body)
	if valueName != "" {
		// The value variable holds a copy of the element, so struct and array
		// elements are cloned, unless the variable can share the element
		// (see rangeValueSharesElement).
		valueType := ctx.semPkg.source.TypesInfo.TypeOf(stmt.Value)
		element := "(" + rangeWindow + ".backing[" + rangeWindow + ".offset + " + counter + "] as " + o.tsTypeFor(ctx, valueType) + ")"
		value := o.lowerValueForTargetTypes(ctx, valueType, valueType, element, !rangeValueSharesElement(ctx, stmt, rangeType))
		if typeParamMayHoldValueType(valueType) {
			value = o.runtimeOwner.QualifiedHelper(RuntimeHelperCopyElement) + "(" + value + ")"
		}
		if stmt.Tok == token.DEFINE {
			value = o.lowerDeclaredValue(ctx, stmt.Value, value)
		}
		children = append([]loweredStmt{{text: "let " + valueName + " = " + value}}, children...)
	}
	return loweredStmt{
		hasBlock: true,
		text: loopPrefix + "for (let " + rangeTarget + " = " + rangeTargetValue + ", " +
			rangeWindow + " = " + o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceRange) + "(" + rangeTarget + "), " +
			strings.Join(append(windowDecls, counter+" = 0"), ", ") + "; " + counter + " < " + rangeWindow + ".length; " + counter + "++)",
		children: children,
	}, diagnostics
}

// lowerRangeAssignment returns the temporary that a range loop binds in place
// of expr, a key or value that the range statement assigns, and the statement
// that assigns the temporary to expr; a missing or blank expr has neither.
func (o *LoweringOwner) lowerRangeAssignment(ctx lowerFileContext, expr ast.Expr, tempPrefix string) (string, []loweredStmt, []Diagnostic) {
	// Nothing is assigned to a missing or blank expression.
	if expr == nil {
		return "", nil, nil
	}
	if ident, ok := expr.(*ast.Ident); ok && ident.Name == "_" {
		return "", nil, nil
	}

	// Struct and array values are copied, as Go assigns them.
	temp := ctx.tempName(tempPrefix)
	value := temp
	if typ := ctx.semPkg.source.TypesInfo.TypeOf(expr); typ != nil && isValueCopyType(typ) {
		value = o.lowerValueForTargetTypes(ctx, typ, typ, temp, true)
	}
	assign, diagnostics := o.lowerTupleTargetAssignmentStmt(ctx, expr, value, false)
	return temp, []loweredStmt{assign}, diagnostics
}

// rangeCounter returns the counter of a range loop over an integer, slice or
// array whose key is named keyName, and the body with the key bound to it. A
// key that the body assigns, or that needs a variable reference, is a copy of
// a hidden counter, bound at the start of each iteration, since in Go a change
// of the key does not change the iterations, which a change of the counter of
// the JavaScript loop would.
func (o *LoweringOwner) rangeCounter(ctx lowerFileContext, stmt *ast.RangeStmt, keyName string, body []loweredStmt) (string, []loweredStmt) {
	// A key that only the loop changes is the counter.
	if stmt.Tok != token.DEFINE || stmt.Key == nil {
		return keyName, body
	}
	key := rangeBindingObject(ctx, stmt.Key)
	if key == nil || (!ctx.model.objectNeedsVarRef(key) && !objectAssignedInBlock(ctx, key, stmt.Body)) {
		return keyName, body
	}

	// Otherwise the key is declared from the hidden counter.
	counter := ctx.tempName("RangeIndex")
	binding := loweredStmt{text: "let " + keyName + " = " + o.lowerDeclaredValue(ctx, stmt.Key, counter)}
	return counter, append([]loweredStmt{binding}, body...)
}

// rangeElementAccess is a slice variable that a range loop over it indexes
// by the loop's index variable.
type rangeElementAccess struct {
	slice  types.Object
	index  types.Object
	window string
	name   string
}

// rangeElementAccessFor returns the element access of a range loop over a
// slice variable, by an index variable that the loop declares, when the body
// never assigns either variable, so that s[i] is always in the window that
// the loop read.
func rangeElementAccessFor(ctx lowerFileContext, stmt *ast.RangeStmt, rangeType types.Type, window string, indexName string) (rangeElementAccess, bool) {
	// The loop declares an index variable and ranges over a slice variable.
	if _, ok := types.Unalias(rangeType).Underlying().(*types.Slice); !ok || stmt.Tok != token.DEFINE || stmt.Key == nil {
		return rangeElementAccess{}, false
	}
	info := ctx.semPkg.source.TypesInfo
	sliceIdent, ok := ast.Unparen(stmt.X).(*ast.Ident)
	if !ok {
		return rangeElementAccess{}, false
	}

	// Both variables are plain locals that need no variable reference.
	slice, ok := info.Uses[sliceIdent].(*types.Var)
	keyIdent, keyOK := stmt.Key.(*ast.Ident)
	if !ok || !keyOK || keyIdent.Name == "_" || ctx.model.objectNeedsVarRef(slice) {
		return rangeElementAccess{}, false
	}
	index := info.Defs[keyIdent]
	if index == nil || ctx.model.objectNeedsVarRef(index) || ctx.lazyPackageVars[slice] {
		return rangeElementAccess{}, false
	}

	// The body assigns neither variable and takes neither address.
	tracked := func(expr ast.Expr) bool {
		ident, ok := ast.Unparen(expr).(*ast.Ident)
		if !ok {
			return false
		}
		obj := info.ObjectOf(ident)
		return obj == slice || obj == index
	}
	assigned := false
	ast.Inspect(stmt.Body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.AssignStmt:
			assigned = assigned || slices.ContainsFunc(typed.Lhs, tracked)
		case *ast.IncDecStmt:
			assigned = assigned || tracked(typed.X)
		case *ast.UnaryExpr:
			assigned = assigned || typed.Op == token.AND && tracked(typed.X)
		case *ast.RangeStmt:
			assigned = assigned || typed.Tok == token.ASSIGN && (tracked(typed.Key) || tracked(typed.Value))
		}
		return !assigned
	})
	if assigned || sliceAssignedInFuncLit(ctx, stmt, slice) {
		return rangeElementAccess{}, false
	}
	return rangeElementAccess{slice: slice, index: index, window: window, name: indexName}, true
}

// sliceAssignedInFuncLit reports whether a function literal in the function
// that contains stmt assigns the variable slice, which the loop body could
// call.
func sliceAssignedInFuncLit(ctx lowerFileContext, stmt ast.Stmt, slice types.Object) bool {
	// Without the syntax, assume that a function literal assigns the slice.
	if ctx.file == nil {
		return true
	}

	// Find the outermost function that contains the statement.
	var outer ast.Node
	for _, node := range enclosingNodes(ctx.file, stmt.Pos(), stmt.End()) {
		switch node.(type) {
		case *ast.FuncDecl, *ast.FuncLit:
			outer = node
		}
	}
	if outer == nil {
		return true
	}

	// Look for an assignment to the slice inside a function literal.
	info := ctx.semPkg.source.TypesInfo
	assigned := false
	ast.Inspect(outer, func(node ast.Node) bool {
		lit, ok := node.(*ast.FuncLit)
		if !ok || assigned {
			return !assigned
		}
		ast.Inspect(lit.Body, func(node ast.Node) bool {
			if assign, ok := node.(*ast.AssignStmt); ok {
				for _, lhs := range assign.Lhs {
					if ident, ok := ast.Unparen(lhs).(*ast.Ident); ok && info.ObjectOf(ident) == slice {
						assigned = true
					}
				}
			}
			return !assigned
		})
		return false
	})
	return assigned
}

// rangeWindowElement returns the element s[i] of an enclosing range loop's
// window, read or written in place, for a slice and index variable of the
// loop (see rangeElementAccessFor).
func rangeWindowElement(ctx lowerFileContext, expr *ast.IndexExpr) (string, bool) {
	// Only an index of a slice variable by an index variable can match.
	if len(ctx.rangeElements) == 0 {
		return "", false
	}
	sliceIdent, ok := ast.Unparen(expr.X).(*ast.Ident)
	if !ok {
		return "", false
	}
	indexIdent, ok := ast.Unparen(expr.Index).(*ast.Ident)
	if !ok {
		return "", false
	}

	// The innermost loop that indexes the slice by the index variable wins.
	info := ctx.semPkg.source.TypesInfo
	slice, index := info.Uses[sliceIdent], info.Uses[indexIdent]
	for idx := len(ctx.rangeElements) - 1; idx >= 0; idx-- {
		access := ctx.rangeElements[idx]
		if access.slice == slice && access.index == index {
			return "(" + access.window + ".backing as any[])[" + access.window + ".offset + " + access.name + "]", true
		}
	}
	return "", false
}

func (o *LoweringOwner) lowerRangeDeclShadowAliases(
	ctx lowerFileContext,
	stmt *ast.RangeStmt,
) map[types.Object]string {
	// Collect any key or value variables freshly declared by the range header.
	if stmt.Tok != token.DEFINE {
		return nil
	}
	info := ctx.semPkg.source.TypesInfo
	var keyDef, valDef types.Object
	if ident, ok := stmt.Key.(*ast.Ident); ok && ident.Name != "_" {
		keyDef = info.Defs[ident]
	}
	if ident, ok := stmt.Value.(*ast.Ident); ok && ident.Name != "_" {
		valDef = info.Defs[ident]
	}
	if keyDef == nil && valDef == nil {
		return nil
	}

	// Alias any outer variable referenced in stmt.X that the range header shadows.
	aliases := namedResultShadowAliases(ctx, stmt.Key, stmt.Value)
	checkIdent := func(ident *ast.Ident) {
		var def types.Object
		if keyDef != nil && ident.Name == keyDef.Name() {
			def = keyDef
		} else if valDef != nil && ident.Name == valDef.Name() {
			def = valDef
		}
		if def == nil || aliases[def] != "" {
			return
		}
		if used := info.Uses[ident]; used != nil && used != def {
			if aliases == nil {
				aliases = make(map[types.Object]string)
			}
			aliases[def] = ctx.tempName("RangeShadow")
		}
	}
	walkRangeXIdents(stmt.X, checkIdent)
	return aliases
}

func walkRangeXIdents(expr ast.Expr, visit func(*ast.Ident)) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.BasicLit:
		return
	case *ast.Ident:
		visit(typed)
	case *ast.ParenExpr:
		walkRangeXIdents(typed.X, visit)
	case *ast.SelectorExpr:
		walkRangeXIdents(typed.X, visit)
		visit(typed.Sel)
	case *ast.UnaryExpr:
		walkRangeXIdents(typed.X, visit)
	case *ast.StarExpr:
		walkRangeXIdents(typed.X, visit)
	case *ast.IndexExpr:
		walkRangeXIdents(typed.X, visit)
		walkRangeXIdents(typed.Index, visit)
	case *ast.SliceExpr:
		walkRangeXIdents(typed.X, visit)
		walkRangeXIdents(typed.Low, visit)
		walkRangeXIdents(typed.High, visit)
		walkRangeXIdents(typed.Max, visit)
	case *ast.CallExpr:
		walkRangeXIdents(typed.Fun, visit)
		for _, arg := range typed.Args {
			walkRangeXIdents(arg, visit)
		}
	default:
		ast.Inspect(expr, func(node ast.Node) bool {
			if ident, ok := node.(*ast.Ident); ok {
				visit(ident)
			}
			return true
		})
	}
}

// lowerRangeFuncStmt carries control flow through the iterator's yield callback.
func (o *LoweringOwner) lowerRangeFuncStmt(
	ctx lowerFileContext,
	stmt *ast.RangeStmt,
	rangeValue string,
	signature *types.Signature,
	aliases map[types.Object]string,
) (loweredStmt, []Diagnostic) {
	// Derive yield parameters from the iterator's checked signature.
	yieldSignature, ok := types.Unalias(signature.Params().At(0).Type()).Underlying().(*types.Signature)
	if !ok {
		return loweredStmt{}, []Diagnostic{ctx.unsupportedAt(stmt, "statement", ctx.semPkg.pkgPath, "unsupported function range yield signature")}
	}
	paramKeyName := rangeKeyNameFor(ctx, stmt.Key, aliases)
	paramValueName := rangeKeyNameFor(ctx, stmt.Value, aliases)
	if stmt.Tok != token.DEFINE {
		paramKeyName = ""
		paramValueName = ""
	}
	paramNames := rangeFuncParamNames(paramKeyName, paramValueName, yieldSignature.Params().Len(), ctx.tempName("Range"))

	// Allocate callback state for pending returns and labeled branches.
	rangeBranch := &loweredRangeBranch{hasReturn: ctx.tempName("RangeReturn")}
	if signatureHasUnsetResults(ctx.signature) {
		rangeBranch.value = ctx.tempName("RangeReturnValue")
		rangeBranch.resultType = o.tsSignatureResultFor(ctx, ctx.signature)
	}

	// Only the current iterator's label remains local to its yield callback,
	// which no goto leaves.
	bodyCtx := ctx.withoutLoopLabel().withIdentRefAliases(aliases).withRangeBranch(rangeBranch)
	bodyCtx.gotoJumps = nil
	bodyCtx.rangeLoop = stmt
	bodyCtx.rangeLabels = make(map[string]ast.Stmt)
	for label, target := range ctx.rangeLabels {
		if target == stmt {
			bodyCtx.rangeLabels[label] = target
		}
	}
	body, diagnostics := o.lowerBlock(bodyCtx, stmt.Body)

	// Resume each pending branch in the enclosing scope, crossing another yield
	// when needed. Lowering owns that decision just as it does for source branches.
	for idx, branch := range rangeBranch.branches {
		var branchDiagnostics []Diagnostic
		rangeBranch.branches[idx].body, branchDiagnostics = o.lowerStmt(ctx, &ast.BranchStmt{Tok: branch.tok, Label: ast.NewIdent(branch.label)})
		diagnostics = append(diagnostics, branchDiagnostics...)
	}

	// Bind assignment-form range values before running the source loop body.
	if stmt.Tok != token.DEFINE {
		assignments, assignmentDiagnostics := o.lowerRangeFuncAssignments(ctx, stmt, paramNames)
		diagnostics = append(diagnostics, assignmentDiagnostics...)
		body = append(assignments, body...)
	}

	// Preserve await requirements and the enclosing callback's return state.
	async := ctx.asyncFunction || stmtsContainAwait(body, nil) || o.rangeFunctionValueNeedsAwait(ctx, stmt.X)
	return loweredStmt{rangeFunc: &loweredRangeFunc{
		value:        rangeValue,
		params:       paramNames,
		body:         body,
		async:        async,
		returnBranch: rangeBranch,
		returnText:   o.lowerRangeFuncPendingReturn(ctx, rangeBranch),
	}}, diagnostics
}

func (o *LoweringOwner) rangeFunctionValueNeedsAwait(ctx lowerFileContext, expr ast.Expr) bool {
	if call, ok := ast.Unparen(expr).(*ast.CallExpr); ok {
		if signatureForType(ctx.semPkg.source.TypesInfo.TypeOf(call)) != nil {
			return false
		}
	}
	return o.callNeedsAwait(ctx, expr)
}

func (o *LoweringOwner) lowerRangeFuncAssignments(
	ctx lowerFileContext,
	stmt *ast.RangeStmt,
	paramNames []string,
) ([]loweredStmt, []Diagnostic) {
	var diagnostics []Diagnostic
	var assignments []loweredStmt
	for idx, expr := range []ast.Expr{stmt.Key, stmt.Value} {
		if expr == nil || idx >= len(paramNames) {
			continue
		}
		if ident, ok := expr.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		left, leftDiagnostics := o.lowerAssignmentTarget(ctx, expr, false)
		diagnostics = append(diagnostics, leftDiagnostics...)
		assignments = append(assignments, loweredStmt{text: left + " = " + paramNames[idx]})
	}
	return assignments, diagnostics
}

// lowerSelectStmt lowers a select to a wait for the runtime to select a case,
// which it names by its position among those that communicate, and a switch to
// the body of that case.
func (o *LoweringOwner) lowerSelectStmt(ctx lowerFileContext, stmt *ast.SelectStmt) ([]loweredStmt, []Diagnostic) {
	result := ctx.tempName("Select")
	switchIR := &loweredSwitch{value: result + ".id"}

	// A goto loop in a case body needs the switch labeled for its breaks.
	if !ctx.noGoto && caseBodiesWrapGotoLoop(stmt.Body, false) {
		switchIR.label = ctx.tempName("Switch")
	}
	var diagnostics []Diagnostic
	var comms []string
	hasDefault := false
	for _, raw := range stmt.Body.List {
		clause, ok := raw.(*ast.CommClause)
		if !ok {
			diagnostics = append(diagnostics, ctx.unsupportedAt(raw, "statement", ctx.semPkg.pkgPath, "unsupported select clause"))
			continue
		}
		clauseCtx := ctx
		var channel, value string
		var received []loweredStmt
		var commDiagnostics []Diagnostic
		switch comm := clause.Comm.(type) {
		case nil:
			hasDefault = true
		case *ast.SendStmt:
			var valueDiagnostics []Diagnostic
			channel, commDiagnostics = o.lowerExpr(ctx, comm.Chan)
			value, valueDiagnostics = o.lowerExpr(ctx, comm.Value)
			commDiagnostics = append(commDiagnostics, valueDiagnostics...)
			channel += ", " + value
		case *ast.ExprStmt:
			channel, _, commDiagnostics = o.lowerSelectReceiveComm(ctx, nil, comm.X, result)
		case *ast.AssignStmt:
			clauseCtx = ctx.withIdentRefAliases(namedResultShadowAliases(ctx, comm.Lhs...))
			channel, received, commDiagnostics = o.lowerSelectReceiveComm(clauseCtx, comm, nil, result)
		default:
			diagnostics = append(diagnostics, ctx.unsupportedAt(comm, "statement", ctx.semPkg.pkgPath, "unsupported select communication"))
			continue
		}
		body, bodyDiagnostics := o.lowerStmtList(clauseCtx.withLocalScope().withoutRangeBreak().withSwitchBreak(switchIR.label), clause.Body)
		diagnostics = append(append(diagnostics, commDiagnostics...), bodyDiagnostics...)
		switchCase := loweredSwitchCase{defaultCase: clause.Comm == nil, body: append(received, body...)}
		if clause.Comm != nil {
			switchCase.values = []string{strconv.Itoa(len(comms))}
			comms = append(comms, "["+channel+"]")
		}
		switchIR.cases = append(switchIR.cases, switchCase)
	}

	// The last case of a select without a default is that of the switch, so
	// that TypeScript sees that one of them runs.
	args := "[" + strings.Join(comms, ", ") + "]"
	if hasDefault {
		args += ", true"
	} else if len(switchIR.cases) != 0 {
		switchIR.cases[len(switchIR.cases)-1].defaultCase = true
	}
	return []loweredStmt{
		{text: "const " + result + " = await $.selectStatement(" + args + ")"},
		{switchStmt: switchIR},
	}, diagnostics
}

func (o *LoweringOwner) lowerSelectReceiveComm(
	ctx lowerFileContext,
	assign *ast.AssignStmt,
	expr ast.Expr,
	resultName string,
) (string, []loweredStmt, []Diagnostic) {
	receiveExpr := expr
	if assign != nil && len(assign.Rhs) == 1 {
		receiveExpr = assign.Rhs[0]
	}
	receive, ok := receiveExpr.(*ast.UnaryExpr)
	if !ok || receive.Op != token.ARROW {
		return "null", nil, []Diagnostic{ctx.unsupportedAt(receiveExpr, "statement", ctx.semPkg.pkgPath, "unsupported select receive")}
	}
	channel, diagnostics := o.lowerExpr(ctx, receive.X)
	if assign == nil {
		return channel, nil, diagnostics
	}
	prelude := make([]loweredStmt, 0, len(assign.Lhs))
	fields := []string{".value", ".ok"}
	for idx, lhs := range assign.Lhs {
		if idx >= len(fields) {
			break
		}
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, assign.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs))
		diagnostics = append(diagnostics, leftDiagnostics...)
		prefix := ""
		if assign.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs) {
			prefix = "let "
		}
		prelude = append(prelude, loweredStmt{text: prefix + left + " = " + resultName + fields[idx]})
	}
	return channel, prelude, diagnostics
}

// taglessSwitchValue is the tag of a switch whose cases are conditions. It is
// widened to boolean because TypeScript may narrow a case condition to a
// literal type, such as a constant or a variable only assigned in a closure,
// and reject a literal case that is not comparable with the literal true.
const taglessSwitchValue = "(true as boolean)"

func (o *LoweringOwner) lowerSwitchStmt(ctx lowerFileContext, stmt *ast.SwitchStmt) ([]loweredStmt, []Diagnostic) {
	var diagnostics []Diagnostic
	var init []loweredStmt
	var prelude []loweredStmt
	if stmt.Init != nil {
		var initDiagnostics []Diagnostic
		ctx, prelude, init, initDiagnostics = o.lowerSwitchInit(ctx, stmt.Init)
		diagnostics = append(diagnostics, initDiagnostics...)
	}

	value := taglessSwitchValue
	var tagType types.Type
	if stmt.Tag != nil {
		var valueDiagnostics []Diagnostic
		value, valueDiagnostics = o.lowerExpr(ctx, stmt.Tag)
		diagnostics = append(diagnostics, valueDiagnostics...)
		value = lowerConstantComparableValue(ctx, stmt.Tag, value)
		tagType = ctx.semPkg.source.TypesInfo.TypeOf(stmt.Tag)
	}

	// A tag of an integer type parameter compares its cases through the
	// runtime equality of the type argument, which converts a constant case to
	// the representation of the instantiation.
	genericTag, genericTagParam := genericNumericTypeParamName(ctx, tagType)

	// A tag that === cannot compare is evaluated once, and each case becomes
	// the condition tag == case.
	compareCases := tagType != nil && isValueSwitchTagType(tagType)
	compareValue := value
	if compareCases {
		compareValue = ctx.tempName("Switch")
		init = append(init, loweredStmt{text: "let " + compareValue + " = " + value})
		value = taglessSwitchValue
	}
	switchIR := &loweredSwitch{value: value}

	// A goto loop in a case body needs the switch labeled for its breaks.
	if !ctx.noGoto && caseBodiesWrapGotoLoop(stmt.Body, false) {
		switchIR.label = ctx.tempName("Switch")
	}
	for _, raw := range stmt.Body.List {
		clause, ok := raw.(*ast.CaseClause)
		if !ok {
			diagnostics = append(diagnostics, ctx.unsupportedAt(raw, "statement", ctx.semPkg.pkgPath, "unsupported switch clause"))
			continue
		}
		bodyStmts, fallsThrough := splitSwitchFallthrough(clause.Body)
		body, bodyDiagnostics := o.lowerStmtList(ctx.withLocalScope().withoutRangeBreak().withSwitchBreak(switchIR.label), bodyStmts)
		diagnostics = append(diagnostics, bodyDiagnostics...)
		values := make([]string, 0, len(clause.List))
		for _, expr := range clause.List {
			lowered, exprDiagnostics := o.lowerExpr(ctx, expr)
			diagnostics = append(diagnostics, exprDiagnostics...)
			if compareCases && genericTagParam {
				lowered = o.genericSwitchCaseExpr(ctx, genericTag, expr, compareValue, lowered)
			} else if compareCases {
				// Comparisons the typed equality declines, such as case nil,
				// lower as a binary == does.
				eq := &ast.BinaryExpr{X: stmt.Tag, OpPos: expr.Pos(), Op: token.EQL, Y: expr}
				if value, ok := o.lowerTypedEqualityExpr(ctx, eq, compareValue, lowered); ok {
					lowered = value
				} else {
					left, right := o.lowerEqualityOperands(ctx, eq, compareValue, lowered)
					lowered = left + " == " + right
				}
			} else if tagType != nil && isBigIntBackedType(tagType) {
				// A bigint-backed tag (int64/uint64) lowers to a bigint at
				// runtime, and JS switch matches with strict ===. An integer
				// constant case must carry the bigint literal ("5n") so a small
				// value still matches; a plain number case (5) would fail
				// 5n === 5 and fall through to default.
				if tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]; ok {
					if bigLit, ok := lowerConstantValueForType(tv.Value, tagType); ok {
						lowered = bigLit
					}
				}
			} else if tagType != nil && isWideIntegerConstantExpr(ctx, expr) {
				// A constant beyond the safe integers of a number-backed tag
				// (such as ^uint(0)) is a bigint at runtime, as conversions
				// and comparisons lower it, so the case is lowered as they do.
				lowered = o.lowerValueForTarget(ctx, expr, tagType, lowered)
			}
			values = append(values, lowered)
		}
		switchIR.cases = append(switchIR.cases, loweredSwitchCase{
			defaultCase:  len(clause.List) == 0,
			values:       values,
			body:         body,
			fallsThrough: fallsThrough,
		})
	}

	// A fallthrough enters the next body without testing its case. Keep
	// TypeScript from narrowing the original tag to the next case's value.
	if stmt.Tag != nil && !compareCases && slices.ContainsFunc(switchIR.cases, func(c loweredSwitchCase) bool { return c.fallsThrough }) {
		tag := ctx.tempName("Switch")
		init = append(init, loweredStmt{text: "let " + tag + " = " + value})
		switchIR.value = tag
	}
	lowered := loweredStmt{switchStmt: switchIR}
	if len(init) == 0 {
		return []loweredStmt{lowered}, diagnostics
	}
	init = append(init, lowered)
	return append(prelude, loweredStmt{children: init}), diagnostics
}

// lowerSwitchInit lowers the init statement of a switch or type switch, as
// lowerStmt does for an if init. A short declaration that redeclares a name
// its initializer reads, as in switch pos, err := f(pos), saves the outer
// value in prelude, to emit before the block of the switch. It returns the
// context for the rest of the switch, in which the new names are visible.
func (o *LoweringOwner) lowerSwitchInit(
	ctx lowerFileContext,
	init ast.Stmt,
) (lowerFileContext, []loweredStmt, []loweredStmt, []Diagnostic) {
	initCtx := ctx
	var prelude []loweredStmt
	if stmtCtx, nextCtx, aliasPrelude, ok := o.lowerShortDeclStatementContext(ctx, init); ok {
		initCtx, ctx, prelude = stmtCtx, nextCtx, aliasPrelude
	}
	lowered, diagnostics := o.lowerStmt(initCtx, init)
	return ctx, prelude, lowered, diagnostics
}

// splitSwitchFallthrough returns the statements of a case body without its
// final fallthrough, and whether it had one. A labeled fallthrough, the
// target of a goto in the case, leaves its labels on an empty statement, so
// that the goto still jumps to the end of the case.
func splitSwitchFallthrough(body []ast.Stmt) ([]ast.Stmt, bool) {
	if len(body) == 0 {
		return body, false
	}

	// Find the fallthrough under the labels of the last statement.
	last := body[len(body)-1]
	var labels []*ast.LabeledStmt
	stmt := last
	for labeled, ok := stmt.(*ast.LabeledStmt); ok; labeled, ok = stmt.(*ast.LabeledStmt) {
		labels = append(labels, labeled)
		stmt = labeled.Stmt
	}
	branch, ok := stmt.(*ast.BranchStmt)
	if !ok || branch.Tok != token.FALLTHROUGH {
		return body, false
	}
	if len(labels) == 0 {
		return body[:len(body)-1], true
	}

	// Rebuild the labels around an empty statement in place of the fallthrough.
	var inner ast.Stmt = &ast.EmptyStmt{Semicolon: branch.Pos(), Implicit: true}
	for i := len(labels) - 1; i >= 0; i-- {
		inner = &ast.LabeledStmt{Label: labels[i].Label, Colon: labels[i].Colon, Stmt: inner}
	}
	trimmed := append(slices.Clip(body[:len(body)-1]), inner)
	return trimmed, true
}

func lowerConstantComparableValue(ctx lowerFileContext, expr ast.Expr, value string) string {
	if typ := constantComparableType(ctx, expr); typ != "" {
		return "(" + value + " as " + typ + ")"
	}
	return value
}

func constantComparableType(ctx lowerFileContext, expr ast.Expr) string {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]
	if !ok || tv.Value == nil {
		return ""
	}
	basic, ok := types.Unalias(tv.Type).Underlying().(*types.Basic)
	if !ok {
		return ""
	}
	switch {
	case basic.Info()&types.IsBoolean != 0:
		return "boolean"
	case basic.Info()&types.IsString != 0:
		return "string"
	case basic.Info()&types.IsNumeric != 0 && basic.Info()&types.IsComplex == 0:
		return "number"
	default:
		return ""
	}
}

func (o *LoweringOwner) lowerTypeSwitchStmt(ctx lowerFileContext, stmt *ast.TypeSwitchStmt) ([]loweredStmt, []Diagnostic) {
	var lowered []loweredStmt
	var diagnostics []Diagnostic
	var prelude []loweredStmt
	if stmt.Init != nil {
		var init []loweredStmt
		var initDiagnostics []Diagnostic
		ctx, prelude, init, initDiagnostics = o.lowerSwitchInit(ctx, stmt.Init)
		diagnostics = append(diagnostics, initDiagnostics...)
		lowered = append(lowered, init...)
	}

	valueExpr, varName, varRef, assignDiagnostics := o.lowerTypeSwitchAssign(ctx, stmt.Assign)
	diagnostics = append(diagnostics, assignDiagnostics...)
	if valueExpr == "" {
		return lowered, append(diagnostics, ctx.unsupportedAt(stmt.Assign, "statement", ctx.semPkg.pkgPath, "unsupported type switch assignment"))
	}

	switchIR := &loweredTypeSwitch{
		value:   valueExpr,
		varName: varName,
		varRef:  varRef,
	}
	cacheable := true

	// A variable that hides a named result is renamed in every clause.
	aliases := make(map[types.Object]string)
	for _, clause := range stmt.Body.List {
		if def := ctx.semPkg.source.TypesInfo.Implicits[clause]; def != nil && shadowsNamedResult(ctx, def) {
			if len(aliases) == 0 {
				switchIR.varName = ctx.tempName("Shadow")
			}
			aliases[def] = switchIR.varName
		}
	}
	varName = switchIR.varName
	ctx = ctx.withIdentRefAliases(aliases)

	// A goto loop in a case body needs the switch labeled for its breaks.
	if !ctx.noGoto && caseBodiesWrapGotoLoop(stmt.Body, false) {
		switchIR.label = ctx.tempName("Switch")
	}
	for _, clauseStmt := range stmt.Body.List {
		clause, ok := clauseStmt.(*ast.CaseClause)
		if !ok {
			diagnostics = append(diagnostics, ctx.unsupportedAt(clauseStmt, "statement", ctx.semPkg.pkgPath, "unsupported type switch clause"))
			continue
		}
		body, bodyDiagnostics := o.lowerStmtList(ctx.withoutRangeBreak().withSwitchBreak(switchIR.label), clause.Body)
		diagnostics = append(diagnostics, bodyDiagnostics...)
		// Each case declares a distinct implicit variable. Taking only its
		// address needs a box even if the body never reads the value.
		caseRef := varRef || ctx.model.objectNeedsVarRef(ctx.semPkg.source.TypesInfo.Implicits[clause]) ||
			loweredStmtsUseVarRefName(body, varName)
		if len(clause.List) == 0 {
			switchIR.defaultBody = body
			switchIR.defaultRef = caseRef
			continue
		}
		types := make([]string, 0, len(clause.List))
		tsTypes := make([]string, 0, len(clause.List))
		cacheable = cacheable && len(clause.List) == 1
		for _, expr := range clause.List {
			typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
			cacheable = cacheable && isTypeSwitchSiteCaseType(typ)
			if isUntypedNilType(typ) {
				types = append(types, typeSwitchNilCase)
				tsTypes = append(tsTypes, "any")
				continue
			}
			types = append(types, o.typeAssertTargetExpr(ctx, typ))
			if typ == nil {
				tsTypes = append(tsTypes, "any")
			} else {
				tsTypes = append(tsTypes, o.tsTypeSwitchCaseTypeFor(ctx, typ))
			}
		}
		binding := typeSwitchValueName
		if len(clause.List) == 1 && types[0] != typeSwitchNilCase {
			typ := ctx.semPkg.source.TypesInfo.TypeOf(clause.List[0])
			binding = o.lowerTypeSwitchBinding(typ, tsTypes[0], types[0])
		}
		switchIR.cases = append(switchIR.cases, loweredTypeSwitchCase{
			types:   types,
			tsTypes: tsTypes,
			binding: binding,
			varRef:  caseRef,
			body:    body,
		})
	}
	if cacheable && len(switchIR.cases) != 0 {
		switchIR.site = o.lowerTypeSwitchSite(ctx, switchIR)
	}
	lowered = append(lowered, loweredStmt{typeSwitch: switchIR})
	return append(prelude, lowered...), diagnostics
}

// lowerTypeSwitchSite returns the hoisted runtime site of a type switch whose
// clauses each list one type. typeSwitchCase asserts the operand to the case
// types in order, as the clauses would, and remembers the case that a box of
// each dynamic type takes, which its type alone decides (see
// isTypeSwitchSiteCaseType). Switches with the same case types share a site.
func (o *LoweringOwner) lowerTypeSwitchSite(ctx lowerFileContext, switchIR *loweredTypeSwitch) string {
	types := make([]string, 0, len(switchIR.cases))
	for _, switchCase := range switchIR.cases {
		types = append(types, switchCase.types[0])
	}
	site := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeSwitchSite) + "([" + strings.Join(types, ", ") + "])"
	return o.hoistStatic(ctx, site)
}

// isTypeSwitchSiteCaseType reports whether a type switch case of type typ
// can share a hoisted site (see lowerTypeSwitchSite): nil, or a type whose
// descriptor can be hoisted and that is not a map type, whose assertion
// samples the entries of the map.
func isTypeSwitchSiteCaseType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	if isUntypedNilType(typ) {
		return true
	}
	if _, isMap := types.Unalias(typ).Underlying().(*types.Map); isMap {
		return false
	}
	return typeIsHoistable(typ)
}

// lowerTypeSwitchBinding narrows the operand to typ for a one-type case. Go
// binds a copy of the dynamic value, so struct and array values are cloned and
// writes through the case variable do not reach the interface.
func (o *LoweringOwner) lowerTypeSwitchBinding(typ types.Type, tsType string, typeInfo string) string {
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeAssert) + "<" + tsType + ">(" +
		typeSwitchValueName + ", " + typeInfo + ").value"
	switch {
	case typ == nil:
		return value
	case isStructValueType(typ):
		return o.lowerStructClone(value)
	case isArrayType(typ):
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperCloneArrayValue) + "(" + value + ", " + typeInfo + ")"
	default:
		return value
	}
}

func (o *LoweringOwner) tsTypeSwitchCaseTypeFor(ctx lowerFileContext, typ types.Type) string {
	if named, ok := types.Unalias(typ).(*types.Named); ok {
		if _, ok := named.Underlying().(*types.Interface); ok {
			return o.tsTypeFor(ctx, named)
		}
	}
	return o.tsTypeFor(ctx, typ)
}

func loweredStmtsUseVarRefName(stmts []loweredStmt, name string) bool {
	if name == "" {
		return false
	}
	needle := name + ".value"
	for _, stmt := range stmts {
		if loweredStmtTextUsesVarRefName(stmt.text, needle) {
			return true
		}
		if loweredStmtsUseVarRefName(stmt.children, name) {
			return true
		}
		if stmt.switchStmt != nil {
			for _, switchCase := range stmt.switchStmt.cases {
				if loweredStmtsUseVarRefName(switchCase.body, name) {
					return true
				}
			}
		}
		if stmt.typeSwitch != nil {
			for _, switchCase := range stmt.typeSwitch.cases {
				if loweredStmtsUseVarRefName(switchCase.body, name) {
					return true
				}
			}
			if loweredStmtsUseVarRefName(stmt.typeSwitch.defaultBody, name) {
				return true
			}
		}
	}
	return false
}

func loweredStmtTextUsesVarRefName(text, needle string) bool {
	offset := 0
	for {
		idx := strings.Index(text[offset:], needle)
		if idx < 0 {
			return false
		}
		start := offset + idx
		end := start + len(needle)
		if tsIdentifierBoundaryBefore(text, start) && tsIdentifierBoundaryAfter(text, end) {
			return true
		}
		offset = start + 1
	}
}

func tsIdentifierBoundaryBefore(text string, idx int) bool {
	if idx == 0 {
		return true
	}
	prev := text[idx-1]
	return prev != '.' && !isTSIdentifierByte(prev)
}

func tsIdentifierBoundaryAfter(text string, idx int) bool {
	return idx >= len(text) || !isTSIdentifierByte(text[idx])
}

func isTSIdentifierByte(b byte) bool {
	return b == '$' || b == '_' || ('0' <= b && b <= '9') || ('A' <= b && b <= 'Z') || ('a' <= b && b <= 'z')
}

func (o *LoweringOwner) lowerTypeSwitchAssign(ctx lowerFileContext, stmt ast.Stmt) (string, string, bool, []Diagnostic) {
	switch typed := stmt.(type) {
	case *ast.ExprStmt:
		return o.lowerTypeSwitchGuard(ctx, typed.X, "")
	case *ast.AssignStmt:
		if len(typed.Lhs) != 1 || len(typed.Rhs) != 1 {
			return "", "", false, nil
		}
		varName := ""
		varRef := false
		if ident, ok := typed.Lhs[0].(*ast.Ident); ok && ident.Name != "_" {
			varName = safeIdentifier(ident.Name)
			if obj := ctx.semPkg.source.TypesInfo.Defs[ident]; obj != nil {
				varRef = ctx.model.objectNeedsVarRef(obj)
			} else if obj := ctx.semPkg.source.TypesInfo.Uses[ident]; obj != nil {
				varRef = ctx.model.objectNeedsVarRef(obj)
			}
		}
		value, name, _, diagnostics := o.lowerTypeSwitchGuard(ctx, typed.Rhs[0], varName)
		return value, name, varRef, diagnostics
	default:
		return "", "", false, nil
	}
}

func (o *LoweringOwner) lowerTypeSwitchGuard(ctx lowerFileContext, expr ast.Expr, varName string) (string, string, bool, []Diagnostic) {
	assertion, ok := expr.(*ast.TypeAssertExpr)
	if !ok || assertion.Type != nil {
		return "", "", false, nil
	}
	value, diagnostics := o.lowerExpr(ctx, assertion.X)
	return value, varName, false, diagnostics
}

func rangeKeyName(expr ast.Expr) string {
	ident, ok := expr.(*ast.Ident)
	if !ok || ident.Name == "_" {
		return ""
	}
	return safeIdentifier(ident.Name)
}

func rangeKeyNameFor(ctx lowerFileContext, expr ast.Expr, aliases map[types.Object]string) string {
	if ident, ok := expr.(*ast.Ident); ok && ident.Name != "_" {
		if alias := aliases[ctx.semPkg.source.TypesInfo.Defs[ident]]; alias != "" {
			return alias
		}
	}
	return rangeKeyName(expr)
}

func rangeFunctionSignature(typ types.Type) *types.Signature {
	signature, ok := types.Unalias(typ).Underlying().(*types.Signature)
	if !ok || signature.Params() == nil || signature.Params().Len() != 1 {
		return nil
	}
	yieldSignature, ok := types.Unalias(signature.Params().At(0).Type()).Underlying().(*types.Signature)
	if !ok || yieldSignature.Params() == nil || yieldSignature.Results() == nil {
		return nil
	}
	if yieldSignature.Params().Len() > 2 || yieldSignature.Results().Len() != 1 {
		return nil
	}
	if !isBoolType(yieldSignature.Results().At(0).Type()) {
		return nil
	}
	return signature
}

func isFunctionType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Signature)
	return ok
}

func isBoolType(typ types.Type) bool {
	return basicKind(typ, types.Bool)
}

func isUntypedNilType(typ types.Type) bool {
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	return ok && basic.Kind() == types.UntypedNil
}

func rangeFuncParamNames(keyName, valueName string, arity int, fallback string) []string {
	names := make([]string, 0, arity)
	if arity >= 1 {
		name := keyName
		if name == "" {
			name = fallback + "_0"
		}
		names = append(names, name)
	}
	if arity >= 2 {
		name := valueName
		if name == "" {
			name = fallback + "_1"
		}
		names = append(names, name)
	}
	return names
}

func isIntegerRangeType(typ types.Type) bool {
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	return ok && basic.Info()&types.IsInteger != 0
}

func isEqualityOperator(op token.Token) bool {
	return op == token.EQL || op == token.NEQ
}

func isRelationalOperator(op token.Token) bool {
	return op == token.LSS || op == token.LEQ || op == token.GTR || op == token.GEQ
}

func (o *LoweringOwner) lowerNumericComparisonOperands(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, string) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if isNumericType(leftType) && isNumericType(rightType) {
		left = o.lowerValueForTarget(ctx, expr.X, rightType, left)
		right = o.lowerValueForTarget(ctx, expr.Y, leftType, right)
	}
	return left, right
}

// isPlainAssignType reports whether values of the type are assigned as they
// are, without copying (see loweredStructField.plainValue).
func isPlainAssignType(typ types.Type) bool {
	if _, ok := types.Unalias(typ).(*types.TypeParam); ok {
		return false
	}
	if isSharedValueType(typ) {
		return true
	}
	switch types.Unalias(typ).Underlying().(type) {
	case *types.Basic, *types.Pointer, *types.Slice, *types.Map, *types.Signature, *types.Chan:
		return true
	}
	return false
}

func isArrayType(typ types.Type) bool {
	_, ok := types.Unalias(typ).Underlying().(*types.Array)
	return ok
}

func (o *LoweringOwner) lowerEqualityOperands(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, string) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	left, right = o.lowerNumericComparisonOperands(ctx, expr, left, right)
	if constantComparableType(ctx, expr.X) != "" && constantComparableType(ctx, expr.X) == constantComparableType(ctx, expr.Y) {
		left = lowerConstantComparableValue(ctx, expr.X, left)
	}
	if isStringType(leftType) && isStringType(rightType) {
		leftLiteral := isStringLiteralExpr(expr.X)
		rightLiteral := isStringLiteralExpr(expr.Y)
		if leftLiteral && !rightLiteral {
			right = "(" + right + " as string)"
		}
		if rightLiteral && !leftLiteral {
			left = "(" + left + " as string)"
		}
	}
	if isInterfaceType(leftType) && !isInterfaceType(rightType) {
		right = o.lowerValueForTargetTypes(ctx, leftType, rightType, right, false)
	}
	if isInterfaceType(rightType) && !isInterfaceType(leftType) {
		left = o.lowerValueForTargetTypes(ctx, rightType, leftType, left, false)
	}
	return left, right
}

// lowerTypedEqualityExpr compares the lowered operands of an == or != whose
// type JavaScript === does not compare as Go does: arrays, complex numbers, and
// structs by value, pointers across unsafe aliases, strings by their bytes, and
// interfaces by their dynamic values. It reports false for operands === compares.
func (o *LoweringOwner) lowerTypedEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	for _, lower := range []func(lowerFileContext, *ast.BinaryExpr, string, string) (string, bool){
		o.lowerArrayEqualityExpr,
		o.lowerPointerEqualityExpr,
		o.lowerComplexEqualityExpr,
		o.lowerStructEqualityExpr,
		o.lowerStringEqualityExpr,
		o.lowerInterfaceEqualityExpr,
	} {
		if value, ok := lower(ctx, expr, left, right); ok {
			return value, true
		}
	}
	return "", false
}

// isValueSwitchTagType reports whether a switch on a tag of typ compares each
// case through the equality its type needs. A JavaScript switch matches with
// ===, which compares arrays, complex numbers, and structs by identity,
// interfaces by their boxes, and pointers without their unsafe aliases.
func isValueSwitchTagType(typ types.Type) bool {
	return isInterfaceType(typ) || isPointerType(typ) || isArrayType(typ) || isComplexType(typ) || isStructComparableType(typ)
}

func (o *LoweringOwner) lowerArrayEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isArrayType(leftType) || !isArrayType(rightType) {
		return "", false
	}
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayEqual) + "(" + left + ", " + right + ")"
	if expr.Op == token.NEQ {
		value = "!" + value
	}
	return value, true
}

func (o *LoweringOwner) lowerComplexEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isComplexType(leftType) || !isComplexType(rightType) {
		return "", false
	}
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayEqual) + "(" + left + ", " + right + ")"
	if expr.Op == token.NEQ {
		value = "!" + value
	}
	return value, true
}

// lowerComplexArithmeticExpr lowers an arithmetic operation of complex
// numbers, which are objects of their parts, to its runtime helper.
func (o *LoweringOwner) lowerComplexArithmeticExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	resultType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	helper, ok := complexArithmeticHelper(resultType, expr.Op)
	if !ok {
		return "", false
	}
	return complexHelperCall(o.runtimeOwner, resultType, helper, left, right), true
}

// complexArithmeticHelper returns the runtime helper of the arithmetic
// operator op, or its assignment form, on complex numbers of type typ.
func complexArithmeticHelper(typ types.Type, op token.Token) (RuntimeHelper, bool) {
	if !isComplexType(typ) {
		return "", false
	}
	switch op {
	case token.ADD, token.ADD_ASSIGN:
		return RuntimeHelperComplexAdd, true
	case token.SUB, token.SUB_ASSIGN:
		return RuntimeHelperComplexSub, true
	case token.MUL, token.MUL_ASSIGN:
		return RuntimeHelperComplexMul, true
	case token.QUO, token.QUO_ASSIGN:
		return RuntimeHelperComplexDiv, true
	}
	return "", false
}

// complexHelperCall calls the complex helper with the operands, rounding a
// complex64 result to the precision of its float32 parts.
func complexHelperCall(runtimeOwner *RuntimeContractOwner, typ types.Type, helper RuntimeHelper, operands ...string) string {
	call := runtimeOwner.QualifiedHelper(helper) + "(" + strings.Join(operands, ", ") + ")"
	if basic, ok := types.Unalias(typ).Underlying().(*types.Basic); ok && basic.Kind() == types.Complex64 {
		return runtimeOwner.QualifiedHelper(RuntimeHelperComplex64) + "(" + call + ")"
	}
	return call
}

// lowerPointerEqualityExpr compares two pointers.
// Pointers to the same storage are the same object, except references to a
// slice or array element, which each &s[i] makes anew, and views that an
// unsafe pointer conversion makes of another pointer's storage, so operands
// that can be evaluated twice are compared with === first, and through the
// runtime only if the left one is such a reference or a view was made.
func (o *LoweringOwner) lowerPointerEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	// Both operands are pointers.
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isComparedPointerType(leftType) || !isComparedPointerType(rightType) {
		return "", false
	}

	// Unsafe pointers of any origin are equal if they refer to the same byte, as
	// those to a struct and to its first field do.
	if isUnsafePointerType(leftType) && isUnsafePointerType(rightType) {
		value := o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerEqual) + "(" + left + ", " + right + ")"
		if expr.Op == token.NEQ {
			value = "!" + value
		}
		return value, true
	}

	// Other operands are compared by the runtime alone.
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerEqual) + "(" + left + ", " + right + ")"
	if !isSimpleLoweredOperand(left) || !isSimpleLoweredOperand(right) {
		if expr.Op == token.NEQ {
			value = "!" + value
		}
		return value, true
	}

	// Simple operands are compared inline, and by the runtime only if the
	// left one may alias another pointer: a view was made or it is a
	// reference to an element. The test is inline, since calls of runtime
	// helpers are not inlined in hot loops.
	aliases := "(" + o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerAliasesMade) +
		" || (" + left + " as any)?.__goElementBacking !== undefined)"
	if expr.Op == token.NEQ {
		return "(" + left + " !== " + right + " && !(" + aliases + " && " + value + "))", true
	}
	return "(" + left + " === " + right + " || " + aliases + " && " + value + ")", true
}

func (o *LoweringOwner) lowerStructEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isStructComparableType(leftType) || !isStructComparableType(rightType) {
		return "", false
	}
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperStructEqual) + "(" + left + ", " + right + ")"

	// Small structs of the same type whose operands can be read twice are
	// compared field by field inline (see lowerInlineStructEqual), unless
	// the operands call runtime readers that more than two fields would
	// repeat.
	if types.Identical(leftType, rightType) && isRereadableStructOperand(left) && isRereadableStructOperand(right) {
		inline, ok := o.lowerInlineStructEqual(ctx, leftType, left, right)
		if ok && (strings.Count(inline, " && ") < 2 || (!hasSimpleOperandCall(left) && !hasSimpleOperandCall(right))) {
			value = "(" + inline + ")"
		}
	}
	if expr.Op == token.NEQ {
		value = "!" + value
	}
	return value, true
}

func (o *LoweringOwner) lowerStringEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isStringType(leftType) || !isStringType(rightType) {
		return "", false
	}
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperStringEqual) + "(" + left + ", " + right + ")"
	if expr.Op == token.NEQ {
		value = "!" + value
	}
	return value, true
}

// lowerStringSliceEqualityExpr lowers s[low:high] == t, and t == s[low:high]
// when t is a constant or a variable, to a runtime comparison that checks the
// bounds of the slice expression and compares its bytes in place, without
// making the substring. The operands keep their order of evaluation.
func (o *LoweringOwner) lowerStringSliceEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr) (string, []Diagnostic, bool) {
	// One operand is a two-index slice of a string, and the other a string.
	info := ctx.semPkg.source.TypesInfo
	slice, other := stringSliceOperand(info, expr.X), expr.Y
	if slice == nil {
		slice, other = stringSliceOperand(info, expr.Y), expr.X
		if slice == nil || !isSimpleStringOperand(info, other) {
			return "", nil, false
		}
	}
	if !isStringType(info.TypeOf(other)) {
		return "", nil, false
	}

	// The slice operands are lowered as lowerSliceExpr lowers them.
	target, diagnostics := o.lowerExpr(ctx, slice.X)
	low, lowDiagnostics := o.lowerOptionalExpr(ctx, slice.Low)
	high, highDiagnostics := o.lowerOptionalExpr(ctx, slice.High)
	value, valueDiagnostics := o.lowerExpr(ctx, other)
	low = o.lowerNumberIndexValue(ctx, slice.Low, low)
	high = o.lowerNumberIndexValue(ctx, slice.High, high)
	diagnostics = append(append(append(diagnostics, lowDiagnostics...), highDiagnostics...), valueDiagnostics...)

	// != negates the comparison.
	call := o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceStringEqual) +
		"(" + strings.Join([]string{target, low, high, value}, ", ") + ")"
	if expr.Op == token.NEQ {
		call = "!" + call
	}
	return call, diagnostics, true
}

// stringSliceOperand returns expr as a two-index slice expression of a
// string, or nil if it is not one.
func stringSliceOperand(info *types.Info, expr ast.Expr) *ast.SliceExpr {
	slice, ok := unwrapParenExpr(expr).(*ast.SliceExpr)
	if !ok || slice.Slice3 || !isStringType(info.TypeOf(slice.X)) {
		return nil
	}
	return slice
}

// isSimpleStringOperand reports whether expr is a constant or a variable,
// whose evaluation the bounds and target of a slice may follow.
func isSimpleStringOperand(info *types.Info, expr ast.Expr) bool {
	expr = unwrapParenExpr(expr)
	if info.Types[expr].Value != nil {
		return true
	}
	ident, ok := expr.(*ast.Ident)
	if !ok {
		return false
	}
	_, isVar := info.Uses[ident].(*types.Var)
	return isVar
}

// isStringConcat reports whether expr concatenates strings.
func isStringConcat(ctx lowerFileContext, expr *ast.BinaryExpr) bool {
	return expr.Op == token.ADD && isStringType(ctx.semPkg.source.TypesInfo.TypeOf(expr))
}

func (o *LoweringOwner) lowerInterfaceEqualityExpr(ctx lowerFileContext, expr *ast.BinaryExpr, left string, right string) (string, bool) {
	// A comparison with nil tests the interface itself.
	if isNilExpr(expr.X) || isNilExpr(expr.Y) {
		return "", false
	}

	// Go converts the non-interface operand to the interface type, so a named
	// basic value compares as the boxed value an interface holds.
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	switch leftIface, rightIface := isInterfaceType(leftType), isInterfaceType(rightType); {
	case !leftIface && !rightIface:
		return "", false
	case !rightIface:
		right = o.lowerValueForTargetTypes(ctx, leftType, rightType, right, false)
	case !leftIface:
		left = o.lowerValueForTargetTypes(ctx, rightType, leftType, left, false)
	}
	value := o.runtimeOwner.QualifiedHelper(RuntimeHelperComparableEqual) + "(" + left + ", " + right + ")"
	if expr.Op == token.NEQ {
		value = "!" + value
	}
	return value, true
}

func (o *LoweringOwner) lowerStringOrderExpr(
	ctx lowerFileContext,
	expr *ast.BinaryExpr,
	left string,
	right string,
	leftDiagnostics []Diagnostic,
	rightDiagnostics []Diagnostic,
) (string, []Diagnostic, bool) {
	leftType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	rightType := ctx.semPkg.source.TypesInfo.TypeOf(expr.Y)
	if !isStringType(leftType) || !isStringType(rightType) {
		return "", nil, false
	}
	left, leftDiagnostics = o.lowerStringOrderOperand(ctx, expr.X, left, leftDiagnostics)
	right, rightDiagnostics = o.lowerStringOrderOperand(ctx, expr.Y, right, rightDiagnostics)
	compare := o.runtimeOwner.QualifiedHelper(RuntimeHelperStringCompare) + "(" + left + ", " + right + ")"
	switch expr.Op {
	case token.LSS:
		return compare + " < 0", append(leftDiagnostics, rightDiagnostics...), true
	case token.LEQ:
		return compare + " <= 0", append(leftDiagnostics, rightDiagnostics...), true
	case token.GTR:
		return compare + " > 0", append(leftDiagnostics, rightDiagnostics...), true
	case token.GEQ:
		return compare + " >= 0", append(leftDiagnostics, rightDiagnostics...), true
	default:
		return "", nil, false
	}
}

func (o *LoweringOwner) lowerStringOrderOperand(
	ctx lowerFileContext,
	expr ast.Expr,
	fallback string,
	fallbackDiagnostics []Diagnostic,
) (string, []Diagnostic) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return fallback, fallbackDiagnostics
	}
	targetType := typeFromExpr(ctx, call.Fun)
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])
	if targetType == nil || sourceType == nil || !isStringType(targetType) || !isByteSliceType(sourceType) {
		return fallback, fallbackDiagnostics
	}
	return o.lowerExpr(ctx, call.Args[0])
}

func (o *LoweringOwner) lowerMinMaxBuiltin(ctx lowerFileContext, expr *ast.CallExpr, args []string, maxValue bool) string {
	if len(args) == 0 {
		return "undefined"
	}
	// The results of a call that returns several values are the arguments.
	if len(expr.Args) == 1 {
		if results := tupleResultTypes(ctx, expr.Args[0]); results != nil && results.Len() > 1 {
			return o.lowerTupleMinMaxBuiltin(ctx, expr, results.Len(), strings.TrimPrefix(args[0], "..."), maxValue)
		}
	}
	if len(args) == 1 {
		return args[0]
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if isStringType(typ) {
		return o.lowerStringMinMaxBuiltin(ctx, args, o.exprsAwait(ctx, expr.Args), maxValue)
	}
	// Constant arguments keep types of their own, so a constant call lowers to
	// its value in the type of the result.
	if value, ok := o.lowerNumericConstantExprForTarget(ctx, expr, typ); ok {
		return value
	}

	// Each argument takes the type of the result, as an argument of a call
	// takes the type of its parameter.
	for i := range args {
		args[i] = o.lowerValueForTarget(ctx, expr.Args[i], typ, args[i])
	}
	helper := RuntimeHelperMin
	if maxValue {
		helper = RuntimeHelperMax
	}
	return o.lowerNumericMinMaxBuiltin(ctx, args, o.exprsAwait(ctx, expr.Args), helper)
}

// lowerTupleMinMaxBuiltin lowers a min or max call whose only argument is a
// call returning count values, as in min(m.Dims()). The lowered call is value.
func (o *LoweringOwner) lowerTupleMinMaxBuiltin(ctx lowerFileContext, expr *ast.CallExpr, count int, value string, maxValue bool) string {
	// A temporary holds the results, so that the call runs once.
	temp := ctx.tempName("TupleArg")
	args := make([]string, count)
	for idx := range args {
		args[idx] = temp + "[" + strconv.Itoa(idx) + "]"
	}
	body := []string{"const " + temp + " = " + value}
	async := o.nodeAwaits(ctx, expr.Args[0])

	// The results have one type, and compare as separate arguments do.
	if isStringType(ctx.semPkg.source.TypesInfo.TypeOf(expr)) {
		return minMaxIIFE(append(body, "return "+o.lowerStringMinMaxBuiltin(ctx, args, false, maxValue)), async)
	}
	helper := RuntimeHelperMin
	if maxValue {
		helper = RuntimeHelperMax
	}
	return minMaxIIFE(append(body, "return "+o.lowerNumericMinMaxBuiltin(ctx, args, false, helper)), async)
}

func (o *LoweringOwner) lowerNumericMinMaxBuiltin(ctx lowerFileContext, args []string, async bool, helper RuntimeHelper) string {
	call := o.runtimeOwner.QualifiedHelper(helper)
	if len(args) == 2 {
		return call + "(" + args[0] + ", " + args[1] + ")"
	}
	names, body, best := minMaxTemps(ctx, args)
	for _, name := range names[1:] {
		body = append(body, best+" = "+call+"("+best+", "+name+")")
	}
	body = append(body, "return "+best)
	return minMaxIIFE(body, async)
}

func (o *LoweringOwner) lowerStringMinMaxBuiltin(ctx lowerFileContext, args []string, async bool, maxValue bool) string {
	names, body, best := minMaxTemps(ctx, args)
	op := " <= 0"
	if maxValue {
		op = " >= 0"
	}
	compare := o.runtimeOwner.QualifiedHelper(RuntimeHelperStringCompare)
	for _, name := range names[1:] {
		body = append(body, best+" = "+compare+"("+best+", "+name+")"+op+" ? "+best+" : "+name)
	}
	body = append(body, "return "+best)
	return minMaxIIFE(body, async)
}

func minMaxTemps(ctx lowerFileContext, args []string) ([]string, []string, string) {
	names := make([]string, 0, len(args))
	body := make([]string, 0, len(args)*2)
	for _, arg := range args {
		name := ctx.tempName("MinMax")
		names = append(names, name)
		body = append(body, "const "+name+" = "+arg)
	}
	best := ctx.tempName("MinMax")
	body = append(body, "let "+best+" = "+names[0])
	return names, body, best
}

// minMaxIIFE wraps body statements in an immediately-invoked arrow function,
// making it async and awaited only when async is true.
func minMaxIIFE(body []string, async bool) string {
	code := strings.Join(body, "; ")
	if async {
		return "(await (async () => { " + code + " })())"
	}
	return "(() => { " + code + " })()"
}

func binaryOperandUsesTypeParam(ctx lowerFileContext, expr ast.Expr) bool {
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	_, ok := types.Unalias(typ).(*types.TypeParam)
	return ok
}

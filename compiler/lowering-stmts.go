package compiler

import (
	"bytes"
	"cmp"
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"maps"
	"math"
	"slices"
	"sort"
	"strconv"
	"strings"
)

// withDeclFile returns ctx reading the syntax of the file that declares decl.
// A type's methods may be declared in other files of its package, and the
// syntax walks that resolve a local's declaration search the current file.
func (ctx lowerFileContext) withDeclFile(decl ast.Node) lowerFileContext {
	pos := decl.Pos()
	if ctx.file != nil && ctx.file.FileStart <= pos && pos < ctx.file.FileEnd {
		return ctx
	}
	for _, file := range ctx.semPkg.source.Syntax {
		if file.FileStart <= pos && pos < file.FileEnd {
			ctx.file = file
			ctx.tokenFile = ctx.semPkg.source.Fset.File(file.Pos())
			return ctx
		}
	}
	return ctx
}

func (ctx lowerFileContext) withAsyncFunction(async bool) lowerFileContext {
	ctx.asyncFunction = async
	return ctx
}

func (ctx lowerFileContext) withSyncDirectiveFunction(sync bool) lowerFileContext {
	ctx.syncDirectiveFunction = sync
	return ctx
}

func (ctx lowerFileContext) withProtobufGeneratedSyncFunction(sync bool) lowerFileContext {
	ctx.protobufGeneratedSyncFunction = sync
	return ctx
}

func (ctx lowerFileContext) withFunctionTypeDepth(depth int) lowerFileContext {
	ctx.functionTypeDepth = depth
	return ctx
}

func (ctx lowerFileContext) withDeferState(deferState *loweredDeferState) lowerFileContext {
	ctx.deferState = deferState
	return ctx
}

func (ctx lowerFileContext) withLocalScope() lowerFileContext {
	ctx.topLevel = false
	ctx.functionScopedDecls = false
	return ctx
}

func (ctx lowerFileContext) withFunctionScopedDecls() lowerFileContext {
	ctx.functionScopedDecls = true
	return ctx
}

func declarationKeyword(ctx lowerFileContext) string {
	if ctx.functionScopedDecls {
		return "var "
	}
	return "let "
}

func (ctx lowerFileContext) withRangeBranch(branch *loweredRangeBranch) lowerFileContext {
	ctx.rangeBranch = branch
	ctx.rangeBreak = true
	ctx.rangeContinue = true
	return ctx
}

func (ctx lowerFileContext) withoutRangeBranch() lowerFileContext {
	ctx.rangeBranch = nil
	ctx.rangeBreak = false
	ctx.rangeContinue = false
	return ctx
}

func (ctx lowerFileContext) withoutRangeLoopBranches() lowerFileContext {
	ctx.rangeBreak = false
	ctx.rangeContinue = false
	return ctx
}

func (ctx lowerFileContext) withoutRangeBreak() lowerFileContext {
	ctx.rangeBreak = false
	return ctx
}

// withGotoJumps adds jumps to the labels gotos can reach.
func (ctx lowerFileContext) withGotoJumps(jumps map[string]gotoJump) lowerFileContext {
	if len(ctx.gotoJumps) == 0 {
		ctx.gotoJumps = jumps
		return ctx
	}
	merged := make(map[string]gotoJump, len(ctx.gotoJumps)+len(jumps))
	maps.Copy(merged, ctx.gotoJumps)
	maps.Copy(merged, jumps)
	ctx.gotoJumps = merged
	return ctx
}

func (ctx lowerFileContext) withLoopLabel(label string) lowerFileContext {
	ctx.loopLabel = label
	return ctx
}

// withoutLoopLabel starts a loop body, whose unlabeled branches leave or
// continue that loop.
func (ctx lowerFileContext) withoutLoopLabel() lowerFileContext {
	ctx.loopLabel = ""
	ctx.switchBreak = false
	ctx.switchLabel = ""
	return ctx
}

// withSwitchBreak starts a switch case body, whose unlabeled break leaves the
// switch, labeled by label when a goto loop lies between them.
func (ctx lowerFileContext) withSwitchBreak(label string) lowerFileContext {
	ctx.switchBreak = true
	ctx.switchLabel = label
	return ctx
}

func (o *LoweringOwner) lowerBlock(ctx lowerFileContext, block *ast.BlockStmt) ([]loweredStmt, []Diagnostic) {
	if block == nil {
		return nil, nil
	}
	return o.lowerStmtListAfter(ctx.withLocalScope(), block.List, sourceLine(ctx, block.Lbrace))
}

func (o *LoweringOwner) lowerStmt(ctx lowerFileContext, stmt ast.Stmt) ([]loweredStmt, []Diagnostic) {
	return o.lowerStmtInto(ctx, stmt, nil)
}

func (o *LoweringOwner) lowerStmtInto(ctx lowerFileContext, stmt ast.Stmt, out []loweredStmt) ([]loweredStmt, []Diagnostic) {
	switch typed := stmt.(type) {
	case *ast.DeclStmt:
		decls, diagnostics := o.lowerDecl(ctx, typed.Decl)
		stmts := make([]loweredStmt, 0, len(decls))
		for _, decl := range decls {
			if decl.code != "" {
				stmts = append(stmts, loweredStmt{text: decl.code})
				continue
			}
			if decl.structType != nil {
				var b bytes.Buffer
				renderStruct(&b, decl.structType, o.runtimeOwner, ctx.trimTypeInfo)
				stmts = append(stmts, loweredStmt{text: strings.TrimRight(b.String(), "\n")})
			}
		}
		return o.appendPointerTargetDecls(ctx, typed, append(out, stmts...)), diagnostics
	case *ast.BlockStmt:
		body, diagnostics := o.lowerBlock(ctx, typed)
		return append(out, loweredStmt{hasBlock: true, children: body}), diagnostics
	case *ast.AssignStmt:
		stmts, diagnostics := o.lowerAssignStmt(ctx, typed)
		return o.appendPointerTargetDecls(ctx, typed, append(out, stmts...)), diagnostics
	case *ast.SendStmt:
		text, diagnostics := o.lowerSendStmt(ctx, typed)
		return append(out, loweredStmt{text: text}), diagnostics
	case *ast.GoStmt:
		text, diagnostics := o.lowerGoStmt(ctx, typed)
		return append(out, loweredStmt{text: text}), diagnostics
	case *ast.DeferStmt:
		text, diagnostics := o.lowerDeferStmt(ctx, typed)
		return append(out, loweredStmt{text: text}), diagnostics
	case *ast.ExprStmt:
		text, diagnostics := o.lowerExpr(ctx, typed.X)
		if call, ok := typed.X.(*ast.CallExpr); ok {
			text = o.unassertedCallResult(ctx, call, text)
		}
		return append(out, loweredStmt{text: expressionStmtText(text)}), diagnostics
	case *ast.ReturnStmt:
		text, diagnostics := o.lowerReturnStmt(ctx, typed)
		return append(out, loweredStmt{text: text}), diagnostics
	case *ast.IfStmt:
		var diagnostics []Diagnostic
		var init []loweredStmt
		var initPrelude []loweredStmt
		initCtx := ctx
		scopeCtx := ctx
		if typed.Init != nil {
			if stmtCtx, nextCtx, prelude, ok := o.lowerShortDeclStatementContext(ctx, typed.Init); ok {
				initCtx = stmtCtx
				scopeCtx = nextCtx
				initPrelude = append(initPrelude, prelude...)
			}
			initStmts, initDiagnostics := o.lowerStmt(initCtx, typed.Init)
			diagnostics = append(diagnostics, initDiagnostics...)
			init = append(init, initStmts...)
		}
		cond, condDiagnostics := o.lowerExpr(scopeCtx, typed.Cond)
		diagnostics = append(diagnostics, condDiagnostics...)
		body, bodyDiagnostics := o.lowerBlock(scopeCtx, typed.Body)
		diagnostics = append(diagnostics, bodyDiagnostics...)
		stmt := loweredStmt{
			hasBlock: true,
			text:     "if (" + cond + ")",
			children: body,
		}
		if typed.Else != nil {
			elseBody, elseDiagnostics := o.lowerElse(scopeCtx, typed.Else)
			diagnostics = append(diagnostics, elseDiagnostics...)
			stmt.elseBody = elseBody
		}
		if len(init) != 0 {
			init = append(init, stmt)
			initPrelude = append(initPrelude, loweredStmt{children: init})
			return append(out, initPrelude...), diagnostics
		}
		return append(out, stmt), diagnostics
	case *ast.ForStmt:
		lowered, diagnostics := o.lowerForStmt(ctx, typed)
		return append(out, lowered), diagnostics
	case *ast.RangeStmt:
		lowered, diagnostics := o.lowerRangeStmt(ctx, typed)
		return append(out, lowered), diagnostics
	case *ast.SelectStmt:
		stmts, diagnostics := o.lowerSelectStmt(ctx, typed)
		return append(out, stmts...), diagnostics
	case *ast.SwitchStmt:
		stmts, diagnostics := o.lowerSwitchStmt(ctx, typed)
		return append(out, stmts...), diagnostics
	case *ast.TypeSwitchStmt:
		stmts, diagnostics := o.lowerTypeSwitchStmt(ctx, typed)
		return append(out, stmts...), diagnostics
	case *ast.LabeledStmt:
		// Preserve lexical labels without sharing mutations between nested scopes.
		labels := make(map[string]ast.Stmt, len(ctx.rangeLabels)+1)
		maps.Copy(labels, ctx.rangeLabels)
		labels[typed.Label.Name] = typed.Stmt
		ctx.rangeLabels = labels

		lowered, diagnostics := o.lowerStmt(ctx, typed.Stmt)
		if len(lowered) != 0 {
			label := safeIdentifier(typed.Label.Name)
			if _, isSelect := typed.Stmt.(*ast.SelectStmt); isSelect || lowered[0].text == "" {
				return append(out, loweredStmt{text: label + ":", children: lowered}), diagnostics
			}
			if labeledTextCannotPrefix(lowered[0].text) {
				out = append(out, loweredStmt{text: label + ":;"})
				return append(out, lowered...), diagnostics
			}
			lowered[0].text = label + ": " + lowered[0].text
		}
		return append(out, lowered...), diagnostics
	case *ast.IncDecStmt:
		// x++ and x-- are x += 1 and x -= 1, with a one of the operand's
		// representation.
		targetType := ctx.semPkg.source.TypesInfo.TypeOf(typed.X)
		tok := token.ADD_ASSIGN
		if typed.Tok == token.DEC {
			tok = token.SUB_ASSIGN
		}
		one := "1"
		if isBigIntBackedType(targetType) {
			one = "1n"
		}

		// A map element and a package variable of another package are
		// updated through their runtime operations.
		if index, ok := unwrapParenExpr(typed.X).(*ast.IndexExpr); ok && isMapType(ctx.semPkg.source.TypesInfo.TypeOf(index.X)) {
			stmts, diagnostics := o.lowerMapIndexUpdateStmts(ctx, index, tok, one, targetType, true)
			return append(out, stmts...), diagnostics
		}
		if setter, ok := o.packageVarSetterForAssignment(ctx, typed.X); ok {
			value, ok := o.packageVarAssignmentValue(ctx, typed.X, targetType, one, tok, true)
			if !ok {
				_, diagnostics := o.lowerExpr(ctx, typed.X)
				return out, diagnostics
			}
			return append(out, loweredStmt{text: setter + "(" + value + ")"}), nil
		}

		// A value of a numeric type parameter steps by the runtime addition or
		// subtraction of its type argument, never by the JavaScript step.
		_, genericTarget := genericNumericTypeParamName(ctx, targetType)

		// A step that JavaScript computes as Go does stays in place.
		if !genericTarget && lowerCompoundAssignStmt(o.runtimeOwner, targetType, "x", one, tok, true) == "x "+tok.String()+" "+one {
			expr, diagnostics := o.lowerIncDecTarget(ctx, typed.X)
			return append(out, loweredStmt{text: expr + typed.Tok.String()}), diagnostics
		}

		// Any other step, such as one that wraps, rounds or calls a wide
		// helper, reads the target twice, so its operands are evaluated once
		// first.
		targetCtx, prelude, diagnostics := o.stableCompoundTarget(ctx, typed.X)
		expr, exprDiagnostics := o.lowerIncDecTarget(targetCtx, typed.X)
		value, generic := o.genericCompoundAssignValue(targetCtx, targetType, expr, one, tok)
		if !generic {
			value = lowerCompoundAssignValue(o.runtimeOwner, targetType, expr, one, tok, true)
		}
		out = append(append(out, prelude...), loweredStmt{text: expr + " = " + value})
		return out, append(diagnostics, exprDiagnostics...)
	case *ast.BranchStmt:
		if typed.Label != nil {
			switch typed.Tok {
			case token.BREAK, token.CONTINUE:
				// A label outside this yield must resume after its iterator call.
				if ctx.rangeBranch != nil && ctx.rangeLabels[typed.Label.Name] == nil {
					if ctx.rangeBranch.branchFlag == "" {
						ctx.rangeBranch.branchFlag = ctx.tempName("RangeBranch")
					}
					ctx.rangeBranch.branches = append(ctx.rangeBranch.branches, loweredRangeLabeledBranch{tok: typed.Tok, label: typed.Label.Name})
					return append(out, loweredStmt{text: ctx.rangeBranch.branchFlag + " = " + strconv.Itoa(len(ctx.rangeBranch.branches)) + "\nreturn false"}), nil
				}

				// A branch to this iterator completes or advances its current yield.
				if ctx.rangeBranch != nil && ctx.rangeLabels[typed.Label.Name] == ctx.rangeLoop {
					return append(out, loweredStmt{text: "return " + strconv.FormatBool(typed.Tok == token.CONTINUE)}), nil
				}

				// Other local labels remain reachable in the current callback.
				return append(out, loweredStmt{text: typed.Tok.String() + " " + safeIdentifier(typed.Label.Name)}), nil
			case token.GOTO:
				label := safeIdentifier(typed.Label.Name)
				if jump, ok := ctx.gotoJumps[label]; ok {
					return jump.appendTo(out), nil
				}
				return out, []Diagnostic{ctx.unsupportedAt(typed, "statement", ctx.semPkg.pkgPath, "unsupported goto branch to "+label)}
			default:
				return out, []Diagnostic{ctx.unsupportedAt(typed, "statement", ctx.semPkg.pkgPath, "unsupported labeled branch")}
			}
		}
		switch typed.Tok {
		case token.BREAK, token.CONTINUE:
			if typed.Tok == token.BREAK && ctx.switchBreak && ctx.switchLabel != "" {
				return append(out, loweredStmt{text: "break " + ctx.switchLabel}), nil
			}
			if typed.Tok == token.BREAK && ctx.loopLabel != "" && !ctx.switchBreak {
				return append(out, loweredStmt{text: "break " + ctx.loopLabel}), nil
			}
			if typed.Tok == token.CONTINUE && ctx.loopLabel != "" {
				return append(out, loweredStmt{text: "continue " + ctx.loopLabel}), nil
			}
			if typed.Tok == token.BREAK && ctx.rangeBranch != nil && ctx.rangeBreak {
				return append(out, loweredStmt{text: "return false"}), nil
			}
			if typed.Tok == token.CONTINUE && ctx.rangeBranch != nil && ctx.rangeContinue {
				return append(out, loweredStmt{text: "return true"}), nil
			}
			return append(out, loweredStmt{text: typed.Tok.String()}), nil
		case token.FALLTHROUGH:
			return append(out, loweredStmt{text: "fallthrough"}), nil
		default:
			return out, []Diagnostic{ctx.unsupportedAt(typed, "statement", ctx.semPkg.pkgPath, "unsupported branch")}
		}
	case *ast.EmptyStmt:
		return out, nil
	default:
		return out, []Diagnostic{ctx.unsupportedAt(typed, "statement", ctx.semPkg.pkgPath, "unsupported statement kind")}
	}
}

// unassertedCallResult removes the assertion of a call's result to its Go
// type from lowered, for a call whose result is unused.
func (o *LoweringOwner) unassertedCallResult(ctx lowerFileContext, call *ast.CallExpr, lowered string) string {
	// Only an assertion to the call's result type is removed.
	signature := signatureForType(ctx.semPkg.source.TypesInfo.TypeOf(call.Fun))
	if signature == nil || signature.Results().Len() == 0 {
		return lowered
	}
	suffix := " as " + o.tsSignatureResultFor(ctx, signature) + ")"
	if !strings.HasPrefix(lowered, "(") || !strings.HasSuffix(lowered, suffix) {
		return lowered
	}

	// The opening parenthesis must close at the end.
	depth := 0
	for idx, char := range lowered {
		switch char {
		case '(':
			depth++
		case ')':
			depth--
		}
		if depth == 0 && idx != len(lowered)-1 {
			return lowered
		}
	}
	return lowered[1 : len(lowered)-len(suffix)]
}

func expressionStmtText(text string) string {
	trimmed := strings.TrimLeft(text, " \t")
	if strings.HasPrefix(trimmed, "(") || strings.HasPrefix(trimmed, "[") {
		return "void " + text
	}
	return text
}

func packageVarSetterName(name string) string {
	return "__goscript_set_" + safeIdentifier(name)
}

func packageVarGetterName(name string) string {
	return "__goscript_get_" + safeIdentifier(name)
}

func packageVarInitName(name string) string {
	return "__goscript_init_" + safeIdentifier(name)
}

func (o *LoweringOwner) lowerElse(ctx lowerFileContext, stmt ast.Stmt) ([]loweredStmt, []Diagnostic) {
	switch typed := stmt.(type) {
	case *ast.BlockStmt:
		return o.lowerBlock(ctx, typed)
	case *ast.IfStmt:
		return o.lowerStmt(ctx, typed)
	default:
		return nil, []Diagnostic{ctx.unsupportedAt(typed, "statement", ctx.semPkg.pkgPath, "unsupported else statement")}
	}
}

func (o *LoweringOwner) lowerStmtList(ctx lowerFileContext, stmts []ast.Stmt) ([]loweredStmt, []Diagnostic) {
	return o.lowerStmtListAfter(ctx, stmts, 0)
}

// lowerStmtListAfter lowers statements while preserving source gaps and goto scopes.
func (o *LoweringOwner) lowerStmtListAfter(
	ctx lowerFileContext,
	stmts []ast.Stmt,
	prevEndLine int,
) ([]loweredStmt, []Diagnostic) {
	// A list without gotos spares the lists nested in it their search.
	lowered := make([]loweredStmt, 0, len(stmts))
	var diagnostics []Diagnostic
	hasGoto := !ctx.noGoto && stmtListHasGoto(stmts)
	ctx.noGoto = !hasGoto

	// Gotos that labeled blocks and loops cannot all reach run in a state
	// machine from the first statement that they involve.
	if hasGoto && !gotoShapesReach(stmts) {
		start := gotoDispatchStart(stmts)
		for _, stmt := range stmts[:start] {
			var stmtDiagnostics []Diagnostic
			lowered, ctx, prevEndLine, stmtDiagnostics = o.lowerListStmt(ctx, stmt, lowered, prevEndLine)
			diagnostics = append(diagnostics, stmtDiagnostics...)
		}
		dispatch, dispatchDiagnostics := o.lowerGotoDispatch(ctx, stmts[start:], prevEndLine)
		return append(lowered, dispatch...), append(diagnostics, dispatchDiagnostics...)
	}

	// Labels of backward gotos start loops, and those of forward gotos end
	// blocks.
	var gotoSpans map[string]int
	var forwardSpans map[string]forwardGotoLabelSpan
	if hasGoto {
		gotoSpans = backwardGotoLabelSpans(stmts)
		forwardSpans = forwardGotoLabelSpans(stmts, gotoSpans)
	}
	for idx := 0; idx < len(stmts); idx++ {
		stmt := stmts[idx]
		if hasGoto {
			// A goto into a backward loop past its first statement skips that
			// statement on the first pass.
			leading := leadingStmtLines(ctx, prevEndLine, sourceLine(ctx, stmt.Pos()))
			if span, ok := leadingGotoBackwardLoopSpan(stmts, idx, gotoSpans); ok {
				loop, loopDiagnostics := o.lowerBackwardGotoLoop(
					ctx,
					span.label,
					span.labelIdx,
					span.endIdx,
					span.forwardLabel,
					stmts,
					leading,
				)
				diagnostics = append(diagnostics, loopDiagnostics...)
				lowered = append(lowered, loop...)
				if endLine := sourceLine(ctx, stmts[span.endIdx].End()); endLine != 0 {
					prevEndLine = endLine
				}
				idx = span.endIdx
				continue
			}

			// Forward gotos break out of the blocks that end at their labels.
			if group, ok := forwardGotoLabelGroupAt(idx, forwardSpans); ok {
				groupLowered, groupDiagnostics := o.lowerForwardGotoLabelGroup(
					ctx,
					stmts,
					group,
					prevEndLine,
					leading,
				)
				diagnostics = append(diagnostics, groupDiagnostics...)
				lowered = append(lowered, groupLowered...)
				if labeled, ok := stmts[group.labelIdx].(*ast.LabeledStmt); ok {
					labelLowered, labelDiagnostics := o.lowerStmt(ctx, labeled.Stmt)
					diagnostics = append(diagnostics, labelDiagnostics...)
					lowered = append(lowered, labelLowered...)
					if endLine := sourceLine(ctx, labeled.End()); endLine != 0 {
						prevEndLine = endLine
					}
				}
				idx = group.labelIdx
				continue
			}

			// Backward gotos continue the loop that starts at their label.
			if labeled, ok := stmt.(*ast.LabeledStmt); ok {
				label := safeIdentifier(labeled.Label.Name)
				if endIdx, ok := gotoSpans[label]; ok {
					loop, loopDiagnostics := o.lowerBackwardGotoLoop(
						ctx,
						label,
						idx,
						endIdx,
						"",
						stmts,
						leading,
					)
					diagnostics = append(diagnostics, loopDiagnostics...)
					lowered = append(lowered, loop...)
					if endLine := sourceLine(ctx, stmts[endIdx].End()); endLine != 0 {
						prevEndLine = endLine
					}
					idx = endIdx
					continue
				}
			}
		}

		// Any other statement lowers by itself.
		var stmtDiagnostics []Diagnostic
		lowered, ctx, prevEndLine, stmtDiagnostics = o.lowerListStmt(ctx, stmt, lowered, prevEndLine)
		diagnostics = append(diagnostics, stmtDiagnostics...)
	}
	return lowered, diagnostics
}

// lowerListStmt appends one statement of a list to lowered, after the source
// lines that separate it from the previous one, and returns the context of
// the statements that follow it and the line it ends on.
func (o *LoweringOwner) lowerListStmt(
	ctx lowerFileContext,
	stmt ast.Stmt,
	lowered []loweredStmt,
	prevEndLine int,
) ([]loweredStmt, lowerFileContext, int, []Diagnostic) {
	// The statement keeps the blank lines and comments before it.
	leading := leadingStmtLines(ctx, prevEndLine, sourceLine(ctx, stmt.Pos()))
	if endLine := sourceLine(ctx, stmt.End()); endLine != 0 {
		prevEndLine = endLine
	}

	// A declaration that shadows names it uses renames its variables for the
	// statements that follow it.
	if stmtCtx, nextCtx, ok := o.lowerDeclStatementContext(ctx, stmt); ok {
		start := len(lowered)
		lowered, diagnostics := o.lowerStmtInto(stmtCtx, stmt, lowered)
		if len(lowered) > start && len(leading) != 0 {
			lowered[start].leading = append(leading, lowered[start].leading...)
		}
		return lowered, nextCtx, prevEndLine, diagnostics
	}

	// So does a short variable declaration, which saves the outer values it
	// reads first.
	if stmtCtx, nextCtx, prelude, ok := o.lowerShortDeclStatementContext(ctx, stmt); ok {
		stmtLowered, diagnostics := o.lowerStmt(stmtCtx, stmt)
		if len(prelude) != 0 {
			if len(leading) != 0 {
				prelude[0].leading = append(leading, prelude[0].leading...)
			}
			lowered = append(lowered, prelude...)
		} else if len(stmtLowered) != 0 && len(leading) != 0 {
			stmtLowered[0].leading = append(leading, stmtLowered[0].leading...)
		}
		return append(lowered, stmtLowered...), nextCtx, prevEndLine, diagnostics
	}

	// Any other statement lowers in the current context.
	start := len(lowered)
	lowered, diagnostics := o.lowerStmtInto(ctx, stmt, lowered)
	if len(lowered) > start && len(leading) != 0 {
		lowered[start].leading = append(leading, lowered[start].leading...)
	}
	return lowered, ctx, prevEndLine, diagnostics
}

func (o *LoweringOwner) lowerDeclStatementContext(
	ctx lowerFileContext,
	stmt ast.Stmt,
) (lowerFileContext, lowerFileContext, bool) {
	declStmt, ok := stmt.(*ast.DeclStmt)
	if !ok {
		return ctx, ctx, false
	}
	genDecl, ok := declStmt.Decl.(*ast.GenDecl)
	if !ok || genDecl.Tok != token.VAR && genDecl.Tok != token.CONST {
		return ctx, ctx, false
	}
	aliases := make(map[types.Object]string)
	for _, spec := range genDecl.Specs {
		valueSpec, ok := spec.(*ast.ValueSpec)
		if !ok {
			continue
		}
		for _, name := range valueSpec.Names {
			if name.Name == "_" {
				continue
			}
			def := ctx.semPkg.source.TypesInfo.Defs[name]
			if def == nil || aliases[def] != "" {
				continue
			}
			// The value of a constant is folded, so only a return can need the
			// outer variable that it hides.
			if shadowsNamedResult(ctx, def) || genDecl.Tok == token.VAR &&
				(shortDeclDefShadowsOuterName(ctx, name.Name, def) || valueSpecUsesOuterName(ctx, valueSpec, name.Name, def)) {
				aliases[def] = ctx.tempName("Shadow")
			}
		}
	}
	if len(aliases) == 0 {
		return ctx, ctx, false
	}
	nextCtx := ctx.withIdentRefAliases(aliases)
	return nextCtx, nextCtx, true
}

func (o *LoweringOwner) lowerShortDeclStatementContext(
	ctx lowerFileContext,
	stmt ast.Stmt,
) (lowerFileContext, lowerFileContext, []loweredStmt, bool) {
	assign, ok := stmt.(*ast.AssignStmt)
	if !ok || assign.Tok != token.DEFINE {
		return ctx, ctx, nil, false
	}
	oldAliases, newAliases, prelude := o.lowerShortDeclShadowAliases(ctx, assign)
	if len(oldAliases) == 0 && len(newAliases) == 0 {
		return ctx, ctx, nil, false
	}
	stmtCtx := ctx.withIdentAliases(oldAliases).withIdentRefAliases(newAliases)
	return stmtCtx, ctx.withIdentRefAliases(newAliases), prelude, true
}

func (o *LoweringOwner) lowerBackwardGotoLoop(
	ctx lowerFileContext,
	label string,
	labelIdx int,
	endIdx int,
	initialForwardLabel string,
	stmts []ast.Stmt,
	leading []string,
) ([]loweredStmt, []Diagnostic) {
	// The gotos to the label of the loop continue it.
	labeled, ok := stmts[labelIdx].(*ast.LabeledStmt)
	if !ok {
		return nil, nil
	}
	var lowered []loweredStmt
	var body []loweredStmt
	var diagnostics []Diagnostic
	bodyCtx := ctx.withGotoJumps(map[string]gotoJump{label: {branch: "continue " + label}}).withFunctionScopedDecls()

	// A leading goto past the first statement skips it on the first pass.
	if initialForwardLabel != "" {
		skipVar := ctx.tempName("Skip")
		init := loweredStmt{text: "let " + skipVar + " = true"}
		if len(leading) != 0 {
			init.leading = append(leading, init.leading...)
		}
		lowered = append(lowered, init)
		first, firstDiagnostics := o.lowerStmt(bodyCtx, labeled.Stmt)
		diagnostics = append(diagnostics, firstDiagnostics...)
		body = append(body, loweredStmt{hasBlock: true, text: "if (!" + skipVar + ")", children: first})
		body = append(body, loweredStmt{text: skipVar + " = false"})
	} else {
		first, firstDiagnostics := o.lowerStmt(bodyCtx, labeled.Stmt)
		diagnostics = append(diagnostics, firstDiagnostics...)
		body = append(body, first...)
	}

	// The loop runs the rest of its statements once, unless a goto continues
	// it.
	rest, restDiagnostics := o.lowerStmtListAfter(
		bodyCtx,
		stmts[labelIdx+1:endIdx+1],
		sourceLine(ctx, labeled.Label.End()),
	)
	diagnostics = append(diagnostics, restDiagnostics...)
	body = append(body, rest...)
	body = append(body, loweredStmt{text: "break"})
	loop := loweredStmt{hasBlock: true, text: label + ": while (true)", children: body}
	if initialForwardLabel == "" && len(leading) != 0 {
		loop.leading = append(leading, loop.leading...)
	}
	lowered = append(lowered, loop)
	return lowered, diagnostics
}

type forwardGotoLabelSpan struct {
	label    string
	start    int
	labelIdx int
}

type forwardGotoLabelGroup struct {
	start         int
	labelIdx      int
	spans         []forwardGotoLabelSpan
	forwardLabels map[string]bool
}

func forwardGotoLabelGroupAt(start int, spans map[string]forwardGotoLabelSpan) (forwardGotoLabelGroup, bool) {
	var included map[string]bool
	group := forwardGotoLabelGroup{start: start, labelIdx: -1}
	for label, span := range spans {
		if span.start != start {
			continue
		}
		if included == nil {
			included = make(map[string]bool)
			group.forwardLabels = make(map[string]bool)
		}
		included[label] = true
		group.spans = append(group.spans, span)
		group.forwardLabels[label] = true
		if span.labelIdx > group.labelIdx {
			group.labelIdx = span.labelIdx
		}
	}
	if len(group.spans) == 0 {
		return forwardGotoLabelGroup{}, false
	}

	for {
		changed := false
		for label, span := range spans {
			if included[label] || span.start < start || span.start >= group.labelIdx {
				continue
			}
			included[label] = true
			group.spans = append(group.spans, span)
			group.forwardLabels[label] = true
			if span.labelIdx > group.labelIdx {
				group.labelIdx = span.labelIdx
			}
			changed = true
		}
		if !changed {
			break
		}
	}

	slices.SortFunc(group.spans, func(a, b forwardGotoLabelSpan) int {
		if n := cmp.Compare(a.labelIdx, b.labelIdx); n != 0 {
			return n
		}
		return cmp.Compare(a.label, b.label)
	})
	return group, true
}

func (o *LoweringOwner) lowerForwardGotoLabelGroup(
	ctx lowerFileContext,
	stmts []ast.Stmt,
	group forwardGotoLabelGroup,
	prevEndLine int,
	leading []string,
) ([]loweredStmt, []Diagnostic) {
	jumps := make(map[string]gotoJump, len(group.forwardLabels))
	for label := range group.forwardLabels {
		jumps[label] = gotoJump{branch: "break " + label}
	}
	forwardCtx := ctx.withGotoJumps(jumps)
	first := group.spans[0]
	body, diagnostics := o.lowerStmtListAfter(forwardCtx, stmts[group.start:first.labelIdx], prevEndLine)
	block := loweredStmt{hasBlock: true, text: first.label + ":", children: body}

	for idx := 1; idx < len(group.spans); idx++ {
		prev := group.spans[idx-1]
		next := group.spans[idx]
		children := []loweredStmt{block}
		if labeled, ok := stmts[prev.labelIdx].(*ast.LabeledStmt); ok {
			segment := make([]ast.Stmt, 0, next.labelIdx-prev.labelIdx)
			segment = append(segment, labeled.Stmt)
			segment = append(segment, stmts[prev.labelIdx+1:next.labelIdx]...)
			segmentLowered, segmentDiagnostics := o.lowerStmtListAfter(
				forwardCtx,
				segment,
				sourceLine(ctx, labeled.Label.End()),
			)
			diagnostics = append(diagnostics, segmentDiagnostics...)
			children = append(children, segmentLowered...)
		}
		block = loweredStmt{hasBlock: true, text: next.label + ":", children: children}
	}

	if len(leading) != 0 {
		block.leading = append(leading, block.leading...)
	}
	return []loweredStmt{block}, diagnostics
}

type leadingGotoBackwardLoop struct {
	label        string
	labelIdx     int
	endIdx       int
	forwardLabel string
}

func stmtListHasGoto(stmts []ast.Stmt) bool {
	for _, stmt := range stmts {
		hasGoto := false
		ast.Inspect(stmt, func(node ast.Node) bool {
			branch, ok := node.(*ast.BranchStmt)
			if ok && branch.Tok == token.GOTO && branch.Label != nil {
				hasGoto = true
				return false
			}
			return !hasGoto
		})
		if hasGoto {
			return true
		}
	}
	return false
}

func backwardGotoLabelSpans(stmts []ast.Stmt) map[string]int {
	seenLabels := make(map[string]bool)
	spans := make(map[string]int)
	for idx, stmt := range stmts {
		if labeled, ok := stmt.(*ast.LabeledStmt); ok {
			seenLabels[safeIdentifier(labeled.Label.Name)] = true
		}
		ast.Inspect(stmt, func(node ast.Node) bool {
			branch, ok := node.(*ast.BranchStmt)
			if !ok || branch.Tok != token.GOTO || branch.Label == nil {
				return true
			}
			label := safeIdentifier(branch.Label.Name)
			if seenLabels[label] {
				spans[label] = idx
			}
			return true
		})
	}
	for label, idx := range spans {
		if idx+1 < len(stmts) {
			if _, ok := stmts[idx+1].(*ast.ReturnStmt); ok {
				spans[label] = idx + 1
			}
		}
	}
	return spans
}

func leadingGotoBackwardLoopSpan(stmts []ast.Stmt, idx int, backwardSpans map[string]int) (leadingGotoBackwardLoop, bool) {
	// The goto precedes the label of a backward loop.
	if idx+1 >= len(stmts) {
		return leadingGotoBackwardLoop{}, false
	}
	branch, ok := stmts[idx].(*ast.BranchStmt)
	if !ok || branch.Tok != token.GOTO || branch.Label == nil {
		return leadingGotoBackwardLoop{}, false
	}
	nextLabel, ok := stmts[idx+1].(*ast.LabeledStmt)
	if !ok {
		return leadingGotoBackwardLoop{}, false
	}
	label := safeIdentifier(nextLabel.Label.Name)
	endIdx, ok := backwardSpans[label]
	if !ok {
		return leadingGotoBackwardLoop{}, false
	}

	// The loop skips only the statement of its own label, so the goto must
	// target the label right after it.
	forwardLabel := safeIdentifier(branch.Label.Name)
	if idx+2 > endIdx {
		return leadingGotoBackwardLoop{}, false
	}
	labeled, ok := stmts[idx+2].(*ast.LabeledStmt)
	if !ok || safeIdentifier(labeled.Label.Name) != forwardLabel {
		return leadingGotoBackwardLoop{}, false
	}
	return leadingGotoBackwardLoop{
		label:        label,
		labelIdx:     idx + 1,
		endIdx:       endIdx,
		forwardLabel: forwardLabel,
	}, true
}

func forwardGotoLabelSpans(stmts []ast.Stmt, backwardSpans map[string]int) map[string]forwardGotoLabelSpan {
	labelIndexes := make(map[string]int)
	for idx, stmt := range stmts {
		labeled, ok := stmt.(*ast.LabeledStmt)
		if !ok {
			continue
		}
		label := safeIdentifier(labeled.Label.Name)
		if _, isBackward := backwardSpans[label]; isBackward {
			continue
		}
		labelIndexes[label] = idx
	}
	spans := make(map[string]forwardGotoLabelSpan)
	for idx, stmt := range stmts {
		ast.Inspect(stmt, func(node ast.Node) bool {
			branch, ok := node.(*ast.BranchStmt)
			if !ok || branch.Tok != token.GOTO || branch.Label == nil {
				return true
			}
			label := safeIdentifier(branch.Label.Name)
			labelIdx, ok := labelIndexes[label]
			if !ok || labelIdx <= idx {
				return true
			}
			span, ok := spans[label]
			if !ok || idx < span.start {
				spans[label] = forwardGotoLabelSpan{
					label:    label,
					start:    idx,
					labelIdx: labelIdx,
				}
			}
			return true
		})
	}
	return spans
}

func leadingStmtLines(ctx lowerFileContext, prevEndLine int, startLine int) []string {
	if prevEndLine == 0 || startLine == 0 || startLine <= prevEndLine+1 {
		return nil
	}
	if ctx.file == nil || ctx.semPkg == nil || ctx.semPkg.source == nil || ctx.semPkg.source.Fset == nil {
		return []string{""}
	}

	// Comment groups are sorted by position, so the gap's comments form one
	// contiguous run starting after prevEndLine.
	comments := ctx.file.Comments
	first := sort.Search(len(comments), func(i int) bool {
		return sourceLine(ctx, comments[i].Pos()) > prevEndLine
	})
	var lines []string
	lastLine := prevEndLine
	for _, group := range comments[first:] {
		groupStart := sourceLine(ctx, group.Pos())
		groupEnd := sourceLine(ctx, group.End())
		if groupEnd >= startLine {
			break
		}
		if groupStart > lastLine+1 {
			lines = append(lines, "")
		}
		for _, comment := range group.List {
			for line := range strings.SplitSeq(comment.Text, "\n") {
				lines = append(lines, line)
			}
		}
		lastLine = groupEnd
	}
	if startLine > lastLine+1 {
		lines = append(lines, "")
	}
	return lines
}

// sourceLine returns the adjusted source line, including for associated methods
// and comments whose positions belong to a different source file.
func sourceLine(ctx lowerFileContext, pos token.Pos) int {
	if !pos.IsValid() {
		return 0
	}

	// Resolve positions in the current file without the shared FileSet lookup.
	if file := ctx.tokenFile; file != nil && int(pos) >= file.Base() && int(pos) <= file.Base()+file.Size() {
		return file.Position(pos).Line
	}

	// Associated methods can be emitted with a type declared in another file.
	if ctx.semPkg == nil || ctx.semPkg.source == nil || ctx.semPkg.source.Fset == nil {
		return 0
	}
	return ctx.semPkg.source.Fset.Position(pos).Line
}

func (o *LoweringOwner) lowerSendStmt(ctx lowerFileContext, stmt *ast.SendStmt) (string, []Diagnostic) {
	channel, channelDiagnostics := o.lowerExpr(ctx, stmt.Chan)
	value, valueDiagnostics := o.lowerExpr(ctx, stmt.Value)
	diagnostics := append(channelDiagnostics, valueDiagnostics...)
	if channelType, _ := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(stmt.Chan)).Underlying().(*types.Chan); channelType != nil {
		value = o.lowerValueForTarget(ctx, stmt.Value, channelType.Elem(), value)
	}
	return "await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanSend) + "(" + channel + ", " + value + ")", diagnostics
}

// lowerGoStmt lowers a go statement to a task the runtime's go helper starts
// as a goroutine, which ends the program if a panic escapes the task. A
// function literal called without arguments is the task itself; any other
// call is wrapped in a task that makes the call.
func (o *LoweringOwner) lowerGoStmt(ctx lowerFileContext, stmt *ast.GoStmt) (string, []Diagnostic) {
	// The task runs outside the deferring function.
	goCtx := ctx
	goCtx.deferState = nil
	start := o.runtimeOwner.QualifiedHelper(RuntimeHelperGo)
	if lit, ok := ast.Unparen(stmt.Call.Fun).(*ast.FuncLit); ok && len(stmt.Call.Args) == 0 {
		task, _, diagnostics := o.lowerFuncLitCallCallee(goCtx, lit)
		return start + "(" + task + ")", diagnostics
	}

	// Any other call is made by a task, async only when the call awaits.
	prelude, call, diagnostics := o.lowerStatementCall(goCtx, stmt.Call)
	prefix := ""
	if strings.Contains(call, "await ") {
		prefix = "async "
	}
	return prelude + start + "(" + prefix + "() => { " + call + " })", diagnostics
}

// lowerStatementCall lowers the call of a defer or go statement, which
// evaluates the function value and the arguments where the statement runs and
// calls the function later. It returns the statements that evaluate them,
// each ending in a newline, and the call that reads their results.
func (o *LoweringOwner) lowerStatementCall(ctx lowerFileContext, call *ast.CallExpr) (string, string, []Diagnostic) {
	// The arguments lower into temporaries that the statement evaluates.
	var hoisted []string
	argCtx := ctx
	argCtx.hoistArgsCall = call
	argCtx.hoistedArgs = &hoisted
	argCtx.copyValues = true

	// A method or function variable is evaluated into a temporary too.
	if statementCallNeedsCalleeValue(ctx, call) {
		calleeCtx := ctx
		calleeCtx.copyValues = true
		callee, diagnostics := o.lowerExpr(calleeCtx, call.Fun)
		calleeTemp := ctx.tempName("DeferCallee")
		hoisted = append(hoisted, "const "+calleeTemp+" = "+callee)

		// The call reads the temporaries.
		argCtx.hoistedCallee = true
		args, argDiagnostics := o.lowerCallArgs(argCtx, call, callTargetSignature(ctx, call.Fun))
		diagnostics = append(diagnostics, argDiagnostics...)
		text := o.lowerCallableExpr(ctx, call.Fun, calleeTemp) + "(" + strings.Join(args, ", ") + ")"
		text = o.awaitCallIfNeeded(ctx, call, text)
		return hoistedPrelude(hoisted), text, diagnostics
	}

	// A declared function, builtin or function literal is called directly.
	text, diagnostics := o.lowerCallExpr(argCtx, call)
	return hoistedPrelude(hoisted), text, diagnostics
}

// fixedPointerReceiver reports whether the receiver x of the method selection
// is a pointer whose value is the same wherever it is evaluated.
func fixedPointerReceiver(ctx lowerFileContext, x ast.Expr, selection *types.Selection) bool {
	// The method has a pointer receiver and is not promoted.
	signature, _ := selection.Obj().Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return false
	}
	if _, ptr := signature.Recv().Type().(*types.Pointer); !ptr || len(selection.Index()) != 1 {
		return false
	}

	// The receiver is a local variable.
	ident, ok := ast.Unparen(x).(*ast.Ident)
	if !ok {
		return false
	}
	obj, ok := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Var)
	if !ok || obj.Pkg() == nil || obj.Parent() == obj.Pkg().Scope() {
		return false
	}

	// A local of struct type is addressed by the call, which cannot change.
	if _, ptr := types.Unalias(obj.Type()).Underlying().(*types.Pointer); !ptr {
		// The receiver is the variable's address.
		return true
	}
	if ctx.model.objectNeedsVarRef(obj) {
		return false
	}

	// A pointer local declared in a block is fixed unless it is reassigned.
	for _, node := range enclosingNodes(ctx.file, obj.Pos(), obj.Pos()) {
		if _, ok := node.(*ast.BlockStmt); ok {
			return !isReassignedLocal(ctx, obj)
		}
		if _, ok := node.(*ast.FuncType); ok {
			return false
		}
	}
	return false
}

// hoistedPrelude returns the statements that evaluate the hoisted temporaries,
// each ending in a newline.
func hoistedPrelude(hoisted []string) string {
	switch len(hoisted) {
	case 0:
		return ""
	case 1:
		return hoisted[0] + "\n"
	}
	n := len(hoisted)
	for _, s := range hoisted {
		n += len(s)
	}
	var b strings.Builder
	b.Grow(n)
	for _, s := range hoisted {
		b.WriteString(s)
		b.WriteByte('\n')
	}
	return b.String()
}

// statementCallNeedsCalleeValue reports whether the function that a defer or
// go statement calls is a value to evaluate at the statement: a method, whose
// receiver Go evaluates there, or a function variable. A declared function,
// a builtin and a function literal are called directly.
func statementCallNeedsCalleeValue(ctx lowerFileContext, call *ast.CallExpr) bool {
	// An instantiated generic function is judged by the function itself.
	fun := ast.Unparen(call.Fun)
	if index, ok := fun.(*ast.IndexExpr); ok {
		fun = ast.Unparen(index.X)
	} else if index, ok := fun.(*ast.IndexListExpr); ok {
		fun = ast.Unparen(index.X)
	}

	// Judge the function by what it names.
	info := ctx.semPkg.source.TypesInfo
	switch typed := fun.(type) {
	case *ast.FuncLit:
		return false
	case *ast.Ident:
		switch info.Uses[typed].(type) {
		case *types.Func, *types.Builtin, *types.TypeName:
			return false
		}
		return true
	case *ast.SelectorExpr:
		if selection := info.Selections[typed]; selection != nil {
			// A method is evaluated as a method value, which binds its
			// receiver, unless its receiver is a pointer that cannot change:
			// the address of a variable, or a local pointer variable that is
			// never assigned again.
			if selection.Kind() == types.MethodVal && fixedPointerReceiver(ctx, typed.X, selection) {
				return false
			}
			return true
		}
		switch info.Uses[typed.Sel].(type) {
		case *types.Func, *types.Builtin, *types.TypeName:
			return false
		}
		return true
	}
	return true
}

func (o *LoweringOwner) lowerDeferStmt(ctx lowerFileContext, stmt *ast.DeferStmt) (string, []Diagnostic) {
	// The call lowers with the arguments evaluated at the statement.
	prelude, call, diagnostics := o.lowerStatementCall(ctx, stmt.Call)

	// The enclosing function records what the deferred call needs.
	async := strings.Contains(call, "await ")
	if ctx.deferState != nil {
		ctx.deferState.used = true
		if async {
			ctx.deferState.async = true
		}
		if o.deferCallMayRecover(ctx, stmt.Call) {
			ctx.deferState.recover = true
		}
	}

	// The deferred call runs inside a function of its own.
	if async {
		return prelude + "__defer.defer(async () => { " + call + " })", diagnostics
	}
	return prelude + "__defer.defer(() => { " + call + " })", diagnostics
}

func (o *LoweringOwner) lowerAssignStmt(ctx lowerFileContext, stmt *ast.AssignStmt) ([]loweredStmt, []Diagnostic) {
	// A compound assignment from a receive lowers as a binary expression.
	plain := stmt.Tok == token.ASSIGN || stmt.Tok == token.DEFINE
	if plain && len(stmt.Rhs) == 1 && isChannelReceiveExpr(stmt.Rhs[0]) {
		return o.lowerChannelReceiveAssignStmt(ctx, stmt)
	}
	if len(stmt.Lhs) == 1 && len(stmt.Rhs) == 1 {
		if ident, ok := stmt.Lhs[0].(*ast.Ident); ok && ident.Name == "_" {
			right, diagnostics := o.lowerExpr(ctx, stmt.Rhs[0])
			return []loweredStmt{{text: right}}, diagnostics
		}
	}
	if len(stmt.Rhs) == 1 && len(stmt.Lhs) > 1 {
		if allBlankIdents(stmt.Lhs) {
			right, diagnostics := o.lowerTupleExpr(ctx, stmt.Rhs[0])
			return []loweredStmt{{text: right}}, diagnostics
		}
		// The target operands that need it are evaluated before the call.
		ctx, prelude, diagnostics := o.stableTupleTargets(ctx, stmt.Lhs)
		right, rightDiagnostics := o.lowerTupleExpr(ctx, stmt.Rhs[0])
		diagnostics = append(diagnostics, rightDiagnostics...)
		lefts := make([]string, 0, len(stmt.Lhs))
		for _, lhs := range stmt.Lhs {
			if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
				lefts = append(lefts, "")
				continue
			}
			left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, stmt.Tok == token.DEFINE)
			diagnostics = append(diagnostics, leftDiagnostics...)
			lefts = append(lefts, left)
		}
		prefix := ""
		if stmt.Tok == token.DEFINE {
			prefix = declarationKeyword(ctx)
			if !allShortAssignTargetsNew(ctx, stmt.Lhs) || o.tupleDeclarationNeedsElementStatements(ctx, stmt) ||
				gotoHoistsAny(ctx, stmt.Lhs) {
				stmts, diagnostics := o.lowerTupleReassignmentStmt(ctx, stmt, right, diagnostics)
				return append(prelude, stmts...), diagnostics
			}
			return append(prelude, loweredStmt{text: prefix + "[" + strings.Join(lefts, ", ") + "] = " + right}), diagnostics
		}
		stmts, diagnostics := o.lowerTupleReassignmentStmt(ctx, stmt, right, diagnostics)
		return append(prelude, stmts...), diagnostics
	}
	// A short declaration can update an existing variable. Later expressions
	// on the right must still see its old value, as in s, head := s[n:], s[:n].
	if len(stmt.Rhs) > 1 && len(stmt.Lhs) == len(stmt.Rhs) &&
		(stmt.Tok == token.ASSIGN || (stmt.Tok == token.DEFINE && !allShortAssignTargetsNew(ctx, stmt.Lhs))) {
		return o.lowerParallelAssignStmt(ctx, stmt)
	}

	stmts := make([]loweredStmt, 0, len(stmt.Lhs))
	var diagnostics []Diagnostic
	for idx, lhs := range stmt.Lhs {
		if idx >= len(stmt.Rhs) {
			break
		}

		// A blank target still evaluates its value, in order.
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			right, rightDiagnostics := o.lowerExpr(ctx, stmt.Rhs[idx])
			diagnostics = append(diagnostics, rightDiagnostics...)
			stmts = append(stmts, loweredStmt{text: right})
			continue
		}
		isShortDecl := stmt.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs)

		// A compound assignment reads its target twice, so the operands of
		// the target are evaluated once first; a map update has its own
		// temporaries.
		if !plain && !isMapIndexExpr(ctx, lhs) {
			var prelude []loweredStmt
			var preludeDiagnostics []Diagnostic
			ctx, prelude, preludeDiagnostics = o.stableCompoundTarget(ctx, lhs)
			diagnostics = append(diagnostics, preludeDiagnostics...)
			stmts = append(stmts, prelude...)
		}

		right, rightDiagnostics := o.lowerExpr(ctx, stmt.Rhs[idx])
		diagnostics = append(diagnostics, rightDiagnostics...)
		targetType := assignmentTargetType(ctx, lhs)
		smallConst := isInt32Mask(ctx, stmt.Rhs[idx])
		// A struct assigned to existing storage is copied into it field by
		// field, so a value of the same type is not copied first.
		uncopied := right
		// A shift count keeps its own type, since a conversion to the type of
		// the target would wrap a count that is negative or out of its range.
		// A constant count of at most 64 is in the range of every type.
		convert := stmt.Tok != token.SHL_ASSIGN && stmt.Tok != token.SHR_ASSIGN
		if !convert {
			_, convert = constantShiftAmount(ctx, stmt.Rhs[idx])
		}
		if convert {
			right = o.lowerValueForTarget(ctx, stmt.Rhs[idx], targetType, right)
		}
		if _, generic := genericNumericTypeParamName(ctx, targetType); generic && stmt.Tok != token.ASSIGN && stmt.Tok != token.DEFINE {
			right = genericConstantOperand(ctx, stmt.Rhs[idx], right)
		}

		// A number shifted by a 64-bit count, a bigint, takes the count as a
		// number, since JavaScript does not mix the two in a shift.
		if (stmt.Tok == token.SHL_ASSIGN || stmt.Tok == token.SHR_ASSIGN) && isIntegerTypeParam(ctx, ctx.semPkg.source.TypesInfo.TypeOf(stmt.Rhs[idx])) {
			right = o.runtimeOwner.QualifiedHelper(RuntimeHelperShiftCount) + "(" + right + ")"
		}
		if (stmt.Tok == token.SHL_ASSIGN || stmt.Tok == token.SHR_ASSIGN) && !isRuntimeWideIntegerType(targetType) &&
			isBigIntBackedType(ctx.semPkg.source.TypesInfo.TypeOf(stmt.Rhs[idx])) {
			right = wideToNumber(o.runtimeOwner, ctx.semPkg.source.TypesInfo.TypeOf(stmt.Rhs[idx]), right)
		}
		if targetType != nil && genericCallResultUsesTypeParam(ctx, stmt.Rhs[idx]) {
			right = "(" + right + " as " + o.tsTypeFor(ctx, targetType) + ")"
			uncopied = "(" + uncopied + " as " + o.tsTypeFor(ctx, targetType) + ")"
		}
		if sourceType := ctx.semPkg.source.TypesInfo.TypeOf(stmt.Rhs[idx]); sourceType == nil || targetType == nil ||
			!types.Identical(sourceType, targetType) || !structAssignCopiesDeeply(targetType, 0) {
			uncopied = right
		}
		if setter, ok := o.packageVarSetterForAssignment(ctx, lhs); ok {
			value, ok := o.packageVarAssignmentValue(ctx, lhs, targetType, right, stmt.Tok, smallConst)
			if !ok {
				value = right
			}
			stmts = append(stmts, loweredStmt{text: setter + "(" + value + ")"})
			continue
		}
		if index, ok := lhs.(*ast.IndexExpr); ok && isMapType(ctx.semPkg.source.TypesInfo.TypeOf(index.X)) && stmt.Tok != token.DEFINE {
			update, updateDiagnostics := o.lowerMapIndexUpdateStmts(ctx, index, stmt.Tok, right, targetType, smallConst)
			diagnostics = append(diagnostics, updateDiagnostics...)
			stmts = append(stmts, update...)
			continue
		}
		left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, isShortDecl)
		diagnostics = append(diagnostics, leftDiagnostics...)
		star, starTarget := unwrapParenExpr(lhs).(*ast.StarExpr)
		if !isShortDecl && isStructValueType(targetType) {
			stmts = append(stmts, loweredStmt{text: o.lowerStructAssignmentTo(ctx, lhs, left, uncopied)})
			continue
		}
		if !isShortDecl && isArrayValueType(targetType) {
			// A new array replaces that of a local whose elements nothing
			// refers to; any other is copied into the existing array.
			if o.freshArrayReplacesLocal(ctx, lhs, stmt.Rhs[idx]) {
				stmts = append(stmts, loweredStmt{text: left + " = " + right})
				continue
			}
			stmts = append(stmts, loweredStmt{text: o.lowerArrayAssignmentTo(ctx, lhs, left, uncopied, targetType)})
			continue
		}
		if starTarget && stmt.Tok == token.ASSIGN {
			pointer, pointerDiagnostics := o.lowerPointerStorageExpr(ctx, star.X)
			diagnostics = append(diagnostics, pointerDiagnostics...)
			stmts = append(stmts, loweredStmt{text: pointer + " = " + right})
			continue
		}
		if starTarget && stmt.Tok != token.DEFINE {
			pointer, pointerDiagnostics := o.lowerPointerStorageExpr(ctx, star.X)
			diagnostics = append(diagnostics, pointerDiagnostics...)
			if value, ok := o.genericCompoundAssignValue(ctx, targetType, pointer, right, stmt.Tok); ok {
				stmts = append(stmts, loweredStmt{text: pointer + " = " + value})
				continue
			}
			stmts = append(stmts, loweredStmt{text: lowerCompoundAssignStmt(o.runtimeOwner, targetType, pointer, right, stmt.Tok, smallConst)})
			continue
		}
		if isShortDecl {
			if ident, ok := lhs.(*ast.Ident); ok {
				right = o.lowerDeclaredValue(ctx, ident, right)
				if o.gotoHoistedDecl(ctx, ctx.semPkg.source.TypesInfo.Defs[ident], left) {
					stmts = append(stmts, loweredStmt{text: left + " = " + right})
					continue
				}
			}
			stmts = append(stmts, loweredStmt{text: declarationKeyword(ctx) + left + o.shortDeclTypeAnnotation(ctx, lhs, stmt.Rhs[idx]) + " = " + right})
			continue
		}
		if helper, ok := wideIntegerAssignHelper(targetType, stmt.Tok); ok {
			call := wideIntegerHelperCall(o.runtimeOwner, targetType, helper, left, right)
			stmts = append(stmts, loweredStmt{text: left + " = " + call})
			continue
		}
		if value, ok := o.genericCompoundAssignValue(ctx, targetType, left, right, stmt.Tok); ok {
			stmts = append(stmts, loweredStmt{text: left + " = " + value})
			continue
		}
		op := stmt.Tok.String()
		if stmt.Tok == token.DEFINE {
			op = "="
		}
		if stmt.Tok != token.ASSIGN && stmt.Tok != token.DEFINE {
			stmts = append(stmts, loweredStmt{text: lowerCompoundAssignStmt(o.runtimeOwner, targetType, left, right, stmt.Tok, smallConst)})
			continue
		}
		stmts = append(stmts, loweredStmt{text: left + " " + op + " " + right})
	}
	return stmts, diagnostics
}

func (o *LoweringOwner) lowerMapIndexUpdateStmts(
	ctx lowerFileContext,
	index *ast.IndexExpr,
	tok token.Token,
	right string,
	targetType types.Type,
	smallConst bool,
) ([]loweredStmt, []Diagnostic) {
	mapExpr, mapDiagnostics := o.lowerExpr(ctx, index.X)
	keyExpr, keyDiagnostics := o.lowerExpr(ctx, index.Index)
	diagnostics := append(mapDiagnostics, keyDiagnostics...)
	if mapType, ok := coreUnderlying(ctx.semPkg.source.TypesInfo.TypeOf(index.X)).(*types.Map); ok {
		keyExpr = o.lowerValueForTarget(ctx, index.Index, mapType.Key(), keyExpr)
	}
	if tok == token.ASSIGN {
		return []loweredStmt{{text: o.runtimeOwner.QualifiedHelper(RuntimeHelperMapSet) + "(" + mapExpr + ", " + keyExpr + ", " + right + ")"}}, diagnostics
	}
	mapTemp := ctx.tempName("Map")
	keyTemp := ctx.tempName("MapKey")
	current := o.lowerMapGetKey(ctx, index, mapTemp, keyTemp) + "[0]"
	value := lowerCompoundAssignValue(o.runtimeOwner, targetType, current, right, tok, smallConst)
	if generic, ok := o.genericCompoundAssignValue(ctx, targetType, current, right, tok); ok {
		value = generic
	}
	return []loweredStmt{
		{text: "const " + mapTemp + " = " + mapExpr},
		{text: "const " + keyTemp + " = " + keyExpr},
		{text: o.runtimeOwner.QualifiedHelper(RuntimeHelperMapSet) + "(" + mapTemp + ", " + keyTemp + ", " + value + ")"},
	}, diagnostics
}

// lowerCompoundAssignStmt lowers the compound assignment left op= right. An
// operation that JavaScript computes as Go does keeps its compound operator.
// smallConst reports whether right is a constant in [0, 2^31).
func lowerCompoundAssignStmt(
	runtimeOwner *RuntimeContractOwner,
	targetType types.Type,
	left string,
	right string,
	tok token.Token,
	smallConst bool,
) string {
	value := lowerCompoundAssignValue(runtimeOwner, targetType, left, right, tok, smallConst)
	if value == left+" "+strings.TrimSuffix(tok.String(), "=")+" "+compoundOperand(right) {
		return left + " " + tok.String() + " " + right
	}
	return left + " = " + value
}

// compoundOperand returns the right operand of a compound assignment as the
// operand of a binary operator: parenthesized, unless it is a number.
func compoundOperand(right string) string {
	if numericLiteralPattern.MatchString(right) {
		return right
	}
	return "(" + right + ")"
}

// lowerCompoundAssignValue returns the value that left op= right assigns to
// left. smallConst reports whether right is a constant in [0, 2^31), which
// is a mask for the bitwise operators and a nonzero divisor for quotients.
func lowerCompoundAssignValue(
	runtimeOwner *RuntimeContractOwner,
	targetType types.Type,
	left string,
	right string,
	tok token.Token,
	smallConst bool,
) string {
	// Complex numbers, wide integers, int bitwise operations and 32-bit
	// products have helpers.
	if helper, ok := complexArithmeticHelper(targetType, tok); ok {
		return complexHelperCall(runtimeOwner, targetType, helper, left, right)
	}
	if helper, ok := wideIntegerAssignHelper(targetType, tok); ok {
		return wideIntegerHelperCall(runtimeOwner, targetType, helper, left, right)
	}
	if value, ok := lowerIntBitwiseValue(runtimeOwner, targetType, tok, left, right, smallConst); ok {
		return value
	}
	if tok == token.MUL_ASSIGN {
		if value, ok := lower32BitIntegerMultiplicationValue(targetType, left, right); ok {
			return value
		}
	}

	// Other operators apply to the operand and wrap to the target's width.
	right = compoundOperand(right)
	if value, ok := lowerIntegerQuotientValue(runtimeOwner, targetType, tok, left, right, smallConst); ok {
		return value
	}
	wrapNarrow := func(value string) string {
		if targetType == nil || isFloatType(targetType) {
			return value
		}
		op := token.ADD
		if tok == token.SHL_ASSIGN {
			op = token.SHL
		}
		if wrapped, ok := wrapNarrowIntegerValue(targetType, value, op); ok {
			return wrapped
		}
		if bits, ok := unsignedIntegerBits(targetType); ok && bits < 64 {
			return runtimeOwner.QualifiedHelper(RuntimeHelperUint) + "(" + value + ", " + strconv.Itoa(bits) + ")"
		}
		if bits, ok := signedIntegerBits(targetType); ok && bits < 64 {
			return runtimeOwner.QualifiedHelper(RuntimeHelperInt) + "(" + value + ", " + strconv.Itoa(bits) + ")"
		}
		return value
	}

	// The JavaScript bitwise operators return int32s, which a uint32 target
	// converts back to its unsigned value.
	wrapUint32 := func(value string) string {
		if bits, ok := unsignedIntegerBits(targetType); ok && bits == 32 {
			return "(" + value + ") >>> 0"
		}
		return value
	}
	switch tok {
	case token.ADD_ASSIGN:
		value := left + " + " + right
		if isFloat32Type(targetType) {
			return "globalThis.Math.fround(" + value + ")"
		}
		return wrapNarrow(value)
	case token.SUB_ASSIGN:
		value := left + " - " + right
		if isFloat32Type(targetType) {
			return "globalThis.Math.fround(" + value + ")"
		}
		return wrapNarrow(value)
	case token.MUL_ASSIGN:
		value := left + " * " + right
		if isFloat32Type(targetType) {
			return "globalThis.Math.fround(" + value + ")"
		}
		return wrapNarrow(value)
	case token.QUO_ASSIGN:
		value := left + " / " + right
		if isFloat32Type(targetType) {
			return "globalThis.Math.fround(" + value + ")"
		}
		return value
	case token.AND_ASSIGN:
		return wrapUint32(left + " & " + right)
	case token.OR_ASSIGN:
		return wrapUint32(left + " | " + right)
	case token.XOR_ASSIGN:
		return wrapUint32(left + " ^ " + right)
	case token.SHL_ASSIGN:
		if value, ok := lowerNarrowShiftAssignValue(runtimeOwner, targetType, left, right, tok, wrapNarrow); ok {
			return value
		}
		return wrapNarrow(left + " << " + right)
	case token.SHR_ASSIGN:
		if value, ok := lowerNarrowShiftAssignValue(runtimeOwner, targetType, left, right, tok, wrapNarrow); ok {
			return value
		}
		if bits, ok := unsignedIntegerBits(targetType); ok && bits <= 32 {
			return "(" + left + " >>> " + right + ") >>> 0"
		}
		return left + " >> " + right
	case token.AND_NOT_ASSIGN:
		return wrapUint32(left + " & ~(" + right + ")")
	default:
		return right
	}
}

// lowerIntegerQuotientValue returns left op right for the integer quotient or
// remainder operator op, or its assignment form, on integers of type typ that
// are numbers, and whether it applies to them.
// A divisor that is not a small constant goes through a runtime helper, which
// panics on zero as Go does.
// A signed narrow quotient by a variable wraps, since its minimum divided by
// -1 overflows.
func lowerIntegerQuotientValue(
	runtimeOwner *RuntimeContractOwner,
	typ types.Type,
	op token.Token,
	left string,
	right string,
	smallConst bool,
) (string, bool) {
	// Wide integers have their own helpers.
	if !isIntegerType(typ) || isRuntimeWideIntegerType(typ) {
		return "", false
	}
	switch op {
	case token.QUO, token.QUO_ASSIGN:
		value := "globalThis.Math.trunc(" + left + " / " + right + ")"
		if !smallConst {
			value = runtimeOwner.QualifiedHelper(RuntimeHelperIntQuo) + "(" + left + ", " + right + ")"
		}
		if bits, ok := signedIntegerBits(typ); ok && bits < 64 && !smallConst {
			value, _ = wrapNarrowIntegerValue(typ, value, op)
		}
		return value, true
	case token.REM, token.REM_ASSIGN:
		if smallConst {
			return left + " % " + right, true
		}
		return runtimeOwner.QualifiedHelper(RuntimeHelperIntRem) + "(" + left + ", " + right + ")", true
	default:
		return "", false
	}
}

func assignmentTargetType(ctx lowerFileContext, lhs ast.Expr) types.Type {
	if ident, ok := lhs.(*ast.Ident); ok {
		if obj := ctx.semPkg.source.TypesInfo.Defs[ident]; obj != nil {
			return obj.Type()
		}
	}
	return ctx.semPkg.source.TypesInfo.TypeOf(lhs)
}

// lowerIncDecTarget lowers the assignable target of an increment or
// decrement: the storage a pointer points to, the target[index] form of an
// array or slice element, whose read path is a bounds-checked helper, or
// another operand.
func (o *LoweringOwner) lowerIncDecTarget(ctx lowerFileContext, target ast.Expr) (string, []Diagnostic) {
	switch typed := unwrapParenExpr(target).(type) {
	case *ast.StarExpr:
		return o.lowerPointerStorageExpr(ctx, typed.X)
	case *ast.IndexExpr:
		return o.lowerAssignmentTarget(ctx, typed, false)
	}
	return o.lowerExpr(ctx, target)
}

// intBitwiseHelper returns the runtime helper for the bitwise operator op,
// or its assignment form, on values of the type typ, and whether typ is int.
// An int is a number exact to 2^53, and the JavaScript bitwise operators keep
// only its low 32 bits, so the helpers apply them to its high and low words.
func intBitwiseHelper(typ types.Type, op token.Token) (RuntimeHelper, bool) {
	// Only int and the untyped integers that default to it are such numbers.
	if !basicKind(typ, types.Int) && !basicKind(typ, types.UntypedInt) {
		return "", false
	}
	switch op {
	case token.AND, token.AND_ASSIGN:
		return RuntimeHelperIntAnd, true
	case token.OR, token.OR_ASSIGN:
		return RuntimeHelperIntOr, true
	case token.XOR, token.XOR_ASSIGN:
		return RuntimeHelperIntXor, true
	case token.AND_NOT, token.AND_NOT_ASSIGN:
		return RuntimeHelperIntAndNot, true
	case token.SHL, token.SHL_ASSIGN:
		return RuntimeHelperIntShl, true
	case token.SHR, token.SHR_ASSIGN:
		return RuntimeHelperIntShr, true
	default:
		return "", false
	}
}

// lowerIntBitwiseValue returns left op right for the bitwise operator op, or
// its assignment form, on values of the type typ, and whether typ is int. An
// & with a mask, a constant in [0, 2^31), keeps the JavaScript operator,
// which computes the same low bits.
func lowerIntBitwiseValue(
	runtimeOwner *RuntimeContractOwner,
	typ types.Type,
	op token.Token,
	left string,
	right string,
	mask bool,
) (string, bool) {
	// Other types, and the masks, keep the JavaScript operators.
	helper, ok := intBitwiseHelper(typ, op)
	if !ok || mask && helper == RuntimeHelperIntAnd {
		return "", false
	}
	return runtimeOwner.QualifiedHelper(helper) + "(" + left + ", " + right + ")", true
}

// isInt32Mask reports whether expr is an integer constant in [0, 2^31), whose
// JavaScript & with any int keeps the low bits of the int as Go's & does.
func isInt32Mask(ctx lowerFileContext, expr ast.Expr) bool {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	if value == nil || value.Kind() != constant.Int {
		return false
	}
	bits, exact := constant.Int64Val(value)
	return exact && bits >= 0 && bits <= math.MaxInt32
}

// wrapNarrowIntegerResult wraps value, the JavaScript result of the binary or
// unary operator op in expr, to the width of the type of expr, and reports
// whether that result can leave its range.
// Sums, differences, products, negations and left shifts can overflow any
// narrow width.
// The bitwise operators return signed 32-bit numbers, outside the range of
// uint32.
// A constant expr is always in range, since Go rejects constant overflow.
func wrapNarrowIntegerResult(info *types.Info, expr ast.Expr, op token.Token, value string) (string, bool) {
	if info.Types[expr].Value != nil {
		return "", false
	}
	typ := info.TypeOf(expr)
	switch op {
	case token.ADD, token.SUB, token.MUL, token.SHL:
		return wrapNarrowIntegerValue(typ, value, op)
	case token.AND, token.OR, token.XOR, token.AND_NOT:
		if bits, ok := unsignedIntegerBits(typ); ok && bits == 32 {
			return wrapNarrowIntegerValue(typ, value, op)
		}
	}
	return "", false
}

// wrapNarrowIntegerValue wraps value, an integer that JavaScript computed
// without overflow, to the width of typ when typ is narrower than 64 bits, as
// Go does. A JavaScript left shift already wraps to a signed 32-bit result,
// so it needs no wrapping for int32.
func wrapNarrowIntegerValue(typ types.Type, value string, op token.Token) (string, bool) {
	if bits, ok := unsignedIntegerBits(typ); ok {
		switch bits {
		case 8:
			return "((" + value + ") & 0xff)", true
		case 16:
			return "((" + value + ") & 0xffff)", true
		case 32:
			return "((" + value + ") >>> 0)", true
		}
		return "", false
	}
	if bits, ok := signedIntegerBits(typ); ok {
		switch bits {
		case 8:
			return "((" + value + ") << 24 >> 24)", true
		case 16:
			return "((" + value + ") << 16 >> 16)", true
		case 32:
			if op == token.SHL {
				return "", false
			}
			return "((" + value + ") | 0)", true
		}
	}
	return "", false
}

func lower32BitIntegerMultiplicationValue(targetType types.Type, left string, right string) (string, bool) {
	if targetType == nil {
		return "", false
	}
	basic, ok := types.Unalias(targetType).Underlying().(*types.Basic)
	if !ok {
		return "", false
	}
	switch basic.Kind() {
	case types.Uint32:
		return "globalThis.Math.imul(" + left + ", " + right + ") >>> 0", true
	case types.Int32:
		return "globalThis.Math.imul(" + left + ", " + right + ")", true
	default:
		return "", false
	}
}

func wideIntegerAssignHelper(targetType types.Type, tok token.Token) (RuntimeHelper, bool) {
	if !isRuntimeWideIntegerType(targetType) {
		return "", false
	}
	signed := isFixedSignedWideIntegerType(targetType)
	switch tok {
	case token.SHL_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Shl, RuntimeHelperInt64Shl), true
	case token.SHR_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Shr, RuntimeHelperInt64Shr), true
	case token.MUL_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Mul, RuntimeHelperInt64Mul), true
	case token.QUO_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Div, RuntimeHelperInt64Div), true
	case token.REM_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Mod, RuntimeHelperInt64Mod), true
	case token.ADD_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Add, RuntimeHelperInt64Add), true
	case token.SUB_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Sub, RuntimeHelperInt64Sub), true
	case token.AND_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64And, RuntimeHelperInt64And), true
	case token.AND_NOT_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64AndNot, RuntimeHelperInt64AndNot), true
	case token.OR_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Or, RuntimeHelperInt64Or), true
	case token.XOR_ASSIGN:
		return wideIntegerHelper(signed, RuntimeHelperUint64Xor, RuntimeHelperInt64Xor), true
	default:
		return "", false
	}
}

func (o *LoweringOwner) lowerChannelReceiveAssignStmt(
	ctx lowerFileContext,
	stmt *ast.AssignStmt,
) ([]loweredStmt, []Diagnostic) {
	if len(stmt.Rhs) != 1 {
		return nil, nil
	}
	receive, ok := stmt.Rhs[0].(*ast.UnaryExpr)
	if !ok || receive.Op != token.ARROW {
		return nil, nil
	}
	channel, diagnostics := o.lowerExpr(ctx, receive.X)
	if len(stmt.Lhs) == 1 {
		if ident, ok := stmt.Lhs[0].(*ast.Ident); ok && ident.Name == "_" {
			return []loweredStmt{{text: "await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecv) + "(" + channel + ")"}}, diagnostics
		}
		value := "await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecv) + "(" + channel + ")"
		targetStmt, targetDiagnostics := o.lowerTupleTargetAssignmentStmt(ctx, stmt.Lhs[0], value, stmt.Tok == token.DEFINE)
		return []loweredStmt{targetStmt}, append(diagnostics, targetDiagnostics...)
	}
	tempName := ctx.tempName("Recv")
	stmts := []loweredStmt{{text: "let " + tempName + " = await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecvWithOk) + "(" + channel + ")"}}
	if allBlankIdents(stmt.Lhs) {
		return stmts, diagnostics
	}
	fields := []string{".value", ".ok"}
	for idx, lhs := range stmt.Lhs {
		if idx >= len(fields) {
			break
		}
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		declare := stmt.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs)
		value := tempName + fields[idx]
		targetStmt, targetDiagnostics := o.lowerTupleTargetAssignmentStmt(ctx, lhs, value, declare)
		diagnostics = append(diagnostics, targetDiagnostics...)
		stmts = append(stmts, targetStmt)
	}
	return stmts, diagnostics
}

package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
	"slices"
	"strings"
)

// loopSliceWindow is a slice variable that a loop indexes and never assigns,
// with the name of the local that holds its window, which the loop reads once
// before its first iteration. Its elements s[i] and its length len(s) in the
// loop are then read from the window, rather than through the generic slice
// helpers, which see slices and arrays of every kind and are much slower.
type loopSliceWindow struct {
	slice  types.Object
	window string
}

// loopSliceWindows returns the windows of the slice variables that the parts
// of a loop index, and the declarations, without their keyword, of the locals
// that hold them. The parts are the loop's body, condition and init and post
// statements. A slice qualifies when it is a local that needs no variable
// reference, and that no part and no function literal assigns. A slice that
// an enclosing loop already holds the window of keeps that window. The slice
// ranged, if not nil, uses the range loop's own window, ranged.
func (o *LoweringOwner) loopSliceWindows(
	ctx lowerFileContext,
	loop ast.Stmt,
	ranged types.Object,
	rangedWindow string,
	parts ...ast.Node,
) ([]loopSliceWindow, []string) {
	// Find the slices indexed in the loop, outside function literals, and
	// declared before the loop.
	candidates := loopIndexedSlices(ctx, parts)
	if len(candidates) == 0 {
		return nil, nil
	}
	from, to := loopDeclarationSpan(ctx, loop)

	// Drop the slices that the loop or a function literal assigns.
	var assignedBuf [8]bool
	assigned := assignedBuf[:0]
	if len(candidates) <= len(assignedBuf) {
		assigned = assignedBuf[:len(candidates)]
	} else {
		assigned = make([]bool, len(candidates))
	}
	markLoopAssignedCandidates(ctx.semPkg.source.TypesInfo, parts, candidates, assigned)
	var windows []loopSliceWindow
	var decls []string
	for idx, cand := range candidates {
		slice := cand.slice
		if slice.Pos() < from || slice.Pos() >= to || assigned[idx] || sliceAssignedInFuncLit(ctx, loop, slice) {
			continue
		}

		// The ranged slice uses the range loop's window; another slice has a
		// window of its own.
		if slice == ranged {
			windows = append(windows, loopSliceWindow{slice: slice, window: rangedWindow})
			continue
		}
		name := ctx.tempName("SliceWindow")
		windows = append(windows, loopSliceWindow{slice: slice, window: name})
		decls = append(decls, name+" = "+o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceRange)+"("+o.lowerIdent(ctx, cand.ident, false)+")")
	}
	return windows, decls
}

// loopDeclarationSpan returns the span of positions in which a variable
// must be declared to be windowed by loop: before the loop, and inside the
// innermost function literal that contains the loop, since the function that
// declares a variable that a function literal captures may assign it while
// the literal's loop runs. Without the syntax, no variable qualifies.
func loopDeclarationSpan(ctx lowerFileContext, loop ast.Stmt) (token.Pos, token.Pos) {
	// Without the syntax, assume the worst.
	if ctx.file == nil {
		return token.NoPos, token.NoPos
	}

	// The innermost function literal around the loop bounds its variables.
	for _, node := range enclosingNodes(ctx.file, loop.Pos(), loop.End()) {
		if lit, ok := node.(*ast.FuncLit); ok {
			return lit.Pos(), loop.Pos()
		}
	}
	return token.NoPos, loop.Pos()
}

type indexedSliceCandidate struct {
	slice types.Object
	ident *ast.Ident
}

// loopIndexedSlices returns the local slice variables, in order of first
// use, that the parts index outside function literals, that need no variable
// reference and that no enclosing loop holds the window of, and an identifier
// of each.
func loopIndexedSlices(ctx lowerFileContext, parts []ast.Node) []indexedSliceCandidate {
	// Each indexed slice is recorded once, at its first use.
	info := ctx.semPkg.source.TypesInfo
	var found []indexedSliceCandidate
	for _, part := range parts {
		collectIndexedSlicesInNode(ctx, info, part, &found)
	}
	return found
}

func collectIndexedSlicesInNode(ctx lowerFileContext, info *types.Info, node ast.Node, found *[]indexedSliceCandidate) {
	if node == nil {
		return
	}
	switch typed := node.(type) {
	case ast.Stmt:
		collectIndexedSlicesInStmt(ctx, info, typed, found)
	case ast.Expr:
		collectIndexedSlicesInExpr(ctx, info, typed, found)
	}
}

func collectIndexedSlicesInStmts(ctx lowerFileContext, info *types.Info, stmts []ast.Stmt, found *[]indexedSliceCandidate) {
	for _, stmt := range stmts {
		collectIndexedSlicesInStmt(ctx, info, stmt, found)
	}
}

func collectIndexedSlicesInStmt(ctx lowerFileContext, info *types.Info, stmt ast.Stmt, found *[]indexedSliceCandidate) {
	if stmt == nil {
		return
	}
	switch typed := stmt.(type) {
	case *ast.BlockStmt:
		collectIndexedSlicesInStmts(ctx, info, typed.List, found)
	case *ast.ExprStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.AssignStmt:
		for _, lhs := range typed.Lhs {
			collectIndexedSlicesInExpr(ctx, info, lhs, found)
		}
		for _, rhs := range typed.Rhs {
			collectIndexedSlicesInExpr(ctx, info, rhs, found)
		}
	case *ast.IncDecStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.ReturnStmt:
		for _, res := range typed.Results {
			collectIndexedSlicesInExpr(ctx, info, res, found)
		}
	case *ast.IfStmt:
		collectIndexedSlicesInStmt(ctx, info, typed.Init, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Cond, found)
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
		collectIndexedSlicesInStmt(ctx, info, typed.Else, found)
	case *ast.ForStmt:
		collectIndexedSlicesInStmt(ctx, info, typed.Init, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Cond, found)
		collectIndexedSlicesInStmt(ctx, info, typed.Post, found)
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
	case *ast.RangeStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.Key, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Value, found)
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
	case *ast.SwitchStmt:
		collectIndexedSlicesInStmt(ctx, info, typed.Init, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Tag, found)
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
	case *ast.TypeSwitchStmt:
		collectIndexedSlicesInStmt(ctx, info, typed.Init, found)
		collectIndexedSlicesInStmt(ctx, info, typed.Assign, found)
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
	case *ast.CaseClause:
		for _, expr := range typed.List {
			collectIndexedSlicesInExpr(ctx, info, expr, found)
		}
		collectIndexedSlicesInStmts(ctx, info, typed.Body, found)
	case *ast.SelectStmt:
		if typed.Body != nil {
			collectIndexedSlicesInStmts(ctx, info, typed.Body.List, found)
		}
	case *ast.CommClause:
		collectIndexedSlicesInStmt(ctx, info, typed.Comm, found)
		collectIndexedSlicesInStmts(ctx, info, typed.Body, found)
	case *ast.LabeledStmt:
		collectIndexedSlicesInStmt(ctx, info, typed.Stmt, found)
	case *ast.SendStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.Chan, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Value, found)
	case *ast.DeferStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.Call, found)
	case *ast.GoStmt:
		collectIndexedSlicesInExpr(ctx, info, typed.Call, found)
	case *ast.DeclStmt:
		if gen, ok := typed.Decl.(*ast.GenDecl); ok {
			for _, spec := range gen.Specs {
				if vs, ok := spec.(*ast.ValueSpec); ok {
					for _, val := range vs.Values {
						collectIndexedSlicesInExpr(ctx, info, val, found)
					}
				}
			}
		}
	}
}

func collectIndexedSlicesInExpr(ctx lowerFileContext, info *types.Info, expr ast.Expr, found *[]indexedSliceCandidate) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.Ident, *ast.BasicLit, *ast.FuncLit:
		return
	case *ast.IndexExpr:
		if ident, ok := ast.Unparen(typed.X).(*ast.Ident); ok {
			if slice, ok := info.Uses[ident].(*types.Var); ok {
				seen := false
				for _, existing := range *found {
					if existing.slice == slice {
						seen = true
						break
					}
				}
				if !seen && loopWindowCandidate(ctx, slice) {
					*found = append(*found, indexedSliceCandidate{slice: slice, ident: ident})
				}
			}
		} else {
			collectIndexedSlicesInExpr(ctx, info, typed.X, found)
		}
		collectIndexedSlicesInExpr(ctx, info, typed.Index, found)
	case *ast.ParenExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.SelectorExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.UnaryExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.StarExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.BinaryExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Y, found)
	case *ast.IndexListExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
		for _, idx := range typed.Indices {
			collectIndexedSlicesInExpr(ctx, info, idx, found)
		}
	case *ast.SliceExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Low, found)
		collectIndexedSlicesInExpr(ctx, info, typed.High, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Max, found)
	case *ast.TypeAssertExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.X, found)
	case *ast.CallExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.Fun, found)
		for _, arg := range typed.Args {
			collectIndexedSlicesInExpr(ctx, info, arg, found)
		}
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			collectIndexedSlicesInExpr(ctx, info, elt, found)
		}
	case *ast.KeyValueExpr:
		collectIndexedSlicesInExpr(ctx, info, typed.Key, found)
		collectIndexedSlicesInExpr(ctx, info, typed.Value, found)
	}
}

// loopWindowCandidate reports whether slice is a local variable of a slice
// type that needs no variable reference, and whose window no enclosing loop
// holds.
func loopWindowCandidate(ctx lowerFileContext, slice *types.Var) bool {
	// Only a slice type qualifies: not a string, array, map or type parameter.
	if _, ok := types.Unalias(slice.Type()).Underlying().(*types.Slice); !ok {
		return false
	}
	if _, ok := types.Unalias(slice.Type()).(*types.TypeParam); ok {
		return false
	}

	// A package variable may change in any call, and a variable reference
	// may change through a pointer.
	if slice.Parent() == nil || slice.Pkg() == nil || slice.Parent() == slice.Pkg().Scope() {
		return false
	}
	if ctx.model.objectNeedsVarRef(slice) || ctx.lazyPackageVars[slice] {
		return false
	}
	_, held := loopWindowFor(ctx, slice)
	return !held
}

// markLoopAssignedCandidates marks each candidate slice that any part assigns,
// by an assignment, an increment or decrement, a range loop with =, or taking
// its address.
func markLoopAssignedCandidates(info *types.Info, parts []ast.Node, candidates []indexedSliceCandidate, assigned []bool) {
	for _, part := range parts {
		markLoopAssignedInNode(info, part, candidates, assigned)
	}
}

func markCandidateExpr(info *types.Info, expr ast.Expr, candidates []indexedSliceCandidate, assigned []bool) {
	// Mark any candidate slice whose identifier is assigned or addressed.
	if expr == nil {
		return
	}
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok {
		return
	}
	obj := info.ObjectOf(ident)
	if obj == nil {
		return
	}
	for idx, cand := range candidates {
		if cand.slice == obj {
			assigned[idx] = true
			return
		}
	}
}

func markLoopAssignedInNode(info *types.Info, node ast.Node, candidates []indexedSliceCandidate, assigned []bool) {
	if node == nil {
		return
	}
	switch typed := node.(type) {
	case ast.Stmt:
		markLoopAssignedInStmt(info, typed, candidates, assigned)
	case ast.Expr:
		markLoopAssignedInExpr(info, typed, candidates, assigned)
	}
}

func markLoopAssignedInStmts(info *types.Info, stmts []ast.Stmt, candidates []indexedSliceCandidate, assigned []bool) {
	for _, stmt := range stmts {
		markLoopAssignedInStmt(info, stmt, candidates, assigned)
	}
}

func markLoopAssignedInStmt(info *types.Info, stmt ast.Stmt, candidates []indexedSliceCandidate, assigned []bool) {
	if stmt == nil {
		return
	}
	switch typed := stmt.(type) {
	case *ast.BlockStmt:
		markLoopAssignedInStmts(info, typed.List, candidates, assigned)
	case *ast.AssignStmt:
		for _, lhs := range typed.Lhs {
			markCandidateExpr(info, lhs, candidates, assigned)
			markLoopAssignedInExpr(info, lhs, candidates, assigned)
		}
		for _, rhs := range typed.Rhs {
			markLoopAssignedInExpr(info, rhs, candidates, assigned)
		}
	case *ast.IncDecStmt:
		markCandidateExpr(info, typed.X, candidates, assigned)
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.RangeStmt:
		if typed.Tok == token.ASSIGN {
			markCandidateExpr(info, typed.Key, candidates, assigned)
			markCandidateExpr(info, typed.Value, candidates, assigned)
		}
		markLoopAssignedInExpr(info, typed.Key, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Value, candidates, assigned)
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.ExprStmt:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.ReturnStmt:
		for _, res := range typed.Results {
			markLoopAssignedInExpr(info, res, candidates, assigned)
		}
	case *ast.IfStmt:
		markLoopAssignedInStmt(info, typed.Init, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Cond, candidates, assigned)
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
		markLoopAssignedInStmt(info, typed.Else, candidates, assigned)
	case *ast.ForStmt:
		markLoopAssignedInStmt(info, typed.Init, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Cond, candidates, assigned)
		markLoopAssignedInStmt(info, typed.Post, candidates, assigned)
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.SwitchStmt:
		markLoopAssignedInStmt(info, typed.Init, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Tag, candidates, assigned)
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.TypeSwitchStmt:
		markLoopAssignedInStmt(info, typed.Init, candidates, assigned)
		markLoopAssignedInStmt(info, typed.Assign, candidates, assigned)
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.CaseClause:
		for _, expr := range typed.List {
			markLoopAssignedInExpr(info, expr, candidates, assigned)
		}
		markLoopAssignedInStmts(info, typed.Body, candidates, assigned)
	case *ast.SelectStmt:
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.CommClause:
		markLoopAssignedInStmt(info, typed.Comm, candidates, assigned)
		markLoopAssignedInStmts(info, typed.Body, candidates, assigned)
	case *ast.LabeledStmt:
		markLoopAssignedInStmt(info, typed.Stmt, candidates, assigned)
	case *ast.SendStmt:
		markLoopAssignedInExpr(info, typed.Chan, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Value, candidates, assigned)
	case *ast.DeferStmt:
		markLoopAssignedInExpr(info, typed.Call, candidates, assigned)
	case *ast.GoStmt:
		markLoopAssignedInExpr(info, typed.Call, candidates, assigned)
	case *ast.DeclStmt:
		if gen, ok := typed.Decl.(*ast.GenDecl); ok {
			for _, spec := range gen.Specs {
				if vs, ok := spec.(*ast.ValueSpec); ok {
					for _, val := range vs.Values {
						markLoopAssignedInExpr(info, val, candidates, assigned)
					}
				}
			}
		}
	}
}

func markLoopAssignedInExpr(info *types.Info, expr ast.Expr, candidates []indexedSliceCandidate, assigned []bool) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.Ident, *ast.BasicLit:
		return
	case *ast.FuncLit:
		if typed.Body != nil {
			markLoopAssignedInStmts(info, typed.Body.List, candidates, assigned)
		}
	case *ast.UnaryExpr:
		if typed.Op == token.AND {
			markCandidateExpr(info, typed.X, candidates, assigned)
		}
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.ParenExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.SelectorExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.StarExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.BinaryExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Y, candidates, assigned)
	case *ast.IndexExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Index, candidates, assigned)
	case *ast.IndexListExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
		for _, idx := range typed.Indices {
			markLoopAssignedInExpr(info, idx, candidates, assigned)
		}
	case *ast.SliceExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Low, candidates, assigned)
		markLoopAssignedInExpr(info, typed.High, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Max, candidates, assigned)
	case *ast.TypeAssertExpr:
		markLoopAssignedInExpr(info, typed.X, candidates, assigned)
	case *ast.CallExpr:
		markLoopAssignedInExpr(info, typed.Fun, candidates, assigned)
		for _, arg := range typed.Args {
			markLoopAssignedInExpr(info, arg, candidates, assigned)
		}
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			markLoopAssignedInExpr(info, elt, candidates, assigned)
		}
	case *ast.KeyValueExpr:
		markLoopAssignedInExpr(info, typed.Key, candidates, assigned)
		markLoopAssignedInExpr(info, typed.Value, candidates, assigned)
	}
}

// withLoopSliceWindows returns ctx with windows added to the windows of the
// enclosing loops.
func (ctx lowerFileContext) withLoopSliceWindows(windows []loopSliceWindow) lowerFileContext {
	if len(windows) == 0 {
		return ctx
	}
	ctx.loopWindows = append(slices.Clip(ctx.loopWindows), windows...)
	return ctx
}

// loopWindowFor returns the name of the window of slice that an enclosing
// loop holds, the innermost one first.
func loopWindowFor(ctx lowerFileContext, slice types.Object) (string, bool) {
	for idx := len(ctx.loopWindows) - 1; idx >= 0; idx-- {
		if ctx.loopWindows[idx].slice == slice {
			return ctx.loopWindows[idx].window, true
		}
	}
	return "", false
}

// loopWindowElement returns the element s[i] of a slice whose window an
// enclosing loop holds, read or written in place in the window's backing
// array, at an index checked against the window's length.
func (o *LoweringOwner) loopWindowElement(ctx lowerFileContext, expr *ast.IndexExpr) (string, []Diagnostic, bool) {
	// Only an index of a slice variable with a window can match.
	if len(ctx.loopWindows) == 0 {
		return "", nil, false
	}
	ident, ok := ast.Unparen(expr.X).(*ast.Ident)
	if !ok {
		return "", nil, false
	}
	window, ok := loopWindowFor(ctx, ctx.semPkg.source.TypesInfo.Uses[ident])
	if !ok {
		return "", nil, false
	}

	// The element is the slot of the backing array at the checked index.
	index, diagnostics := o.lowerExpr(ctx, expr.Index)
	index = o.lowerNumberIndexValue(ctx, expr.Index, index)
	slot := o.runtimeOwner.QualifiedHelper(RuntimeHelperWindowSlot) + "(" + window + ", " + index + ")"
	return "(" + window + ".backing as any[])[" + slot + "]", diagnostics, true
}

// loopWindowLen returns the length of the slice expr, when it is a slice
// variable whose window an enclosing loop holds.
func loopWindowLen(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	// Only a slice variable can have a held window.
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok || len(ctx.loopWindows) == 0 {
		return "", false
	}
	window, ok := loopWindowFor(ctx, ctx.semPkg.source.TypesInfo.Uses[ident])
	if !ok {
		return "", false
	}
	return window + ".length", true
}

// prependLoopInit returns the init clause of a for loop with the window
// declarations decls added before init, which must be empty or a let
// declaration, and false otherwise.
func prependLoopInit(init string, decls []string) (string, bool) {
	// No windows leave the init as it is.
	if len(decls) == 0 {
		return init, true
	}
	switch {
	case init == "":
		return "let " + strings.Join(decls, ", "), true
	case strings.HasPrefix(init, "let "):
		return "let " + strings.Join(decls, ", ") + ", " + strings.TrimPrefix(init, "let "), true
	default:
		return init, false
	}
}

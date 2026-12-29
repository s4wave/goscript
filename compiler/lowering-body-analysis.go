package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
)

// bodyFrameKind marks AST nodes whose exit pops enclosing body analysis state.
type bodyFrameKind uint8

const (
	// bodyFrameNone marks a node with no exit action.
	bodyFrameNone bodyFrameKind = 0
	// bodyFrameFuncLit marks an *ast.FuncLit exit.
	bodyFrameFuncLit bodyFrameKind = 1 << iota
	// bodyFrameGoOrDefer marks a *ast.GoStmt or *ast.DeferStmt exit.
	bodyFrameGoOrDefer
	// bodyFrameLoop marks a *ast.ForStmt or *ast.RangeStmt exit at litDepth == 0.
	bodyFrameLoop
)

// borrowCallCandidate records a statement call that may borrow results.
type borrowCallCandidate struct {
	// node is the enclosing statement node.
	node ast.Node
	// call is the candidate call expression.
	call *ast.CallExpr
	// uses holds the expressions receiving the call results, or nil for return.
	uses []ast.Expr
	// borrows holds the callee borrowed-result indices.
	borrows []int
}

// commaOkCandidate records a comma-ok declaration found inside an enclosing body.
type commaOkCandidate struct {
	// body is the function or literal body declaring the variable.
	body *ast.BlockStmt
	// name is the left-hand identifier expression of the value binding.
	name ast.Expr
}

// funcBodyScanner collects pre-lowering body facts for one function in a single
// pre-order AST pass.
type funcBodyScanner struct {
	// owner resolves borrowed callee metadata and pointer-target code.
	owner *LoweringOwner
	// ctx is the file lowering context for the function body.
	ctx lowerFileContext
	// info is the package type-checker info table.
	info *types.Info
	// checkRecover reports whether the body is async and checks for recover.
	checkRecover bool
	// bodyLbrace is the opening brace position of the function body.
	bodyLbrace token.Pos
	// bodyRbrace is the closing brace position of the function body.
	bodyRbrace token.Pos
	// hasDefer reports whether any defer statement appears in the body.
	hasDefer bool
	// hasGoto reports whether any goto statement appears in the body.
	hasGoto bool
	// outerDefer reports whether any defer appears outside nested function literals.
	outerDefer bool
	// outerJump reports whether a goto or a defer inside a loop appears outside
	// nested function literals (matching jumpsBackOverDefer).
	outerJump bool
	// usesRecover reports whether an async body calls builtin recover.
	usesRecover bool
	// litDepth counts enclosing function literals during the walk.
	litDepth int
	// loopDepth counts enclosing for/range loops outside nested function literals.
	loopDepth int
	// goOrDeferDepth counts enclosing go and defer statements during the walk.
	goOrDeferDepth int
	// bodyStackBuf backs bodyStack without heap allocation for shallow nesting.
	bodyStackBuf [8]*ast.BlockStmt
	// bodyStack tracks the active enclosing function or literal body.
	bodyStack []*ast.BlockStmt
	// frameBuf backs frames without heap allocation for typical AST depths.
	frameBuf [64]bodyFrameKind
	// frames tracks per-node exit actions matching ast.Inspect nil callbacks.
	frames []bodyFrameKind
	// borrowSites collects statement calls whose callees may borrow results.
	borrowSites []borrowCallCandidate
	// commaOkCandidates collects comma-ok bindings paired with their body.
	commaOkCandidates []commaOkCandidate
	// localLits maps candidate local variables to typed-array slice literals.
	localLits map[*types.Var]*ast.CompositeLit
	// litParams records parameters and named results of nested function literals.
	litParams map[types.Object]bool
	// lastValueUse records the last identifier use of each value-copy local.
	lastValueUse map[*types.Var]*ast.Ident
	// ptrCandidates maps candidate pointer-to-struct locals to JS names.
	ptrCandidates map[types.Object]string
	// ptrDeclared records statement-declared pointer-target candidates.
	ptrDeclared map[ast.Stmt][]*ast.Ident
	// ptrUses counts field dereferences for each pointer-target candidate.
	ptrUses map[types.Object]int
	// assignedObjs records variables reassigned anywhere in the function body.
	assignedObjs map[types.Object]bool
	// visitFn caches the bound visit method value once per scanner.
	visitFn func(ast.Node) bool
}

// analyzeFuncBody runs the pre-lowering body analyses for decl in one AST walk:
// defer/goto detection, borrowed call sites, comma-ok value sharing, last-read
// value moves, local typed-array slice literals, struct pointer-target locals,
// and async recover detection.
func (o *LoweringOwner) analyzeFuncBody(
	ctx lowerFileContext,
	decl *ast.FuncDecl,
	fn *types.Func,
	receiverAlias string,
) (lowerFileContext, []loweredStmt, []loweredStmt) {
	// Set up the borrowed-result state for the function signature.
	state := &borrowState{}
	if semFn := ctx.model.semanticFunctionFor(fn); semFn != nil {
		state.results = semFn.resultBorrows
		state.paramsReadOnly = semFn.paramsReadOnly
	}
	if decl.Body == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		ctx.borrow = state
		return ctx, nil, nil
	}

	// Reuse one scanner per file to avoid heap-allocating the scanner struct
	// and its bound visit method value on every function declaration.
	var scanner *funcBodyScanner
	if ctx.lowerFileShared != nil && ctx.bodyScanner != nil {
		scanner = ctx.bodyScanner
		visitFn := scanner.visitFn
		assignedObjs := scanner.assignedObjs
		clear(assignedObjs)
		*scanner = funcBodyScanner{visitFn: visitFn, assignedObjs: assignedObjs}
	} else {
		scanner = &funcBodyScanner{}
		scanner.visitFn = scanner.visit
		if ctx.lowerFileShared != nil {
			ctx.bodyScanner = scanner
		}
	}

	// Seed the scanner for decl and walk its body in a single pass.
	scanner.owner = o
	scanner.ctx = ctx
	scanner.info = ctx.semPkg.source.TypesInfo
	scanner.checkRecover = ctx.asyncFunction
	scanner.bodyLbrace = decl.Body.Lbrace
	scanner.bodyRbrace = decl.Body.Rbrace
	scanner.bodyStack = append(scanner.bodyStackBuf[:0], decl.Body)
	scanner.frames = scanner.frameBuf[:0]

	// Seed pointer-target candidates and walk decl.Body in one pass.
	scanner.seedPointerCandidates(decl, receiverAlias)
	ast.Inspect(decl.Body, scanner.visitFn)

	// Propagate single-pass goto and defer-jump facts to lowering context.
	if !scanner.hasGoto {
		ctx.noGoto = true
	}
	if ctx.deferState != nil && scanner.outerDefer && scanner.outerJump {
		ctx.deferState.used = true
	}
	if len(scanner.assignedObjs) != 0 {
		ctx.bodyAssigned = scanner.assignedObjs
	} else {
		ctx.bodyAssigned = emptyAssignedObjs
	}

	// Resolve borrowed call sites first so state.locals is visible to moves.
	state.deferred = scanner.hasDefer
	scanner.resolveBorrowCalls(decl, state)

	// Resolve comma-ok value shares and dead-local value moves.
	ctx.commaOkShares = scanner.resolveCommaOkShares()
	ctx.borrow = state
	scanner.resolveMoves(ctx, decl, state)

	// Filter local typed-array slice literals only when the body declares one.
	if len(scanner.localLits) != 0 {
		ctx.localLiterals = filterLocalLiterals(scanner.info, decl.Body, scanner.localLits)
	}

	// Resolve pointer-target locals and async recover state.
	targets, targetDecls, prelude := scanner.resolvePointerTargets(decl)
	if len(targets) != 0 {
		ctx.pointerTargets = targets
		ctx.pointerTargetDecls = targetDecls
	}
	ctx.recoveringPanic = scanner.usesRecover
	var recovering []loweredStmt
	if scanner.usesRecover {
		recovering = []loweredStmt{{
			text: "const " + recoveringPanicLocal + " = " + o.runtimeOwner.QualifiedHelper(RuntimeHelperRecovering) + "()",
		}}
	}
	return ctx, prelude, recovering
}

// seedPointerCandidates registers eligible struct pointer receivers and params.
func (s *funcBodyScanner) seedPointerCandidates(decl *ast.FuncDecl, receiverAlias string) {
	// Add the receiver when it is a single named pointer-to-struct parameter.
	if decl.Recv != nil && len(decl.Recv.List) == 1 && receiverAlias != "" && receiverAlias != "_" {
		if len(decl.Recv.List[0].Names) == 1 {
			s.addPtrCandidate(decl.Recv.List[0].Names[0], receiverAlias)
		}
	}

	// Add single-name pointer-to-struct parameters.
	for _, field := range fieldsOf(decl.Type.Params) {
		if len(field.Names) == 1 {
			s.addPtrCandidate(field.Names[0], safeIdentifier(field.Names[0].Name))
		}
	}
}

// addPtrCandidate adds ident as a pointer-target candidate when it is an
// unboxed, unaliased pointer to a struct.
func (s *funcBodyScanner) addPtrCandidate(ident *ast.Ident, name string) bool {
	// Require a plain, unboxed pointer-to-struct variable without an alias.
	obj := s.info.Defs[ident]
	if obj == nil || ident.Name == "_" || s.ctx.model.objectNeedsVarRef(obj) || !isPointerToStructType(obj.Type()) {
		return false
	}
	if s.ctx.identAliases != nil && s.ctx.identAliases[obj] != "" {
		return false
	}

	// Record the candidate in the lazily allocated candidate map.
	if s.ptrCandidates == nil {
		s.ptrCandidates = make(map[types.Object]string)
	}
	s.ptrCandidates[obj] = name
	return true
}

// dropPtr drops the pointer-target candidate referenced by expr when expr is
// not its own declaration.
func (s *funcBodyScanner) dropPtr(expr ast.Expr) {
	if expr == nil || len(s.ptrCandidates) == 0 {
		return
	}
	if ident, ok := ast.Unparen(expr).(*ast.Ident); ok && s.info.Defs[ident] == nil {
		delete(s.ptrCandidates, s.info.ObjectOf(ident))
	}
}

// countPtrUpdate counts an extra field dereference for compound assignments or
// increments on a pointer-target candidate field.
func (s *funcBodyScanner) countPtrUpdate(expr ast.Expr) {
	// Require an identifier-based selector on an active pointer candidate.
	if len(s.ptrCandidates) == 0 {
		return
	}
	selector, ok := ast.Unparen(expr).(*ast.SelectorExpr)
	if !ok {
		return
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return
	}
	obj := s.info.Uses[ident]
	if _, ok := s.ptrCandidates[obj]; !ok {
		return
	}

	// Increment the dereference count for struct field selections.
	if selection := s.info.Selections[selector]; selection != nil && selection.Kind() == types.FieldVal {
		if s.ptrUses == nil {
			s.ptrUses = make(map[types.Object]int)
		}
		s.ptrUses[obj]++
	}
}

// recordLocalLit records a local initialized by a typed-array (non-byte) slice
// composite literal.
func (s *funcBodyScanner) recordLocalLit(name ast.Expr, value ast.Expr) {
	// Require an unboxed local variable declared by name.
	ident, ok := name.(*ast.Ident)
	if !ok {
		return
	}
	v, ok := s.info.Defs[ident].(*types.Var)
	if !ok || s.ctx.model.objectNeedsVarRef(v) {
		return
	}

	// Require a composite literal of a non-byte typed-array slice type.
	lit, ok := ast.Unparen(value).(*ast.CompositeLit)
	if !ok {
		return
	}
	slice, ok := types.Unalias(s.info.TypeOf(lit)).Underlying().(*types.Slice)
	if !ok {
		return
	}
	if typedArray, hint := typedSliceArray(slice.Elem()); typedArray == "" || hint == "byte" {
		return
	}
	if s.localLits == nil {
		s.localLits = make(map[*types.Var]*ast.CompositeLit)
	}
	s.localLits[v] = lit
}

// recordBorrowCall records call when its callee may borrow results.
func (s *funcBodyScanner) recordBorrowCall(node ast.Node, call *ast.CallExpr, uses []ast.Expr) {
	if call == nil {
		return
	}
	if borrows := s.owner.calledResultBorrows(s.ctx, call); borrows != nil {
		s.borrowSites = append(s.borrowSites, borrowCallCandidate{
			node:    node,
			call:    call,
			uses:    uses,
			borrows: borrows,
		})
	}
}

// recordLitParams records named parameters and results of a nested function
// literal so move analysis never treats them as owned locals.
func (s *funcBodyScanner) recordLitParams(fnType *ast.FuncType) {
	// Record parameter names.
	if fnType.Params != nil {
		for _, field := range fnType.Params.List {
			for _, name := range field.Names {
				if s.litParams == nil {
					s.litParams = make(map[types.Object]bool)
				}
				s.litParams[s.info.Defs[name]] = true
			}
		}
	}

	// Record named result variables.
	if fnType.Results != nil {
		for _, field := range fnType.Results.List {
			for _, name := range field.Names {
				if s.litParams == nil {
					s.litParams = make(map[types.Object]bool)
				}
				s.litParams[s.info.Defs[name]] = true
			}
		}
	}
}

// visit inspects one AST node during the single pre-order body walk.
func (s *funcBodyScanner) visit(node ast.Node) bool {
	// Pop exit frames when ast.Inspect finishes a subtree.
	if node == nil {
		frame := s.frames[len(s.frames)-1]
		s.frames = s.frames[:len(s.frames)-1]
		if frame&bodyFrameFuncLit != 0 {
			s.litDepth--
			s.bodyStack = s.bodyStack[:len(s.bodyStack)-1]
		}
		if frame&bodyFrameGoOrDefer != 0 {
			s.goOrDeferDepth--
		}
		if frame&bodyFrameLoop != 0 {
			s.loopDepth--
		}
		return true
	}

	// Dispatch node-specific analysis collectors and push the exit frame.
	frame := bodyFrameNone
	switch typed := node.(type) {
	case *ast.DeferStmt:
		s.hasDefer = true
		if s.litDepth == 0 {
			s.outerDefer = true
			if s.loopDepth > 0 {
				s.outerJump = true
			}
		}
		frame = bodyFrameGoOrDefer
		s.goOrDeferDepth++
	case *ast.GoStmt:
		frame = bodyFrameGoOrDefer
		s.goOrDeferDepth++
	case *ast.BranchStmt:
		if typed.Tok == token.GOTO {
			s.hasGoto = true
			if s.litDepth == 0 {
				s.outerJump = true
			}
		}
	case *ast.ForStmt:
		if s.litDepth == 0 {
			frame = bodyFrameLoop
			s.loopDepth++
		}
	case *ast.FuncLit:
		frame = bodyFrameFuncLit
		s.litDepth++
		s.bodyStack = append(s.bodyStack, typed.Body)
		s.recordLitParams(typed.Type)
	case *ast.BlockStmt, *ast.CaseClause, *ast.CommClause:
		s.visitStmtList(typed)
	case *ast.ExprStmt:
		if s.litDepth == 0 && s.goOrDeferDepth == 0 {
			call, _ := ast.Unparen(typed.X).(*ast.CallExpr)
			s.recordBorrowCall(typed, call, []ast.Expr{})
		}
	case *ast.ReturnStmt:
		if s.litDepth == 0 && s.goOrDeferDepth == 0 && len(typed.Results) == 1 {
			call, _ := ast.Unparen(typed.Results[0]).(*ast.CallExpr)
			s.recordBorrowCall(typed, call, nil)
		}
	case *ast.AssignStmt:
		for _, lhs := range typed.Lhs {
			s.recordAssignedTarget(lhs)
		}
		s.visitAssignStmt(typed)
	case *ast.ValueSpec:
		s.visitValueSpec(typed)
	case *ast.IncDecStmt:
		s.recordAssignedTarget(typed.X)
		if len(s.ptrCandidates) != 0 {
			s.dropPtr(typed.X)
			s.countPtrUpdate(typed.X)
		}
	case *ast.RangeStmt:
		s.recordAssignedTarget(typed.Key)
		s.recordAssignedTarget(typed.Value)
		if s.litDepth == 0 {
			frame = bodyFrameLoop
			s.loopDepth++
		}
		if len(s.ptrCandidates) != 0 {
			s.dropPtr(typed.Key)
			s.dropPtr(typed.Value)
		}
	case *ast.UnaryExpr:
		if typed.Op == token.AND && len(s.ptrCandidates) != 0 {
			s.dropPtr(typed.X)
		}
	case *ast.SelectorExpr:
		s.visitSelectorExpr(typed)
	case *ast.CallExpr:
		s.visitCallExpr(typed)
	case *ast.Ident:
		s.visitIdent(typed)
		return false
	case *ast.BasicLit:
		return false
	}
	s.frames = append(s.frames, frame)
	return true
}

// emptyAssignedObjs is a non-nil sentinel map indicating that analyzeFuncBody
// ran and found zero reassigned local variables.
var emptyAssignedObjs = map[types.Object]bool{}

func (s *funcBodyScanner) recordAssignedTarget(expr ast.Expr) {
	if expr == nil {
		return
	}
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok || ident.Name == "_" {
		return
	}
	if obj := s.info.Uses[ident]; obj != nil {
		if s.assignedObjs == nil {
			s.assignedObjs = make(map[types.Object]bool)
		}
		s.assignedObjs[obj] = true
	}
}

// visitStmtList registers pointer-target locals declared in a statement list.
func (s *funcBodyScanner) visitStmtList(node ast.Node) {
	for _, stmt := range stmtListOf(node) {
		for _, ident := range declaredIdents(stmt) {
			if s.addPtrCandidate(ident, safeIdentifier(ident.Name)) {
				if s.ptrDeclared == nil {
					s.ptrDeclared = make(map[ast.Stmt][]*ast.Ident)
				}
				s.ptrDeclared[stmt] = append(s.ptrDeclared[stmt], ident)
			}
		}
	}
}

// visitAssignStmt records borrow calls, comma-ok bindings, local slice
// literals, and pointer-target invalidations or compound updates.
func (s *funcBodyScanner) visitAssignStmt(typed *ast.AssignStmt) {
	// Check for single-RHS borrow call assignments outside closures/go/defer.
	if s.litDepth == 0 && s.goOrDeferDepth == 0 && len(typed.Rhs) == 1 {
		call, _ := ast.Unparen(typed.Rhs[0]).(*ast.CallExpr)
		s.recordBorrowCall(typed, call, typed.Lhs)
	}

	// Check short declarations for comma-ok reads and local slice literals.
	if typed.Tok == token.DEFINE {
		if len(typed.Lhs) == 2 && len(typed.Rhs) == 1 && isCommaOkRead(s.ctx, typed.Rhs[0]) {
			s.commaOkCandidates = append(s.commaOkCandidates, commaOkCandidate{
				body: s.bodyStack[len(s.bodyStack)-1],
				name: typed.Lhs[0],
			})
		}
		if len(typed.Lhs) == len(typed.Rhs) {
			for idx, lhs := range typed.Lhs {
				s.recordLocalLit(lhs, typed.Rhs[idx])
			}
		}
	}

	// Drop assigned pointer candidates and count compound field updates.
	if len(s.ptrCandidates) != 0 {
		for _, lhs := range typed.Lhs {
			s.dropPtr(lhs)
			if typed.Tok != token.ASSIGN && typed.Tok != token.DEFINE {
				s.countPtrUpdate(lhs)
			}
		}
	}
}

// visitValueSpec records comma-ok bindings and local slice literals in var specs.
func (s *funcBodyScanner) visitValueSpec(typed *ast.ValueSpec) {
	// Check two-name var specs initialized by a comma-ok read.
	if len(typed.Names) == 2 && len(typed.Values) == 1 && isCommaOkRead(s.ctx, typed.Values[0]) {
		s.commaOkCandidates = append(s.commaOkCandidates, commaOkCandidate{
			body: s.bodyStack[len(s.bodyStack)-1],
			name: typed.Names[0],
		})
	}

	// Check matching var initializers for local typed-array slice literals.
	if len(typed.Names) == len(typed.Values) {
		for idx, name := range typed.Names {
			s.recordLocalLit(name, typed.Values[idx])
		}
	}
}

// visitSelectorExpr counts field dereferences of active pointer candidates.
func (s *funcBodyScanner) visitSelectorExpr(typed *ast.SelectorExpr) {
	// Skip selection lookup unless the base expression is an active candidate.
	if len(s.ptrCandidates) == 0 {
		return
	}
	ident, ok := ast.Unparen(typed.X).(*ast.Ident)
	if !ok {
		return
	}
	obj := s.info.Uses[ident]
	if _, ok := s.ptrCandidates[obj]; !ok {
		return
	}

	// Count field selections on the pointer candidate.
	if selection := s.info.Selections[typed]; selection != nil && selection.Kind() == types.FieldVal {
		if s.ptrUses == nil {
			s.ptrUses = make(map[types.Object]int)
		}
		s.ptrUses[obj]++
	}
}

// visitCallExpr detects direct calls to builtin recover in async bodies.
func (s *funcBodyScanner) visitCallExpr(typed *ast.CallExpr) {
	if !s.checkRecover || s.usesRecover || s.litDepth != 0 {
		return
	}
	if ident, ok := typed.Fun.(*ast.Ident); ok && ident.Name == "recover" {
		obj := s.info.Uses[ident]
		_, builtin := obj.(*types.Builtin)
		if builtin || obj == nil {
			s.usesRecover = true
		}
	}
}

// visitIdent records the last source-order use of each body-declared value local.
func (s *funcBodyScanner) visitIdent(typed *ast.Ident) {
	v, ok := s.info.Uses[typed].(*types.Var)
	if !ok || v.Pos() <= s.bodyLbrace || v.Pos() >= s.bodyRbrace || !isValueCopyType(v.Type()) {
		return
	}
	if prev := s.lastValueUse[v]; prev == nil || prev.Pos() < typed.Pos() {
		if s.lastValueUse == nil {
			s.lastValueUse = make(map[*types.Var]*ast.Ident)
		}
		s.lastValueUse[v] = typed
	}
}

// resolveBorrowCalls finalizes borrow call flags once the body scan finishes.
func (s *funcBodyScanner) resolveBorrowCalls(decl *ast.FuncDecl, state *borrowState) {
	if len(s.borrowSites) == 0 {
		return
	}
	facts := s.ctx.collectBorrowVarFacts(decl.Body)
	for _, site := range s.borrowSites {
		if flag, ok := s.owner.borrowCallFlag(s.ctx, decl, facts, site.node, site.call, site.uses, site.borrows, state); ok {
			if state.calls == nil {
				state.calls = make(map[*ast.CallExpr]string)
			}
			state.calls[site.call] = flag
		}
	}
}

// resolveCommaOkShares filters comma-ok bindings to those unchanged in their body.
func (s *funcBodyScanner) resolveCommaOkShares() map[*types.Var]bool {
	if len(s.commaOkCandidates) == 0 {
		return nil
	}
	var shares map[*types.Var]bool
	for _, cand := range s.commaOkCandidates {
		if cand.body == nil {
			continue
		}
		if obj := commaOkShare(s.ctx, cand.body, cand.name); obj != nil {
			if shares == nil {
				shares = make(map[*types.Var]bool)
			}
			shares[obj] = true
		}
	}
	return shares
}

// resolveMoves marks last-read value moves when the body has no defer or goto.
func (s *funcBodyScanner) resolveMoves(ctx lowerFileContext, decl *ast.FuncDecl, state *borrowState) {
	if s.hasDefer || s.hasGoto || len(s.lastValueUse) == 0 {
		return
	}
	for v, ident := range s.lastValueUse {
		if ownsValue(ctx, decl, state, v) && !s.litParams[v] && lastReadMoves(ctx, decl.Body, v, ident) {
			if state.moves == nil {
				state.moves = make(map[*ast.Ident]bool)
			}
			state.moves[ident] = true
		}
	}
}

// resolvePointerTargets builds pointer-target locals and prelude statements
// for candidates dereferenced at least twice.
func (s *funcBodyScanner) resolvePointerTargets(decl *ast.FuncDecl) (map[types.Object]string, map[ast.Stmt][]*ast.Ident, []loweredStmt) {
	// Return early when no pointer-to-struct candidates survived the scan.
	if len(s.ptrCandidates) == 0 {
		return nil, nil, nil
	}

	// Functions with goto statements omit statement-declared pointer targets.
	if s.hasGoto && len(s.ptrDeclared) != 0 {
		for _, idents := range s.ptrDeclared {
			for _, ident := range idents {
				delete(s.ptrCandidates, s.info.Defs[ident])
			}
		}
		s.ptrDeclared = nil
	}

	// Keep candidates dereferenced at least twice.
	var targets map[types.Object]string
	for obj, name := range s.ptrCandidates {
		if s.ptrUses[obj] >= 2 {
			if targets == nil {
				targets = make(map[types.Object]string)
			}
			elem := obj.Type().Underlying().(*types.Pointer).Elem()
			targets[obj] = "(" + name + "$ as " + s.owner.tsTypeFor(s.ctx, elem) + ")"
		}
	}
	if len(targets) == 0 {
		return nil, nil, nil
	}

	// Emit prelude bindings for receiver and parameter targets in signature order.
	var prelude []loweredStmt
	for _, field := range fieldsOf(decl.Recv) {
		if len(field.Names) != 1 {
			continue
		}
		obj := s.info.Defs[field.Names[0]]
		if _, ok := targets[obj]; ok {
			prelude = append(prelude, loweredStmt{text: "const " + s.owner.pointerTargetLocal(s.ctx, obj, s.ptrCandidates[obj])})
		}
	}
	for _, field := range fieldsOf(decl.Type.Params) {
		if len(field.Names) != 1 {
			continue
		}
		obj := s.info.Defs[field.Names[0]]
		if _, ok := targets[obj]; ok {
			prelude = append(prelude, loweredStmt{text: "const " + s.owner.pointerTargetLocal(s.ctx, obj, s.ptrCandidates[obj])})
		}
	}

	// Group surviving statement-declared targets by their declaring statement.
	var targetDecls map[ast.Stmt][]*ast.Ident
	if len(s.ptrDeclared) != 0 {
		targetDecls = make(map[ast.Stmt][]*ast.Ident)
		for stmt, idents := range s.ptrDeclared {
			for _, ident := range idents {
				if _, ok := targets[s.info.Defs[ident]]; ok {
					targetDecls[stmt] = append(targetDecls[stmt], ident)
				}
			}
		}
	}
	return targets, targetDecls, prelude
}

// filterLocalLiterals drops candidate locals whose uses in body can expose the
// slice outside indexing, len/cap, range, or whole-variable reassignment.
func filterLocalLiterals(
	info *types.Info,
	body *ast.BlockStmt,
	literals map[*types.Var]*ast.CompositeLit,
) map[*ast.CompositeLit]bool {
	// Walk body with an ancestor path to validate every use of each candidate.
	var path []ast.Node
	ast.Inspect(body, func(node ast.Node) bool {
		if node == nil {
			path = path[:len(path)-1]
			return true
		}
		if ident, ok := node.(*ast.Ident); ok {
			if v, ok := info.Uses[ident].(*types.Var); ok && literals[v] != nil && !isLocalLiteralUse(info, path, ident) {
				delete(literals, v)
			}
		}
		path = append(path, node)
		return true
	})

	// Return the remaining literals whose backing stays a plain array.
	if len(literals) == 0 {
		return nil
	}
	result := make(map[*ast.CompositeLit]bool, len(literals))
	for _, lit := range literals {
		result[lit] = true
	}
	return result
}

package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
	"slices"
	"strconv"
	"strings"
	"sync"

	"golang.org/x/tools/go/packages"
)

func genericFunctionSignature(ctx lowerFileContext, expr ast.Expr) *types.Signature {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil
	}
	var fn *types.Func
	switch typed := expr.(type) {
	case *ast.Ident:
		fn, _ = ctx.semPkg.source.TypesInfo.Uses[typed].(*types.Func)
	case *ast.SelectorExpr:
		fn, _ = ctx.semPkg.source.TypesInfo.Uses[typed.Sel].(*types.Func)
		if selection := ctx.semPkg.source.TypesInfo.Selections[typed]; selection != nil {
			fn, _ = selection.Obj().(*types.Func)
		}
	}
	if fn == nil {
		return nil
	}
	signature, _ := fn.Type().(*types.Signature)
	if signature == nil || signature.TypeParams() == nil || signature.TypeParams().Len() == 0 {
		return nil
	}
	return signature
}

func (o *LoweringOwner) functionAsync(ctx lowerFileContext, fn *types.Func) bool {
	if fn == nil || ctx.model == nil {
		return false
	}
	if o.protobufGeneratedSyncMethod(ctx, fn) {
		return false
	}
	if ctx.model.functionAsync(fn) {
		return true
	}
	return o.functionReferencesAsyncLazyPackageVar(ctx, fn, make(map[*types.Func]bool))
}

// asyncLazyState carries one traversal of the call graph looking for async lazy
// package variables, plus the answers it has proven along the way.
//
// The call graph contains cycles, so a back edge has to assume an answer for a
// function that is still being computed. Any result resting on that assumption
// depends on where the traversal happened to start, and memoizing it would let
// one entry point poison the answer a later query receives. Each frame
// therefore tracks the shallowest back edge reached anywhere in its subtree,
// the lowlink of Tarjan's algorithm, and only a frame that no back edge escaped
// has an answer worth keeping.
type asyncLazyState struct {
	// cache holds proven answers and is shared by every traversal, because the
	// underlying question is reachability in the call graph and so does not
	// depend on where a traversal started.
	cache *asyncLazyCache
	// visiting maps each function on this traversal's stack to its frame depth,
	// and belongs to the traversal alone.
	visiting map[*types.Func]int
	depth    int
	lowlink  int
}

// asyncLazyCache holds the proven answers shared across concurrently lowered
// packages. Only results that no back edge escaped are stored, so every entry
// is the true reachability answer and readers cannot observe a value that
// depended on another traversal's entry point.
type asyncLazyCache struct {
	mu     sync.Mutex
	result map[*types.Func]bool
}

func newAsyncLazyCache() *asyncLazyCache {
	return &asyncLazyCache{result: make(map[*types.Func]bool)}
}

func (c *asyncLazyCache) load(fn *types.Func) (bool, bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	cached, ok := c.result[fn]
	return cached, ok
}

func (c *asyncLazyCache) store(fn *types.Func, references bool) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.result[fn] = references
}

func newAsyncLazyState(cache *asyncLazyCache) *asyncLazyState {
	return &asyncLazyState{
		cache:    cache,
		visiting: make(map[*types.Func]int),
	}
}

func (o *LoweringOwner) functionReferencesAsyncLazyPackageVar(
	ctx lowerFileContext,
	fn *types.Func,
	seen map[*types.Func]bool,
) bool {
	fn = functionOriginOrSelf(fn)
	if fn == nil || ctx.model == nil {
		return false
	}
	state := ctx.asyncLazy
	if state == nil {
		if seen[fn] {
			return false
		}
		seen[fn] = true
		return o.walkAsyncLazyFunctionBody(ctx, fn, seen)
	}
	if cached, ok := state.cache.load(fn); ok {
		return cached
	}
	if depth, ok := state.visiting[fn]; ok {
		// A back edge: fn is still being answered further up the stack, so
		// assume false to break the cycle. Record how shallow the edge
		// reached, because every frame from here up to that depth is now
		// resting on the assumption.
		state.lowlink = min(state.lowlink, depth)
		return false
	}

	state.depth++
	frameDepth := state.depth
	state.visiting[fn] = frameDepth
	parentLowlink := state.lowlink
	state.lowlink = frameDepth

	references := o.walkAsyncLazyFunctionBody(ctx, fn, seen)

	frameLowlink := state.lowlink
	delete(state.visiting, fn)
	state.depth--
	if frameLowlink >= frameDepth {
		// No back edge escaped this frame, so nothing it assumed is still
		// pending and the answer no longer depends on where the traversal
		// started. Only then is it safe to memoize.
		state.cache.store(fn, references)
	}
	state.lowlink = min(parentLowlink, frameLowlink)
	return references
}

// walkAsyncLazyFunctionBody reports whether fn's own body reaches an async lazy
// package variable, either directly or through a call. Cycle handling and
// memoization belong to the caller.
func (o *LoweringOwner) walkAsyncLazyFunctionBody(
	ctx lowerFileContext,
	fn *types.Func,
	seen map[*types.Func]bool,
) bool {
	semFn := ctx.model.semanticFunction(fn)
	if semFn == nil {
		return false
	}
	for obj := range semFn.packageVars {
		if packageVarIsLazy(ctx, obj) && o.packageVarHasAsyncLazyInit(ctx, obj) {
			return true
		}
	}
	for called := range semFn.calls {
		if o.functionReferencesAsyncLazyPackageVar(ctx, called, seen) {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) callNeedsAwait(ctx lowerFileContext, fun ast.Expr) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	pkg := ctx.semPkg.source
	// Calling a generic function instantiation calls the function.
	var generic ast.Expr
	switch typed := fun.(type) {
	case *ast.IndexExpr:
		generic = typed.X
	case *ast.IndexListExpr:
		generic = typed.X
	}
	if generic != nil && signatureForType(pkg.TypesInfo.TypeOf(generic)) != nil {
		fun = generic
	}
	return o.callNeedsAwaitWithCalled(ctx, fun, calledFunction(pkg, fun))
}

func (o *LoweringOwner) callNeedsAwaitWithCalled(ctx lowerFileContext, fun ast.Expr, called *types.Func) bool {
	// Check direct function, override, and interface-method async rules first.
	pkg := ctx.semPkg.source
	// A generated binding can stand in for an open method, but a concrete
	// generated callee that suspends makes its caller suspend too.
	if ctx.protobufGeneratedSyncFunction && called != nil && !o.protobufAsync[called] && protobufTypeScriptBindingReplacesMethodName(called.Name()) {
		return false
	}
	if o.functionAsync(ctx, called) || o.overrideCallNeedsAwaitWithCalled(ctx, fun, called) {
		return true
	}
	if ctx.asyncFunction && callUsesInterfaceMethod(pkg, fun) {
		return true
	}

	// Indirect calls through function values or variables consult their shape class.
	if called != nil {
		return false
	}
	return (!ctx.protobufGeneratedSyncFunction && callUsesFunctionValue(pkg, fun) && o.valueCallAsync(ctx, fun)) ||
		((ctx.asyncFunction || ctx.topLevel) && callUsesFunctionIdentifier(pkg, fun) && o.valueCallAsync(ctx, fun))
}

// valueCallAsync reports whether a call through the function value fun may
// suspend: its class reaches an async function value.
//
// A //goscript:async or //goscript:sync directive on the field, variable or
// func type it calls through decides it instead.
func (o *LoweringOwner) valueCallAsync(ctx lowerFileContext, fun ast.Expr) bool {
	if ctx.model == nil || reflectTwinParamCall(ctx, fun) {
		return true
	}
	switch directive, _ := ctx.model.valueCallDirective(ctx.semPkg.source, fun); directive {
	case asyncDirectiveAsync:
		return true
	case asyncDirectiveSync:
		return false
	}
	return ctx.model.valueCallAsync(ctx.semPkg.source.TypesInfo.TypeOf(fun))
}

func callUsesInterfaceMethod(pkg *packages.Package, fun ast.Expr) bool {
	if pkg == nil {
		return false
	}
	selector, ok := fun.(*ast.SelectorExpr)
	if !ok {
		return false
	}
	selection := pkg.TypesInfo.Selections[selector]
	if selection == nil || selection.Kind() != types.MethodVal {
		return false
	}
	return isInterfaceType(selection.Recv())
}

func (o *LoweringOwner) overrideCallNeedsAwait(ctx lowerFileContext, fun ast.Expr) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	return o.overrideCallNeedsAwaitWithCalled(ctx, fun, calledFunction(ctx.semPkg.source, fun))
}

func (o *LoweringOwner) overrideCallNeedsAwaitWithCalled(ctx lowerFileContext, fun ast.Expr, fn *types.Func) bool {
	// Override metadata marks a package function async.
	if fn != nil && fn.Pkg() != nil {
		if o.protobufGeneratedSyncMethod(ctx, fn) {
			return false
		}
		if o.facts.IsFunctionAsync(fn) {
			return true
		}
	}

	// Otherwise override metadata may mark the selected method async.
	selector, ok := fun.(*ast.SelectorExpr)
	if !ok {
		return false
	}
	selection := ctx.semPkg.source.TypesInfo.Selections[selector]
	if selection == nil {
		return false
	}
	method, _ := selection.Obj().(*types.Func)
	if method == nil {
		return false
	}
	if o.protobufGeneratedSyncMethod(ctx, method) {
		return false
	}

	// Look the method up under its receiver's named type.
	named := selectedReceiverNamedType(ctx.semPkg.source, selector, selection)
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return false
	}
	meta := o.facts.Metadata(named.Obj().Pkg().Path())
	if len(meta.AsyncMethods) == 0 {
		return false
	}
	return meta.AsyncMethods[named.Obj().Name()+"."+method.Name()]
}

// overrideAwaitsCallback reports whether override metadata names param of the
// called function or method as a callback its runtime awaits.
func (o *LoweringOwner) overrideAwaitsCallback(ctx lowerFileContext, fun ast.Expr, param string) bool {
	// Check method and package-function callback metadata only for packages that declare any.
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	pkg := ctx.semPkg.source
	facts := o.facts
	if pkgPath := overrideCallPackage(pkg, fun); pkgPath != "" && len(facts.Metadata(pkgPath).AsyncCallbacks) != 0 {
		if facts.AwaitsCallback(pkgPath, overrideCallMethod(pkg, fun), param) {
			return true
		}
	}
	if pkgPath := overrideFunctionCallPackage(pkg, fun); pkgPath != "" && len(facts.Metadata(pkgPath).AsyncCallbacks) != 0 {
		return facts.AwaitsCallback(pkgPath, overrideFunctionCallName(pkg, fun), param)
	}
	return false
}

// callbackOverrideCallNeedsAwait reports whether a call to a callback async
// override passes a function argument that may suspend.
func (o *LoweringOwner) callbackOverrideCallNeedsAwait(ctx lowerFileContext, call *ast.CallExpr) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	return o.callbackOverrideCallNeedsAwaitWithCalled(ctx, call, calledFunction(ctx.semPkg.source, call.Fun))
}

func (o *LoweringOwner) callbackOverrideCallNeedsAwaitWithCalled(ctx lowerFileContext, call *ast.CallExpr, called *types.Func) bool {
	// Skip calls whose package declares no callback-async overrides.
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	if called == nil || called.Pkg() == nil || len(o.facts.Metadata(called.Pkg().Path()).CallbackAsyncFunctions) == 0 {
		return false
	}

	// Inspect the call's callback arguments and shapes.
	ok, deps, shapes := callbackOverrideCallFacts(ctx.semPkg.source, o.facts, call, ctx.model.literalKey)
	if !ok {
		return false
	}
	return slices.ContainsFunc(deps, func(dep *types.Func) bool {
		return dep == nil || o.functionAsync(ctx, dep)
	}) || slices.ContainsFunc(shapes, ctx.model.shapeCallAsync)
}

// callExprNeedsAwait reports whether call may suspend, by its callee or by a
// function argument it passes to a callback async override.
//
// A call of a format function that override metadata lists in
// asyncWhenOperands is decided by its operands.
func (o *LoweringOwner) callExprNeedsAwait(ctx lowerFileContext, call *ast.CallExpr) bool {
	// Require type information before resolving the callee.
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	pkg := ctx.semPkg.source

	// Unwrap a generic function instantiation to its called function.
	resolvedFun := call.Fun
	var generic ast.Expr
	switch typed := resolvedFun.(type) {
	case *ast.IndexExpr:
		generic = typed.X
	case *ast.IndexListExpr:
		generic = typed.X
	}
	if generic != nil && signatureForType(pkg.TypesInfo.TypeOf(generic)) != nil {
		resolvedFun = generic
	}
	called := calledFunction(pkg, resolvedFun)

	// Evaluate operand-, mutex-, and field-shape-conditioned async rules.
	if ctx.model != nil && o.facts.IsAsyncWhenOperands(called) {
		return ctx.model.formatCallAsync(pkg, o.facts, called, call)
	}
	if async, ok := ctx.model.mutexCallAsync(ctx.semPkg, call); ok {
		return async
	}
	if shapes, ok := o.facts.AsyncWhenFieldShapes(called); ok {
		return ctx.model == nil || slices.ContainsFunc(shapes, ctx.model.shapeCallAsync)
	}
	return o.callNeedsAwaitWithCalled(ctx, resolvedFun, called) || o.callbackOverrideCallNeedsAwaitWithCalled(ctx, call, called)
}

// formatCallAsync reports whether a call of a format function that override
// metadata lists in asyncWhenOperands may suspend, by its operands. It
// reports ok false for any other call.
func (o *LoweringOwner) formatCallAsync(ctx lowerFileContext, call *ast.CallExpr) (async, ok bool) {
	// Only a call of a listed format function is decided here.
	if ctx.model == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false, false
	}
	pkg := ctx.semPkg.source
	called := calledFunction(pkg, call.Fun)
	if !o.facts.IsAsyncWhenOperands(called) {
		return false, false
	}
	return ctx.model.formatCallAsync(pkg, o.facts, called, call), true
}

// awaitCallIfNeeded awaits the lowered call when it may suspend. A call
// through a function variable in a synchronous literal cannot await, so it
// unwraps the result of a function value that returned synchronously.
func (o *LoweringOwner) awaitCallIfNeeded(ctx lowerFileContext, call *ast.CallExpr, lowered string) string {
	// A call of a twin awaits it.
	if ctx.twinCallee != nil && ctx.twinCallee == call.Fun {
		return "await " + lowered
	}

	// A function that //goscript:sync marks cannot await, so its calls that
	// may suspend must have returned a value. The semantic model reports the
	// calls that always return a promise.
	if ctx.syncDirectiveFunction && o.callExprNeedsAwait(ctx, call) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperSyncResult) + "(" + lowered + ")"
	}

	// A call through a local that always holds a lowered literal awaits only
	// an async literal.
	if async, ok := o.fixedFuncLocalCallAsync(ctx, call); ok && (!async || ctx.asyncFunction) {
		if async {
			return "await " + lowered
		}
		return lowered
	}

	// Await a call that may suspend.
	if o.callExprNeedsAwait(ctx, call) {
		if awaited, ok := o.conditionalAwait(ctx, call, lowered); ok {
			return awaited
		}
		return "await " + lowered
	}

	// Only a call with results needs more.
	pkg := ctx.semPkg.source
	fun := call.Fun
	signature := signatureForType(pkg.TypesInfo.TypeOf(fun))
	if signature == nil || signature.Results().Len() == 0 {
		return lowered
	}

	// A value whose class is sync, a function that metadata makes async only
	// in some programs, or a method of an override interface that metadata
	// declares sync returns a value here, but its TypeScript type admits a
	// promise, so the result is asserted to its Go type.
	called := calledFunction(pkg, fun)
	identCall := false
	valueCall := false
	if called == nil {
		identCall = callUsesFunctionIdentifier(pkg, fun)
		valueCall = identCall || callUsesFunctionValue(pkg, fun)
	}
	if valueCall && !o.valueCallAsync(ctx, fun) ||
		ctx.model != nil && (ctx.model.isAsyncWhenTarget(called) || ctx.model.syncOverrideInterfaceMethod(called) ||
			o.facts.IsAsyncWhenOperands(called) ||
			ctx.model.syncDirective(called) && isInterfaceMethod(called)) {
		return "(" + lowered + " as " + o.tsSignatureResultFor(ctx, signature) + ")"
	}

	// A function variable in a synchronous literal must have returned a
	// value.
	if identCall {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperSyncResult) + "(" + lowered + ")"
	}
	return lowered
}

// fixedFuncLocalCallAsync reports whether call calls the literal of a fixed
// function local (see fixedFuncLocal) that was lowered async. It reports ok
// false when the callee is not such a local or its literal is not lowered
// yet.
func (o *LoweringOwner) fixedFuncLocalCallAsync(ctx lowerFileContext, call *ast.CallExpr) (async, ok bool) {
	// Only a local variable can hold a fixed literal.
	ident, isIdent := ast.Unparen(call.Fun).(*ast.Ident)
	if !isIdent || ctx.funcLitAsync == nil {
		return false, false
	}
	obj, _ := objectForIdent(ctx, ident).(*types.Var)
	if obj == nil {
		return false, false
	}

	// The literal records its async mark once lowered.
	lit := fixedFuncLocal(ctx, obj)
	if lit == nil {
		return false, false
	}
	async, ok = ctx.funcLitAsync[lit]
	return async, ok
}

// conditionalAwaitTemp is the module variable that holds the result of a
// call that is awaited only if it returns a promise.
const conditionalAwaitTemp = "__goscriptAwait"

// conditionalAwait returns the lowered call awaited only if it returns a
// promise, for a call through a function value or an interface method, which
// may or may not suspend depending on the function it calls. Awaiting a
// value that is not a promise still suspends the caller until the microtask
// queue runs, which is much slower than continuing. The result is assigned to
// a module variable and tested in one expression without suspending, so that
// concurrent callers can share it. The variable is untyped, since the declared
// TypeScript result types of handwritten overrides can differ from those of
// the Go result types. A composite result, unlike a basic or interface result,
// carries element types, so it is asserted to its Go type for the
// code that consumes it, such as the type inference of a generic call, which
// cannot infer element types from an untyped value, and so are several
// results, which a call returns as a tuple. It returns false for other
// calls, which are always awaited.
func (o *LoweringOwner) conditionalAwait(ctx lowerFileContext, call *ast.CallExpr, lowered string) (string, bool) {
	// Only an async function with a temporary can await conditionally.
	if ctx.awaitTemp == nil || ctx.semPkg == nil || ctx.semPkg.source == nil || !ctx.asyncFunction {
		return "", false
	}

	// Only a call whose callee is not known statically may return a promise.
	pkg := ctx.semPkg.source
	fun := call.Fun
	if !callUsesFunctionValue(pkg, fun) && !callUsesFunctionIdentifier(pkg, fun) && !callUsesInterfaceMethod(pkg, fun) {
		return "", false
	}
	if o.overrideCallNeedsAwait(ctx, fun) || o.callbackOverrideCallNeedsAwait(ctx, call) {
		return "", false
	}
	signature := signatureForType(pkg.TypesInfo.TypeOf(fun))
	if signature == nil {
		return "", false
	}

	// The call is stored once and awaited only when it returned a promise.
	*ctx.awaitTemp = true
	t := conditionalAwaitTemp
	expr := "(" + t + " = " + lowered + ", " + t + " instanceof Promise ? await " + t + " : " + t + ")"
	switch results := signature.Results(); results.Len() {
	case 0:
	case 1:
		result := results.At(0).Type()
		switch result.Underlying().(type) {
		case *types.Basic, *types.Interface:
		default:
			expr = "(" + expr + " as " + o.tsTypeFor(ctx, result) + ")"
		}
	default:
		expr = "(" + expr + " as " + o.tsSignatureResultFor(ctx, signature) + ")"
	}
	return expr, true
}

// callWillAwait reports whether lowering call in ctx emits an await for the
// call itself, excluding awaits inside its receiver or arguments.
func (o *LoweringOwner) callWillAwait(ctx lowerFileContext, call *ast.CallExpr) bool {
	// A twin call always awaits its async twin callee.
	if ctx.twinCallee != nil && ctx.twinCallee == call.Fun || reflectTwinCallee(ctx, call) != nil {
		return true
	}

	// A //goscript:sync function unwraps calls synchronously instead of awaiting.
	if ctx.syncDirectiveFunction {
		return false
	}

	// A call through a local fixed to one function literal follows that literal's
	// lowered async mark.
	if async, ok := o.fixedFuncLocalCallAsync(ctx, call); ok && (!async || ctx.asyncFunction) {
		return async
	}
	return o.callExprNeedsAwait(ctx, call)
}

// exprsAwait reports whether lowering any expression in exprs emits an await
// outside nested function literals.
func (o *LoweringOwner) exprsAwait(ctx lowerFileContext, exprs []ast.Expr) bool {
	for _, expr := range exprs {
		if o.nodeAwaits(ctx, expr) {
			return true
		}
	}
	return false
}

// nodeAwaits reports whether lowering node in ctx emits an await outside any
// nested function literal.
func (o *LoweringOwner) nodeAwaits(ctx lowerFileContext, node ast.Node) bool {
	if node == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}

	// Inspect the Go AST so string literals or nested function bodies containing
	// the word await never falsely mark an enclosing expression asynchronous.
	awaits := false
	ast.Inspect(node, func(n ast.Node) bool {
		if awaits || n == nil {
			return false
		}

		// Skip hoisted temporaries and compile-time constants, which never await.
		if expr, ok := n.(ast.Expr); ok {
			unwrapped := unwrapParenExpr(expr)
			if _, hoisted := ctx.exprTemps[unwrapped]; hoisted {
				return false
			}
			if tv := ctx.semPkg.source.TypesInfo.Types[unwrapped]; tv.Value != nil {
				return false
			}
		}

		switch typed := n.(type) {
		case *ast.FuncLit:
			// Awaits inside a nested function literal belong to that function.
			return false
		case *ast.UnaryExpr:
			if typed.Op == token.ARROW {
				awaits = true
				return false
			}
		case *ast.SendStmt:
			awaits = true
			return false
		case *ast.CallExpr:
			// Type conversions never await on their own; inspect their arguments.
			if typeFromExpr(ctx, typed.Fun) != nil {
				return true
			}

			// Only print and println builtins await; other builtins depend on args.
			if ident, ok := typed.Fun.(*ast.Ident); ok && isBuiltinCallTarget(ctx, ident) {
				if ident.Name == "print" || ident.Name == "println" {
					awaits = true
					return false
				}
				return true
			}

			// An immediately-invoked function literal awaits when lowered async.
			if fun, ok := unwrapParenExpr(typed.Fun).(*ast.FuncLit); ok {
				async, known := ctx.funcLitAsync[fun]
				if !known {
					async = ctx.model == nil || ctx.model.funcLitAsync(fun.Pos())
				}
				if async {
					awaits = true
					return false
				}
				return true
			}

			if o.callWillAwait(ctx, typed) {
				awaits = true
				return false
			}
		case *ast.Ident:
			// In an async function or package initializer, reading a lazy package
			// variable with an async initializer emits an await before the getter.
			if ctx.asyncFunction || ctx.topLevel {
				obj := objectForIdent(ctx, typed)
				if obj != nil && ctx.identAliases[obj] == "" &&
					(ctx.lazyPackageVars[obj] || packageVarIsLazy(ctx, obj)) &&
					o.packageVarHasAsyncLazyInit(ctx, obj) {
					awaits = true
					return false
				}
			}
		}
		return true
	})
	return awaits
}

func parenthesizeAwaitedExpr(expr string) string {
	if strings.HasPrefix(expr, "await ") {
		return "(" + expr + ")"
	}
	return expr
}

func (o *LoweringOwner) genericTypeArgsExpr(ctx lowerFileContext, callee ast.Expr, typeArgExprs []ast.Expr) string {
	signature := genericFunctionSignature(ctx, callee)
	if signature == nil {
		return "undefined"
	}
	typeParams := signature.TypeParams()
	instanceArgs := instantiatedTypeArgs(ctx, callee)
	entries := make([]string, 0, typeParams.Len())
	static := true
	typeFor := calleeIsReflectTypeFor(ctx, callee)
	for idx := range typeParams.Len() {
		var typ types.Type
		if idx < len(typeArgExprs) {
			typ = ctx.semPkg.source.TypesInfo.TypeOf(typeArgExprs[idx])
		} else if instanceArgs != nil && idx < instanceArgs.Len() {
			typ = instanceArgs.At(idx)
		}
		if typ == nil {
			continue
		}
		if !typeIsHoistable(typ) {
			static = false
		}
		descriptor := o.genericTypeDescriptorExpr(ctx, typ)
		if typeFor {
			descriptor = o.reflectTypeForDescriptorExpr(ctx, typ, descriptor)
		}
		entries = append(entries, typeParams.At(idx).Obj().Name()+": "+descriptor)
	}
	if len(entries) == 0 {
		return "undefined"
	}

	// Type arguments without type parameters are the same at each call, so
	// they are created once.
	if static {
		return o.hoistStatic(ctx, o.genericTypeArgsLiteral(entries))
	}
	return o.genericTypeArgsLiteral(entries)
}

// calleeIsReflectTypeFor reports whether callee is reflect.TypeFor, whose type
// argument reflection describes by its type information alone.
func calleeIsReflectTypeFor(ctx lowerFileContext, callee ast.Expr) bool {
	selector, ok := callee.(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "TypeFor" || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	function := ctx.semPkg.source.TypesInfo.Uses[selector.Sel]
	return function != nil && function.Pkg() != nil && function.Pkg().Path() == "reflect"
}

// reflectTypeForDescriptorExpr returns descriptor, the type descriptor of typ,
// or one whose type information also gives the methods of typ if it is a type of
// an override package, as the conversion of a value of typ to an interface does.
func (o *LoweringOwner) reflectTypeForDescriptorExpr(ctx lowerFileContext, typ types.Type, descriptor string) string {
	info := o.runtimeTypeInfoExpr(typ)
	described := o.overrideTypeInfo(ctx, typ, info)
	if described == info {
		return descriptor
	}
	return "{ type: " + described + ", zero: () => " + o.lowerZeroValueExprFor(ctx, typ) + " }"
}

// instantiatedTypeArgs resolves the full type argument list the type checker
// recorded for a generic instantiation, whether written explicitly, partly
// inferred, or wholly inferred from the call's arguments.
func instantiatedTypeArgs(ctx lowerFileContext, callee ast.Expr) *types.TypeList {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil
	}
	instances := ctx.semPkg.source.TypesInfo.Instances
	if instances == nil {
		return nil
	}
	switch typed := callee.(type) {
	case *ast.Ident:
		if instance, ok := instances[typed]; ok {
			return instance.TypeArgs
		}
	case *ast.SelectorExpr:
		if instance, ok := instances[typed.Sel]; ok {
			return instance.TypeArgs
		}
	}
	return nil
}

func (o *LoweringOwner) genericTypeDescriptorExpr(ctx lowerFileContext, typ types.Type) string {
	return o.genericTypeDescriptorExprWithSeen(ctx, typ, make(map[types.Type]bool))
}

// genericTypeDescriptorExprWithSeen renders the generic type descriptor for
// typ. The method descriptors of a type include the descriptors of the type
// arguments of their receivers, which can refer back to typ, as in
// type App struct{ Base[*Win] } with type Win struct{ Base[*App] }. seen holds
// the types whose method descriptors are being rendered, and a type that is
// already in seen is rendered without methods, so that the generic method
// calls on it use the receiver's own methods.
func (o *LoweringOwner) genericTypeDescriptorExprWithSeen(ctx lowerFileContext, typ types.Type, seen map[types.Type]bool) string {
	if typeParam, ok := types.Unalias(typ).(*types.TypeParam); ok && typeParamInScope(ctx, typeParam) {
		return "__typeArgs?.[" + strconv.Quote(typeParam.Obj().Name()) + "] ?? { type: " +
			o.runtimeTypeInfoExpr(typeParam.Underlying()) + ", zero: () => " + o.lowerZeroValueExprFor(ctx, typ) + " }"
	}
	parts := []string{
		"type: " + o.runtimeTypeInfoExpr(typ),
		"zero: () => " + o.lowerZeroValueExprFor(ctx, typ),
	}
	if methods := o.genericMethodDescriptors(ctx, typ, seen); methods != "" {
		parts = append(parts, "methods: "+methods)
		if signatures := o.genericMethodSignatureDescriptors(ctx, typ); signatures != "" &&
			genericTypeDescriptorNeedsMethodSignatures(typ) {
			parts = append(parts, "methodSignatures: "+signatures)
		}
	}
	return "{ " + strings.Join(parts, ", ") + " }"
}

func genericTypeDescriptorNeedsMethodSignatures(typ types.Type) bool {
	named, _ := genericMethodSetDescriptorTarget(typ)
	if named == nil {
		return false
	}
	return namedStructType(named) == nil && !isInterfaceType(named)
}

func (o *LoweringOwner) genericMethodDescriptors(ctx lowerFileContext, typ types.Type, seen map[types.Type]bool) string {
	named, methodSetType := genericMethodSetDescriptorTarget(typ)
	if named == nil {
		return ""
	}
	return o.genericMethodDescriptorsForType(ctx, named, methodSetType, seen)
}

func (o *LoweringOwner) genericMethodDescriptorsForType(
	ctx lowerFileContext,
	named *types.Named,
	methodSetType types.Type,
	seen map[types.Type]bool,
) string {
	// Stop at a type already being described, as when a receiver's type
	// arguments refer back to it.
	typeKey := types.Unalias(methodSetType)
	if seen[typeKey] {
		return ""
	}
	seen[typeKey] = true
	defer delete(seen, typeKey)

	// Describe each method of the type's method set.
	methodSet := o.methodSet(methodSetType)
	methods := make([]string, 0, methodSet.Len())
	for i := range methodSet.Len() {
		selection := methodSet.At(i)
		method, _ := selection.Obj().(*types.Func)
		if method == nil {
			continue
		}
		// Runtime overrides expose the package's exported methods. As for
		// embedded forwarders, do not manufacture references to private
		// helpers that only exist in the Go implementation.
		if !method.Exported() && method.Pkg() != nil && o.facts.HasPackage(method.Pkg().Path()) {
			continue
		}
		// An unreachable method has no function or class method to call.
		if !isInterfaceType(named) && !ctx.liveQueries.methodLive(ctx.model, named, method.Name()) {
			continue
		}
		// A promoted method is called through the embedding type's
		// forwarder, which takes that type's own type arguments when the
		// embedded type's method needs them (see promotedForwarderTakesTypeArgs),
		// and supplies the embedded type's itself.
		var genericArgs string
		if len(selection.Index()) > 1 {
			outer := receiverNamedType(methodSetType)
			if promotedForwarderTakesTypeArgs(outer, selection.Index()) {
				genericArgs = o.genericTypeArgsExprForNamed(ctx, outer, seen)
			}
		} else {
			genericArgs = o.genericReceiverTypeArgsExprForMethod(ctx, method, methodSetType, seen)
		}
		if namedStructType(named) != nil || isInterfaceType(named) {
			// A struct receiver may arrive as a VarRef when the caller
			// converted the address of a variable to the constraint's
			// pointer type-set element, so unwrap it before the
			// property-keyed call. Instances pass through unchanged.
			receiverExpr := "receiver"
			if namedStructType(named) != nil {
				receiverExpr = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + "(receiver)"
			}
			callArgs := make([]string, 0, 2)
			if genericArgs != "" {
				callArgs = append(callArgs, genericArgs)
			}
			params, rest := o.methodDescriptorParams(method)
			callArgs = append(callArgs, rest...)
			callee := receiverExpr + "." + method.Name()
			if len(selection.Index()) == 1 && o.callsNilReceiver(ctx, named, method) {
				callee = "(" + namedValueExpr(ctx, named) + ".prototype." + method.Name() + " as any).call"
				callArgs = append([]string{o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValueOrNil) + "(receiver)"}, callArgs...)
			}
			methods = append(methods, method.Name()+": (receiver: any"+params+") => "+callee+"("+strings.Join(callArgs, ", ")+")")
			continue
		}
		receiver := "receiver"
		if sig, _ := method.Type().(*types.Signature); sig != nil {
			if recv := sig.Recv(); recv != nil {
				if _, ok := types.Unalias(recv.Type()).Underlying().(*types.Pointer); !ok {
					if _, ok := types.Unalias(methodSetType).Underlying().(*types.Pointer); ok {
						receiver = o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + "(receiver)"
					} else {
						receiver = "(" + o.runtimeOwner.QualifiedHelper(RuntimeHelperIsVarRef) +
							"(receiver) ? receiver.value : receiver)"
					}
				}
			}
		}
		callArgs := []string{receiver}
		if genericArgs != "" {
			callArgs = append(callArgs, genericArgs)
		}
		params, rest := o.methodDescriptorParams(method)
		callArgs = append(callArgs, rest...)
		methods = append(methods, method.Name()+": (receiver: any"+params+") => "+
			"("+o.methodFunctionExpr(ctx, named.Origin(), method, method.Name())+" as any)("+strings.Join(callArgs, ", ")+")")
	}
	if len(methods) == 0 {
		return ""
	}
	return "{" + strings.Join(methods, ", ") + "}"
}

// callsNilReceiver reports whether method, declared by the struct type named,
// has a pointer receiver, which may be nil, and is called through the
// prototype of the generated class of named, as nil has no methods.
func (o *LoweringOwner) callsNilReceiver(ctx lowerFileContext, named *types.Named, method *types.Func) bool {
	signature, _ := method.Type().(*types.Signature)
	return signature != nil && signature.Recv() != nil && isPointerType(signature.Recv().Type()) &&
		o.hasGeneratedStructPrototype(named.Origin()) &&
		o.canSpellNamedType(ctx, named) &&
		!crossPackageUnexportedNamedType(ctx, named)
}

// methodDescriptorParams returns the parameters after the receiver of a
// method table entry for method, and the arguments it passes on. A method
// without parameters takes none, so that calling it spreads no arguments;
// any other method takes the rest of its arguments, dropping generic type
// arguments that a caller may pass first.
func (o *LoweringOwner) methodDescriptorParams(method *types.Func) (string, []string) {
	// A method without parameters ignores any arguments.
	if sig, _ := method.Type().(*types.Signature); sig != nil && sig.Params().Len() == 0 {
		return "", nil
	}

	// Other methods pass on their arguments.
	return ", ...args: any[]", []string{"..." + o.runtimeOwner.QualifiedHelper(RuntimeHelperStripGenericTypeArgs) + "(args)"}
}

func (o *LoweringOwner) genericMethodSignatureDescriptors(ctx lowerFileContext, typ types.Type) string {
	_, methodSetType := genericMethodSetDescriptorTarget(typ)
	if methodSetType == nil {
		return ""
	}

	// The type parameters in scope are given by their type arguments.
	inScope := typeContainsTypeParam(methodSetType)
	methodSet := o.methodSet(methodSetType)
	methods := make([]string, 0, methodSet.Len())
	for i := range methodSet.Len() {
		method := methodSet.At(i)
		fn, _ := method.Obj().(*types.Func)
		switch {
		case fn == nil:
		case inScope:
			methods = append(methods, o.genericInstanceMethodSignature(ctx, fn, false))
		default:
			methods = append(methods, o.runtimeMethodSignature(fn, make(map[types.Type]bool)))
		}
	}
	if len(methods) == 0 {
		return ""
	}
	return "[" + strings.Join(methods, ", ") + "]"
}

// promotedForwarderTakesTypeArgs reports whether the forwarder that the class
// of outer, a struct type, declares for the method promoted along index (the
// index of a method selection) takes outer's type arguments, as
// lowerEmbeddedMethodForwarders declares it: when the type that declares the
// method is generic in outer's type parameters, such as Base[T] embedded in
// Number[T], and not for a plain or fixed instance embedded type, such as a
// struct without type parameters or Inner[int].
func promotedForwarderTakesTypeArgs(outer *types.Named, index []int) bool {
	// Only a generic struct's forwarders can take type arguments.
	if outer == nil || len(index) < 2 {
		return false
	}
	structType, ok := outer.Origin().Underlying().(*types.Struct)
	if !ok || index[0] >= structType.NumFields() {
		return false
	}

	// A field of a named non-struct type has free method functions, which
	// its forwarders call without type arguments.
	typ := structType.Field(index[0]).Type()
	if namedStructType(typ) == nil && pointerToNamedStructType(typ) == nil && !isInterfaceType(typ) {
		return false
	}

	// Follow the embedded fields to the type that declares the method, as
	// instantiated in outer's own type parameters.
	for _, idx := range index[1 : len(index)-1] {
		embedded, ok := derefPointerType(typ).Underlying().(*types.Struct)
		if !ok || idx >= embedded.NumFields() {
			return false
		}
		typ = embedded.Field(idx).Type()
	}
	return len(genericReceiverTypeParams(typ)) != 0 && typeContainsTypeParam(typ)
}

func genericMethodSetDescriptorTarget(typ types.Type) (*types.Named, types.Type) {
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil {
		if pointer := pointerToNamedStructType(typ); pointer != nil {
			return pointer, typ
		}
		return namedNonStructMethodSetType(typ)
	}
	return named, named
}

func namedNonStructMethodSetType(typ types.Type) (*types.Named, types.Type) {
	if named := namedNonStructType(typ); named != nil {
		return named, named
	}
	pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer)
	if !ok {
		return nil, nil
	}
	named := namedNonStructType(pointer.Elem())
	if named == nil {
		return nil, nil
	}
	return named, typ
}

// hasGenericMethods reports whether a generic type declares a method of the
// method set of typ, which can be promoted from an embedded field.
func (o *LoweringOwner) hasGenericMethods(typ types.Type) bool {
	if typ == nil {
		return false
	}

	// The methods of an interface are at hand.
	if iface, ok := types.Unalias(typ).Underlying().(*types.Interface); ok {
		for i := range iface.NumMethods() {
			method := iface.Method(i)
			if isGenericTypeMethod(method) {
				return true
			}
		}
		return false
	}

	// The methods of a pointer to a type, which are kept for each type,
	// include those of the type. Few types have any that are generic.
	if named := receiverNamedType(typ); named != nil && !slices.ContainsFunc(o.pointerMethods(named), isGenericTypeMethod) {
		return false
	}
	methodSet := o.methodSet(typ)
	for i := range methodSet.Len() {
		method := methodSet.At(i)
		if isGenericTypeMethod(method.Obj()) {
			return true
		}
	}
	return false
}

// isGenericTypeMethod reports whether obj is a method of a generic type or of
// an instance of one.
func isGenericTypeMethod(obj types.Object) bool {
	named := methodReceiverNamedType(obj)
	return named != nil && named.Origin().TypeParams().Len() != 0
}

func methodFunctionName(receiver *types.Named, method string) string {
	if receiver == nil || receiver.Obj() == nil {
		return safeIdentifier(method)
	}
	return safeIdentifier(receiver.Obj().Name()) + "_" + safeIdentifier(method)
}

func methodReceiverNamedType(obj types.Object) *types.Named {
	fn, _ := obj.(*types.Func)
	if fn == nil {
		return nil
	}
	signature, _ := fn.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return nil
	}
	return receiverNamedType(signature.Recv().Type())
}

func (o *LoweringOwner) methodFunctionExpr(
	ctx lowerFileContext,
	receiver *types.Named,
	obj types.Object,
	method string,
) string {
	name := methodFunctionName(receiver, method)
	if alias := ctx.localValueAlias(obj); alias != "" {
		return alias + "." + name
	}
	if receiver != nil && receiver.Obj() != nil && receiver.Obj().Pkg() != nil {
		if alias := ctx.importPaths[receiver.Obj().Pkg().Path()]; alias != "" {
			return alias + "." + name
		}
	}
	return name
}

// namedTypeExpr returns the type-position spelling of named, including type
// arguments for instantiated override types.
func (o *LoweringOwner) namedTypeExpr(ctx lowerFileContext, named *types.Named) string {
	baseName := namedTypeName(ctx, named)
	if args := o.overrideTypeArgsExpr(ctx, named); args != "" {
		return baseName + "<" + args + ">"
	}
	return baseName
}

// namedValueExpr returns the value-position spelling of named: the qualified
// class name without type arguments. TypeScript rejects a property access such
// as .prototype after an instantiation expression.
func namedValueExpr(ctx lowerFileContext, named *types.Named) string {
	if named != nil && ctx.localValueAlias(named.Obj()) == "" {
		ctx.recordImportedValue(named.Obj())
	}
	return namedTypeName(ctx, named)
}

// recordImportedValue records that a value of the package declaring obj is
// referenced, so that an import generated for its types is kept at runtime.
func (ctx lowerFileContext) recordImportedValue(obj types.Object) {
	if obj == nil || obj.Pkg() == nil || ctx.runtimeAliases == nil {
		return
	}
	if alias := ctx.importPaths[obj.Pkg().Path()]; alias != "" {
		ctx.runtimeAliases[alias] = true
	}
}

// namedConstructorExpr spells a constructor, retaining override type arguments.
func (o *LoweringOwner) namedConstructorExpr(ctx lowerFileContext, named *types.Named) string {
	baseName := namedValueExpr(ctx, named)
	if args := o.overrideTypeArgsExpr(ctx, named); args != "" {
		return baseName + "<" + args + ">"
	}
	return baseName
}

// localAlias returns the sibling or linkname module alias for obj, or "".
func (ctx lowerFileContext) localAlias(obj types.Object) string {
	if obj == nil {
		return ""
	}
	if alias := ctx.localAliases[obj]; alias != "" {
		return alias
	}
	if ctx.refIndex != nil {
		return ctx.refIndex.objectAlias(obj, ctx.sourcePath)
	}
	return ""
}

// localValueAlias records and returns the sibling module used to emit obj.
func (ctx lowerFileContext) localValueAlias(obj types.Object) string {
	alias := ctx.localAlias(obj)
	if alias != "" && ctx.runtimeAliases != nil {
		ctx.runtimeAliases[alias] = true
	}
	return alias
}

// namedTypeName spells a named type without recording a runtime dependency.
func namedTypeName(ctx lowerFileContext, named *types.Named) string {
	// Require a type object before resolving its name.
	if named == nil || named.Obj() == nil {
		return "unknown"
	}
	if ctx.lowerFileShared != nil {
		if cached, ok := ctx.namedTypeNames[named]; ok {
			return cached
		}
	}

	// Prefer the namespace of the sibling file declaring the type.
	baseName := safeIdentifier(named.Obj().Name())
	result := baseName
	if alias := ctx.localAlias(named.Obj()); alias != "" {
		result = alias + "." + baseName
	} else if named.Obj().Pkg() != nil {
		if alias := ctx.importPaths[named.Obj().Pkg().Path()]; alias != "" {
			result = alias + "." + baseName
		}
	}
	if ctx.lowerFileShared != nil {
		if ctx.namedTypeNames == nil {
			ctx.namedTypeNames = make(map[*types.Named]string)
		}
		ctx.namedTypeNames[named] = result
	}
	return result
}

func (o *LoweringOwner) overrideTypeArgsExpr(ctx lowerFileContext, named *types.Named) string {
	// Only an instance of an override type passes its type arguments.
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return ""
	}
	args := named.TypeArgs()
	if args == nil || args.Len() == 0 {
		return ""
	}
	if !o.facts.HasPackage(named.Obj().Pkg().Path()) {
		return ""
	}
	parts := make([]string, 0, args.Len())
	for typ := range args.Types() {
		parts = append(parts, o.tsTypeFor(ctx, typ))
	}
	return strings.Join(parts, ", ")
}

func (o *LoweringOwner) tsReceiverTypeFor(ctx lowerFileContext, typ types.Type) string {
	if pointer, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		if named := namedNonStructType(pointer.Elem()); named != nil {
			return "$.VarRef<" + o.namedTypeExpr(ctx, named) + "> | null"
		}
	}
	return o.tsTypeFor(ctx, typ)
}

// fileTypePackagePath returns the package path and runtime names of the
// named types declared in file, including local types, when the package
// path differs from the package name. Runtime type names carry only the
// package name, so reflect needs the path registered to report PkgPath.
// Types in package main report "main", as in Go.
func fileTypePackagePath(semPkg *semanticPackage, file *ast.File) (string, []string) {
	// Package main and a package whose path is its name need no registration.
	pkg := semPkg.source.Types
	if pkg == nil || pkg.Name() == "main" || pkg.Path() == pkg.Name() {
		return "", nil
	}

	// The names are the types declared in the file, in source order.
	var names []string
	ast.Inspect(file, func(node ast.Node) bool {
		// Only a declared type of the file is registered.
		spec, ok := node.(*ast.TypeSpec)
		if !ok {
			return true
		}

		// An alias names an existing type, so it has no type of its own to register.
		obj, _ := semPkg.source.TypesInfo.Defs[spec.Name].(*types.TypeName)
		if obj == nil || obj.IsAlias() {
			return true
		}
		if named, ok := obj.Type().(*types.Named); ok {
			names = append(names, runtimeNamedTypeName(named))
		}
		return true
	})
	if len(names) == 0 {
		return "", nil
	}
	return pkg.Path(), names
}

func runtimeNamedTypeName(named *types.Named) string {
	if named == nil || named.Obj() == nil {
		return ""
	}
	if named.Obj().Pkg() == nil {
		return named.Obj().Name()
	}
	return runtimePackageName(named.Obj().Pkg()) + "." + runtimeTypeObjectName(named.Obj())
}

func goRuntimeTypeString(typ types.Type) string {
	typ = types.Unalias(typ)
	switch typed := typ.(type) {
	case *types.Named:
		return runtimeNamedTypeName(typed)
	case *types.Pointer:
		return "*" + goRuntimeTypeString(typed.Elem())
	case *types.Slice:
		return "[]" + goRuntimeTypeString(typed.Elem())
	case *types.Array:
		return "[" + strconv.FormatInt(typed.Len(), 10) + "]" + goRuntimeTypeString(typed.Elem())
	case *types.Map:
		return "map[" + goRuntimeTypeString(typed.Key()) + "]" + goRuntimeTypeString(typed.Elem())
	case *types.Chan:
		switch typed.Dir() {
		case types.RecvOnly:
			return "<-chan " + goRuntimeTypeString(typed.Elem())
		case types.SendOnly:
			return "chan<- " + goRuntimeTypeString(typed.Elem())
		default:
			return "chan " + goRuntimeTypeString(typed.Elem())
		}
	default:
		return types.TypeString(typ, runtimePackageName)
	}
}

// genericInstanceTypeName returns the runtime name of named, an
// instantiated generic type, followed by its type arguments, as reflect
// spells it, such as "main.Pair[int,[]main.Item]". It reports false if a
// type argument has no spelling that the runtime gives it too (see
// typeInfoGoString), so that the name could stand for other instantiations.
func genericInstanceTypeName(named *types.Named) (string, bool) {
	// The type arguments follow the name in brackets.
	args := make([]string, 0, named.TypeArgs().Len())
	for arg := range named.TypeArgs().Types() {
		text, ok := instanceTypeString(arg)
		if !ok {
			return "", false
		}
		args = append(args, text)
	}
	return runtimeNamedTypeName(named) + "[" + strings.Join(args, ",") + "]", true
}

// instanceTypeString returns the runtime spelling of typ, a type argument,
// naming the instantiated generic struct types in it with their type
// arguments, or false if the runtime cannot spell it: an interface,
// unnamed struct, function or channel type, or another generic type.
func instanceTypeString(typ types.Type) (string, bool) {
	// Composite types spell their element types.
	switch typed := types.Unalias(typ).(type) {
	case *types.Basic:
		return basicRuntimeName(typed), typed.Info()&types.IsUntyped == 0
	case *types.Named:
		if typed.TypeArgs().Len() == 0 {
			return runtimeNamedTypeName(typed), true
		}
		if namedStructType(typed) == nil {
			return "", false
		}
		return genericInstanceTypeName(typed)
	case *types.Pointer:
		return prefixInstanceTypeString("*", typed.Elem())
	case *types.Slice:
		return prefixInstanceTypeString("[]", typed.Elem())
	case *types.Array:
		return prefixInstanceTypeString("["+strconv.FormatInt(typed.Len(), 10)+"]", typed.Elem())
	case *types.Map:
		key, ok := instanceTypeString(typed.Key())
		if !ok {
			return "", false
		}
		return prefixInstanceTypeString("map["+key+"]", typed.Elem())
	}
	return "", false
}

// prefixInstanceTypeString returns the runtime spelling of elem after
// prefix, or false if elem has none (see instanceTypeString).
func prefixInstanceTypeString(prefix string, elem types.Type) (string, bool) {
	text, ok := instanceTypeString(elem)
	return prefix + text, ok
}

func basicRuntimeName(basic *types.Basic) string {
	if basic == nil {
		return "unknown"
	}
	switch basic.Kind() {
	case types.Bool:
		return "bool"
	case types.String:
		return "string"
	case types.Int:
		return "int"
	case types.Int8:
		return "int8"
	case types.Int16:
		return "int16"
	case types.Int32:
		return "int32"
	case types.Int64:
		return "int64"
	case types.Uint:
		return "uint"
	case types.Uint8:
		return "uint8"
	case types.Uint16:
		return "uint16"
	case types.Uint32:
		return "uint32"
	case types.Uint64:
		return "uint64"
	case types.Uintptr:
		return "uintptr"
	case types.Float32:
		return "float32"
	case types.Float64:
		return "float64"
	case types.Complex64:
		return "complex64"
	case types.Complex128:
		return "complex128"
	default:
		if basic.Info()&types.IsNumeric != 0 {
			return "int"
		}
		return basic.Name()
	}
}

func loweringUnsupported(kind string, subject string, detail string) Diagnostic {
	return Diagnostic{
		Severity: DiagnosticSeverityError,
		Code:     "goscript/lowering:unsupported",
		Message:  "unsupported " + kind + " in v2 lowering seed",
		Detail:   subject + ": " + detail,
	}
}

// valueReadOnlyArg reports whether expr, the value passed for a value
// receiver or parameter of the given kind, can be passed without a copy. A
// function that changes no storage but its locals can share any value while
// it runs, unless it suspends, when other code could change the value. One
// that may change other storage can share only a value that no other
// reference reaches (see isUnaliasedLocalValue), even across a suspension,
// since only the caller, which waits for it, can change that value.
func valueReadOnlyArg(ctx lowerFileContext, kind valueReadOnlyKind, async bool, expr ast.Expr) bool {
	// A composite literal is a new value that nothing else reaches.
	if _, ok := ast.Unparen(expr).(*ast.CompositeLit); ok && kind != valueNotReadOnly {
		return true
	}

	// Otherwise the kind says which values the function can share.
	switch kind {
	case valueReadOnly:
		return !async || isUnaliasedLocalValue(ctx, expr)
	case valueReadOnlyUnaliased:
		return isUnaliasedLocalValue(ctx, expr)
	}
	return false
}

// isUnaliasedLocalValue reports whether expr is a local struct variable, or
// a struct field of one, that no reference other than the variable reaches:
// its address is never taken, no pointer method is called on it or its
// fields, no function literal refers to it, and it is not a range variable,
// which may share an element of the ranged value.
func isUnaliasedLocalValue(ctx lowerFileContext, expr ast.Expr) bool {
	// Find the variable that expr reads through plain field selections.
	info := ctx.semPkg.source.TypesInfo
	var ident *ast.Ident
	for ident == nil {
		switch typed := ast.Unparen(expr).(type) {
		case *ast.Ident:
			ident = typed
		case *ast.SelectorExpr:
			selection := info.Selections[typed]
			if selection == nil || selection.Kind() != types.FieldVal || selection.Indirect() {
				return false
			}
			expr = typed.X
		default:
			return false
		}
	}

	// The variable is a struct or array local of this file.
	obj, ok := info.Uses[ident].(*types.Var)
	if !ok || obj.Pkg() == nil || obj.Parent() == nil || obj.Parent() == obj.Pkg().Scope() ||
		!isValueCopyType(obj.Type()) || ctx.model.objectNeedsVarRef(obj) || ctx.file == nil {
		return false
	}
	if obj.Pos() < ctx.file.Pos() || obj.Pos() >= ctx.file.End() {
		return false
	}

	// A local that holds a borrowed result shares the value of the argument
	// that the call borrowed it from.
	if arg, ok := borrowedLocalArg(ctx, obj); ok {
		return isUnaliasedLocalValue(ctx, arg)
	}

	// Find the body of the function that declares it, which is not a range
	// variable.
	var body *ast.BlockStmt
	for _, node := range enclosingNodes(ctx.file, obj.Pos(), obj.Pos()) {
		switch typed := node.(type) {
		case *ast.RangeStmt:
			if (typed.Key != nil && typed.Key.Pos() == obj.Pos()) || (typed.Value != nil && typed.Value.Pos() == obj.Pos()) {
				return false
			}
		case *ast.FuncDecl:
			body = typed.Body
		case *ast.FuncLit:
			body = typed.Body
		}
		if body != nil {
			break
		}
	}
	if body == nil {
		return false
	}

	// Look for a reference to the variable that the body creates.
	rootIsObj := func(expr ast.Expr) bool {
		return info.Uses[exprRootIdent(expr)] == obj
	}
	aliased := false
	ast.Inspect(body, func(node ast.Node) bool {
		if aliased {
			return false
		}
		switch typed := node.(type) {
		case *ast.FuncLit:
			ast.Inspect(typed.Body, func(node ast.Node) bool {
				if ident, ok := node.(*ast.Ident); ok && info.Uses[ident] == obj {
					aliased = true
				}
				return !aliased
			})
			return false
		case *ast.UnaryExpr:
			aliased = typed.Op == token.AND && rootIsObj(typed.X)
		case *ast.SliceExpr:
			aliased = rootIsObj(typed.X)
		case *ast.SelectorExpr:
			if selection := info.Selections[typed]; selection != nil && selection.Kind() == types.MethodVal && rootIsObj(typed.X) {
				if signature, ok := selection.Obj().Type().(*types.Signature); ok && signature.Recv() != nil {
					_, aliased = signature.Recv().Type().(*types.Pointer)
				}
			}
		}
		return !aliased
	})
	return !aliased
}

// isTypeParamType reports whether typ is a type parameter, whose values may
// be structs or arrays that the runtime copies.
func isTypeParamType(typ types.Type) bool {
	_, ok := types.Unalias(typ).(*types.TypeParam)
	return ok
}

// isSimpleLoweredOperand reports whether a lowered expression can be
// evaluated twice: identifiers, property reads, non-null assertions and calls
// of pure runtime readers.
func isSimpleLoweredOperand(value string) bool {
	// An await may resolve to something else the second time.
	if value == "" || strings.Contains(value, "await") {
		return false
	}

	// The expression may contain only names, property reads, indexes and assertions.
	hasCall := false
	for i := 0; i < len(value); i++ {
		b := value[i]
		if b == '(' {
			hasCall = true
			continue
		}
		if isSimpleOperandByte(b) {
			continue
		}
		return false
	}
	if !hasCall {
		return true
	}

	// The only calls are of runtime readers without side effects.
	return visitSimpleOperandCalls(value, isPureRuntimeReaderCallee)
}

// hasSimpleOperandCall reports whether value contains any call matched by
// visitSimpleOperandCalls.
func hasSimpleOperandCall(value string) bool {
	if strings.IndexByte(value, '(') < 0 {
		return false
	}
	return !visitSimpleOperandCalls(value, func(string) bool { return false })
}

// visitSimpleOperandCalls calls visit with each callee in value and stops early
// if visit returns false.
func visitSimpleOperandCalls(value string, visit func(callee string) bool) bool {
	for i := 0; i < len(value); {
		if !isSimpleCalleeByte(value[i]) {
			i++
			continue
		}
		start := i
		for i < len(value) && isSimpleCalleeByte(value[i]) {
			i++
		}
		end := i
		if end < len(value) && value[end] == '<' {
			p := end + 1
			lastGT := -1
			for p < len(value) && value[p] != '(' && value[p] != ')' {
				if value[p] == '>' {
					lastGT = p
				}
				p++
			}
			if lastGT >= 0 && lastGT+1 < len(value) && value[lastGT+1] == '(' {
				if !visit(value[start:end]) {
					return false
				}
				i = lastGT + 2
				continue
			}
		} else if end < len(value) && value[end] == '(' {
			if !visit(value[start:end]) {
				return false
			}
			i = end + 1
		}
	}
	return true
}

func isSimpleCalleeByte(b byte) bool {
	return (b >= 'a' && b <= 'z') || (b >= 'A' && b <= 'Z') || (b >= '0' && b <= '9') || b == '_' || b == '$' || b == '.'
}

func isSimpleOperandByte(b byte) bool {
	if isSimpleCalleeByte(b) {
		return true
	}
	switch b {
	case '!', ')', '<', '>', ',', ' ', '|', '[', ']':
		return true
	}
	return false
}

func isPureRuntimeReaderCallee(callee string) bool {
	switch callee {
	case "$.pointerValue", "$.pointerTarget", "$.arrayIndex", "$.plainSliceIndex", "$.typedSliceIndex":
		return true
	}
	return false
}

// isSharedValueType reports whether typ is reflect.Value, a struct type whose
// override values are never modified in place, so that copies of a value
// can share it instead of cloning it, as Go copies share the variable a
// reflect.Value refers to.
func isSharedValueType(typ types.Type) bool {
	named, ok := types.Unalias(typ).(*types.Named)
	if !ok {
		return false
	}
	obj := named.Obj()
	return obj.Pkg() != nil && obj.Pkg().Path() == "reflect" && obj.Name() == "Value"
}

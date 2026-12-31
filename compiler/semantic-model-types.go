package compiler

import (
	"context"
	"go/ast"
	"go/token"
	"go/types"
	"sync"

	"golang.org/x/tools/go/packages"
)

// SemanticModel is the immutable compiler semantic surface consumed by lowering.
type SemanticModel struct {
	// runtimePackageNames are the runtime names of the packages that share
	// their name with another package of the program (see sharedPackageNames).
	runtimePackageNames map[string]string
	// overrideFacts are the override facts of the program, without the
	// overrides it compiles from source (see PackageGraph.SourceOverrides).
	overrideFacts *OverrideFacts

	packages     map[string]*semanticPackage
	addressTaken map[types.Object]bool
	needsVarRef  map[types.Object]bool
	// changedVars holds the package variables whose storage some package
	// may change after initialization (see recordChangedPackageVars).
	changedVars map[types.Object]bool
	// effectFreeFuncs holds the functions whose calls have no effects (see
	// collectEffectFreeFunctions).
	effectFreeFuncs     map[types.Object]bool
	functions           map[*types.Func]*semanticFunction
	functionCallers     map[*types.Func][]*semanticFunction
	functionsByFullName map[string]*semanticFunction
	deferredPackages    map[string]bool
	// functionFullNames and functionAliases memoize lookups that lowering
	// performs concurrently. Both derive their value from the key alone, so a
	// racing store writes the same answer.
	functionFullNames map[*types.Func]string
	functionAliases   map[*types.Func]*semanticFunction
	// methodSets caches go/types.MethodSet lookups shared across semantic
	// analysis and lowering for the lifetime of this model.
	methodSets *methodSetCache
	// lateMemo receives entries added after freeze, when lowering reads the
	// model from many goroutines at once. Before that the maps above are
	// written by one goroutine and need no lock.
	lateMemo                 *modelLateMemo
	frozen                   bool
	types                    map[*types.Named]*semanticType
	values                   map[types.Object]*semanticValue
	generatedImports         map[string]map[string]bool
	generatedImportTypes     map[string]map[types.Type]bool
	interfaceImplementations []semanticInterfaceImplementation
	asyncInterfaceMethods    map[string]bool
	asyncInterfaceMethodObjs map[*types.Func]bool
	// asyncOverrideFunctions holds the override functions that metadata makes
	// async only in a program with an async implementation of a named method.
	asyncOverrideFunctions map[*types.Func]bool
	// funcValueClasses holds the key of each class of calls through function
	// values, by shape (see funcValueShape).
	funcValueClasses map[string]*types.Func
	// asyncValueClasses holds the classes whose calls may suspend.
	asyncValueClasses map[*types.Func]bool
	// valueNodes holds the literal, lazy initializer and override value nodes
	// of the async analysis by key.
	valueNodes map[*types.Func]*semanticFunction
	// asyncWhenTargets holds the functions, methods and interface methods
	// that override metadata makes async only in some programs.
	asyncWhenTargets map[*types.Func]bool
	// syncOverrideInterfaces holds the override interfaces that a whole
	// program closes because metadata declares them sync. Their TypeScript
	// method types may admit a promise.
	syncOverrideInterfaces map[*types.Named]bool
	// funcLitNodes holds the literal nodes by the literal's position.
	funcLitNodes map[token.Pos]*semanticFunction
	// summaries holds the body summaries the build extracted, by package
	// path.
	summaries map[string][]byte
	// staleSummaries lists the packages whose stored body summaries did not
	// apply. A model with stale summaries is incomplete.
	staleSummaries []string
	// mutexNodes holds the node of each mutex with a known critical section,
	// which calls its critical sections.
	mutexNodes map[types.Object]*semanticFunction
	// openMethods holds the interface methods the coloring leaves open: a
	// call of one makes its caller async, but the method stays sync.
	openMethods map[*types.Func]bool
	// asyncDirectives holds the //goscript:async and //goscript:sync
	// directives of the compiled packages.
	asyncDirectives asyncDirectives
	// callSiteFunctions holds the functions and methods that
	// //goscript:callsite marks (see lowering-call-sites.go).
	callSiteFunctions map[*types.Func]bool
	// liveCode holds the reachable functions and methods of a program built
	// with dead code elimination, or nil when every function is kept (see
	// semantic-dead-code.go).
	liveCode *liveCode
	// makesFuncValues reports whether the program is whole and makes
	// function values by reflection, and reflectTwins holds the functions
	// and methods that get a twin for reflect.Value.Call (see
	// semantic-reflect-twins.go).
	makesFuncValues bool
	reflectTwins    map[*types.Func]bool
	// asyncReport holds the async report the build was asked for, or nil.
	asyncReport *AsyncReport
}

// methodSetCache memoizes go/types.NewMethodSet across concurrent semantic and
// lowering workers so identical receiver method sets are built once per compile.
type methodSetCache struct {
	mu     sync.RWMutex
	byType map[types.Type]*types.MethodSet
	byPtr  map[*types.Named]*types.MethodSet
}

func newMethodSetCache() *methodSetCache {
	return &methodSetCache{
		byType: make(map[types.Type]*types.MethodSet, 256),
		byPtr:  make(map[*types.Named]*types.MethodSet, 256),
	}
}

func (c *methodSetCache) get(typ types.Type) *types.MethodSet {
	// Fast-path pointer-to-named lookups through the dedicated pointer table.
	if c == nil {
		return types.NewMethodSet(typ)
	}
	if ptr, ok := typ.(*types.Pointer); ok {
		if named, ok := ptr.Elem().(*types.Named); ok {
			return c.getPointer(named)
		}
	}

	// Check the cache under a read lock before computing under the write lock.
	c.mu.RLock()
	set := c.byType[typ]
	c.mu.RUnlock()
	if set != nil {
		return set
	}

	// Hold the write lock across types.NewMethodSet because go/types mutates named types lazily.
	c.mu.Lock()
	if set = c.byType[typ]; set == nil {
		set = types.NewMethodSet(typ)
		c.byType[typ] = set
	}
	c.mu.Unlock()
	return set
}

func (c *methodSetCache) getPointer(named *types.Named) *types.MethodSet {
	// Check the pointer-to-named cache under a read lock.
	if c == nil {
		return types.NewMethodSet(types.NewPointer(named))
	}
	c.mu.RLock()
	set := c.byPtr[named]
	c.mu.RUnlock()
	if set != nil {
		return set
	}

	// Hold the write lock across types.NewMethodSet because go/types mutates named types lazily.
	c.mu.Lock()
	if set = c.byPtr[named]; set == nil {
		set = types.NewMethodSet(types.NewPointer(named))
		c.byPtr[named] = set
	}
	c.mu.Unlock()
	return set
}

// compute returns types.NewMethodSet(typ) under the cache write lock without
// retaining a transient key, synchronizing lazy go/types named-type resolution.
func (c *methodSetCache) compute(typ types.Type) *types.MethodSet {
	// Guard lazy go/types mutations when a shared cache is active.
	if c == nil {
		return types.NewMethodSet(typ)
	}
	c.mu.Lock()
	set := types.NewMethodSet(typ)
	c.mu.Unlock()
	return set
}

// semanticPackage holds package facts built by one shard and read by lowering.
type semanticPackage struct {
	// pkgPath is the package import path.
	pkgPath string
	// name is the declared package name.
	name string
	// source holds the loaded syntax and type information.
	source *packages.Package
	// declarations records package declarations in source order.
	declarations []semanticDeclaration
	// imports records imports and their source locations.
	imports []semanticImport
	// types holds the package's named types.
	types []*semanticType
	// values holds the package's variables and constants, including locals.
	values []*semanticValue
	// functions holds semantic facts for functions and methods.
	functions []*semanticFunction
	// functionDecls indexes exact function objects, including methods and init declarations.
	// It is populated during declaration collection and immutable during lowering.
	functionDecls map[*types.Func]*ast.FuncDecl
	// deadCode holds what the package's functions and variable initializers
	// reference, which dead code elimination follows. It is set only when the
	// build eliminates dead code.
	deadCode *packageDeadCodeRefs
	// initOrder records package variables in declaration order.
	initOrder []types.Object
	// declFiles caches packageDeclFiles across semantic analysis and lowering.
	declFilesReady bool
	declFiles      map[types.Object]string
	// lazyVars holds the package variables initialized lazily through a
	// getter.
	lazyVars map[types.Object]bool
	// deferredVars holds the lazy package variables that the package
	// initializer does not initialize (see deferPackageTables).
	deferredVars map[types.Object]bool
	// asyncArgumentCalls records the calls whose function arguments can make
	// the callee async.
	asyncArgumentCalls []asyncArgumentCall
	// varRefNames holds the names of the package's values that any package
	// marks as needing a variable reference.
	varRefNames map[string]bool
	// generatedImports records implicit imports by source file.
	generatedImports map[string]map[string]bool
	// typeAssertions records source and target types of explicit assertions.
	typeAssertions []semanticTypeAssertion
	// nilFacts records nil conversions and typed nil interface risks.
	nilFacts []semanticNilFact
	// bodyInterfaces holds the named interfaces the package's function bodies
	// reach, applied from a body summary.
	bodyInterfaces []*types.Named
	// localFacts holds the fact digest lines of the marks on the package's
	// body locals, applied from a body summary.
	localFacts []string
	// assignments holds how the package's variables are assigned. Lowering
	// builds it once, on first use, from the package syntax.
	assignments     *localAssignments
	assignmentsOnce sync.Once
	// readOnlyTables holds the package's read-only tables, which lowering
	// collects once, on first use (see readOnlyTablesFor).
	readOnlyTables     map[types.Object]bool
	readOnlyTablesOnce sync.Once
	// funcLits holds the async analysis node of each function literal, by
	// the literal's position.
	funcLits map[token.Pos]*semanticFunction
	// lazyInits holds the node of each lazily initialized variable's
	// initializer.
	lazyInits map[types.Object]*semanticFunction
	// funcValues holds the function values the package takes.
	funcValues []funcValue
	// assertedFuncShapes holds the shapes of the func types the package
	// asserts from interface values, through which values that reflection
	// made can reach the package's code.
	assertedFuncShapes map[string]bool
	// topValueCalls holds the shapes of the function values called outside
	// function bodies, by package initialization.
	topValueCalls map[string]bool
	// suspendingValueShapes holds the shapes of the function values that
	// override functions, which metadata lists in suspendingValues, hand to
	// the package's code at its calls of them.
	suspendingValueShapes map[string]bool
	// lockSections holds the node of the critical section of each Lock or
	// RLock call of a known mutex, by the call's position.
	lockSections map[token.Pos]*semanticFunction
	// mutexEscapes holds the mutexes the package lets escape the analysis,
	// with where.
	mutexEscapes map[types.Object]token.Pos
}

// localAssignments holds the facts lowering reads about how the variables of
// a package are assigned.
type localAssignments struct {
	// reassigned holds the variables that an assignment, an increment or a
	// range assignment changes after their declaration.
	reassigned map[types.Object]bool
	// values maps each variable declared by := to its initial value.
	values map[types.Object]ast.Expr
}

// releasePackageSources drops the package's syntax, type information and the
// tables lowering built from them, once the package is lowered. Lowering reads
// a package's sources only while lowering it or a package that imports it, and
// lowers every importer first, so nothing reads them afterwards. The package's
// types and facts stay: other packages' types refer to them.
func releasePackageSources(p *semanticPackage) {
	p.source.Syntax, p.source.TypesInfo = nil, nil
	p.functionDecls = nil
	p.assignments = nil
	p.readOnlyTables = nil
}

// packageLiteralKey returns the key of lit's node in p, or nil.
func packageLiteralKey(p *semanticPackage, lit *ast.FuncLit) *types.Func {
	if node := p.funcLits[lit.Pos()]; node != nil {
		return node.function
	}
	return nil
}

type semanticDeclaration struct {
	kind     string
	name     string
	object   types.Object
	position sourcePosition
}

type semanticImport struct {
	path     string
	name     string
	file     string
	position sourcePosition
}

type semanticType struct {
	name  string
	named *types.Named
	// definedFrom retains the named RHS that Underlying strips away.
	definedFrom *types.Named
	isInterface bool
	fields      []semanticField
	position    sourcePosition
}

type semanticField struct {
	name     string
	typ      types.Type
	doc      string
	tag      string
	embedded bool
	pkgPath  string
	index    []int
	offset   int64
	exported bool
}

type semanticValue struct {
	name          string
	object        types.Object
	typ           types.Type
	zeroValueKind string
	position      sourcePosition
	topLevel      bool
}

type semanticFunction struct {
	name            string
	function        *types.Func
	signature       *types.Signature
	receiver        *types.Named
	receiverPointer bool
	position        sourcePosition
	hasBody         bool
	// receiverReadOnly reports whether the function is a method with a value
	// receiver that its body never modifies, so that a call need not copy
	// the receiver (see methodReceiverReadOnly).
	receiverReadOnly valueReadOnlyKind
	// paramsReadOnly reports, for each parameter, whether a call need not
	// copy its struct value (see funcParamsReadOnly). It is nil when no
	// parameter is.
	paramsReadOnly []valueReadOnlyKind
	// resultBorrows holds, for each result, the index of the parameter that
	// a call that asks to borrow its results may get back without a copy,
	// or -1 (see funcResultBorrows). It is nil when no result does.
	resultBorrows []int
	// receiverTransient and paramsTransient report whether the pointer
	// receiver and each pointer parameter are transient, so that a call can
	// pass a new reference to a field (see markTransientPointers).
	// paramsTransient is nil when no parameter is.
	receiverTransient bool
	paramsTransient   []bool
	// transientCandidates holds the pointer receiver and parameters whose
	// uses all may be transient, with the parameters they depend on (see
	// transientCandidates).
	transientCandidates []*transientCandidate
	// callbackCandidates holds the func parameters whose uses all may be
	// callback uses, with the parameters they depend on, and paramsCallback
	// the candidates that are callback parameters by index, or nil when no
	// parameter is (see semantic-reflect-twins.go).
	callbackCandidates []*callbackCandidate
	paramsCallback     []*callbackCandidate
	async              bool
	// asyncCause records why the node's own code suspends, when the fact
	// walk found it.
	asyncCause *asyncCause
	deferred   bool
	// calls holds the origins of the functions the body calls outside
	// function literals other than immediately invoked ones.
	calls map[*types.Func]bool
	// packageVars holds the package variables the body names in the same
	// region as calls.
	packageVars map[*types.Var]bool
	// valueCalls holds the shapes of the function values the body calls in
	// the same region as calls.
	valueCalls map[string]bool
	// locks holds the mutexes the body locks with a critical section the
	// analysis knows (see semantic-mutex.go).
	locks map[types.Object]bool
	// mutex is the mutex a critical section node locks.
	mutex types.Object
}

type semanticInterfaceImplementation struct {
	typ     *types.Named
	iface   *types.Named
	pointer bool
}

type semanticInterfaceImplementationGraphEntry struct {
	typ          *types.Named
	iface        *types.Named
	pointer      bool
	ifaceMethods map[string]*types.Func
	implMethods  map[string]*types.Func
}

type semanticAnonymousInterfaceImplementation struct {
	ifaceMethods map[string]*types.Func
	implMethods  map[string]*types.Func
}

type semanticImplementationMethodSet struct {
	typ      *types.Named
	receiver types.Type
	pointer  bool
	methods  map[string]*types.Func
}

type semanticTypeAssertion struct {
	position sourcePosition
	source   types.Type
	target   types.Type
}

type semanticNilFact struct {
	position sourcePosition
	kind     string
	typ      types.Type
}

type sourcePosition struct {
	file   string
	line   int
	column int
}

// modelLateMemo holds memo entries discovered after the model is frozen, when
// lowering reads it concurrently. Both values are derived from the key alone,
// so a racing store writes the same answer.
//
// A plain map behind a mutex rather than a sync.Map: sync.Map is built for
// read-mostly or disjoint-key access, and storing a string through it boxes the
// value on every write.
type modelLateMemo struct {
	mu        sync.Mutex
	fullNames map[*types.Func]string
	aliases   map[*types.Func]*semanticFunction
}

func newModelLateMemo() *modelLateMemo {
	return &modelLateMemo{
		fullNames: make(map[*types.Func]string),
		aliases:   make(map[*types.Func]*semanticFunction),
	}
}

func (m *modelLateMemo) loadFullName(fn *types.Func) (string, bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	fullName, ok := m.fullNames[fn]
	return fullName, ok
}

func (m *modelLateMemo) storeFullName(fn *types.Func, fullName string) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.fullNames[fn] = fullName
}

func (m *modelLateMemo) loadAlias(fn *types.Func) (*semanticFunction, bool) {
	m.mu.Lock()
	defer m.mu.Unlock()
	semFn, ok := m.aliases[fn]
	return semFn, ok
}

func (m *modelLateMemo) storeAlias(fn *types.Func, semFn *semanticFunction) {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.aliases[fn] = semFn
}

// markAddressTaken marks obj as having its address taken and needing a VarRef.
func (m *SemanticModel) markAddressTaken(obj types.Object) {
	m.addressTaken[obj] = true
	m.needsVarRef[obj] = true
}

// markChangedVar records that package variable obj may be mutated after init.
func (m *SemanticModel) markChangedVar(obj types.Object) {
	m.changedVars[obj] = true
}

// markEffectFreeFunc records that function obj has no observable side effects.
func (m *SemanticModel) markEffectFreeFunc(obj types.Object) {
	m.effectFreeFuncs[obj] = true
}

// isEffectFreeFunc reports whether function obj was proven effect-free.
func (m *SemanticModel) isEffectFreeFunc(obj types.Object) bool {
	return m != nil && m.effectFreeFuncs[obj]
}

// markMakesFuncValues records that the whole program can create func values by reflection.
func (m *SemanticModel) markMakesFuncValues() {
	m.makesFuncValues = true
}

// isDeferredPackage reports whether pkgPath initializes lazily on first call.
func (m *SemanticModel) isDeferredPackage(pkgPath string) bool {
	return m != nil && m.deferredPackages[pkgPath]
}

// computeAsyncWhen computes the conditional async-when mappings for override
// metadata, stores their target set on the model, and returns the map.
func (m *SemanticModel) computeAsyncWhen(
	overrideFacts *OverrideFacts,
	values []funcValue,
) map[string][]*types.Func {
	asyncWhen := asyncWhenMethodFunctions(m, overrideFacts, values)
	m.asyncWhenTargets = asyncWhenTargetSet(asyncWhen)
	return asyncWhen
}

// isAsyncWhenTarget reports whether fn is conditionally async by override metadata.
func (m *SemanticModel) isAsyncWhenTarget(fn *types.Func) bool {
	return m != nil && m.asyncWhenTargets[fn]
}

// recordSummaryResult records a package's extracted summary or marks it stale.
func (m *SemanticModel) recordSummaryResult(pkgPath string, applied bool, summary []byte) {
	if !applied {
		m.staleSummaries = append(m.staleSummaries, pkgPath)
	}
	if summary != nil {
		m.summaries[pkgPath] = summary
	}
}

// hasStaleSummaries reports whether any package summary failed to apply.
func (m *SemanticModel) hasStaleSummaries() bool {
	return m != nil && len(m.staleSummaries) != 0
}

// evictStaleSummaries removes stale packages from summaries, schedules them in
// summarize, and reports whether any stale summaries were found.
func (m *SemanticModel) evictStaleSummaries(summaries map[string][]byte, summarize map[string]bool) bool {
	if len(m.staleSummaries) == 0 {
		return false
	}
	for _, pkgPath := range m.staleSummaries {
		delete(summaries, pkgPath)
		summarize[pkgPath] = true
	}
	return true
}

// setRuntimePackageNames computes and stores disambiguated runtime package names.
func (m *SemanticModel) setRuntimePackageNames(graph *PackageGraph) {
	m.runtimePackageNames = sharedPackageNames(graph)
}

// computeLiveCode populates reachable function information from roots.
func (m *SemanticModel) computeLiveCode(roots deadCodeRoots) {
	m.liveCode = collectLiveCode(m, roots)
}

// collectDirectives populates async and callsite directives from sources.
func (m *SemanticModel) collectDirectives(sources []*packages.Package) (asyncDirectives, []Diagnostic) {
	directives, directiveDiagnostics := collectAsyncDirectives(sources)
	m.asyncDirectives = directives
	callSites, callSiteDiagnostics := collectCallSiteDirectives(sources)
	m.callSiteFunctions = callSites
	return directives, append(directiveDiagnostics, callSiteDiagnostics...)
}

// isCallSiteFunction reports whether fn is marked with //goscript:callsite.
func (m *SemanticModel) isCallSiteFunction(fn *types.Func) bool {
	return m != nil && fn != nil && m.callSiteFunctions[fn]
}

// asyncInterfaceDirectiveMethods returns interface methods marked //goscript:async.
func (m *SemanticModel) asyncInterfaceDirectiveMethods() []*types.Func {
	return m.asyncDirectives.asyncInterfaceMethods()
}

// valueCallDirective returns any async/sync directive governing a function value call.
func (m *SemanticModel) valueCallDirective(pkg *packages.Package, fun ast.Expr) (asyncDirective, types.Object) {
	return m.asyncDirectives.valueCall(pkg, fun)
}

// syncDirectiveObjects returns all objects marked //goscript:sync in source order.
func (m *SemanticModel) syncDirectiveObjects() []types.Object {
	var objs []types.Object
	for obj, directive := range m.asyncDirectives {
		if directive == asyncDirectiveSync {
			objs = append(objs, obj)
		}
	}
	return objs
}

// recordAsyncReport stores the built async report on the model when non-nil.
func (m *SemanticModel) recordAsyncReport(report *AsyncReport) {
	if m == nil || report == nil {
		return
	}
	m.asyncReport = report
}

// forEachCaller visits every function that calls key.
func (m *SemanticModel) forEachCaller(key *types.Func, fn func(*semanticFunction)) {
	for _, caller := range m.functionCallers[key] {
		fn(caller)
	}
}

// forEachCallerKey visits every called function key tracked by the model.
func (m *SemanticModel) forEachCallerKey(fn func(*types.Func)) {
	for called := range m.functionCallers {
		fn(called)
	}
}

// forEachValueNode visits every function-value node tracked by the model.
func (m *SemanticModel) forEachValueNode(fn func(*types.Func, *semanticFunction)) {
	for key, node := range m.valueNodes {
		fn(key, node)
	}
}

// forEachFuncValueClass visits every interned function-value class key.
func (m *SemanticModel) forEachFuncValueClass(fn func(string, *types.Func)) {
	for shape, class := range m.funcValueClasses {
		fn(shape, class)
	}
}

// asyncReportRelativeTo returns the model's async report with paths relative to dir.
func (m *SemanticModel) asyncReportRelativeTo(dir string) *AsyncReport {
	if m == nil {
		return nil
	}
	return m.asyncReport.relativeTo(dir)
}

// isAsyncValueClass reports whether class is colored async.
func (m *SemanticModel) isAsyncValueClass(class *types.Func) bool {
	return m != nil && m.asyncValueClasses[class]
}

// markAsyncValueClass marks class async and reports whether it was newly marked.
func (m *SemanticModel) markAsyncValueClass(class *types.Func) bool {
	if class == nil || m.asyncValueClasses[class] {
		return false
	}
	m.asyncValueClasses[class] = true
	return true
}

// recordSyncOverrideInterfaces records override interfaces closed as sync in a whole program.
func (m *SemanticModel) recordSyncOverrideInterfaces(closed map[*types.Named]bool, isOverridePkg func(string) bool) {
	m.syncOverrideInterfaces = make(map[*types.Named]bool)
	for named := range closed {
		if isOverridePkg(named.Obj().Pkg().Path()) {
			m.syncOverrideInterfaces[named] = true
		}
	}
}

// computeOpenMethods records the open interface methods for async coloring and returns both slice and set.
func (m *SemanticModel) computeOpenMethods(
	interfaceGraph []semanticInterfaceImplementationGraphEntry,
	anonymousInterfaceGraph []semanticAnonymousInterfaceImplementation,
	closed map[*types.Named]bool,
	conditional map[*types.Func]bool,
	values []funcValue,
) ([]*types.Func, map[*types.Func]bool) {
	openMethods := openInterfaceMethods(m, interfaceGraph, anonymousInterfaceGraph, closed, conditional, values)
	openMethodSet := make(map[*types.Func]bool, len(openMethods))
	for _, method := range openMethods {
		openMethodSet[method] = true
	}
	m.openMethods = openMethodSet
	return openMethods, openMethodSet
}

// registerFunction stores semFn in the model's function indexes and package list.
func (m *SemanticModel) registerFunction(semPkg *semanticPackage, fn *types.Func, semFn *semanticFunction) {
	m.functions[fn] = semFn
	if origin := fn.Origin(); origin != nil {
		m.functions[origin] = semFn
	}
	if fullName := m.functionFullName(fn); fullName != "" {
		m.functionsByFullName[fullName] = semFn
	}
	semPkg.functions = append(semPkg.functions, semFn)
}

// resetInterfaceImplementations prepares the model's interface implementation slice.
func (m *SemanticModel) resetInterfaceImplementations(capacity int) {
	m.interfaceImplementations = make([]semanticInterfaceImplementation, 0, capacity)
}

// appendInterfaceImplementation appends one resolved interface implementation.
func (m *SemanticModel) appendInterfaceImplementation(impl semanticInterfaceImplementation) {
	m.interfaceImplementations = append(m.interfaceImplementations, impl)
}

// mutexNode returns the async analysis node for mutex, or nil.
func (m *SemanticModel) mutexNode(mutex types.Object) *semanticFunction {
	return m.mutexNodes[mutex]
}

// addValueNode registers a synthetic function-value or override node on the model.
func (m *SemanticModel) addValueNode(node *semanticFunction) {
	m.valueNodes[node.function] = node
}

// semanticType returns the recorded semanticType for named, or nil.
func (m *SemanticModel) semanticType(named *types.Named) *semanticType {
	if m == nil || named == nil {
		return nil
	}
	return m.types[named]
}

// semanticTypeOrOrigin returns the semanticType for named or its generic origin.
func (m *SemanticModel) semanticTypeOrOrigin(named *types.Named) *semanticType {
	if m == nil || named == nil {
		return nil
	}
	if semType := m.types[named]; semType != nil {
		return semType
	}
	origin := named.Origin()
	if origin == named {
		return nil
	}
	return m.types[origin]
}

// registerType records or updates a named type on the model and package.
func (m *SemanticModel) registerType(
	semPkg *semanticPackage,
	named *types.Named,
	name string,
	typeExpr ast.Expr,
	sizes types.Sizes,
	position sourcePosition,
) (*semanticType, bool) {
	if existing := m.types[named]; existing != nil {
		if typeExpr != nil && len(existing.fields) == 0 {
			existing.fields = semanticFields(named, typeExpr, sizes)
		}
		return existing, false
	}
	_, isInterface := named.Underlying().(*types.Interface)
	semType := &semanticType{
		name:        name,
		named:       named,
		isInterface: isInterface,
		fields:      semanticFields(named, typeExpr, sizes),
		position:    position,
	}
	m.types[named] = semType
	semPkg.types = append(semPkg.types, semType)
	return semType, true
}

// registerValue records or updates a value object on the model and package.
func (m *SemanticModel) registerValue(
	semPkg *semanticPackage,
	obj types.Object,
	position sourcePosition,
	topLevel bool,
) *semanticValue {
	if existing := m.values[obj]; existing != nil {
		if topLevel {
			existing.topLevel = true
		}
		return existing
	}
	value := &semanticValue{
		name:          obj.Name(),
		object:        obj,
		typ:           obj.Type(),
		zeroValueKind: zeroValueKind(obj.Type()),
		position:      position,
		topLevel:      topLevel,
	}
	m.values[obj] = value
	semPkg.values = append(semPkg.values, value)
	return value
}

// concreteNamedTypes returns the origin of every non-interface named type in m.
func (m *SemanticModel) concreteNamedTypes(ctx context.Context) ([]*types.Named, error) {
	concretes := make([]*types.Named, 0, len(m.types))
	for named, semType := range m.types {
		if err := ctx.Err(); err != nil {
			return nil, err
		}
		if !semType.isInterface {
			concretes = append(concretes, namedOriginOrSelf(named))
		}
	}
	return concretes, nil
}

// forEachNamedType visits every named type recorded on the model.
func (m *SemanticModel) forEachNamedType(fn func(*semanticType)) {
	for _, semType := range m.types {
		fn(semType)
	}
}

// forEachValue visits every value recorded on the model.
func (m *SemanticModel) forEachValue(fn func(*semanticValue)) {
	for _, semValue := range m.values {
		fn(semValue)
	}
}

// objectNeedsVarRef reports whether obj requires VarRef boxing.
func (m *SemanticModel) objectNeedsVarRef(obj types.Object) bool {
	return m != nil && obj != nil && m.needsVarRef[obj]
}

// markNeedsVarRef marks obj as requiring VarRef boxing.
func (m *SemanticModel) markNeedsVarRef(obj types.Object) {
	m.needsVarRef[obj] = true
}

// dropOverrideVarRefs clears VarRef marks on package-level variables exported by override packages.
func (m *SemanticModel) dropOverrideVarRefs(overrideFacts *OverrideFacts) {
	for obj := range m.needsVarRef {
		if pkg := obj.Pkg(); pkg != nil && overrideFacts.HasPackage(pkg.Path()) && obj.Parent() == pkg.Scope() {
			delete(m.needsVarRef, obj)
		}
	}
}

// summarizeBodyMarks extracts summary marks for addressTaken, needsVarRef,
// changedVars, effectFreeFuncs, localFacts, and varRefNames from a package shard.
func (m *SemanticModel) summarizeBodyMarks(
	k *summaryKeys,
	region *bodyRegion,
	semPkg *semanticPackage,
	localFacts []string,
) (addressTaken, needsVarRef, changedVars, effectFreeFuncs, outLocalFacts, varRefNames []string, ok bool) {
	addressTaken, localFacts, ok = summarizeMarks(k, region, semPkg, m.addressTaken, "address-taken", localFacts)
	if !ok {
		return nil, nil, nil, nil, nil, nil, false
	}
	needsVarRef, localFacts, ok = summarizeMarks(k, region, semPkg, m.needsVarRef, "var-ref", localFacts)
	if !ok {
		return nil, nil, nil, nil, nil, nil, false
	}
	changedVars, ok = keys(k, m.changedVars)
	if !ok {
		return nil, nil, nil, nil, nil, nil, false
	}
	effectFreeFuncs, ok = keys(k, m.effectFreeFuncs)
	if !ok {
		return nil, nil, nil, nil, nil, nil, false
	}
	for _, value := range semPkg.values {
		if region.locals[value.object] && m.needsVarRef[value.object] {
			varRefNames = append(varRefNames, value.name)
		}
	}
	return addressTaken, needsVarRef, changedVars, effectFreeFuncs, localFacts, varRefNames, true
}

// applyBodyMarks restores summarized object marks onto a package shard.
func (m *SemanticModel) applyBodyMarks(
	resolve func(string) types.Object,
	addressTaken, needsVarRef, changedVars, effectFreeFuncs []string,
) bool {
	for _, marks := range [...]struct {
		keys []string
		set  map[types.Object]bool
	}{
		{addressTaken, m.addressTaken},
		{needsVarRef, m.needsVarRef},
		{changedVars, m.changedVars},
		{effectFreeFuncs, m.effectFreeFuncs},
	} {
		for _, key := range marks.keys {
			obj := resolve(key)
			if obj == nil {
				return false
			}
			marks.set[obj] = true
		}
	}
	return true
}

// semanticFunction returns the recorded semanticFunction for fn, or nil.
func (m *SemanticModel) semanticFunction(fn *types.Func) *semanticFunction {
	if m == nil || fn == nil {
		return nil
	}
	return m.functions[fn]
}

// hasCompiledFunction reports whether fn has a compiled semanticFunction entry.
func (m *SemanticModel) hasCompiledFunction(fn *types.Func) bool {
	return m != nil && fn != nil && m.functions[fn] != nil
}

// isCompiledFunction reports whether semFn is the model's canonical entry for its function.
func (m *SemanticModel) isCompiledFunction(semFn *semanticFunction) bool {
	return m != nil && semFn != nil && m.functions[semFn.function] == semFn
}

// aliasExistingFunction maps fn (and its origin if unset) to an existing semanticFunction.
func (m *SemanticModel) aliasExistingFunction(fn *types.Func, existing *semanticFunction) {
	m.functions[fn] = existing
	if origin := fn.Origin(); origin != nil && m.functions[origin] == nil {
		m.functions[origin] = existing
	}
}

// forEachFunction visits every function entry recorded on the model.
func (m *SemanticModel) forEachFunction(fn func(*types.Func, *semanticFunction)) {
	for f, semFn := range m.functions {
		fn(f, semFn)
	}
}

// packageByPath returns the semanticPackage for pkgPath, or nil.
func (m *SemanticModel) packageByPath(pkgPath string) *semanticPackage {
	if m == nil {
		return nil
	}
	return m.packages[pkgPath]
}

// registerPackage stores semPkg under pkgPath on the model.
func (m *SemanticModel) registerPackage(pkgPath string, semPkg *semanticPackage) {
	m.packages[pkgPath] = semPkg
}

// forEachPackage visits every semanticPackage recorded on the model.
func (m *SemanticModel) forEachPackage(fn func(*semanticPackage)) {
	for _, semPkg := range m.packages {
		fn(semPkg)
	}
}

// allPackages returns a slice of all semanticPackages recorded on the model.
func (m *SemanticModel) allPackages() []*semanticPackage {
	pkgs := make([]*semanticPackage, 0, len(m.packages))
	for _, semPkg := range m.packages {
		pkgs = append(pkgs, semPkg)
	}
	return pkgs
}

// cachedDeclFiles computes packageDeclFiles at most once per semanticPackage.
func (p *semanticPackage) cachedDeclFiles() map[types.Object]string {
	if p == nil {
		return nil
	}
	if !p.declFilesReady {
		p.declFiles = packageDeclFiles(p)
		p.declFilesReady = true
	}
	return p.declFiles
}

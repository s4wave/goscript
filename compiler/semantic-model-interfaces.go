package compiler

import (
	"cmp"
	"context"
	"go/ast"
	"go/token"
	"go/types"
	"maps"
	"runtime"
	"slices"
	"sync"
	"sync/atomic"

	"golang.org/x/tools/go/packages"
)

// resolveInterfaceImplementationGraph pairs every named interface with the
// method sets that implement it. Each interface resolves independently, so they
// resolve concurrently and join in sorted interface order.
func (o *SemanticModelOwner) resolveInterfaceImplementationGraph(
	ctx context.Context,
	model *SemanticModel,
	methodSets []semanticImplementationMethodSet,
) ([]semanticInterfaceImplementationGraphEntry, []Diagnostic) {
	interfaces := collectInterfaceCandidates(model)
	sortNamedTypes(interfaces)

	methodSetIndexByName := indexImplementationMethodSets(methodSets)
	entries := make([][]semanticInterfaceImplementationGraphEntry, len(interfaces))
	forEachParallel(len(interfaces), func(idx int) {
		if ctx.Err() != nil {
			return
		}
		ifaceNamed := interfaces[idx]
		iface, _ := ifaceNamed.Underlying().(*types.Interface)
		ifaceMethods := interfaceMethodMap(iface)
		if len(ifaceMethods) == 0 {
			return
		}
		for _, methodSetIdx := range implementationMethodSetCandidates(methodSetIndexByName, ifaceMethods) {
			if implementation, ok := o.interfaceImplementationGraphEntry(methodSets[methodSetIdx], ifaceNamed, ifaceMethods); ok {
				entries[idx] = append(entries[idx], implementation)
			}
		}
	})
	if err := ctx.Err(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	return slices.Concat(entries...), nil
}

// resolveAnonymousInterfaceImplementationGraph pairs the targets of type
// assertions from package-sealed interfaces with the method sets that can
// satisfy both sides. Each package's assertions resolve concurrently.
func (o *SemanticModelOwner) resolveAnonymousInterfaceImplementationGraph(
	ctx context.Context,
	model *SemanticModel,
	methodSets []semanticImplementationMethodSet,
) ([]semanticAnonymousInterfaceImplementation, []Diagnostic) {
	methodSetIndexByName := indexImplementationMethodSets(methodSets)
	semPkgs := slices.Collect(maps.Values(model.packages))
	entries := make([][]semanticAnonymousInterfaceImplementation, len(semPkgs))
	forEachParallel(len(semPkgs), func(idx int) {
		for _, assertion := range semPkgs[idx].typeAssertions {
			if ctx.Err() != nil {
				return
			}
			entries[idx] = append(entries[idx], anonymousInterfaceImplementations(assertion, methodSets, methodSetIndexByName)...)
		}
	})
	if err := ctx.Err(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	return slices.Concat(entries...), nil
}

func anonymousInterfaceImplementations(
	assertion semanticTypeAssertion,
	methodSets []semanticImplementationMethodSet,
	methodSetIndexByName map[string][]int,
) []semanticAnonymousInterfaceImplementation {
	if assertion.source == nil || assertion.target == nil {
		return nil
	}
	sourceIface, _ := types.Unalias(assertion.source).Underlying().(*types.Interface)
	iface, _ := types.Unalias(assertion.target).Underlying().(*types.Interface)
	if sourceIface == nil || iface == nil || !interfaceIsPackageSealed(sourceIface) {
		return nil
	}
	iface.Complete()
	ifaceMethods := interfaceMethodMap(iface)
	if len(ifaceMethods) == 0 {
		return nil
	}
	var implementations []semanticAnonymousInterfaceImplementation
	for _, methodSetIdx := range implementationMethodSetCandidates(methodSetIndexByName, ifaceMethods) {
		methodSet := methodSets[methodSetIdx]
		receiver := methodSet.receiver
		if (methodSet.typ.TypeArgs() == nil || methodSet.typ.TypeArgs().Len() == 0) &&
			methodSet.typ.TypeParams() != nil && methodSet.typ.TypeParams().Len() != 0 {
			args := typeParamTypes(methodSet.typ.TypeParams())
			if instantiated, err := types.Instantiate(nil, methodSet.typ, args, false); err == nil {
				receiver = instantiated
				if methodSet.pointer {
					receiver = types.NewPointer(instantiated)
				}
			}
		}
		if !types.Implements(receiver, sourceIface) || !types.Implements(receiver, iface) {
			continue
		}
		implementations = append(implementations, semanticAnonymousInterfaceImplementation{
			ifaceMethods: ifaceMethods,
			implMethods:  methodSet.methods,
		})
	}
	return implementations
}

// resolveImplementationMethodSets returns the method sets of the model's
// concrete types and of the override types with an async method. An override
// package has no semantic functions, so its types join the implementation
// graph only to color the interface methods they implement.
func (o *SemanticModelOwner) resolveImplementationMethodSets(
	ctx context.Context,
	model *SemanticModel,
	overrideFacts *OverrideFacts,
	overridePkgs []*types.Package,
) ([]semanticImplementationMethodSet, []Diagnostic) {
	concretes, err := model.concreteNamedTypes(ctx)
	if err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	for _, pkg := range overridePkgs {
		for _, name := range pkg.Scope().Names() {
			typeName, _ := pkg.Scope().Lookup(name).(*types.TypeName)
			if typeName == nil {
				continue
			}
			named, _ := typeName.Type().(*types.Named)
			if named != nil && !types.IsInterface(named) && overrideTypeHasAsyncMethod(overrideFacts, named) {
				concretes = append(concretes, named)
			}
		}
	}
	sortNamedTypes(concretes)
	return implementationMethodSets(concretes, model.methodSets), nil
}

// overrideTypeHasAsyncMethod reports whether override metadata marks a method
// of named async.
func overrideTypeHasAsyncMethod(overrideFacts *OverrideFacts, named *types.Named) bool {
	for method := range named.Methods() {
		if overrideMethodAsync(overrideFacts, method) {
			return true
		}
	}
	return false
}

// overrideMethodAsync reports whether override metadata marks method async.
func overrideMethodAsync(overrideFacts *OverrideFacts, method *types.Func) bool {
	signature, _ := method.Type().(*types.Signature)
	if method.Pkg() == nil || signature == nil || signature.Recv() == nil {
		return false
	}
	receiver := receiverNamedType(signature.Recv().Type())
	if receiver == nil {
		return false
	}
	return overrideFacts.IsMethodAsync(method.Pkg().Path(), receiver.Obj().Name()+"."+method.Name())
}

// interfaceCandidates collects the named interfaces reachable from a
// model's types, signatures, values and type facts.
type interfaceCandidates struct {
	seen       map[string]bool
	seenTypes  map[types.Type]bool
	interfaces []*types.Named
}

func collectInterfaceCandidates(model *SemanticModel) []*types.Named {
	candidates := &interfaceCandidates{
		seen:      make(map[string]bool),
		seenTypes: make(map[types.Type]bool),
	}
	candidates.collectModel(model)
	return candidates.interfaces
}

// add records named's origin when it is a package-level interface.
func (c *interfaceCandidates) add(named *types.Named) {
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return
	}
	named = namedOriginOrSelf(named)
	if _, ok := types.Unalias(named.Underlying()).(*types.Interface); !ok {
		return
	}
	key := named.Obj().Pkg().Path() + "." + named.Obj().Name()
	if c.seen[key] {
		return
	}
	c.seen[key] = true
	c.interfaces = append(c.interfaces, named)
}

// collect records the named interfaces typ reaches.
func (c *interfaceCandidates) collect(typ types.Type) {
	for {
		if typ == nil {
			return
		}
		typ = types.Unalias(typ)
		switch typed := typ.(type) {
		case *types.Basic:
			return
		case *types.Pointer:
			typ = typed.Elem()
			continue
		case *types.Slice:
			typ = typed.Elem()
			continue
		case *types.Array:
			typ = typed.Elem()
			continue
		case *types.Chan:
			typ = typed.Elem()
			continue
		}
		break
	}
	if c.seenTypes[typ] {
		return
	}
	c.seenTypes[typ] = true
	switch typed := typ.(type) {
	case *types.Named:
		c.add(typed)
		c.collect(typed.Underlying())
	case *types.Map:
		c.collect(typed.Key())
		c.collect(typed.Elem())
	case *types.Struct:
		for i := range typed.NumFields() {
			c.collect(typed.Field(i).Type())
		}
	case *types.Interface:
		typed.Complete()
		for i := range typed.NumMethods() {
			c.collect(typed.Method(i).Type())
		}
	case *types.Signature:
		if typed.Recv() != nil {
			c.collect(typed.Recv().Type())
		}
		c.collectTuple(typed.Params())
		c.collectTuple(typed.Results())
	}
}

func (c *interfaceCandidates) collectTuple(tuple *types.Tuple) {
	if tuple == nil {
		return
	}
	for v := range tuple.Variables() {
		c.collect(v.Type())
	}
}

// collectModel records the interfaces model reaches, including those a
// package's body summary names.
func (c *interfaceCandidates) collectModel(model *SemanticModel) {
	model.forEachNamedType(func(semType *semanticType) {
		c.collect(semType.named)
		for _, field := range semType.fields {
			c.collect(field.typ)
		}
	})
	model.forEachFunction(func(_ *types.Func, semFn *semanticFunction) {
		c.collect(semFn.signature)
	})
	model.forEachValue(func(semValue *semanticValue) {
		c.collect(semValue.typ)
	})
	model.forEachPackage(func(semPkg *semanticPackage) {
		for _, assertion := range semPkg.typeAssertions {
			c.collect(assertion.source)
			c.collect(assertion.target)
		}
		for _, fact := range semPkg.nilFacts {
			c.collect(fact.typ)
		}
		for _, named := range semPkg.bodyInterfaces {
			c.add(named)
		}
	})
}

// openInterfaceMethods returns the interface methods called or taken as
// values that the implementation graph does not color: methods of an
// interface that is neither package-sealed nor in closed, the interfaces a
// whole program closes over its graph, unless they are in conditional, the
// methods whose override implementations suspend only as metadata says. An
// implementation outside the graph may suspend, so each is an async root for
// its callers.
func openInterfaceMethods(
	model *SemanticModel,
	interfaceGraph []semanticInterfaceImplementationGraphEntry,
	anonymousInterfaceGraph []semanticAnonymousInterfaceImplementation,
	closed map[*types.Named]bool,
	conditional map[*types.Func]bool,
	values []funcValue,
) []*types.Func {
	// The graph colors the methods a known interface declares, and metadata
	// the conditional ones. A closed interface's methods are known even
	// when the graph holds none of its implementations.
	known := maps.Clone(conditional)
	if known == nil {
		known = make(map[*types.Func]bool)
	}
	for _, graphEntry := range interfaceGraph {
		ifaceOrigin := namedOriginOrSelf(graphEntry.iface)
		if !interfaceKnown(ifaceOrigin, closed) {
			continue
		}
		for _, method := range graphEntry.ifaceMethods {
			signature, _ := method.Type().(*types.Signature)
			if signature == nil || signature.Recv() == nil {
				continue
			}
			receiver := receiverNamedType(signature.Recv().Type())
			if receiver == nil || namedOriginOrSelf(receiver) != ifaceOrigin {
				continue
			}
			known[functionOriginOrSelf(method)] = true
		}
	}
	for named := range closed {
		if iface, _ := named.Underlying().(*types.Interface); iface != nil {
			for method := range iface.ExplicitMethods() {
				known[method] = true
			}
		}
	}

	// It colors the methods of anonymous assertion targets.
	for _, graphEntry := range anonymousInterfaceGraph {
		for _, method := range graphEntry.ifaceMethods {
			signature, _ := method.Type().(*types.Signature)
			if signature != nil && signature.Recv() != nil &&
				receiverNamedType(signature.Recv().Type()) != nil {
				continue
			}
			known[functionOriginOrSelf(method)] = true
		}
	}

	// Any other interface method called or taken as a value is open.
	candidates := slices.Collect(maps.Keys(model.functionCallers))
	for _, value := range values {
		candidates = append(candidates, value.key)
	}
	var open []*types.Func
	seen := make(map[*types.Func]bool)
	for _, method := range candidates {
		method = functionOriginOrSelf(method)
		if method == nil || known[method] || seen[method] {
			continue
		}
		seen[method] = true
		signature, _ := method.Type().(*types.Signature)
		if signature != nil && signature.Recv() != nil && isInterfaceType(signature.Recv().Type()) {
			open = append(open, method)
		}
	}
	return open
}

// buildInterfaceAsyncEdges records the implementation graph on the model and
// returns the distinct edges from each implementation to the interface methods
// whose async coloring is still undecided. An async override method has no
// semantic function; its edges leave a node of its own that is always async.
func (o *SemanticModelOwner) buildInterfaceAsyncEdges(
	ctx context.Context,
	model *SemanticModel,
	overrideFacts *OverrideFacts,
	interfaceGraph []semanticInterfaceImplementationGraphEntry,
) (interfaceAsyncEdges, []Diagnostic) {
	model.resetInterfaceImplementations(len(interfaceGraph))
	edges := make(interfaceAsyncEdges)
	overrideNodes := make(map[*types.Func]*semanticFunction)
	for _, graphEntry := range interfaceGraph {
		if err := ctx.Err(); err != nil {
			return nil, []Diagnostic{contextCanceledDiagnostic(err)}
		}
		for methodName, ifaceMethod := range graphEntry.ifaceMethods {
			implMethod := graphEntry.implMethods[methodName]
			// A pair with no semantic implementation can never fire, so it is
			// dropped here rather than resolved again on every pass.
			if implFn := model.semanticFunctionFor(implMethod); implFn != nil {
				edges.add(implFn, ifaceMethod)
			} else if overrideMethodAsync(overrideFacts, implMethod) {
				edges.add(asyncOverrideMethodNode(overrideNodes, implMethod), ifaceMethod)
			}
		}
		model.appendInterfaceImplementation(semanticInterfaceImplementation{
			typ:     graphEntry.typ,
			iface:   graphEntry.iface,
			pointer: graphEntry.pointer,
		})
	}
	return edges, nil
}

// asyncOverrideMethodNode returns the node of an override method that
// metadata marks async, which is always async, adding it to nodes when new.
func asyncOverrideMethodNode(nodes map[*types.Func]*semanticFunction, method *types.Func) *semanticFunction {
	if node := nodes[method]; node != nil {
		return node
	}
	node := &semanticFunction{name: method.Name(), function: method, async: true}
	nodes[method] = node
	return node
}

// syncOverrideInterfaceMethod reports whether fn is a method of an override
// interface that the program closes because metadata declares it sync.
func (m *SemanticModel) syncOverrideInterfaceMethod(fn *types.Func) bool {
	if m == nil || fn == nil || !isInterfaceMethod(fn) {
		return false
	}
	receiver := receiverNamedType(fn.Type().(*types.Signature).Recv().Type())
	return receiver != nil && m.syncOverrideInterfaces[namedOriginOrSelf(receiver)]
}

// syncDirective reports whether //goscript:sync marks fn: a declared
// function or method, or an interface method or its interface type.
func (m *SemanticModel) syncDirective(fn *types.Func) bool {
	if m == nil || fn == nil || len(m.asyncDirectives) == 0 {
		return false
	}
	if isInterfaceMethod(fn) {
		return m.asyncDirectives.interfaceMethod(fn) == asyncDirectiveSync
	}
	return m.asyncDirectives.function(fn) == asyncDirectiveSync
}

// syncFunctions returns the functions and methods with a body that
// //goscript:sync marks, in source order.
func (m *SemanticModel) syncFunctions() []*semanticFunction {
	var list []*semanticFunction
	for obj, directive := range m.asyncDirectives {
		fn, ok := obj.(*types.Func)
		if !ok || directive != asyncDirectiveSync || isInterfaceMethod(fn) {
			continue
		}
		if semFn := m.functions[fn]; semFn != nil && semFn.hasBody {
			list = append(list, semFn)
		}
	}
	slices.SortFunc(list, func(a, b *semanticFunction) int { return compareFuncPos(a.function, b.function) })
	return list
}

func (m *SemanticModel) functionAsync(fn *types.Func) bool {
	semFn := m.semanticFunctionFor(fn)
	if semFn != nil && semFn.async {
		return true
	}
	if m != nil && (m.asyncOverrideFunctions[functionOriginOrSelf(fn)] || m.asyncValueClasses[fn]) {
		return true
	}
	return m.interfaceMethodAsync(fn)
}

// markOverrideFunctionAsync marks the override function fn async and reports
// whether it was synchronous.
func (m *SemanticModel) markOverrideFunctionAsync(fn *types.Func) bool {
	if m == nil || fn == nil || m.asyncOverrideFunctions[fn] {
		return false
	}
	m.asyncOverrideFunctions[fn] = true
	return true
}

// markInterfaceMethodAsync marks fn async and reports whether it was
// synchronous.
func (m *SemanticModel) markInterfaceMethodAsync(fn *types.Func) bool {
	if m == nil || fn == nil || m.asyncInterfaceMethodObjs[fn] {
		return false
	}
	m.asyncInterfaceMethodObjs[fn] = true
	if interfaceMethodHasNamedReceiver(fn) {
		key := m.functionFullName(fn)
		if key != "" {
			m.asyncInterfaceMethods[key] = true
		}
	}
	return true
}

func (m *SemanticModel) interfaceMethodAsync(fn *types.Func) bool {
	if m == nil || fn == nil {
		return false
	}
	if m.asyncInterfaceMethodObjs[fn] {
		return true
	}
	if !interfaceMethodHasNamedReceiver(fn) {
		return false
	}
	key := m.functionFullName(fn)
	return key != "" && m.asyncInterfaceMethods[key]
}

func interfaceMethodHasNamedReceiver(fn *types.Func) bool {
	if fn == nil {
		return false
	}
	signature, _ := fn.Type().(*types.Signature)
	return signature != nil && signature.Recv() != nil &&
		receiverNamedType(signature.Recv().Type()) != nil
}

func contextCanceledDiagnostic(err error) Diagnostic {
	return Diagnostic{
		Severity: DiagnosticSeverityError,
		Code:     "goscript/context:canceled",
		Message:  err.Error(),
	}
}

func (o *SemanticModelOwner) interfaceImplementationGraphEntry(
	methodSet semanticImplementationMethodSet,
	ifaceNamed *types.Named,
	ifaceMethods map[string]*types.Func,
) (semanticInterfaceImplementationGraphEntry, bool) {
	if !implementationHasMethods(methodSet.methods, ifaceMethods) {
		return semanticInterfaceImplementationGraphEntry{}, false
	}

	if !namedTypeHasParams(methodSet.typ) && !namedTypeHasParams(ifaceNamed) {
		if matches, exact := implementationHasExactMethodSignatures(methodSet.methods, ifaceMethods); exact {
			if !matches {
				return semanticInterfaceImplementationGraphEntry{}, false
			}
			implementation := semanticInterfaceImplementationGraphEntry{
				typ:          methodSet.typ,
				iface:        ifaceNamed,
				pointer:      methodSet.pointer,
				ifaceMethods: ifaceMethods,
				implMethods:  methodSet.methods,
			}
			return implementation, true
		}
	}

	implementsReceiver := methodSet.receiver
	implementsIface := types.Type(ifaceNamed.Underlying())
	if methodSet.typ.TypeParams() != nil && methodSet.typ.TypeParams().Len() != 0 {
		args := typeParamTypes(methodSet.typ.TypeParams())
		if instantiated, err := types.Instantiate(nil, methodSet.typ, args, false); err == nil {
			implementsReceiver = instantiated
			if methodSet.pointer {
				implementsReceiver = types.NewPointer(instantiated)
			}
		}
		if ifaceNamed.TypeParams() != nil && ifaceNamed.TypeParams().Len() == len(args) {
			if instantiated, err := types.Instantiate(nil, ifaceNamed, args, false); err == nil {
				implementsIface = instantiated.Underlying()
			}
		}
	}
	if !types.Implements(implementsReceiver, implementsIface.Underlying().(*types.Interface)) {
		return semanticInterfaceImplementationGraphEntry{}, false
	}

	implementation := semanticInterfaceImplementationGraphEntry{
		typ:          methodSet.typ,
		iface:        ifaceNamed,
		pointer:      methodSet.pointer,
		ifaceMethods: ifaceMethods,
		implMethods:  methodSet.methods,
	}
	return implementation, true
}

func interfaceMethodMap(iface *types.Interface) map[string]*types.Func {
	if iface == nil {
		return nil
	}
	methods := make(map[string]*types.Func)
	for method := range iface.Methods() {
		methods[method.Name()] = method
	}
	return methods
}

func interfaceIsPackageSealed(iface *types.Interface) bool {
	if iface == nil {
		return false
	}
	iface.Complete()
	for method := range iface.Methods() {
		// A package-private method prevents implementations outside its package.
		if !method.Exported() {
			return true
		}
	}
	return false
}

func indexImplementationMethodSets(methodSets []semanticImplementationMethodSet) map[string][]int {
	index := make(map[string][]int)
	for methodSetIndex, methodSet := range methodSets {
		for methodName := range methodSet.methods {
			index[methodName] = append(index[methodName], methodSetIndex)
		}
	}
	return index
}

func implementationMethodSetCandidates(
	index map[string][]int,
	ifaceMethods map[string]*types.Func,
) []int {
	var candidates []int
	for methodName := range ifaceMethods {
		methodSets := index[methodName]
		if len(methodSets) == 0 {
			return nil
		}
		if candidates == nil || len(methodSets) < len(candidates) {
			candidates = methodSets
		}
	}
	return candidates
}

// freeze marks the end of model construction. Lowering reads the model from
// many goroutines afterwards, so later memo entries go to the guarded overlay
// instead of the plain maps the builder filled without a lock.
func (m *SemanticModel) freeze() {
	if m != nil {
		m.frozen = true
	}
}

func (m *SemanticModel) lookupFunctionFullName(fn *types.Func) (string, bool) {
	if fullName, ok := m.functionFullNames[fn]; ok {
		return fullName, true
	}
	if m.frozen {
		return m.lateMemo.loadFullName(fn)
	}
	return "", false
}

func (m *SemanticModel) recordFunctionFullName(fn *types.Func, fullName string) {
	if m.frozen {
		m.lateMemo.storeFullName(fn, fullName)
		return
	}
	m.functionFullNames[fn] = fullName
}

func (m *SemanticModel) recordFunctionAlias(fn *types.Func, semFn *semanticFunction) {
	if m.frozen {
		m.lateMemo.storeAlias(fn, semFn)
		return
	}
	m.functionAliases[fn] = semFn
}

func (m *SemanticModel) functionFullName(fn *types.Func) string {
	if m == nil || fn == nil {
		return ""
	}
	original := fn
	if fullName, ok := m.lookupFunctionFullName(original); ok {
		return fullName
	}
	if origin := fn.Origin(); origin != nil && origin != fn {
		if fullName, ok := m.lookupFunctionFullName(origin); ok {
			m.recordFunctionFullName(original, fullName)
			return fullName
		}
		fn = origin
	}
	fullName := fn.FullName()
	m.recordFunctionFullName(fn, fullName)
	if original != fn {
		m.recordFunctionFullName(original, fullName)
	}
	return fullName
}

// implementationMethodSets returns the value and pointer method sets of each
// concrete type, in that order, computing them concurrently.
func implementationMethodSets(concretes []*types.Named, cache *methodSetCache) []semanticImplementationMethodSet {
	methodSets := make([]semanticImplementationMethodSet, len(concretes)*2)
	forEachParallel(len(concretes), func(idx int) {
		concrete := concretes[idx]
		pointer := types.NewPointer(concrete)
		methodSets[idx*2] = semanticImplementationMethodSet{
			typ:      concrete,
			receiver: concrete,
			methods:  methodSetMapFromSet(cache.get(concrete)),
		}
		methodSets[idx*2+1] = semanticImplementationMethodSet{
			typ:      concrete,
			receiver: pointer,
			pointer:  true,
			methods:  methodSetMapFromSet(cache.getPointer(concrete)),
		}
	})
	return methodSets
}

// forEachParallel calls fn for each index in [0, n) on up to GOMAXPROCS
// worker goroutines and returns after every call returns.
func forEachParallel(n int, fn func(idx int)) {
	// Run inline when work fits on one worker; otherwise fan out across a bounded pool.
	if n <= 0 {
		return
	}
	workers := min(n, runtime.GOMAXPROCS(0))
	if workers <= 1 {
		for idx := range n {
			fn(idx)
		}
		return
	}
	var next atomic.Int64
	var wg sync.WaitGroup
	wg.Add(workers)
	for range workers {
		go func() {
			defer wg.Done()
			for {
				idx := int(next.Add(1) - 1)
				if idx >= n {
					return
				}
				fn(idx)
			}
		}()
	}
	wg.Wait()
}

func methodSetMapFromSet(set *types.MethodSet) map[string]*types.Func {
	if set == nil || set.Len() == 0 {
		return nil
	}
	methods := make(map[string]*types.Func, set.Len())
	for i := range set.Len() {
		fn, _ := set.At(i).Obj().(*types.Func)
		if fn != nil {
			methods[fn.Name()] = fn
		}
	}
	return methods
}

func implementationHasMethods(
	receiverMethods map[string]*types.Func,
	ifaceMethods map[string]*types.Func,
) bool {
	if len(receiverMethods) == 0 || len(ifaceMethods) == 0 {
		return false
	}
	for methodName := range ifaceMethods {
		if receiverMethods[methodName] == nil {
			return false
		}
	}
	return true
}

func implementationHasExactMethodSignatures(
	receiverMethods map[string]*types.Func,
	ifaceMethods map[string]*types.Func,
) (bool, bool) {
	for methodName, ifaceMethod := range ifaceMethods {
		implMethod := receiverMethods[methodName]
		if implMethod == nil {
			return false, true
		}
		if !methodPackagesCompatible(implMethod, ifaceMethod) {
			return false, true
		}
		implSignature, _ := implMethod.Type().(*types.Signature)
		ifaceSignature, _ := ifaceMethod.Type().(*types.Signature)
		if implSignature == nil || ifaceSignature == nil {
			return false, false
		}
		if !methodSignaturesIdentical(implSignature, ifaceSignature) {
			return false, true
		}
	}
	return true, true
}

func methodPackagesCompatible(implMethod *types.Func, ifaceMethod *types.Func) bool {
	if implMethod == nil || ifaceMethod == nil {
		return false
	}
	if ifaceMethod.Exported() {
		return true
	}
	return packagePathOfObject(implMethod) == packagePathOfObject(ifaceMethod)
}

func packagePathOfObject(obj types.Object) string {
	if obj == nil || obj.Pkg() == nil {
		return ""
	}
	return obj.Pkg().Path()
}

func methodSignaturesIdentical(implSignature *types.Signature, ifaceSignature *types.Signature) bool {
	if implSignature == nil || ifaceSignature == nil || implSignature.Variadic() != ifaceSignature.Variadic() {
		return false
	}
	return tupleTypesIdentical(implSignature.Params(), ifaceSignature.Params()) &&
		tupleTypesIdentical(implSignature.Results(), ifaceSignature.Results())
}

func tupleTypesIdentical(a *types.Tuple, b *types.Tuple) bool {
	if a == nil || b == nil {
		return a == b
	}
	if a.Len() != b.Len() {
		return false
	}
	for idx := range a.Len() {
		if !identicalVariantTypes(a.At(idx).Type(), b.At(idx).Type()) {
			return false
		}
	}
	return true
}

func namedTypeHasParams(named *types.Named) bool {
	if named == nil {
		return false
	}
	if params := named.TypeParams(); params != nil && params.Len() != 0 {
		return true
	}
	return named.TypeArgs() != nil && named.TypeArgs().Len() != 0
}

func typeParamTypes(params *types.TypeParamList) []types.Type {
	if params == nil {
		return nil
	}
	args := make([]types.Type, 0, params.Len())
	for tparam := range params.TypeParams() {
		args = append(args, tparam)
	}
	return args
}

func namedOriginOrSelf(named *types.Named) *types.Named {
	if named == nil {
		return nil
	}
	if origin := named.Origin(); origin != nil {
		return origin
	}
	return named
}

func sortNamedTypes(named []*types.Named) {
	slices.SortFunc(named, compareNamedTypeKeys)
}

// namedTypeKeyParts returns the package path (if any) and object name that
// compose namedTypeKey without allocating a concatenated string.
func namedTypeKeyParts(named *types.Named) (pkgPath, name string) {
	if named == nil || named.Obj() == nil {
		return "", ""
	}
	if pkg := named.Obj().Pkg(); pkg != nil {
		return pkg.Path(), named.Obj().Name()
	}
	return "", named.Obj().Name()
}

// compareNamedTypeKeys orders a and b identically to
// cmp.Compare(namedTypeKey(a), namedTypeKey(b)) with zero allocations.
func compareNamedTypeKeys(a, b *types.Named) int {
	// Compare same-package names directly before falling back to virtual bytes.
	aPkg, aName := namedTypeKeyParts(a)
	bPkg, bName := namedTypeKeyParts(b)
	if aPkg == bPkg {
		return cmp.Compare(aName, bName)
	}

	// Compute virtual pkg.Name lengths and compare byte-by-byte without allocation.
	aLen := len(aName)
	if aPkg != "" {
		aLen += len(aPkg) + 1
	}
	bLen := len(bName)
	if bPkg != "" {
		bLen += len(bPkg) + 1
	}
	byteAt := func(pkg, name string, idx int) byte {
		if pkg == "" {
			return name[idx]
		}
		if idx < len(pkg) {
			return pkg[idx]
		}
		if idx == len(pkg) {
			return '.'
		}
		return name[idx-len(pkg)-1]
	}
	n := min(aLen, bLen)
	for i := range n {
		ca := byteAt(aPkg, aName, i)
		cb := byteAt(bPkg, bName, i)
		if ca != cb {
			if ca < cb {
				return -1
			}
			return 1
		}
	}
	return cmp.Compare(aLen, bLen)
}

func namedTypeKey(named *types.Named) string {
	if named == nil || named.Obj() == nil {
		return ""
	}
	if named.Obj().Pkg() == nil {
		return named.Obj().Name()
	}
	return named.Obj().Pkg().Path() + "." + named.Obj().Name()
}

// recordTypeAssertion records the asserted and source types at their adjusted position.
func (o *SemanticModelOwner) recordTypeAssertion(
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	expr *ast.TypeAssertExpr,
) {
	if expr.Type == nil {
		return
	}
	semPkg.typeAssertions = append(semPkg.typeAssertions, semanticTypeAssertion{
		position: sourcePosInFile(tokenFile, expr.Pos()),
		source:   pkg.TypesInfo.TypeOf(expr.X),
		target:   pkg.TypesInfo.TypeOf(expr.Type),
	})
}

// recordValueSpecNilFacts records nil conversions in value declarations.
func (o *SemanticModelOwner) recordValueSpecNilFacts(
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	spec *ast.ValueSpec,
) {
	for idx, value := range spec.Values {
		if idx >= len(spec.Names) {
			continue
		}
		obj := pkg.TypesInfo.Defs[spec.Names[idx]]
		if obj == nil {
			continue
		}
		o.recordNilFacts(semPkg, pkg, tokenFile, obj.Type(), value)
	}
}

// recordAssignNilFacts records nil conversions in assignments.
func (o *SemanticModelOwner) recordAssignNilFacts(
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	stmt *ast.AssignStmt,
) {
	for idx, rhs := range stmt.Rhs {
		if idx >= len(stmt.Lhs) {
			continue
		}
		targetType := pkg.TypesInfo.TypeOf(stmt.Lhs[idx])
		o.recordNilFacts(semPkg, pkg, tokenFile, targetType, rhs)
	}
}

// recordNilFacts records nil values and typed nil interface conversions.
func (o *SemanticModelOwner) recordNilFacts(
	semPkg *semanticPackage,
	pkg *packages.Package,
	tokenFile *token.File,
	targetType types.Type,
	expr ast.Expr,
) {
	if isNilIdent(expr) {
		if kind := nilFactKind(targetType); kind != "" {
			semPkg.nilFacts = append(semPkg.nilFacts, semanticNilFact{
				position: sourcePosInFile(tokenFile, expr.Pos()),
				kind:     kind,
				typ:      targetType,
			})
		}
		return
	}

	exprType := pkg.TypesInfo.TypeOf(expr)
	if isInterfaceType(targetType) && !isInterfaceType(exprType) && isNilableType(exprType) {
		semPkg.nilFacts = append(semPkg.nilFacts, semanticNilFact{
			position: sourcePosInFile(tokenFile, expr.Pos()),
			kind:     "typed-nil-interface-risk",
			typ:      exprType,
		})
	}
}

func isNilIdent(expr ast.Expr) bool {
	ident, ok := expr.(*ast.Ident)
	return ok && ident.Name == "nil"
}

func nilFactKind(typ types.Type) string {
	switch {
	case isInterfaceType(typ):
		return "nil-interface"
	case isNilableType(typ):
		return "typed-nil"
	default:
		return ""
	}
}

func isInterfaceType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Interface)
	return ok
}

func isNonEmptyInterfaceType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	iface, ok := types.Unalias(typ).Underlying().(*types.Interface)
	if !ok {
		return false
	}
	iface.Complete()
	return iface.NumMethods() != 0
}

func isNilableType(typ types.Type) bool {
	if typ == nil {
		return false
	}
	switch types.Unalias(typ).Underlying().(type) {
	case *types.Pointer, *types.Slice, *types.Map, *types.Chan, *types.Signature, *types.Interface:
		return true
	default:
		return false
	}
}

func (o *SemanticModelOwner) recordGeneratedImports(
	model *SemanticModel,
	semPkg *semanticPackage,
	file string,
	currentPkg string,
	typ types.Type,
) {
	if file == "" || typ == nil {
		return
	}
	o.recordTypeImports(model, semPkg, file, currentPkg, typ, model.generatedImportSeen(file))
}

func (m *SemanticModel) generatedImportSeen(file string) map[types.Type]bool {
	seen := m.generatedImportTypes[file]
	if seen == nil {
		seen = make(map[types.Type]bool)
		m.generatedImportTypes[file] = seen
	}
	return seen
}

func (o *SemanticModelOwner) recordTypeImports(
	model *SemanticModel,
	semPkg *semanticPackage,
	file string,
	currentPkg string,
	typ types.Type,
	seen map[types.Type]bool,
) {
	// Unwrap wrapper types directly without map lookups for basic leaves.
	for {
		switch typed := typ.(type) {
		case nil, *types.Basic:
			return
		case *types.Pointer:
			typ = typed.Elem()
			continue
		}
		break
	}
	if seen[typ] {
		return
	}
	seen[typ] = true

	// Record imports from aliases and inspect composite type structure.
	if alias, ok := typ.(*types.Alias); ok {
		if obj := alias.Obj(); obj != nil && obj.Pkg() != nil && obj.Pkg().Path() != currentPkg {
			model.addGeneratedImport(semPkg, file, obj.Pkg().Path())
		}
		if args := alias.TypeArgs(); args != nil {
			for t := range args.Types() {
				o.recordTypeImports(model, semPkg, file, currentPkg, t, seen)
			}
		}
		o.recordTypeImports(model, semPkg, file, currentPkg, alias.Rhs(), seen)
		return
	}

	switch typed := types.Unalias(typ).(type) {
	case *types.Named:
		if obj := typed.Obj(); obj != nil && obj.Pkg() != nil && obj.Pkg().Path() != currentPkg {
			model.addGeneratedImport(semPkg, file, obj.Pkg().Path())
		}
		if args := typed.TypeArgs(); args != nil {
			for t := range args.Types() {
				o.recordTypeImports(model, semPkg, file, currentPkg, t, seen)
			}
		}
		if obj := typed.Obj(); obj != nil && obj.Pkg() != nil && obj.Pkg().Path() == currentPkg {
			o.recordTypeImports(model, semPkg, file, currentPkg, typed.Underlying(), seen)
		}
	case *types.Pointer:
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Elem(), seen)
	case *types.Slice:
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Elem(), seen)
	case *types.Array:
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Elem(), seen)
	case *types.Map:
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Key(), seen)
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Elem(), seen)
	case *types.Chan:
		o.recordTypeImports(model, semPkg, file, currentPkg, typed.Elem(), seen)
	case *types.Signature:
		o.recordTupleImports(model, semPkg, file, currentPkg, typed.Params(), seen)
		o.recordTupleImports(model, semPkg, file, currentPkg, typed.Results(), seen)
	case *types.Struct:
		for i := range typed.NumFields() {
			o.recordTypeImports(model, semPkg, file, currentPkg, typed.Field(i).Type(), seen)
		}
	case *types.Interface:
		typed.Complete()
		for i := range typed.NumMethods() {
			o.recordTypeImports(model, semPkg, file, currentPkg, typed.Method(i).Type(), seen)
		}
		for i := range typed.NumEmbeddeds() {
			o.recordTypeImports(model, semPkg, file, currentPkg, typed.EmbeddedType(i), seen)
		}
	}
}

func (o *SemanticModelOwner) recordTupleImports(
	model *SemanticModel,
	semPkg *semanticPackage,
	file string,
	currentPkg string,
	tuple *types.Tuple,
	seen map[types.Type]bool,
) {
	if tuple == nil {
		return
	}
	for v := range tuple.Variables() {
		o.recordTypeImports(model, semPkg, file, currentPkg, v.Type(), seen)
	}
}

func (m *SemanticModel) addGeneratedImport(semPkg *semanticPackage, file string, pkgPath string) {
	if m.generatedImports[file] == nil {
		m.generatedImports[file] = make(map[string]bool)
	}
	m.generatedImports[file][pkgPath] = true
	if semPkg.generatedImports[file] == nil {
		semPkg.generatedImports[file] = make(map[string]bool)
	}
	semPkg.generatedImports[file][pkgPath] = true
}

func zeroValueKind(typ types.Type) string {
	if typ == nil {
		return "unknown"
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Basic:
		switch {
		case typed.Info()&types.IsBoolean != 0:
			return "false"
		case typed.Info()&types.IsString != 0:
			return "\"\""
		case typed.Info()&types.IsNumeric != 0:
			return "0"
		default:
			return "nil"
		}
	case *types.Pointer, *types.Slice, *types.Map, *types.Chan, *types.Signature, *types.Interface:
		return "nil"
	case *types.Array:
		return "array-zero"
	case *types.Struct:
		return "struct-zero"
	default:
		return "unknown"
	}
}

// sourcePos resolves an adjusted position when the containing file is not known.
func sourcePos(pkg *packages.Package, pos token.Pos) sourcePosition {
	if pkg == nil || pkg.Fset == nil || !pos.IsValid() {
		return sourcePosition{}
	}
	return sourcePosFromTokenPosition(pkg.Fset.Position(pos))
}

// sourcePosInFile resolves an adjusted position within a known source file,
// avoiding the shared FileSet lookup during parallel package walks.
func sourcePosInFile(file *token.File, pos token.Pos) sourcePosition {
	if file == nil || !pos.IsValid() {
		return sourcePosition{}
	}
	return sourcePosFromTokenPosition(file.Position(pos))
}

// sourcePosFromTokenPosition retains the source coordinates used by semantic facts.
func sourcePosFromTokenPosition(pos token.Position) sourcePosition {
	return sourcePosition{
		file:   pos.Filename,
		line:   pos.Line,
		column: pos.Column,
	}
}

// methodReceiverReadOnly reports whether decl is a method with a value
// receiver that a call can pass without copying it (see valueVarReadOnly).
func methodReceiverReadOnly(pkg *packages.Package, decl *ast.FuncDecl, effectFree map[types.Object]bool) valueReadOnlyKind {
	// Only a method with a body and one receiver can be checked.
	if pkg == nil || decl == nil || decl.Body == nil || decl.Recv == nil || len(decl.Recv.List) != 1 {
		return valueNotReadOnly
	}

	// A pointer receiver shares the caller's value instead of holding a copy.
	field := decl.Recv.List[0]
	if _, ok := ast.Unparen(field.Type).(*ast.StarExpr); ok {
		return valueNotReadOnly
	}

	// An unnamed receiver cannot be written.
	if len(field.Names) == 0 || field.Names[0].Name == "_" {
		return valueReadOnly
	}

	// An unresolved receiver cannot be checked, so it is assumed to be written.
	recv := pkg.TypesInfo.Defs[field.Names[0]]
	if recv == nil {
		return valueNotReadOnly
	}
	return valueVarReadOnly(pkg, decl, recv, effectFree)
}

// exprRootIdent returns the identifier that expr reads or writes a part of
// through fields, elements, slices and dereferences, or nil for any other
// expression.
func exprRootIdent(expr ast.Expr) *ast.Ident {
	for {
		switch typed := ast.Unparen(expr).(type) {
		case *ast.Ident:
			return typed
		case *ast.SelectorExpr:
			expr = typed.X
		case *ast.IndexExpr:
			expr = typed.X
		case *ast.StarExpr:
			expr = typed.X
		case *ast.SliceExpr:
			expr = typed.X
		default:
			return nil
		}
	}
}

// funcParamsReadOnly reports, for each parameter of decl, whether it is a
// struct value that a call can pass without copying it (see
// valueVarReadOnly).
func funcParamsReadOnly(pkg *packages.Package, decl *ast.FuncDecl, effectFree map[types.Object]bool) []valueReadOnlyKind {
	// A function without a body or parameters has none to share.
	if pkg == nil || decl == nil || decl.Body == nil || decl.Type.Params == nil {
		return nil
	}

	// Judge each named struct parameter; others are not read only.
	var readOnly []valueReadOnlyKind
	anyReadOnly := false
	for _, field := range decl.Type.Params.List {
		names := field.Names
		if len(names) == 0 {
			readOnly = append(readOnly, valueNotReadOnly)
			continue
		}
		for _, name := range names {
			kind := valueNotReadOnly
			if obj := pkg.TypesInfo.Defs[name]; obj != nil && name.Name != "_" && isStructValueType(obj.Type()) {
				kind = valueVarReadOnly(pkg, decl, obj, effectFree)
			}
			readOnly = append(readOnly, kind)
			anyReadOnly = anyReadOnly || kind != valueNotReadOnly
		}
	}
	if !anyReadOnly {
		return nil
	}
	return readOnly
}

// collectCallFacts records what the package's declared functions do with
// their receivers and parameters, which their callers read: the values they
// only read, the results that borrow them and the transient pointer
// candidates. The facts come from the bodies, so a package checked without
// bodies takes them from its summary.
func collectCallFacts(model *SemanticModel, semPkg *semanticPackage, pkg *packages.Package, overrideFacts *OverrideFacts) {
	for fn, decl := range semPkg.functionDecls {
		semFn := model.semanticFunction(fn)
		if semFn == nil {
			continue
		}
		semFn.receiverReadOnly = methodReceiverReadOnly(pkg, decl, model.effectFreeFuncs)
		semFn.paramsReadOnly = funcParamsReadOnly(pkg, decl, model.effectFreeFuncs)
		semFn.resultBorrows = funcResultBorrows(pkg, decl, fn, semFn.paramsReadOnly)
		semFn.transientCandidates = transientCandidates(pkg, fn, decl, overrideFacts)
		semFn.callbackCandidates = callbackCandidates(pkg, fn, decl)
	}
}

// funcResultBorrows reports, for each result of decl, the index of the
// struct parameter that a return statement returns as it is, where a caller
// may pass that parameter without a copy (see funcParamsReadOnly), or -1.
// Such a return copies the parameter, unless the call asks to borrow the
// results, which a caller does when it only reads them while its argument
// stays unchanged (see borrowedResultCalls). It is nil when no result
// borrows a parameter, and for functions whose calls cannot add the request
// as a last argument: generic and variadic ones, and ones with named results
// or deferred calls, which may change or keep the results after a return.
func funcResultBorrows(pkg *packages.Package, decl *ast.FuncDecl, fn *types.Func, paramsReadOnly []valueReadOnlyKind) []int {
	// Only a plain function or method with shared parameters qualifies.
	signature, _ := fn.Type().(*types.Signature)
	if paramsReadOnly == nil || decl.Body == nil || signature == nil || signature.Variadic() ||
		signature.TypeParams().Len() != 0 || signature.RecvTypeParams().Len() != 0 ||
		signature.Results().Len() == 0 || signature.Results().At(0).Name() != "" || bodyHasDefer(decl.Body) {
		return nil
	}

	// paramIndex returns the index of the shared parameter that expr names
	// and that result idx can hold, or -1.
	paramIndex := func(expr ast.Expr, idx int) int {
		// The result names a parameter of the same struct type.
		ident, ok := ast.Unparen(expr).(*ast.Ident)
		if !ok {
			return -1
		}
		resultType := signature.Results().At(idx).Type()
		for p := range min(signature.Params().Len(), len(paramsReadOnly)) {
			param := signature.Params().At(p)
			if pkg.TypesInfo.Uses[ident] == param && paramsReadOnly[p] != valueNotReadOnly &&
				isStructValueType(resultType) && types.Identical(param.Type(), resultType) {
				return p
			}
		}
		return -1
	}

	// Record the first shared parameter that each result returns, outside
	// function literals.
	borrows := slices.Repeat([]int{-1}, signature.Results().Len())
	found := false
	ast.Inspect(decl.Body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.FuncLit:
			return false
		case *ast.ReturnStmt:
			if len(typed.Results) != len(borrows) {
				return true
			}
			for idx, result := range typed.Results {
				if p := paramIndex(result, idx); p >= 0 && borrows[idx] < 0 {
					borrows[idx], found = p, true
				}
			}
		}
		return true
	})
	if !found {
		return nil
	}
	return borrows
}

// bodyHasDefer reports whether body has a defer statement, also in a
// function literal.
func bodyHasDefer(body *ast.BlockStmt) bool {
	found := false
	ast.Inspect(body, func(node ast.Node) bool {
		_, isDefer := node.(*ast.DeferStmt)
		found = found || isDefer
		return !found
	})
	return found
}

// callChangesNoStorage reports whether call is a conversion, a call of a
// builtin that writes no storage, or a call of a function of effectFree (see
// collectEffectFreeFunctions). Any other call may change storage that the
// caller can reach, such as package variables and what they refer to, even
// when it passes only values.
func callChangesNoStorage(pkg *packages.Package, call *ast.CallExpr, effectFree map[types.Object]bool) bool {
	// A conversion changes nothing.
	tv, ok := pkg.TypesInfo.Types[call.Fun]
	if !ok {
		return false
	}
	if tv.IsType() {
		return true
	}

	// An effect-free function changes nothing.
	if fn, ok := calledObject(pkg.TypesInfo, call.Fun).(*types.Func); ok && effectFree[fn] {
		return true
	}

	// Of the builtins, copy and clear write the elements of their argument.
	if !tv.IsBuiltin() {
		return false
	}
	ident, _ := ast.Unparen(call.Fun).(*ast.Ident)
	return ident != nil && ident.Name != "copy" && ident.Name != "clear"
}

// valueReadOnlyKind says when a call can pass a value receiver or parameter
// without copying it (see valueVarReadOnly).
type valueReadOnlyKind uint8

const (
	// valueNotReadOnly is a value that the function may change or keep.
	valueNotReadOnly valueReadOnlyKind = iota
	// valueReadOnlyUnaliased is a value that the function only reads, but
	// while it may change other storage, so that the caller passes only a
	// value that no other reference can reach without a copy.
	valueReadOnlyUnaliased
	// valueReadOnly is a value that the function only reads, while it
	// changes no storage but its own locals and calls no function.
	valueReadOnly
)

// valueVarReadOnly reports whether the value variable obj, a value receiver
// or parameter of decl, can share the caller's value instead of a copy. The
// body must never modify it: it does not assign to it or anything reached
// from it, increment it, range into it, take its address, or call a pointer
// receiver method on it or its fields. No function literal may refer to it,
// since one may run after the call returns. Any caller's value can be shared
// when the body also stores nothing except into its own local values and
// calls no function, which could change the caller's value through a package
// variable or another reference while it reads obj; otherwise only a value
// that no other reference reaches can be (see isUnaliasedLocalValue).
func valueVarReadOnly(pkg *packages.Package, decl *ast.FuncDecl, obj types.Object, effectFree map[types.Object]bool) valueReadOnlyKind {
	// rootIsVar reports whether expr reads or writes a part of obj.
	rootIsVar := func(expr ast.Expr) bool {
		return pkg.TypesInfo.Uses[exprRootIdent(expr)] == obj
	}

	// storesLocally reports whether an assignment to lhs stores into a local
	// variable of decl, not through a pointer, slice, map or package variable.
	storesLocally := func(lhs ast.Expr) bool {
		for {
			switch typed := ast.Unparen(lhs).(type) {
			case *ast.Ident:
				if typed.Name == "_" {
					return true
				}
				target := pkg.TypesInfo.ObjectOf(typed)
				return target != nil && target.Parent() != nil && target.Pkg() != nil &&
					target.Parent() != target.Pkg().Scope() &&
					decl.Pos() <= target.Pos() && target.Pos() < decl.End()
			case *ast.SelectorExpr:
				selection := pkg.TypesInfo.Selections[typed]
				if selection == nil || selection.Kind() != types.FieldVal || selection.Indirect() {
					return false
				}
				base := pkg.TypesInfo.TypeOf(typed.X)
				if base == nil {
					return false
				}
				if _, ptr := types.Unalias(base).Underlying().(*types.Pointer); ptr {
					return false
				}
				lhs = typed.X
			case *ast.IndexExpr:
				base := pkg.TypesInfo.TypeOf(typed.X)
				if base == nil {
					return false
				}
				if _, ok := types.Unalias(base).Underlying().(*types.Array); !ok {
					return false
				}
				lhs = typed.X
			default:
				return false
			}
		}
	}

	// changed records that the body may change obj or keep it, and shared
	// that it may change other storage, which may be obj's caller's value.
	changed, shared := false, false
	ast.Inspect(decl.Body, func(node ast.Node) bool {
		if changed {
			return false
		}
		switch typed := node.(type) {
		case *ast.FuncLit:
			ast.Inspect(typed.Body, func(node ast.Node) bool {
				if ident, ok := node.(*ast.Ident); ok && pkg.TypesInfo.Uses[ident] == obj {
					changed = true
				}
				return !changed
			})
		case *ast.AssignStmt:
			for _, lhs := range typed.Lhs {
				changed = changed || rootIsVar(lhs)
				shared = shared || (typed.Tok != token.DEFINE && !storesLocally(lhs))
			}
		case *ast.IncDecStmt:
			changed = changed || rootIsVar(typed.X)
			shared = shared || !storesLocally(typed.X)
		case *ast.RangeStmt:
			if typed.Tok == token.ASSIGN {
				for _, lhs := range []ast.Expr{typed.Key, typed.Value} {
					if lhs != nil {
						changed = changed || rootIsVar(lhs)
						shared = shared || !storesLocally(lhs)
					}
				}
			}
		case *ast.UnaryExpr:
			changed = changed || (typed.Op == token.AND && rootIsVar(typed.X))
		case *ast.SendStmt, *ast.GoStmt:
			changed = true
		case *ast.CallExpr:
			shared = shared || !callChangesNoStorage(pkg, typed, effectFree)
		case *ast.SelectorExpr:
			selection := pkg.TypesInfo.Selections[typed]
			if selection != nil && selection.Kind() == types.MethodVal && rootIsVar(typed.X) {
				if signature, ok := selection.Obj().Type().(*types.Signature); ok && signature.Recv() != nil {
					if _, ptr := signature.Recv().Type().(*types.Pointer); ptr {
						changed = true
					}
				}
			}
		}
		return !changed
	})
	switch {
	case changed:
		return valueNotReadOnly
	case shared:
		return valueReadOnlyUnaliased
	}
	return valueReadOnly
}

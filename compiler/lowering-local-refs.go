package compiler

import (
	"go/ast"
	"go/token"
	"go/types"
	"math/bits"
	"slices"
	"strings"
)

// packageRefIndex holds the precomputed transitive sibling-file and external
// package dependencies of every package-level object in a multi-file package.
// Lowering builds it once per package before lowering files in parallel, so
// each file resolves local references with bitset merges instead of re-walking
// the package type and method graph.
type packageRefIndex struct {
	// pkgPath is the import path of the indexed package.
	pkgPath string
	// semPkg is the semantic package that owns the indexed objects.
	semPkg *semanticPackage
	// declFiles maps each package-level object to its declaring source path.
	declFiles map[types.Object]string
	// fileIDByPath maps each source path with emitted output to its file bit index.
	fileIDByPath map[string]int
	// fileAliases holds the sibling import alias for each file bit index.
	fileAliases []string
	// fileSources holds the relative module specifier for each file bit index.
	fileSources []string
	// extPkgs holds the external package path for each external bit index.
	extPkgs []string
	// fileWords is the number of uint64 words per sibling-file bitset.
	fileWords int
	// extWords is the number of uint64 words per external-package bitset.
	extWords int
	// numSCC is the number of strongly connected components in the object graph.
	numSCC int
	// objSCC maps each indexed package-level object to its SCC index.
	objSCC map[types.Object]int
	// sccFiles stores flattened sibling-file bitsets indexed by SCC.
	sccFiles []uint64
	// sccImports stores flattened external type-import bitsets indexed by SCC.
	sccImports []uint64
	// sccRuntime stores flattened external runtime-import bitsets indexed by SCC.
	sccRuntime []uint64
	// registeredForeignRuntime maps a local alias to a foreign named value type
	// whose declaring file registers its methods at run time to the foreign
	// package bit indices added only in that declaring file.
	registeredForeignRuntime map[types.Object][]int
}

// newPackageRefIndex builds a package-level reference closure for semPkg when
// it has multiple source files. Single-file packages return nil because their
// reference analysis runs once.
func (o *LoweringOwner) newPackageRefIndex(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	outputNames map[string]string,
) *packageRefIndex {
	// Skip indexing when the package has at most one source file.
	if semPkg == nil || semPkg.source == nil || len(semPkg.source.Syntax) <= 1 {
		return nil
	}

	// Assign compact bit indices and precomputed aliases to output files.
	fileIDByPath, fileAliases, fileSources := buildPackageFileAliases(outputNames)

	// Collect all local package-level objects into a dense node table.
	pkgPath := semPkg.pkgPath
	nodeID, nodeObjs := collectPackageRefNodes(semPkg, declFiles, pkgPath)

	// Walk direct dependencies for every package-level node once.
	builder := newPackageRefGraphBuilder(o, semPkg, declFiles, fileIDByPath, pkgPath, nodeID, nodeObjs)
	builder.buildEdges()

	// Condense the graph with Tarjan SCC and propagate bitsets forward.
	nodeSCC, sccNodes := computeTarjanSCC(builder.edges)
	numSCC := len(sccNodes)
	fileWords := (len(fileAliases) + 63) / 64
	extWords := (len(builder.extPkgs) + 63) / 64
	sccFiles, sccImports, sccRuntime := propagateSCCBitsets(builder, nodeSCC, sccNodes, fileWords, extWords)

	// Map each indexed object to its SCC index for lock-free file queries.
	objSCC := make(map[types.Object]int, len(nodeObjs))
	for id, obj := range nodeObjs {
		objSCC[obj] = nodeSCC[id]
	}
	return &packageRefIndex{
		pkgPath:                  pkgPath,
		semPkg:                   semPkg,
		declFiles:                declFiles,
		fileIDByPath:             fileIDByPath,
		fileAliases:              fileAliases,
		fileSources:              fileSources,
		extPkgs:                  builder.extPkgs,
		fileWords:                fileWords,
		extWords:                 extWords,
		numSCC:                   numSCC,
		objSCC:                   objSCC,
		sccFiles:                 sccFiles,
		sccImports:               sccImports,
		sccRuntime:               sccRuntime,
		registeredForeignRuntime: builder.registeredForeignRuntime,
	}
}

// objectAlias returns the sibling file alias for a local package-level object
// declared outside sourcePath, or "" when obj is local to sourcePath or not a
// sibling package-level object.
func (r *packageRefIndex) objectAlias(obj types.Object, sourcePath string) string {
	// Ignore nil objects and objects from other packages.
	if obj == nil || obj.Pkg() == nil || obj.Pkg().Path() != r.pkgPath {
		return ""
	}
	if fn, ok := obj.(*types.Func); ok && fn.Origin() != fn {
		obj = fn.Origin()
	}

	// Resolve the declaring file and map sibling files to their alias.
	declFile := r.declFiles[obj]
	if declFile == "" {
		if fn, ok := obj.(*types.Func); ok {
			if decl := functionDeclForObject(r.semPkg, fn); decl != nil {
				declFile = sourcePos(r.semPkg.source, decl.Pos()).file
			}
		}
	}
	if declFile == "" || declFile == sourcePath {
		return ""
	}
	id, ok := r.fileIDByPath[declFile]
	if !ok {
		return ""
	}
	return r.fileAliases[id]
}

// analyzeLocalFileReferencesWithIndex collects reserved names, sibling-file
// imports, and implicit external imports for one file using refIndex when
// available. When refIndex is non-nil, analysis.aliases contains only linkname
// target aliases because sibling aliases resolve directly via refIndex.
func (o *LoweringOwner) analyzeLocalFileReferencesWithIndex(
	semPkg *semanticPackage,
	file *ast.File,
	sourcePath string,
	associatedMethods []*ast.FuncDecl,
	declFiles map[types.Object]string,
	outputNames map[string]string,
	refIndex *packageRefIndex,
) localFileReferenceAnalysis {
	// Fall back to the standalone per-file walker when no package index exists.
	if refIndex == nil {
		return o.analyzeLocalFileReferences(semPkg, file, sourcePath, associatedMethods, declFiles, outputNames)
	}

	// Inspect the file AST and hoisted methods with compact SCC bitsets.
	collector := newLocalRefCollector(o, semPkg, sourcePath, refIndex)
	inspectFn := collector.inspect
	ast.Inspect(file, inspectFn)
	for _, methodDecl := range associatedMethods {
		if sourcePos(semPkg.source, methodDecl.Pos()).file == sourcePath {
			continue
		}
		ast.Inspect(methodDecl, inspectFn)
	}

	// Materialize sibling imports, external imports, and linkname targets.
	collector.materializeBitsets()
	collector.addLinknameImports(file)
	return collector.analysis
}

// buildPackageFileAliases assigns stable bit indices and precomputed sibling
// module aliases to every source file that emits TypeScript output.
func buildPackageFileAliases(outputNames map[string]string) (map[string]int, []string, []string) {
	// Sort output-producing source paths so bit assignments stay deterministic.
	paths := make([]string, 0, len(outputNames))
	for sourcePath, outputName := range outputNames {
		if outputName != "" {
			paths = append(paths, sourcePath)
		}
	}
	slices.Sort(paths)

	// Precompute the sibling alias and relative module path for each file ID.
	fileIDByPath := make(map[string]int, len(paths))
	fileAliases := make([]string, len(paths))
	fileSources := make([]string, len(paths))
	for idx, sourcePath := range paths {
		outputName := outputNames[sourcePath]
		fileIDByPath[sourcePath] = idx
		fileAliases[idx] = "__goscript_" + safeIdentifier(strings.TrimSuffix(outputName, ".gs.ts"))
		fileSources[idx] = "./" + outputName
	}
	return fileIDByPath, fileAliases, fileSources
}

// collectPackageRefNodes assigns dense integer node IDs to all local
// package-level objects in semPkg.
func collectPackageRefNodes(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	pkgPath string,
) (map[types.Object]int, []types.Object) {
	// Reserve space for top-level declarations and package function objects.
	capHint := len(declFiles) + len(semPkg.functionDecls)
	nodeID := make(map[types.Object]int, capHint)
	nodeObjs := make([]types.Object, 0, capHint)

	// Insert each unique local object origin into the dense table.
	addNode := func(obj types.Object) {
		// Filter to local objects and normalize instantiated generic methods.
		if obj == nil || obj.Pkg() == nil || obj.Pkg().Path() != pkgPath {
			return
		}
		if fn, ok := obj.(*types.Func); ok && fn.Origin() != fn {
			obj = fn.Origin()
		}

		// Assign the next dense node ID if not already indexed.
		if _, exists := nodeID[obj]; exists {
			return
		}
		nodeID[obj] = len(nodeObjs)
		nodeObjs = append(nodeObjs, obj)
	}
	for obj := range declFiles {
		addNode(obj)
	}
	for fn := range semPkg.functionDecls {
		addNode(fn)
	}
	return nodeID, nodeObjs
}

// packageRefGraphBuilder builds the direct local-object edge list and external
// package references for all package-level objects in one pass.
type packageRefGraphBuilder struct {
	// owner provides cached pointer method sets.
	owner *LoweringOwner
	// semPkg is the package being indexed.
	semPkg *semanticPackage
	// declFiles maps package-level objects to declaring file paths.
	declFiles map[types.Object]string
	// fileIDByPath maps declaring file paths to file bit indices.
	fileIDByPath map[string]int
	// pkgPath is the package import path.
	pkgPath string
	// nodeID maps local objects to dense node IDs.
	nodeID map[types.Object]int
	// nodeObjs stores local objects indexed by node ID.
	nodeObjs []types.Object
	// edges holds outgoing local-object dependency IDs per node.
	edges [][]int
	// directFile holds the declaring file bit index per node, or -1.
	directFile []int
	// directImports holds direct external type-import bit indices per node.
	directImports [][]int
	// directRuntime holds direct external runtime-import bit indices per node.
	directRuntime [][]int
	// extPkgs stores interned external package paths.
	extPkgs []string
	// extPkgID maps external package paths to bit indices.
	extPkgID map[string]int
	// registeredForeignRuntime records foreign runtime imports for local
	// aliases to foreign named value types with registered methods.
	registeredForeignRuntime map[types.Object][]int
	// seenTypes tracks types visited during the current node generation.
	seenTypes map[types.Type]int
	// seenRuntime tracks runtime types visited during the current generation.
	seenRuntime map[types.Type]int
	// gen is the active generation stamp for visited maps.
	gen int
	// curNode is the node ID currently being expanded.
	curNode int
}

// newPackageRefGraphBuilder initializes a graph builder over nodeObjs.
func newPackageRefGraphBuilder(
	owner *LoweringOwner,
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	fileIDByPath map[string]int,
	pkgPath string,
	nodeID map[types.Object]int,
	nodeObjs []types.Object,
) *packageRefGraphBuilder {
	// Initialize directFile entries to -1 for objects without an output file.
	numNodes := len(nodeObjs)
	directFile := make([]int, numNodes)
	for idx := range directFile {
		directFile[idx] = -1
	}
	return &packageRefGraphBuilder{
		owner:        owner,
		semPkg:       semPkg,
		declFiles:    declFiles,
		fileIDByPath: fileIDByPath,
		pkgPath:      pkgPath,
		nodeID:       nodeID,
		nodeObjs:     nodeObjs,
		edges:        make([][]int, numNodes),
		directFile:   directFile,
		seenTypes:    make(map[types.Type]int, 32),
		seenRuntime:  make(map[types.Type]int, 32),
	}
}

// internExt returns the compact external package bit index for path.
func (b *packageRefGraphBuilder) internExt(path string) int {
	// Reuse existing indices before appending a new external package.
	if b.extPkgID == nil {
		b.extPkgID = make(map[string]int)
	}
	if id, ok := b.extPkgID[path]; ok {
		return id
	}
	id := len(b.extPkgs)
	b.extPkgID[path] = id
	b.extPkgs = append(b.extPkgs, path)
	return id
}

// recordExtImport records an external type import on the current node.
func (b *packageRefGraphBuilder) recordExtImport(path string) {
	if b.directImports == nil {
		b.directImports = make([][]int, len(b.nodeObjs))
	}
	b.directImports[b.curNode] = append(b.directImports[b.curNode], b.internExt(path))
}

// recordExtRuntime records an external runtime import on the current node.
func (b *packageRefGraphBuilder) recordExtRuntime(path string) {
	// Record both type and runtime import bits for the external package.
	extID := b.internExt(path)
	if b.directImports == nil {
		b.directImports = make([][]int, len(b.nodeObjs))
	}
	if b.directRuntime == nil {
		b.directRuntime = make([][]int, len(b.nodeObjs))
	}
	b.directImports[b.curNode] = append(b.directImports[b.curNode], extID)
	b.directRuntime[b.curNode] = append(b.directRuntime[b.curNode], extID)
}

// buildEdges populates direct file, edge, and external references for every node.
func (b *packageRefGraphBuilder) buildEdges() {
	for id, obj := range b.nodeObjs {
		// Advance generation stamps so visited maps clear in O(1).
		b.curNode = id
		b.gen = id + 1

		// Record the declaring file bit index for this package-level object.
		declFile := b.declFiles[obj]
		if declFile == "" {
			if fn, ok := obj.(*types.Func); ok {
				if decl := functionDeclForObject(b.semPkg, fn); decl != nil {
					declFile = sourcePos(b.semPkg.source, decl.Pos()).file
				}
			}
		}
		if fileID, ok := b.fileIDByPath[declFile]; ok {
			b.directFile[id] = fileID
		}

		// Expand direct type and method dependencies of the node.
		b.expandObject(obj, true)
	}
}

// expandObject records the direct dependencies of obj on the current node.
func (b *packageRefGraphBuilder) expandObject(obj types.Object, isRoot bool) {
	switch typed := obj.(type) {
	case *types.TypeName:
		b.walkTypeDeps(typed.Type())
		if named, ok := types.Unalias(typed.Type()).(*types.Named); ok {
			if structType := structUnderlyingType(named); structType != nil {
				for i := range structType.NumFields() {
					b.walkRuntimeDeps(structType.Field(i).Type())
				}
			}
			foreignRegistered := isRoot &&
				named.Obj() != nil &&
				named.Obj().Pkg() != nil &&
				named.Obj().Pkg().Path() != b.pkgPath &&
				registersNamedValueMethods(named)
			for i := range named.NumMethods() {
				method := named.Method(i)
				if foreignRegistered && method.Pkg() != nil && method.Pkg().Path() != b.pkgPath {
					if b.registeredForeignRuntime == nil {
						b.registeredForeignRuntime = make(map[types.Object][]int)
					}
					b.registeredForeignRuntime[obj] = append(b.registeredForeignRuntime[obj], b.internExt(method.Pkg().Path()))
					continue
				}
				b.addTargetObject(method, false)
			}
		}
	case *types.Var:
		b.walkTypeDeps(typed.Type())
	case *types.Const:
		b.walkTypeDeps(typed.Type())
	case *types.Func:
		signature, _ := typed.Type().(*types.Signature)
		if signature == nil {
			return
		}
		if receiver := signature.Recv(); receiver != nil {
			b.walkTypeDeps(receiver.Type())
		}
		if params := signature.Params(); params != nil {
			for i := range params.Len() {
				b.walkTypeDeps(params.At(i).Type())
			}
		}
		if results := signature.Results(); results != nil {
			for i := range results.Len() {
				b.walkTypeDeps(results.At(i).Type())
			}
		}
	}
}

// addTargetObject records a reference from curNode to obj, stopping at indexed
// local objects so each object expands once.
func (b *packageRefGraphBuilder) addTargetObject(obj types.Object, runtime bool) {
	// Ignore universe objects and normalize instantiated generic methods.
	if obj == nil || obj.Pkg() == nil {
		return
	}
	if fn, ok := obj.(*types.Func); ok && fn.Origin() != fn {
		obj = fn.Origin()
	}

	// External objects contribute only runtime imports when used as values.
	if obj.Pkg().Path() != b.pkgPath {
		if runtime {
			b.recordExtRuntime(obj.Pkg().Path())
		}
		return
	}

	// Indexed local objects add a graph edge without recursing again.
	if targetID, ok := b.nodeID[obj]; ok {
		if targetID != b.curNode {
			b.edges[b.curNode] = append(b.edges[b.curNode], targetID)
		}
		return
	}

	// Expand unindexed local objects inline so their dependencies are kept.
	b.expandObject(obj, false)
}

// addTypeName records a reference to a type name and reports whether it is
// local and whether it is indexed as its own graph node.
func (b *packageRefGraphBuilder) addTypeName(obj *types.TypeName) (bool, bool) {
	// Foreign type names contribute a type-only external import.
	if pkg := obj.Pkg(); pkg != nil && pkg.Path() != b.pkgPath {
		b.recordExtImport(pkg.Path())
		return false, false
	}

	// Indexed local type names become graph edges; unindexed ones expand inline.
	if targetID, ok := b.nodeID[obj]; ok {
		if targetID != b.curNode {
			b.edges[b.curNode] = append(b.edges[b.curNode], targetID)
		}
		return true, true
	}
	b.addTargetObject(obj, false)
	return true, false
}

// walkTypeDeps records direct type-level dependencies of typ on curNode.
func (b *packageRefGraphBuilder) walkTypeDeps(typ types.Type) {
	// Skip basic types and types already visited in this node generation.
	if _, ok := typ.(*types.Basic); ok {
		return
	}
	if typ == nil || b.seenTypes[typ] == b.gen {
		return
	}
	b.seenTypes[typ] = b.gen

	// Stop at indexed non-instantiated local types; their own nodes carry
	// their underlying and field dependencies.
	switch typed := typ.(type) {
	case *types.Alias:
		_, indexed := b.addTypeName(typed.Obj())
		typeArgs := typed.TypeArgs()
		if typeArgs != nil {
			for i := range typeArgs.Len() {
				b.walkTypeDeps(typeArgs.At(i))
			}
		}
		if !indexed || (typeArgs != nil && typeArgs.Len() != 0) || typed.Obj() == b.nodeObjs[b.curNode] {
			b.walkTypeDeps(typed.Rhs())
		}
		return
	case *types.Named:
		local, indexed := b.addTypeName(typed.Obj())
		typeArgs := typed.TypeArgs()
		if typeArgs != nil {
			for i := range typeArgs.Len() {
				b.walkTypeDeps(typeArgs.At(i))
			}
		}
		if local && (!indexed || (typeArgs != nil && typeArgs.Len() != 0) || typed.Obj() == b.nodeObjs[b.curNode]) {
			b.walkTypeDeps(typed.Underlying())
		}
		return
	}

	// Recurse through composite type constructors.
	b.walkCompositeTypeDeps(typ.Underlying())
}

// walkCompositeTypeDeps walks the component types of an unnamed underlying type.
func (b *packageRefGraphBuilder) walkCompositeTypeDeps(underlying types.Type) {
	switch typed := underlying.(type) {
	case *types.Pointer:
		b.walkTypeDeps(typed.Elem())
	case *types.Slice:
		b.walkTypeDeps(typed.Elem())
	case *types.Array:
		b.walkTypeDeps(typed.Elem())
	case *types.Map:
		b.walkTypeDeps(typed.Key())
		b.walkTypeDeps(typed.Elem())
	case *types.Chan:
		b.walkTypeDeps(typed.Elem())
	case *types.Struct:
		for i := range typed.NumFields() {
			b.walkTypeDeps(typed.Field(i).Type())
		}
	case *types.Signature:
		if params := typed.Params(); params != nil {
			for i := range params.Len() {
				b.walkTypeDeps(params.At(i).Type())
			}
		}
		if results := typed.Results(); results != nil {
			for i := range results.Len() {
				b.walkTypeDeps(results.At(i).Type())
			}
		}
	case *types.Interface:
		typed.Complete()
		for i := range typed.NumMethods() {
			b.walkTypeDeps(typed.Method(i).Type())
		}
		for i := range typed.NumEmbeddeds() {
			b.walkTypeDeps(typed.EmbeddedType(i))
		}
	}
}

// walkRuntimeDeps records direct runtime type-owner and method-set dependencies
// of typ on curNode.
func (b *packageRefGraphBuilder) walkRuntimeDeps(typ types.Type) {
	// Unnamed basic and signature types carry no runtime type owner.
	switch typ.(type) {
	case nil, *types.Basic, *types.Signature:
		return
	}
	if b.seenRuntime[typ] == b.gen {
		return
	}
	b.seenRuntime[typ] = b.gen

	// Record declared type owners, pointer method sets, and type arguments.
	switch typed := typ.(type) {
	case *types.Alias:
		b.addTargetObject(typed.Obj(), true)
		if typeArgs := typed.TypeArgs(); typeArgs != nil {
			for i := range typeArgs.Len() {
				b.walkRuntimeDeps(typeArgs.At(i))
			}
		}
		b.walkRuntimeDeps(typed.Rhs())
		return
	case *types.Named:
		b.addTargetObject(typed.Obj(), true)
		for _, method := range b.owner.pointerMethods(typed) {
			b.addTargetObject(method, true)
		}
		if typeArgs := typed.TypeArgs(); typeArgs != nil {
			for i := range typeArgs.Len() {
				b.walkRuntimeDeps(typeArgs.At(i))
			}
		}
		return
	}

	// Recurse through container element types.
	switch typed := typ.Underlying().(type) {
	case *types.Pointer:
		b.walkRuntimeDeps(typed.Elem())
	case *types.Slice:
		b.walkRuntimeDeps(typed.Elem())
	case *types.Array:
		b.walkRuntimeDeps(typed.Elem())
	case *types.Map:
		b.walkRuntimeDeps(typed.Key())
		b.walkRuntimeDeps(typed.Elem())
	case *types.Chan:
		b.walkRuntimeDeps(typed.Elem())
	}
}

// computeTarjanSCC computes strongly connected components of edges in reverse
// topological order so every dependency SCC has a smaller index than its caller.
func computeTarjanSCC(edges [][]int) ([]int, [][]int) {
	// Allocate Tarjan discovery, low-link, and SCC index slices from one slab.
	numNodes := len(edges)
	slab := make([]int, 3*numNodes)
	disc := slab[:numNodes]
	low := slab[numNodes : 2*numNodes]
	nodeSCC := slab[2*numNodes:]

	// Initialize the active recursion stack and component output slice.
	onStack := make([]bool, numNodes)
	stack := make([]int, 0, numNodes)
	sccNodes := make([][]int, 0, numNodes)
	timer := 0

	// Traverse each unvisited node to emit SCCs in reverse topological order.
	var strongConnect func(v int)
	strongConnect = func(v int) {
		// Assign discovery time and push v onto the active Tarjan stack.
		timer++
		disc[v] = timer
		low[v] = timer
		stack = append(stack, v)
		onStack[v] = true

		// Update low-link values across outgoing edges of v.
		for _, w := range edges[v] {
			if disc[w] == 0 {
				strongConnect(w)
				if low[w] < low[v] {
					low[v] = low[w]
				}
			} else if onStack[w] && disc[w] < low[v] {
				low[v] = disc[w]
			}
		}

		// Pop a completed component when v is its root.
		if low[v] == disc[v] {
			sccID := len(sccNodes)
			var members []int
			for {
				w := stack[len(stack)-1]
				stack = stack[:len(stack)-1]
				onStack[w] = false
				nodeSCC[w] = sccID
				members = append(members, w)
				if w == v {
					break
				}
			}
			sccNodes = append(sccNodes, members)
		}
	}
	for v := range numNodes {
		if disc[v] == 0 {
			strongConnect(v)
		}
	}
	return nodeSCC, sccNodes
}

// propagateSCCBitsets merges direct file and external-package bitsets across
// the SCC DAG in a single forward pass.
func propagateSCCBitsets(
	b *packageRefGraphBuilder,
	nodeSCC []int,
	sccNodes [][]int,
	fileWords int,
	extWords int,
) ([]uint64, []uint64, []uint64) {
	// Allocate all three bitset matrices from one contiguous uint64 slab.
	numSCC := len(sccNodes)
	fLen := numSCC * fileWords
	eLen := numSCC * extWords
	bitSlab := make([]uint64, fLen+2*eLen)
	sccFiles := bitSlab[:fLen]
	sccImports := bitSlab[fLen : fLen+eLen]
	sccRuntime := bitSlab[fLen+eLen:]

	// Populate each SCC from its members and OR in every dependency SCC.
	for s, members := range sccNodes {
		fBase := s * fileWords
		eBase := s * extWords
		for _, u := range members {
			if fileID := b.directFile[u]; fileID >= 0 {
				sccFiles[fBase+fileID>>6] |= 1 << (uint(fileID) & 63)
			}
			if b.directImports != nil {
				for _, extID := range b.directImports[u] {
					sccImports[eBase+extID>>6] |= 1 << (uint(extID) & 63)
				}
			}
			if b.directRuntime != nil {
				for _, extID := range b.directRuntime[u] {
					sccRuntime[eBase+extID>>6] |= 1 << (uint(extID) & 63)
				}
			}
			for _, w := range b.edges[u] {
				dep := nodeSCC[w]
				if dep == s {
					continue
				}
				dfBase := dep * fileWords
				for i := range fileWords {
					sccFiles[fBase+i] |= sccFiles[dfBase+i]
				}
				deBase := dep * extWords
				for i := range extWords {
					sccImports[eBase+i] |= sccImports[deBase+i]
					sccRuntime[eBase+i] |= sccRuntime[deBase+i]
				}
			}
		}
	}
	return sccFiles, sccImports, sccRuntime
}

// localRefCollector gathers reserved names, sibling-file hits, and external
// package imports for one source file against a precomputed packageRefIndex.
type localRefCollector struct {
	// owner provides cached pointer method sets and override facts.
	owner *LoweringOwner
	// semPkg is the semantic package containing the file.
	semPkg *semanticPackage
	// info is the package type-checker info table.
	info *types.Info
	// sourcePath is the source path of the file being analyzed.
	sourcePath string
	// refIndex is the immutable package-level dependency index.
	refIndex *packageRefIndex
	// pkgPath is the package import path.
	pkgPath string
	// sourceFileID is the bit index of sourcePath in refIndex, if emitted.
	sourceFileID int
	// hasSourceFileID reports whether sourcePath has a file bit index.
	hasSourceFileID bool
	// analysis accumulates the final per-file reference analysis.
	analysis localFileReferenceAnalysis
	// seenSCC marks SCC indices already merged into the file bitsets.
	seenSCC []uint64
	// fileBits marks sibling file bit indices reached by this file.
	fileBits []uint64
	// importBits marks external type-import bit indices reached by this file.
	importBits []uint64
	// runtimeBits marks external runtime-import bit indices reached by this file.
	runtimeBits []uint64
	// seenObjects deduplicates unindexed local objects (such as function-local types).
	seenObjects map[types.Object]bool
	// seenNamed deduplicates fast-path named types with a concrete pointer map.
	seenNamed map[*types.Named]bool
	// seenTypes deduplicates composite or unindexed types in addTypeDeps.
	seenTypes map[types.Type]bool
	// seenRuntimeWithMethods deduplicates types visited with pointer methods.
	seenRuntimeWithMethods map[types.Type]bool
	// seenRuntimeOwners deduplicates types visited without pointer methods.
	seenRuntimeOwners map[types.Type]bool
	// returnStack tracks enclosing function interface result tuples without
	// re-walking function bodies.
	returnStackBuf [8]*types.Tuple
	returnStack    []*types.Tuple
	// returnFrames tracks AST nodes that pushed an entry onto returnStack.
	returnFrameBuf [64]bool
	returnFrames   []bool
	// hasInstances caches len(info.Instances) != 0 to skip empty map lookups.
	hasInstances bool
	// addRuntimeDepsFn caches the bound addRuntimeTypeDeps callback once per file.
	addRuntimeDepsFn func(types.Type)
}

// newLocalRefCollector initializes a per-file collector backed by refIndex.
func newLocalRefCollector(
	owner *LoweringOwner,
	semPkg *semanticPackage,
	sourcePath string,
	refIndex *packageRefIndex,
) *localRefCollector {
	// Allocate all four bitsets from one contiguous uint64 slab.
	sccWords := (refIndex.numSCC + 63) / 64
	fWords := refIndex.fileWords
	eWords := refIndex.extWords
	slab := make([]uint64, sccWords+fWords+2*eWords)

	// Initialize the per-file collector with sliced bitset views.
	sourceFileID, hasSourceFileID := refIndex.fileIDByPath[sourcePath]
	c := &localRefCollector{
		owner:           owner,
		semPkg:          semPkg,
		info:            semPkg.source.TypesInfo,
		sourcePath:      sourcePath,
		refIndex:        refIndex,
		pkgPath:         refIndex.pkgPath,
		sourceFileID:    sourceFileID,
		hasSourceFileID: hasSourceFileID,
		analysis: localFileReferenceAnalysis{
			reservedNames:   make(map[string]bool),
			aliasSources:    make(map[string]string),
			implicitImports: make(map[string]bool),
			implicitRuntime: make(map[string]bool),
		},
		seenSCC:      slab[:sccWords],
		fileBits:     slab[sccWords : sccWords+fWords],
		importBits:   slab[sccWords+fWords : sccWords+fWords+eWords],
		runtimeBits:  slab[sccWords+fWords+eWords:],
		hasInstances: len(semPkg.source.TypesInfo.Instances) != 0,
	}
	c.returnStack = c.returnStackBuf[:0]
	c.returnFrames = c.returnFrameBuf[:0]
	c.addRuntimeDepsFn = c.addRuntimeTypeDeps
	return c
}

// mergeSCC ORs the precomputed file and external-package bitsets for scc once.
func (c *localRefCollector) mergeSCC(scc int) {
	// Skip SCCs already merged for this file.
	word := scc >> 6
	mask := uint64(1) << (uint(scc) & 63)
	if c.seenSCC[word]&mask != 0 {
		return
	}
	c.seenSCC[word] |= mask

	// Merge sibling-file and external-package dependency bitsets.
	fBase := scc * c.refIndex.fileWords
	for i := range c.refIndex.fileWords {
		c.fileBits[i] |= c.refIndex.sccFiles[fBase+i]
	}
	eBase := scc * c.refIndex.extWords
	for i := range c.refIndex.extWords {
		c.importBits[i] |= c.refIndex.sccImports[eBase+i]
		c.runtimeBits[i] |= c.refIndex.sccRuntime[eBase+i]
	}
}

// addRegisteredForeignRuntime adds foreign runtime imports for a local alias
// to a foreign named value type when analyzed in its declaring file.
func (c *localRefCollector) addRegisteredForeignRuntime(obj types.Object) {
	if len(c.refIndex.registeredForeignRuntime) == 0 || c.refIndex.declFiles[obj] != c.sourcePath {
		return
	}
	for _, extID := range c.refIndex.registeredForeignRuntime[obj] {
		c.importBits[extID>>6] |= 1 << (uint(extID) & 63)
		c.runtimeBits[extID>>6] |= 1 << (uint(extID) & 63)
	}
}

// addObject records dependencies of obj, resolving indexed package-level
// objects via O(1) bitset merges.
func (c *localRefCollector) addObject(obj types.Object, runtime bool) {
	// Ignore universe objects and normalize instantiated generic methods.
	if obj == nil || obj.Pkg() == nil {
		return
	}
	if fn, ok := obj.(*types.Func); ok && fn.Origin() != fn {
		obj = fn.Origin()
	}

	// External objects contribute runtime imports when referenced as values.
	if obj.Pkg().Path() != c.pkgPath {
		if runtime {
			c.analysis.implicitImports[obj.Pkg().Path()] = true
			c.analysis.implicitRuntime[obj.Pkg().Path()] = true
		}
		return
	}

	// Indexed package-level objects resolve via precomputed SCC bitsets.
	if scc, ok := c.refIndex.objSCC[obj]; ok {
		c.mergeSCC(scc)
		c.addRegisteredForeignRuntime(obj)
		return
	}

	// Expand unindexed local objects (such as function-local types) once.
	if c.seenObjects[obj] {
		return
	}
	if c.seenObjects == nil {
		c.seenObjects = make(map[types.Object]bool)
	}
	c.seenObjects[obj] = true
	c.expandUnindexedObject(obj)
}

// expandUnindexedObject walks the dependencies of an unindexed local object.
func (c *localRefCollector) expandUnindexedObject(obj types.Object) {
	switch typed := obj.(type) {
	case *types.TypeName:
		c.addTypeDeps(typed.Type())
		if named, ok := types.Unalias(typed.Type()).(*types.Named); ok {
			if structType := structUnderlyingType(named); structType != nil {
				for i := range structType.NumFields() {
					c.addRuntimeTypeDeps(structType.Field(i).Type())
				}
			}
			for i := range named.NumMethods() {
				c.addObject(named.Method(i), false)
			}
		}
	case *types.Var:
		c.addTypeDeps(typed.Type())
	case *types.Const:
		c.addTypeDeps(typed.Type())
	case *types.Func:
		signature, _ := typed.Type().(*types.Signature)
		if signature == nil {
			return
		}
		if receiver := signature.Recv(); receiver != nil {
			c.addTypeDeps(receiver.Type())
		}
		if params := signature.Params(); params != nil {
			for i := range params.Len() {
				c.addTypeDeps(params.At(i).Type())
			}
		}
		if results := signature.Results(); results != nil {
			for i := range results.Len() {
				c.addTypeDeps(results.At(i).Type())
			}
		}
	}
}

// addTypeDeps records type-level dependencies of typ without allocating maps
// for common pointers, basic types, and indexed named types.
func (c *localRefCollector) addTypeDeps(typ types.Type) {
	// Fast-path pointers, basic types, and named types before touching seenTypes.
	for {
		switch typed := typ.(type) {
		case nil, *types.Basic:
			return
		case *types.Pointer:
			typ = typed.Elem()
			continue
		case *types.Named:
			if c.addNamedTypeDepsFast(typed) {
				return
			}
		}
		break
	}

	// Deduplicate composite, alias, and unindexed local types.
	if c.seenTypes[typ] {
		return
	}
	if c.seenTypes == nil {
		c.seenTypes = make(map[types.Type]bool)
	}
	c.seenTypes[typ] = true

	// Handle aliases and unindexed named types, then unnamed composites.
	switch typed := typ.(type) {
	case *types.Alias:
		c.addAliasTypeDeps(typed)
		return
	case *types.Named:
		c.addObject(typed.Obj(), false)
		if typeArgs := typed.TypeArgs(); typeArgs != nil {
			for i := range typeArgs.Len() {
				c.addTypeDeps(typeArgs.At(i))
			}
		}
		c.addTypeDeps(typed.Underlying())
		return
	}
	c.addCompositeTypeDeps(typ.Underlying())
}

// addNamedTypeDepsFast handles foreign and indexed local named types directly
// and reports whether typ was fully resolved.
func (c *localRefCollector) addNamedTypeDepsFast(typed *types.Named) bool {
	// Skip named types already visited by this collector.
	if c.seenNamed[typed] {
		return true
	}

	// Foreign named types record their package and any type arguments.
	obj := typed.Obj()
	typeArgs := typed.TypeArgs()
	hasArgs := typeArgs != nil && typeArgs.Len() != 0
	if pkg := obj.Pkg(); pkg != nil && pkg.Path() != c.pkgPath {
		if c.seenNamed == nil {
			c.seenNamed = make(map[*types.Named]bool, 32)
		}
		c.seenNamed[typed] = true
		c.analysis.implicitImports[pkg.Path()] = true
		if hasArgs {
			for i := range typeArgs.Len() {
				c.addTypeDeps(typeArgs.At(i))
			}
		}
		return true
	}

	// Indexed local named types merge their SCC directly; instantiated forms
	// also visit their type arguments and substituted underlying type.
	scc, ok := c.refIndex.objSCC[obj]
	if !ok {
		return false
	}
	if c.seenNamed == nil {
		c.seenNamed = make(map[*types.Named]bool, 32)
	}
	c.seenNamed[typed] = true
	c.mergeSCC(scc)
	c.addRegisteredForeignRuntime(obj)
	if hasArgs {
		for i := range typeArgs.Len() {
			c.addTypeDeps(typeArgs.At(i))
		}
		c.addTypeDeps(typed.Underlying())
	}
	return true
}

// addAliasTypeDeps records type dependencies of an alias type.
func (c *localRefCollector) addAliasTypeDeps(typed *types.Alias) {
	// Resolve the alias declaration via foreign import, SCC, or local object.
	obj := typed.Obj()
	typeArgs := typed.TypeArgs()
	hasArgs := typeArgs != nil && typeArgs.Len() != 0
	if pkg := obj.Pkg(); pkg != nil && pkg.Path() != c.pkgPath {
		c.analysis.implicitImports[pkg.Path()] = true
	} else if scc, ok := c.refIndex.objSCC[obj]; ok {
		c.mergeSCC(scc)
		c.addRegisteredForeignRuntime(obj)
		if !hasArgs {
			return
		}
	} else {
		c.addObject(obj, false)
	}

	// Walk instantiated type arguments and the aliased right-hand type.
	if hasArgs {
		for i := range typeArgs.Len() {
			c.addTypeDeps(typeArgs.At(i))
		}
	}
	c.addTypeDeps(typed.Rhs())
}

// addCompositeTypeDeps walks the component types of an unnamed underlying type.
func (c *localRefCollector) addCompositeTypeDeps(underlying types.Type) {
	switch typed := underlying.(type) {
	case *types.Pointer:
		c.addTypeDeps(typed.Elem())
	case *types.Slice:
		c.addTypeDeps(typed.Elem())
	case *types.Array:
		c.addTypeDeps(typed.Elem())
	case *types.Map:
		c.addTypeDeps(typed.Key())
		c.addTypeDeps(typed.Elem())
	case *types.Chan:
		c.addTypeDeps(typed.Elem())
	case *types.Struct:
		for i := range typed.NumFields() {
			c.addTypeDeps(typed.Field(i).Type())
		}
	case *types.Signature:
		if params := typed.Params(); params != nil {
			for i := range params.Len() {
				c.addTypeDeps(params.At(i).Type())
			}
		}
		if results := typed.Results(); results != nil {
			for i := range results.Len() {
				c.addTypeDeps(results.At(i).Type())
			}
		}
	case *types.Interface:
		typed.Complete()
		for i := range typed.NumMethods() {
			c.addTypeDeps(typed.Method(i).Type())
		}
		for i := range typed.NumEmbeddeds() {
			c.addTypeDeps(typed.EmbeddedType(i))
		}
	}
}

// addRuntimeTypeDeps records runtime type-owner and pointer-method dependencies.
func (c *localRefCollector) addRuntimeTypeDeps(typ types.Type) {
	c.visitRuntimeTypeDeps(typ, true)
}

// addRuntimeTypeOwnerDeps records runtime type-owner dependencies without
// expanding pointer method sets.
func (c *localRefCollector) addRuntimeTypeOwnerDeps(typ types.Type) {
	c.visitRuntimeTypeDeps(typ, false)
}

// visitRuntimeTypeDeps walks runtime type dependencies using the appropriate
// per-mode visited set.
func (c *localRefCollector) visitRuntimeTypeDeps(typ types.Type, withMethods bool) {
	// Skip types with no runtime type owner or already visited in this mode.
	switch typ.(type) {
	case nil, *types.Basic, *types.Signature:
		return
	}
	if withMethods {
		if c.seenRuntimeWithMethods[typ] {
			return
		}
		if c.seenRuntimeWithMethods == nil {
			c.seenRuntimeWithMethods = make(map[types.Type]bool)
		}
		c.seenRuntimeWithMethods[typ] = true
	} else {
		if c.seenRuntimeOwners[typ] {
			return
		}
		if c.seenRuntimeOwners == nil {
			c.seenRuntimeOwners = make(map[types.Type]bool)
		}
		c.seenRuntimeOwners[typ] = true
	}

	// Record declared type owners, optional method sets, and type arguments.
	switch typed := typ.(type) {
	case *types.Alias:
		c.addObject(typed.Obj(), true)
		if typeArgs := typed.TypeArgs(); typeArgs != nil {
			for i := range typeArgs.Len() {
				c.visitRuntimeTypeDeps(typeArgs.At(i), withMethods)
			}
		}
		c.visitRuntimeTypeDeps(typed.Rhs(), withMethods)
		return
	case *types.Named:
		c.addObject(typed.Obj(), true)
		if withMethods {
			for _, method := range c.owner.pointerMethods(typed) {
				c.addObject(method, true)
			}
		}
		if typeArgs := typed.TypeArgs(); typeArgs != nil {
			for i := range typeArgs.Len() {
				c.visitRuntimeTypeDeps(typeArgs.At(i), withMethods)
			}
		}
		return
	}

	// Recurse through container element types.
	switch typed := typ.Underlying().(type) {
	case *types.Pointer:
		c.visitRuntimeTypeDeps(typed.Elem(), withMethods)
	case *types.Slice:
		c.visitRuntimeTypeDeps(typed.Elem(), withMethods)
	case *types.Array:
		c.visitRuntimeTypeDeps(typed.Elem(), withMethods)
	case *types.Map:
		c.visitRuntimeTypeDeps(typed.Key(), withMethods)
		c.visitRuntimeTypeDeps(typed.Elem(), withMethods)
	case *types.Chan:
		c.visitRuntimeTypeDeps(typed.Elem(), withMethods)
	}
}

// addNamedResultDeps adds runtime type dependencies for named function results.
func (c *localRefCollector) addNamedResultDeps(fn *ast.FuncType) {
	if fn == nil || fn.Results == nil {
		return
	}
	for _, field := range fn.Results.List {
		if len(field.Names) != 0 {
			c.addRuntimeTypeDeps(c.info.TypeOf(field.Type))
		}
	}
}

// interfaceResultTuple returns signature.Results() if at least one result is an
// interface type, or nil otherwise.
func interfaceResultTuple(signature *types.Signature) *types.Tuple {
	// Return results only when at least one result slot has an interface type.
	if signature == nil {
		return nil
	}
	results := signature.Results()
	if results == nil || results.Len() == 0 {
		return nil
	}
	for idx := range results.Len() {
		if typeIsInterface(results.At(idx).Type()) {
			return results
		}
	}
	return nil
}

// inspect visits each AST node of the file or its hoisted methods.
func (c *localRefCollector) inspect(node ast.Node) bool {
	if node == nil {
		last := len(c.returnFrames) - 1
		if c.returnFrames[last] {
			c.returnStack = c.returnStack[:len(c.returnStack)-1]
		}
		c.returnFrames = c.returnFrames[:last]
		return true
	}

	// Leaf nodes have no children, so return false to skip ast.Walk's switch
	// and exit callback.
	switch typed := node.(type) {
	case *ast.Ident:
		c.inspectIdent(typed)
		return false
	case *ast.BasicLit:
		return false
	case *ast.SelectorExpr:
		c.inspectSelector(typed)
	case *ast.CallExpr:
		c.inspectCall(typed)
	case *ast.AssignStmt:
		if typed.Tok == token.ASSIGN {
			c.inspectAssignInterfaceDeps(typed)
		}
	case *ast.ReturnStmt:
		if n := len(c.returnStack); n != 0 {
			if results := c.returnStack[n-1]; results != nil {
				c.inspectReturnInterfaceDeps(results, typed.Results)
			}
		}
	case *ast.ValueSpec:
		if typed.Type != nil {
			target := c.info.TypeOf(typed.Type)
			if len(typed.Values) == 0 {
				c.addRuntimeTypeDeps(target)
			} else if target != nil && typeIsInterface(target) {
				c.inspectSingleTargetValues(target, len(typed.Names), typed.Values)
			}
		}
	case *ast.CompositeLit:
		c.addRuntimeTypeDeps(c.info.TypeOf(typed))
		addCompositeInterfaceValueDeps(c.info, typed, c.addRuntimeDepsFn)
	case *ast.SendStmt:
		if ch, ok := types.Unalias(c.info.TypeOf(typed.Chan)).Underlying().(*types.Chan); ok {
			if elem := ch.Elem(); elem != nil && typeIsInterface(elem) {
				c.addRuntimeTypeDeps(c.info.TypeOf(typed.Value))
			}
		}
	case *ast.FuncDecl:
		var res *types.Tuple
		if typed.Body != nil {
			c.addNamedResultDeps(typed.Type)
			if obj := c.info.Defs[typed.Name]; obj != nil {
				if sig, ok := obj.Type().(*types.Signature); ok {
					res = interfaceResultTuple(sig)
				}
			}
		}
		c.returnStack = append(c.returnStack, res)
		c.returnFrames = append(c.returnFrames, true)
		return true
	case *ast.FuncLit:
		c.addNamedResultDeps(typed.Type)
		var res *types.Tuple
		if typed.Body != nil {
			if sig, ok := types.Unalias(c.info.TypeOf(typed)).(*types.Signature); ok {
				res = interfaceResultTuple(sig)
			}
		}
		c.returnStack = append(c.returnStack, res)
		c.returnFrames = append(c.returnFrames, true)
		return true
	}

	c.returnFrames = append(c.returnFrames, false)
	return true
}

func (c *localRefCollector) inspectAssignInterfaceDeps(typed *ast.AssignStmt) {
	if len(typed.Rhs) == len(typed.Lhs) {
		for idx, lhs := range typed.Lhs {
			if target := c.info.TypeOf(lhs); target != nil && typeIsInterface(target) {
				c.addRuntimeTypeDeps(c.info.TypeOf(typed.Rhs[idx]))
			}
		}
		return
	}
	if len(typed.Rhs) != 1 {
		return
	}
	var tuple *types.Tuple
	for idx, lhs := range typed.Lhs {
		target := c.info.TypeOf(lhs)
		if target == nil || !typeIsInterface(target) {
			continue
		}
		if tuple == nil {
			var ok bool
			tuple, ok = c.info.TypeOf(typed.Rhs[0]).(*types.Tuple)
			if !ok || tuple.Len() != len(typed.Lhs) {
				return
			}
		}
		c.addRuntimeTypeDeps(tuple.At(idx).Type())
	}
}

func (c *localRefCollector) inspectReturnInterfaceDeps(results *types.Tuple, values []ast.Expr) {
	// Record runtime type dependencies for return expressions converting to interfaces.
	n := results.Len()
	if len(values) == n {
		for idx, value := range values {
			if target := results.At(idx).Type(); target != nil && typeIsInterface(target) {
				c.addRuntimeTypeDeps(c.info.TypeOf(value))
			}
		}
		return
	}
	if len(values) != 1 {
		return
	}
	tuple, ok := c.info.TypeOf(values[0]).(*types.Tuple)
	if !ok || tuple.Len() != n {
		return
	}
	for idx := range n {
		if target := results.At(idx).Type(); target != nil && typeIsInterface(target) {
			c.addRuntimeTypeDeps(tuple.At(idx).Type())
		}
	}
}

func (c *localRefCollector) inspectSingleTargetValues(target types.Type, count int, values []ast.Expr) {
	// Match either positional values or a single multi-return tuple against target.
	if len(values) == count {
		for _, value := range values {
			c.addRuntimeTypeDeps(c.info.TypeOf(value))
		}
		return
	}
	if len(values) != 1 {
		return
	}
	tuple, ok := c.info.TypeOf(values[0]).(*types.Tuple)
	if !ok || tuple.Len() != count {
		return
	}
	for idx := range count {
		c.addRuntimeTypeDeps(tuple.At(idx).Type())
	}
}

// inspectIdent records reserved names, generic instantiations, and value/type
// references for one identifier. It reports true when expression-type lookup
// handled the identifier completely.
func (c *localRefCollector) inspectIdent(typed *ast.Ident) bool {
	// Reserve locally defined identifiers so generated imports never collide.
	obj := c.info.Defs[typed]
	if obj != nil {
		if _, ok := obj.(*types.PkgName); !ok {
			name := safeIdentifier(obj.Name())
			if name != "_" {
				c.analysis.reservedNames[name] = true
			}
		}
	}

	// Record runtime descriptors for generic instantiation type arguments.
	if c.hasInstances {
		if instance, ok := c.info.Instances[typed]; ok && instance.TypeArgs != nil {
			for typeArg := range instance.TypeArgs.Types() {
				c.addRuntimeTypeDeps(typeArg)
			}
		}
	}

	// Follow TypeOf precedence: expression type first, then def, then use.
	if tv, ok := c.info.Types[typed]; ok {
		if tv.IsValue() {
			if use := c.info.Uses[typed]; use != nil {
				if v, ok := use.(*types.Var); ok && v.Pkg() != nil && v.Pkg().Path() == c.pkgPath && !v.IsField() && v.Parent() != v.Pkg().Scope() {
					c.addTypeDeps(tv.Type)
					return true
				}
				c.addObject(use, true)
			}
		}
		c.addTypeDeps(tv.Type)
		return true
	}
	if obj == nil {
		obj = c.info.Uses[typed]
	}
	if obj != nil {
		c.addTypeDeps(obj.Type())
	}
	return false
}

// inspectSelector records field, method, and package-qualified selector deps.
func (c *localRefCollector) inspectSelector(typed *ast.SelectorExpr) {
	// Resolve struct/interface selections or package-qualified identifiers.
	if selection := c.info.Selections[typed]; selection != nil {
		switch selection.Kind() {
		case types.FieldVal, types.MethodVal, types.MethodExpr:
			c.addObject(selection.Obj(), true)
			if selection.Kind() != types.FieldVal {
				c.addRuntimeTypeOwnerDeps(selection.Recv())
			}
		default:
			c.addObject(selection.Obj(), false)
		}
		c.addTypeDeps(selection.Obj().Type())
	} else if obj := c.info.Uses[typed.Sel]; obj != nil {
		if tv, ok := c.info.Types[typed]; ok && tv.IsValue() {
			c.addObject(obj, true)
		}
		c.addTypeDeps(obj.Type())
	}

	// Dereferencing a pointer selector also needs its pointee type.
	if pointer, ok := types.Unalias(c.info.TypeOf(typed.X)).Underlying().(*types.Pointer); ok {
		c.addTypeDeps(pointer.Elem())
	}
}

// inspectCall records runtime type dependencies for builtins, type conversions,
// and call targets while looking up typed.Fun once.
func (c *localRefCollector) inspectCall(typed *ast.CallExpr) {
	// Builtins new and make construct zero values of their type arguments.
	if ident, ok := ast.Unparen(typed.Fun).(*ast.Ident); ok {
		if ident.Name == "new" {
			for _, arg := range typed.Args {
				c.addRuntimeTypeDeps(c.info.TypeOf(arg))
			}
		} else if ident.Name == "make" && len(typed.Args) != 0 {
			c.addRuntimeTypeDeps(c.info.TypeOf(typed.Args[0]))
		}
	}

	// Record reflect.TypeFor runtime deps.
	addReflectTypeForRuntimeDeps(c.info, typed, c.addRuntimeDepsFn)

	// Resolve typed.Fun once for type conversions, interface args, and callee deps.
	funTV, hasFunTV := c.info.Types[typed.Fun]
	if hasFunTV && funTV.IsType() {
		if len(typed.Args) == 1 && funTV.Type != nil && typeIsInterface(funTV.Type) {
			c.addRuntimeTypeDeps(c.info.TypeOf(typed.Args[0]))
		}
		c.addRuntimeTypeDeps(funTV.Type)
		return
	}
	var funType types.Type
	if hasFunTV {
		funType = funTV.Type
	} else {
		funType = c.info.TypeOf(typed.Fun)
	}
	if funType != nil {
		if sig, ok := types.Unalias(funType).(*types.Signature); ok && sig.Params() != nil {
			params := sig.Params()
			for idx, arg := range typed.Args {
				paramIdx := idx
				if sig.Variadic() && paramIdx >= params.Len()-1 {
					paramIdx = params.Len() - 1
				}
				if paramIdx < 0 || paramIdx >= params.Len() {
					continue
				}
				paramType := params.At(paramIdx).Type()
				if sig.Variadic() && idx >= params.Len()-1 {
					if slice, ok := types.Unalias(paramType).Underlying().(*types.Slice); ok {
						paramType = slice.Elem()
					}
				}
				if typeIsInterface(paramType) {
					c.addRuntimeTypeDeps(c.info.TypeOf(arg))
				}
			}
		}
		c.addRuntimeTypeDeps(funType)
	}
}

// materializeBitsets decodes reached sibling files and external package bitsets
// into c.analysis.
func (c *localRefCollector) materializeBitsets() {
	// Populate sibling file imports, skipping the current file itself.
	for wordIdx, word := range c.fileBits {
		for word != 0 {
			bit := bits.TrailingZeros64(word)
			word &= word - 1
			fileID := wordIdx*64 + bit
			if c.hasSourceFileID && fileID == c.sourceFileID {
				continue
			}
			c.analysis.aliasSources[c.refIndex.fileAliases[fileID]] = c.refIndex.fileSources[fileID]
		}
	}

	// Populate implicit external type-only imports.
	for wordIdx, word := range c.importBits {
		for word != 0 {
			bit := bits.TrailingZeros64(word)
			word &= word - 1
			extID := wordIdx*64 + bit
			c.analysis.implicitImports[c.refIndex.extPkgs[extID]] = true
		}
	}

	// Populate implicit external runtime imports.
	for wordIdx, word := range c.runtimeBits {
		for word != 0 {
			bit := bits.TrailingZeros64(word)
			word &= word - 1
			extID := wordIdx*64 + bit
			path := c.refIndex.extPkgs[extID]
			c.analysis.implicitImports[path] = true
			c.analysis.implicitRuntime[path] = true
		}
	}
}

// addLinknameImports records direct module imports for bodyless functions
// linked to Go implementations via go:linkname.
func (c *localRefCollector) addLinknameImports(file *ast.File) {
	for _, decl := range file.Decls {
		fnDecl, ok := decl.(*ast.FuncDecl)
		if !ok {
			continue
		}
		target := linknameGoTarget(c.semPkg.source, fnDecl)
		if target == nil || c.owner.facts.HasPackage(target.Pkg().Path()) {
			continue
		}
		declFile := c.semPkg.source.Fset.Position(target.Pos()).Filename
		if declFile == "" {
			continue
		}
		path := target.Pkg().Path()
		module := strings.TrimSuffix(sourceOutputName(declFile), ".ts")
		alias := "__goscript_linkname_" + safeIdentifier(path+"/"+strings.TrimSuffix(module, ".gs"))
		if c.analysis.aliases == nil {
			c.analysis.aliases = make(map[types.Object]string)
		}
		c.analysis.aliases[target] = alias
		c.analysis.aliasSources[alias] = "@goscript/" + path + "/" + module + ".js"
		c.analysis.implicitImports[path] = true
		c.analysis.implicitRuntime[path] = true
	}
}

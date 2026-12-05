package compiler

import (
	"cmp"
	"slices"
)

// PackageInitGroup is one strongly connected component in the condensed package
// initialization graph. All packages in a group must live in the same bundle
// chunk so module evaluation never crosses an initialization cycle.
type PackageInitGroup struct {
	// ID is the deterministic group identity (the lexicographically first
	// package path in Packages).
	ID string
	// Packages lists the sorted Go package paths belonging to this group.
	Packages []string
	// Dependencies lists the sorted IDs of upstream groups this group imports.
	Dependencies []string
	// Depth is the longest-path distance from leaf groups (0 for leaves).
	Depth int
}

// PackageInitPlan is the condensed acyclic initialization graph for a compiled
// program. Bundlers use it to keep cycles inside one chunk and to verify that
// chunk assignments introduce no cross-chunk circular imports.
type PackageInitPlan struct {
	// Groups are ordered topologically with dependencies before dependents.
	Groups []PackageInitGroup
	// GroupByPackage maps each package path in the graph to its group ID.
	GroupByPackage map[string]string
}

// ChunkCycleViolation describes a chunk assignment that violates acyclic
// initialization order.
type ChunkCycleViolation struct {
	// Kind is either "split-scc" (packages in one SCC assigned to different
	// chunks) or "chunk-cycle" (a directed cycle in the induced chunk graph).
	Kind string
	// Chunks lists the chunk IDs involved in the violation.
	Chunks []string
	// Packages lists the representative package paths involved in the violation.
	Packages []string
}

// BuildPackageInitPlan condenses graph into strongly connected components and
// returns a deterministic topological initialization plan.
func BuildPackageInitPlan(graph *PackageGraph) *PackageInitPlan {
	// Handle an empty or nil graph cleanly.
	if graph == nil || len(graph.Nodes) == 0 {
		return &PackageInitPlan{
			GroupByPackage: map[string]string{},
		}
	}

	// Sort package paths so Tarjan's walk visits nodes deterministically.
	pkgPaths := make([]string, 0, len(graph.Nodes))
	for _, node := range graph.Nodes {
		if node != nil && node.PkgPath != "" {
			pkgPaths = append(pkgPaths, node.PkgPath)
		}
	}
	slices.Sort(pkgPaths)
	pkgPaths = slices.Compact(pkgPaths)

	// Build normalized in-graph adjacency lists for each package.
	adj := make(map[string][]string, len(pkgPaths))
	for _, pkgPath := range pkgPaths {
		node := graph.NodesByPackagePath[pkgPath]
		if node == nil {
			continue
		}
		deps := make([]string, 0, len(node.Imports))
		for _, imp := range node.Imports {
			if imp != pkgPath && graph.NodesByPackagePath[imp] != nil {
				deps = append(deps, imp)
			}
		}
		slices.Sort(deps)
		adj[pkgPath] = slices.Compact(deps)
	}

	// Compute strongly connected components with Tarjan's algorithm.
	components := tarjanSCC(pkgPaths, adj)
	groupByPkg := make(map[string]string, len(pkgPaths))
	groupsByID := make(map[string]*PackageInitGroup, len(components))
	for _, comp := range components {
		slices.Sort(comp)
		id := comp[0]
		groupsByID[id] = &PackageInitGroup{
			ID:       id,
			Packages: comp,
		}
		for _, pkgPath := range comp {
			groupByPkg[pkgPath] = id
		}
	}

	// Condense inter-group dependency edges and reverse dependent lists.
	dependents := make(map[string][]string, len(groupsByID))
	inDegree := make(map[string]int, len(groupsByID))
	for id, group := range groupsByID {
		depSet := make(map[string]bool)
		for _, pkgPath := range group.Packages {
			for _, imp := range adj[pkgPath] {
				depID := groupByPkg[imp]
				if depID != "" && depID != id && !depSet[depID] {
					depSet[depID] = true
					group.Dependencies = append(group.Dependencies, depID)
					dependents[depID] = append(dependents[depID], id)
				}
			}
		}
		slices.Sort(group.Dependencies)
		inDegree[id] = len(group.Dependencies)
	}

	// Order groups topologically (dependencies first) with lexicographic tie
	// breaking and compute each group's longest-path depth.
	ready := make([]string, 0, len(groupsByID))
	for id, deg := range inDegree {
		if deg == 0 {
			ready = append(ready, id)
		}
	}
	slices.Sort(ready)
	ordered := make([]PackageInitGroup, 0, len(groupsByID))
	for len(ready) > 0 {
		id := ready[0]
		ready = ready[1:]
		group := groupsByID[id]
		depth := 0
		for _, depID := range group.Dependencies {
			if candidate := groupsByID[depID].Depth + 1; candidate > depth {
				depth = candidate
			}
		}
		group.Depth = depth
		ordered = append(ordered, *group)
		for _, nextID := range dependents[id] {
			inDegree[nextID]--
			if inDegree[nextID] == 0 {
				ready = insertSortedString(ready, nextID)
			}
		}
	}

	return &PackageInitPlan{
		Groups:         ordered,
		GroupByPackage: groupByPkg,
	}
}

// ValidateChunkAssignment checks that no SCC is split across chunks and that
// the induced chunk dependency graph is acyclic.
func (p *PackageInitPlan) ValidateChunkAssignment(chunkOf func(pkgPath string) string) []ChunkCycleViolation {
	if p == nil || len(p.Groups) == 0 || chunkOf == nil {
		return nil
	}

	// Verify that every package in an SCC maps to the same chunk and collect
	// each group's chunk assignment.
	var violations []ChunkCycleViolation
	groupChunk := make(map[string]string, len(p.Groups))
	chunkPkgs := make(map[string][]string)
	for _, group := range p.Groups {
		chunks := make([]string, 0, 1)
		for _, pkgPath := range group.Packages {
			chunk := chunkOf(pkgPath)
			if chunk == "" {
				continue
			}
			chunkPkgs[chunk] = append(chunkPkgs[chunk], pkgPath)
			if !slices.Contains(chunks, chunk) {
				chunks = append(chunks, chunk)
			}
		}
		slices.Sort(chunks)
		if len(chunks) > 1 {
			violations = append(violations, ChunkCycleViolation{
				Kind:     "split-scc",
				Chunks:   chunks,
				Packages: slices.Clone(group.Packages),
			})
		}
		if len(chunks) > 0 {
			groupChunk[group.ID] = chunks[0]
		}
	}

	// Build the induced chunk dependency graph across distinct chunks.
	chunkSet := make(map[string]bool, len(chunkPkgs))
	chunkAdj := make(map[string][]string)
	for _, group := range p.Groups {
		srcChunk := groupChunk[group.ID]
		if srcChunk == "" {
			continue
		}
		chunkSet[srcChunk] = true
		for _, depID := range group.Dependencies {
			dstChunk := groupChunk[depID]
			if dstChunk == "" || dstChunk == srcChunk {
				continue
			}
			chunkSet[dstChunk] = true
			if !slices.Contains(chunkAdj[srcChunk], dstChunk) {
				chunkAdj[srcChunk] = append(chunkAdj[srcChunk], dstChunk)
			}
		}
	}
	chunkIDs := make([]string, 0, len(chunkSet))
	for chunkID := range chunkSet {
		chunkIDs = append(chunkIDs, chunkID)
		slices.Sort(chunkAdj[chunkID])
	}
	slices.Sort(chunkIDs)

	// Any chunk SCC with more than one chunk represents a circular import
	// between chunks.
	for _, comp := range tarjanSCC(chunkIDs, chunkAdj) {
		if len(comp) <= 1 {
			continue
		}
		slices.Sort(comp)
		var pkgs []string
		for _, chunkID := range comp {
			pkgs = append(pkgs, chunkPkgs[chunkID]...)
		}
		slices.Sort(pkgs)
		violations = append(violations, ChunkCycleViolation{
			Kind:     "chunk-cycle",
			Chunks:   comp,
			Packages: slices.Compact(pkgs),
		})
	}

	// Sort violations deterministically by kind and chunk list.
	slices.SortFunc(violations, func(a, b ChunkCycleViolation) int {
		if c := cmp.Compare(a.Kind, b.Kind); c != 0 {
			return c
		}
		return slices.Compare(a.Chunks, b.Chunks)
	})
	return violations
}

// tarjanSCC computes strongly connected components of the directed graph
// (nodes, adj) deterministically.
func tarjanSCC(nodes []string, adj map[string][]string) [][]string {
	// Initialize Tarjan's state tables.
	index := 0
	indices := make(map[string]int, len(nodes))
	lowlink := make(map[string]int, len(nodes))
	onStack := make(map[string]bool, len(nodes))
	var stack []string
	var components [][]string

	// Define the recursive strongconnect walk.
	var strongConnect func(v string)
	strongConnect = func(v string) {
		index++
		indices[v] = index
		lowlink[v] = index
		stack = append(stack, v)
		onStack[v] = true
		for _, w := range adj[v] {
			if indices[w] == 0 {
				strongConnect(w)
				if lowlink[w] < lowlink[v] {
					lowlink[v] = lowlink[w]
				}
			} else if onStack[w] && indices[w] < lowlink[v] {
				lowlink[v] = indices[w]
			}
		}
		if lowlink[v] == indices[v] {
			var comp []string
			for {
				last := len(stack) - 1
				w := stack[last]
				stack = stack[:last]
				onStack[w] = false
				comp = append(comp, w)
				if w == v {
					break
				}
			}
			components = append(components, comp)
		}
	}

	// Visit every unvisited node in deterministic order.
	for _, node := range nodes {
		if indices[node] == 0 {
			strongConnect(node)
		}
	}
	return components
}

// insertSortedString inserts value into a sorted slice, maintaining order.
func insertSortedString(items []string, value string) []string {
	idx, _ := slices.BinarySearch(items, value)
	return slices.Insert(items, idx, value)
}

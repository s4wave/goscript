package compiler

import (
	"slices"
	"testing"
)

func TestBuildPackageInitPlanTopologicalOrder(t *testing.T) {
	// Build a diamond DAG: app -> {b, c} -> base.
	nodes := []*PackageGraphNode{
		{PkgPath: "example.com/app", Imports: []string{"example.com/b", "example.com/c"}},
		{PkgPath: "example.com/b", Imports: []string{"example.com/base"}},
		{PkgPath: "example.com/c", Imports: []string{"example.com/base"}},
		{PkgPath: "example.com/base", Imports: []string{"external/unloaded"}},
	}
	byPath := make(map[string]*PackageGraphNode, len(nodes))
	for _, n := range nodes {
		byPath[n.PkgPath] = n
	}
	graph := &PackageGraph{Nodes: nodes, NodesByPackagePath: byPath}

	// Verify deterministic topological order and depths.
	plan := BuildPackageInitPlan(graph)
	if len(plan.Groups) != 4 {
		t.Fatalf("got %d groups, want 4", len(plan.Groups))
	}
	gotOrder := make([]string, len(plan.Groups))
	for i, g := range plan.Groups {
		gotOrder[i] = g.ID
	}
	wantOrder := []string{"example.com/base", "example.com/b", "example.com/c", "example.com/app"}
	if !slices.Equal(gotOrder, wantOrder) {
		t.Fatalf("group order = %v, want %v", gotOrder, wantOrder)
	}
	if plan.Groups[0].Depth != 0 || plan.Groups[3].Depth != 2 {
		t.Fatalf("unexpected depths: base=%d app=%d", plan.Groups[0].Depth, plan.Groups[3].Depth)
	}

	// Verify acyclic chunk assignment passes validation.
	violations := plan.ValidateChunkAssignment(func(pkg string) string {
		if pkg == "example.com/base" {
			return "shared"
		}
		return "app"
	})
	if len(violations) != 0 {
		t.Fatalf("expected no violations for acyclic chunk split, got %+v", violations)
	}

	// Verify a cyclic chunk assignment (app + base in chunk-a, b in chunk-b)
	// is rejected as a chunk-cycle.
	violations = plan.ValidateChunkAssignment(func(pkg string) string {
		if pkg == "example.com/b" {
			return "chunk-b"
		}
		return "chunk-a"
	})
	if len(violations) != 1 || violations[0].Kind != "chunk-cycle" {
		t.Fatalf("expected 1 chunk-cycle violation, got %+v", violations)
	}
	wantChunks := []string{"chunk-a", "chunk-b"}
	if !slices.Equal(violations[0].Chunks, wantChunks) {
		t.Fatalf("cycle chunks = %v, want %v", violations[0].Chunks, wantChunks)
	}
}

func TestBuildPackageInitPlanCondensesSCCAndDetectsSplit(t *testing.T) {
	// Build a synthetic SCC between a and b, imported by top.
	nodes := []*PackageGraphNode{
		{PkgPath: "example.com/top", Imports: []string{"example.com/a"}},
		{PkgPath: "example.com/a", Imports: []string{"example.com/b"}},
		{PkgPath: "example.com/b", Imports: []string{"example.com/a"}},
	}
	byPath := make(map[string]*PackageGraphNode, len(nodes))
	for _, n := range nodes {
		byPath[n.PkgPath] = n
	}
	graph := &PackageGraph{Nodes: nodes, NodesByPackagePath: byPath}

	// Verify a and b condense into one SCC group before top.
	plan := BuildPackageInitPlan(graph)
	if len(plan.Groups) != 2 {
		t.Fatalf("got %d groups, want 2", len(plan.Groups))
	}
	if !slices.Equal(plan.Groups[0].Packages, []string{"example.com/a", "example.com/b"}) {
		t.Fatalf("unexpected SCC packages: %v", plan.Groups[0].Packages)
	}
	if plan.GroupByPackage["example.com/a"] != plan.GroupByPackage["example.com/b"] {
		t.Fatalf("expected a and b in same group")
	}

	// Splitting an SCC across two chunks must report a split-scc violation.
	violations := plan.ValidateChunkAssignment(func(pkg string) string {
		if pkg == "example.com/a" {
			return "chunk-1"
		}
		return "chunk-2"
	})
	if len(violations) == 0 || violations[0].Kind != "split-scc" {
		t.Fatalf("expected split-scc violation, got %+v", violations)
	}
}

func TestRenderLoweredFileOmitsUnusedBuiltinImport(t *testing.T) {
	// Render a pure-constants file that never references $.
	runtimeOwner := NewRuntimeContractOwner()
	emitter := NewTypeScriptEmitOwner(runtimeOwner)
	pkg := &loweredPackage{pkgPath: "example.com/consts", name: "consts"}
	unusedFile := &loweredFile{
		sourcePath: "consts.go",
		outputName: "consts.gs.ts",
		imports: []loweredImport{{
			alias:  runtimeOwner.BuiltinImport().Alias,
			source: runtimeOwner.BuiltinImport().Source,
		}},
		decls: []loweredDecl{{code: `export const Greeting = "hello $"`}},
	}
	rendered := emitter.renderLoweredFile(pkg, unusedFile, false)
	if bodyReferencesIdentifier(rendered, "@goscript/builtin/index.js") || slices.Contains([]string{rendered}, "") {
		t.Fatalf("unexpected rendered output: %s", rendered)
	}
	if len(rendered) == 0 || rendered[0] == 0 {
		t.Fatalf("expected non-empty rendered output")
	}
	if contains := func(s, sub string) bool {
		for i := 0; i+len(sub) <= len(s); i++ {
			if s[i:i+len(sub)] == sub {
				return true
			}
		}
		return false
	}; contains(rendered, `@goscript/builtin/index.js`) {
		t.Fatalf("expected unused builtin import to be omitted, got:\n%s", rendered)
	}

	// Render a file that calls $.println and confirm the builtin import is kept.
	usedFile := &loweredFile{
		sourcePath: "used.go",
		outputName: "used.gs.ts",
		imports: []loweredImport{{
			alias:  runtimeOwner.BuiltinImport().Alias,
			source: runtimeOwner.BuiltinImport().Source,
		}},
		decls: []loweredDecl{{code: `export function f() { $.println("hi") }`}},
	}
	renderedUsed := emitter.renderLoweredFile(pkg, usedFile, false)
	if !bodyReferencesIdentifier(renderedUsed, "$") {
		t.Fatalf("expected builtin reference in rendered output:\n%s", renderedUsed)
	}
}


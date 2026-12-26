package tsworkspace

import (
	"context"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
)

func TestOwnerWritesWorkspaceFiles(t *testing.T) {
	dir := t.TempDir()
	owner := NewOwner(dir, dir)

	if result := owner.EnsurePackageJSON(nil); result.Failed() {
		t.Fatalf("write package json: %s", result.Error)
	}
	if result := owner.WriteJSON(PhaseWorkspace, "tsconfig.json", map[string]any{
		"compilerOptions": map[string]any{
			"strict": true,
		},
	}); result.Failed() {
		t.Fatalf("write tsconfig: %s", result.Error)
	}

	for _, name := range []string{"package.json", "tsconfig.json"} {
		if _, err := os.Stat(filepath.Join(dir, name)); err != nil {
			t.Fatalf("expected %s: %v", name, err)
		}
	}
}

func TestOwnerRejectsWorkspacePathEscapes(t *testing.T) {
	dir := t.TempDir()
	owner := NewOwner(dir, dir)

	for _, name := range []string{"../escape.ts", filepath.Join("nested", "..", "..", "escape.ts"), filepath.Join(dir, "escape.ts")} {
		if result := owner.WriteFile(PhaseWorkspace, name, "escape"); !result.Failed() {
			t.Fatalf("expected %s to fail", name)
		}
	}
}

func TestOwnerRunsToolsWithCapturedOutput(t *testing.T) {
	dir := t.TempDir()
	owner := NewOwner(dir, dir)

	result := owner.RunTool(context.Background(), PhaseRuntime, dir, "go", "env", "GOVERSION")
	if result.Failed() {
		t.Fatalf("run tool: %s\n%s", result.Error, result.Output)
	}
	if result.Output == "" {
		t.Fatalf("expected captured output")
	}
	if len(result.Command) == 0 {
		t.Fatalf("expected command capture")
	}
}

func TestOwnerWritesNodeAmbientTypes(t *testing.T) {
	dir := t.TempDir()
	owner := NewOwner(dir, dir)

	if result := owner.EnsureNodeAmbientTypes(); result.Failed() {
		t.Fatalf("write node ambient types: %s", result.Error)
	}
	data, err := os.ReadFile(filepath.Join(dir, NodeAmbientTypesFile))
	if err != nil {
		t.Fatalf("read node ambient types: %v", err)
	}
	if !strings.Contains(string(data), "declare module 'node:fs'") {
		t.Fatalf("node ambient types missing node:fs declaration: %s", data)
	}
}

func TestOwnerUsesOnlyWorkspaceVisibleNodeTypes(t *testing.T) {
	dir := t.TempDir()
	if err := os.MkdirAll(filepath.Join(dir, "node_modules", "@types", "node"), 0o755); err != nil {
		t.Fatal(err.Error())
	}
	owner := NewOwner(filepath.Join(dir, "work"), dir)

	if result := owner.EnsureNodeAmbientTypes(); result.Failed() {
		t.Fatalf("write node ambient types: %s", result.Error)
	}
	data, err := os.ReadFile(filepath.Join(dir, "work", NodeAmbientTypesFile))
	if err != nil {
		t.Fatalf("read node ambient types: %v", err)
	}
	if strings.TrimSpace(string(data)) != "" {
		t.Fatalf("node ambient types should be empty when @types/node is already visible: %s", data)
	}

	// Types found only beside the tool must not suppress the workspace declarations.
	outside := t.TempDir()
	owner = NewOwner(outside, dir)
	if result := owner.EnsureNodeAmbientTypes(); result.Failed() {
		t.Fatalf("write external workspace ambient types: %s", result.Error)
	}
	data, err = os.ReadFile(filepath.Join(outside, NodeAmbientTypesFile))
	if err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(string(data), "declare module 'node:fs'") {
		t.Fatalf("external workspace lost runtime declarations: %s", data)
	}
}

func TestLineWriterSplitsLines(t *testing.T) {
	var lines []string
	w := &lineWriter{line: func(line string) { lines = append(lines, line) }}
	for _, part := range []string{"=== RUN   Test", "A\n--- PASS", ": TestA\r\n", "PASS"} {
		if _, err := w.Write([]byte(part)); err != nil {
			t.Fatal(err)
		}
	}
	if got, want := strings.Join(lines, "|"), "=== RUN   TestA|--- PASS: TestA"; got != want {
		t.Fatalf("lines before flush = %q, want %q", got, want)
	}
	w.flush()
	if got, want := strings.Join(lines, "|"), "=== RUN   TestA|--- PASS: TestA|PASS"; got != want {
		t.Fatalf("lines after flush = %q, want %q", got, want)
	}
}

func TestLineWriterSplitChunksAndCRLF(t *testing.T) {
	var got []string
	w := &lineWriter{line: func(s string) {
		got = append(got, s)
	}}
	chunks := []string{
		"first\nsecond\r",
		"\npar",
		"tial",
		" line\r\nthird\nlast",
	}
	for _, chunk := range chunks {
		n, err := w.Write([]byte(chunk))
		if err != nil || n != len(chunk) {
			t.Fatalf("Write(%q) = (%d, %v)", chunk, n, err)
		}
	}
	w.flush()
	want := []string{"first", "second", "partial line", "third", "last"}
	if !slices.Equal(got, want) {
		t.Fatalf("lineWriter lines = %q, want %q", got, want)
	}
}

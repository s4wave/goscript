package compiler

import (
	"io/fs"
	"maps"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
)

// TestAwaitDependsOnCalleeSource pins why the release matters: a call is
// awaited exactly when the source of its callee may suspend, as when a
// release adds a self test, held in a package variable, to a constructor.
func TestAwaitDependsOnCalleeSource(t *testing.T) {
	for _, tc := range []struct {
		name     string
		selfTest string
		want     string
	}{
		{name: "without self test", want: "= keys.New("},
		{name: "with self test", selfTest: "\tselfTest()\n", want: "= await keys.New("},
	} {
		t.Run(tc.name, func(t *testing.T) {
			output := compileModuleOutput(t, selfTestModule(t, tc.selfTest), "./...")
			text := mustReadOutputFile(t, output, "@goscript", "example.test", "selftest", "main.gs.ts")
			if !strings.Contains(text, tc.want) {
				t.Fatalf("missing %q:\n%s", tc.want, text)
			}
		})
	}
}

// TestCompileOutputIsDeterministic compiles one module again and again, whose
// async marks spread through package variables, closures, interfaces and
// function values, and checks that each run writes the same bytes.
func TestCompileOutputIsDeterministic(t *testing.T) {
	moduleDir := selfTestModule(t, "\tselfTest()\n")
	want := outputFiles(t, compileModuleOutput(t, moduleDir, "./..."))
	if len(want) == 0 {
		t.Fatal("no output files")
	}
	for run := range 8 {
		got := outputFiles(t, compileModuleOutput(t, moduleDir, "./..."))
		if !maps.Equal(got, want) {
			for _, name := range slices.Sorted(maps.Keys(want)) {
				if got[name] != want[name] {
					t.Errorf("run %d wrote another %s:\n%s\nwant:\n%s", run, name, got[name], want[name])
				}
			}
			t.Fatalf("run %d wrote %d files, want %d", run, len(got), len(want))
		}
	}
}

// selfTestModule writes a module whose package keys has a constructor New
// with the statements selfTest at its start.
func selfTestModule(t *testing.T, selfTest string) string {
	return writePackageGraphFixture(t, map[string]string{
		"go.mod": "module example.test/selftest\n\ngo 1.27.0\n",
		"cast/cast.go": strings.Join([]string{
			"package cast",
			"func Run(name string, f func() error) {",
			"  if err := f(); err != nil { panic(err) }",
			"  println(\"passed\", name)",
			"}",
			"",
		}, "\n"),
		"keys/keys.go": strings.Join([]string{
			"package keys",
			"import \"example.test/selftest/cast\"",
			"var selfTest = once(func() { cast.Run(\"keys\", check) })",
			"func once(f func()) func() {",
			"  done := false",
			"  return func() { if !done { done = true; f() } }",
			"}",
			"func check() error { return nil }",
			"type Key struct { seed byte }",
			"func (k *Key) Seed() byte { return k.seed }",
			"func New(seed byte) (*Key, error) {",
			selfTest + "  return &Key{seed: seed}, nil",
			"}",
			"",
		}, "\n"),
		"main.go": strings.Join([]string{
			"package main",
			"import \"example.test/selftest/keys\"",
			"type seeder interface { Seed() byte }",
			"type blocking struct { ch chan byte }",
			"func (b blocking) Seed() byte { return <-b.ch }",
			"func apply(f func(seeder) byte, values ...seeder) (sum byte) {",
			"  for _, v := range values { sum += f(v) }",
			"  return sum",
			"}",
			"func main() {",
			"  key, err := keys.New(1)",
			"  ch := make(chan byte, 1)",
			"  ch <- 2",
			"  sum := apply(func(s seeder) byte { return s.Seed() }, key, blocking{ch})",
			"  println(err == nil, sum)",
			"}",
			"",
		}, "\n"),
	})
}

// outputFiles returns the text of every file under dir by its path.
func outputFiles(t *testing.T, dir string) map[string]string {
	t.Helper()
	files := make(map[string]string)
	err := filepath.WalkDir(dir, func(path string, entry fs.DirEntry, err error) error {
		if err != nil || entry.IsDir() {
			return err
		}
		data, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		name, err := filepath.Rel(dir, path)
		files[name] = string(data)
		return err
	})
	if err != nil {
		t.Fatal(err)
	}
	return files
}

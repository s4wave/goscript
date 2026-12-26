package compiler

import (
	"context"
	"errors"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

// TestCompiledMainExits checks that the file of a compiled main, run as a
// script, ends its process as Go does: with status 0 when main returns, even
// with a timer running, and with status 2 when main panics.
func TestCompiledMainExits(t *testing.T) {
	// The runtime's dependencies come from the repository.
	bun, err := exec.LookPath("bun")
	if err != nil {
		t.Skip("bun is not installed")
	}
	modules, err := filepath.Abs("../node_modules")
	if err != nil {
		t.Fatal(err)
	}

	for _, tc := range []struct {
		name, body, want string
		status           int
	}{
		{name: "return", body: "println(\"done\")", want: "done\n"},
		{name: "panic", body: "panic(\"boom\")", want: "panic: boom\n\ngoroutine 1 [running]:", status: 2},
	} {
		t.Run(tc.name, func(t *testing.T) {
			// Compile a program that leaves a ticker running.
			dir := writePackageGraphFixture(t, map[string]string{
				"go.mod":        "module example.test/exits\n\ngo 1.27.0\n",
				"main.go":       "package main\n\nimport \"time\"\n\nfunc main() {\n\ttime.NewTicker(time.Hour)\n\t" + tc.body + "\n}\n",
				"tsconfig.json": `{"compilerOptions":{"paths":{"@goscript/*":["./output/@goscript/*"]}}}`,
			})
			if err := os.Symlink(modules, filepath.Join(dir, "node_modules")); err != nil {
				t.Fatal(err)
			}
			comp, err := NewCompiler(&Config{Dir: dir, OutputPath: filepath.Join(dir, "output")}, nil, nil)
			if err != nil {
				t.Fatal(err)
			}
			if _, err := comp.CompilePackages(t.Context(), "."); err != nil {
				t.Fatal(err)
			}

			// Run the file itself, which must end long before the ticker ticks.
			ctx, cancel := context.WithTimeout(t.Context(), 20*time.Second)
			defer cancel()
			cmd := exec.CommandContext(ctx, bun, "run", "output/@goscript/example.test/exits/main.gs.ts")
			cmd.Dir = dir
			out, err := cmd.CombinedOutput()
			if ctx.Err() != nil {
				t.Fatalf("the program did not exit: %s", out)
			}

			// Compare its status and output.
			status := 0
			if exit, ok := errors.AsType[*exec.ExitError](err); ok {
				status = exit.ExitCode()
			} else if err != nil {
				t.Fatal(err)
			}
			if status != tc.status || !strings.HasPrefix(string(out), tc.want) {
				t.Fatalf("status %d, want %d; output:\n%s\nwant prefix %q", status, tc.status, out, tc.want)
			}
		})
	}
}

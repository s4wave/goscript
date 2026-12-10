package gotest

import (
	"context"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strconv"
	"strings"
	"testing"
	"time"

	goscript "github.com/s4wave/goscript"
)

func TestRunnerRunsBrowserRuntimeBackend(t *testing.T) {
	// Report browser results with the terminal styles emitted by Vitest.
	moduleDir := writeFixture(t, map[string]string{
		"go.mod": "module example.test/browser\n\ngo 1.25.3\n",
		"value_test.go": strings.Join([]string{
			"package browser",
			"",
			"import \"testing\"",
			"",
			"func TestBrowser(t *testing.T) {}",
			"",
		}, "\n"),
	})
	workDir := filepath.Join(moduleDir, ".tmp", "browser-runtime")
	writeBrowserTestPackages(t, moduleDir)
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "vitest"), strings.Join([]string{
		"#!/bin/sh",
		"printf '\\033[22m\\033[39m" + combinedRuntimeResultPrefix + "example.test%%2Fbrowser\\t1\\t7\\tbrowser%%20ok\\n'",
		"exit 0",
		"",
	}, "\n"))

	// Run through the production runner and verify its package result.
	result, err := NewRunner().Run(context.Background(), &Request{
		Dir:            moduleDir,
		Patterns:       []string{"."},
		Timeout:        30 * time.Second,
		WorkDir:        workDir,
		RuntimeBackend: RuntimeBackendBrowser,
	})
	if err != nil {
		t.Fatalf("run browser runtime fixture: %v", err)
	}
	if !result.Passed() {
		t.Fatalf("expected browser runtime fixture to pass: %#v", result.Packages)
	}
	if got := result.Packages[0].Output; got != "browser ok" {
		t.Fatalf("expected browser runtime output, got %q", got)
	}
	config, err := os.ReadFile(filepath.Join(workDir, "vitest-browser-0.config.mts"))
	if err != nil {
		t.Fatalf("read browser vitest config: %v", err)
	}
	if !strings.Contains(string(config), "browser: \"chromium\"") {
		t.Fatalf("expected Chromium browser config, got:\n%s", config)
	}
}

func TestRunnerReportsBrowserRuntimeFailureRecord(t *testing.T) {
	// Report browser results with the terminal styles emitted by Vitest.
	moduleDir := writeFixture(t, map[string]string{
		"go.mod": "module example.test/browserfail\n\ngo 1.25.3\n",
		"value_test.go": strings.Join([]string{
			"package browserfail",
			"",
			"import \"testing\"",
			"",
			"func TestBrowser(t *testing.T) {}",
			"",
		}, "\n"),
	})
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "tsrs"), "#!/bin/sh\nexit 0\n")
	writeBrowserTestPackages(t, moduleDir)
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "vitest"), strings.Join([]string{
		"#!/bin/sh",
		"printf '\\033[22m\\033[39m" + combinedRuntimeResultPrefix + "example.test%%2Fbrowserfail\\t0\\t3\\tpage%%20exploded\\n'",
		"exit 1",
		"",
	}, "\n"))

	// Run through the production runner and verify its package result.
	result, err := NewRunner().Run(context.Background(), &Request{
		Dir:            moduleDir,
		Patterns:       []string{"."},
		Timeout:        30 * time.Second,
		RuntimeBackend: RuntimeBackendBrowser,
	})
	if err != nil {
		t.Fatalf("run browser failure fixture: %v", err)
	}
	if result.Passed() {
		t.Fatalf("expected browser runtime failure")
	}
	pkg := requirePackageResult(t, result, "example.test/browserfail")
	if pkg.Action != ActionFail || pkg.Phases.Runtime != PhaseStatusFail || pkg.Error != "page exploded" {
		t.Fatalf("unexpected browser failure result: %#v", pkg)
	}
}

func TestBrowserVitestConfigLaunchOptions(t *testing.T) {
	// Without launch options the provider keeps its defaults.
	config := renderBrowserVitestConfig(&normalizedRequest{OutputRoot: "/out"}, "runner-0.ts", "/src/pkg")
	if !strings.Contains(config, "provider: playwright(),") {
		t.Fatalf("expected default playwright provider, got:\n%s", config)
	}

	// A channel and arguments render as Playwright launch options.
	config = renderBrowserVitestConfig(&normalizedRequest{
		BrowserChannel: "chrome",
		BrowserArgs:    []string{"--enable-unsafe-webgpu", "--use-angle=metal"},
		OutputRoot:     "/out",
	}, "runner-0.ts", "/src/pkg")
	want := `provider: playwright({ launchOptions: { channel: "chrome", args: ["--enable-unsafe-webgpu", "--use-angle=metal"] } }),`
	if !strings.Contains(config, want) {
		t.Fatalf("expected %q in config, got:\n%s", want, config)
	}
}

func TestBrowserVitestConfigHostFS(t *testing.T) {
	// The host filesystem command resolves paths in the package directory.
	config := renderBrowserVitestConfig(&normalizedRequest{OutputRoot: "/out"}, "runner-0.ts", "/src/pkg")
	for _, want := range []string{
		`import { hostFS } from "./goscript-browser-hostfs.mts"`,
		`commands: { goscriptHostFS: hostFS("/src/pkg") },`,
	} {
		if !strings.Contains(config, want) {
			t.Fatalf("expected %q in config, got:\n%s", want, config)
		}
	}
}

func TestBrowserVitestConfigAPIHost(t *testing.T) {
	// The browser API server listens on, and the page opens, 127.0.0.1.
	config := renderBrowserVitestConfig(&normalizedRequest{OutputRoot: "/out"}, "runner-0.ts", "/src/pkg")
	want := `api: { host: "127.0.0.1" },`
	if !strings.Contains(config, want) {
		t.Fatalf("expected %q in config, got:\n%s", want, config)
	}
}

func TestParseCombinedRuntimeRecordsLineProtocol(t *testing.T) {
	// Parse output that mixes ordinary lines with result records.
	records, ok := parseCombinedRuntimeRecords(strings.Join([]string{
		"ordinary output",
		combinedRuntimeResultPrefix + "example.test%2Fpkg\t1\t42\tline%201%0Aline%202%09tail",
		"",
	}, "\n"))
	if !ok {
		t.Fatal("expected combined runtime record")
	}
	if len(records) != 1 {
		t.Fatalf("expected one combined runtime record, got %#v", records)
	}
	record := records[0]
	if record.PackagePath != "example.test/pkg" {
		t.Fatalf("unexpected package path: %q", record.PackagePath)
	}
	if !record.OK {
		t.Fatal("expected passing runtime record")
	}
	if record.ElapsedMS != 42 {
		t.Fatalf("unexpected elapsed ms: %d", record.ElapsedMS)
	}
	if record.Output != "line 1\nline 2\ttail" {
		t.Fatalf("unexpected output: %q", record.Output)
	}
}

func TestRunnerReportsBrowserRuntimeMissingResult(t *testing.T) {
	// Write the fixture module.
	moduleDir := writeFixture(t, map[string]string{
		"go.mod": "module example.test/browsermissing\n\ngo 1.25.3\n",
		"value_test.go": strings.Join([]string{
			"package browsermissing",
			"",
			"import \"testing\"",
			"",
			"func TestBrowser(t *testing.T) {}",
			"",
		}, "\n"),
	})
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "tsrs"), "#!/bin/sh\nexit 0\n")
	writeBrowserTestPackages(t, moduleDir)
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "vitest"), strings.Join([]string{
		"#!/bin/sh",
		"printf 'page exploded before result\\n'",
		"exit 1",
		"",
	}, "\n"))

	// Run in the browser backend.
	result, err := NewRunner().Run(context.Background(), &Request{
		Dir:            moduleDir,
		Patterns:       []string{"."},
		Timeout:        30 * time.Second,
		RuntimeBackend: RuntimeBackendBrowser,
	})
	if err != nil {
		t.Fatalf("run browser missing-result fixture: %v", err)
	}
	if result.Passed() {
		t.Fatalf("expected browser runtime failure")
	}
	pkg := requirePackageResult(t, result, "example.test/browsermissing")
	if pkg.Action != ActionFail || pkg.Phases.Runtime != PhaseStatusFail {
		t.Fatalf("unexpected browser missing-result status: %#v", pkg)
	}
	if !strings.Contains(pkg.Error, "page exploded before result") {
		t.Fatalf("expected browser process output in error, got %#v", pkg)
	}
}

func TestRunnerFallsBackToPackageScopedTypeScriptProjects(t *testing.T) {
	// Write the fixture module.
	moduleDir := writeFixture(t, map[string]string{
		"go.mod": "module example.test/packageprojects\n\ngo 1.25.3\n",
		"one/value.go": strings.Join([]string{
			"package one",
			"",
			"func Value() int { return 1 }",
			"",
		}, "\n"),
		"one/value_test.go": strings.Join([]string{
			"package one",
			"",
			"import \"testing\"",
			"",
			"func TestOne(t *testing.T) {",
			"\tif Value() != 1 {",
			"\t\tt.Fatal(\"bad value\")",
			"\t}",
			"}",
			"",
		}, "\n"),
		"two/value.go": strings.Join([]string{
			"package two",
			"",
			"func Value() int { return 2 }",
			"",
		}, "\n"),
		"two/value_test.go": strings.Join([]string{
			"package two",
			"",
			"import \"testing\"",
			"",
			"func TestTwo(t *testing.T) {",
			"\tif Value() != 2 {",
			"\t\tt.Fatal(\"bad value\")",
			"\t}",
			"}",
			"",
		}, "\n"),
	})
	workDir := filepath.Join(moduleDir, ".tmp", "package-projects")
	projectLog := filepath.Join(moduleDir, "projects.log")
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "tsrs"), strings.Join([]string{
		"#!/bin/sh",
		"project=",
		"while [ \"$#\" -gt 0 ]; do",
		"\tif [ \"$1\" = \"--project\" ]; then",
		"\t\tshift",
		"\t\tproject=\"$1\"",
		"\tfi",
		"\tshift || break",
		"done",
		"printf '%s\\n' \"$project\" >> " + strconv.Quote(projectLog),
		"if [ \"$project\" = \"tsconfig.json\" ]; then",
		"\texit 1",
		"fi",
		"exit 0",
		"",
	}, "\n"))
	writeExecutable(t, filepath.Join(moduleDir, "node_modules", ".bin", "bun"), strings.Join([]string{
		"#!/bin/sh",
		"exit 0",
		"",
	}, "\n"))

	// Run the fixture's tests.
	result, err := NewRunner().Run(context.Background(), &Request{
		Dir:         moduleDir,
		Patterns:    []string{"./..."},
		Timeout:     30 * time.Second,
		WorkDir:     workDir,
		Parallelism: 2,
	})
	if err != nil {
		t.Fatalf("run package projects fixture: %v", err)
	}
	if !result.Passed() {
		t.Fatalf("expected package projects fixture to pass: %#v", result.Packages)
	}
	data, err := os.ReadFile(projectLog)
	if err != nil {
		t.Fatalf("read project log: %v", err)
	}
	projects := string(data)
	if !strings.Contains(projects, "tsconfig.json") ||
		!strings.Contains(projects, "tsconfig-0.json") ||
		!strings.Contains(projects, "tsconfig-1.json") {
		t.Fatalf("expected aggregate project and package-scoped fallback, got:\n%s", projects)
	}
}

func TestDefaultParallelismCapsAtEight(t *testing.T) {
	previous := runtime.GOMAXPROCS(16)
	t.Cleanup(func() { runtime.GOMAXPROCS(previous) })

	if got := DefaultParallelism(); got != 8 {
		t.Fatalf("expected default parallelism cap 8, got %d", got)
	}
}

func TestNormalizeKeepsIncrementalTypeCheckExplicit(t *testing.T) {
	// A work directory alone leaves incremental type checking off.
	norm, err := (&Request{
		Patterns: []string{"./..."},
		WorkDir:  t.TempDir(),
	}).normalize()
	if err != nil {
		t.Fatalf("normalize request: %v", err)
	}
	if norm.IncrementalTypeCheck {
		t.Fatalf("expected explicit workdir alone to skip incremental typecheck cache")
	}

	// The request enables it explicitly.
	norm, err = (&Request{
		Patterns:             []string{"./..."},
		IncrementalTypeCheck: true,
	}).normalize()
	if err != nil {
		t.Fatalf("normalize incremental request: %v", err)
	}
	if !norm.IncrementalTypeCheck {
		t.Fatalf("expected incremental flag to enable typecheck cache")
	}
}

func TestNormalizeRuntimeBackend(t *testing.T) {
	// The default backend is bun.
	norm, err := (&Request{Patterns: []string{"."}}).normalize()
	if err != nil {
		t.Fatalf("normalize default runtime backend: %v", err)
	}
	if norm.RuntimeBackend != RuntimeBackendBun {
		t.Fatalf("runtime backend = %q, want %q", norm.RuntimeBackend, RuntimeBackendBun)
	}

	// The browser backend is accepted.
	norm, err = (&Request{
		Patterns:       []string{"."},
		RuntimeBackend: RuntimeBackendBrowser,
	}).normalize()
	if err != nil {
		t.Fatalf("normalize browser runtime backend: %v", err)
	}
	if norm.RuntimeBackend != RuntimeBackendBrowser {
		t.Fatalf("runtime backend = %q, want %q", norm.RuntimeBackend, RuntimeBackendBrowser)
	}

	// An unknown backend is rejected.
	if _, err := (&Request{
		Patterns:       []string{"."},
		RuntimeBackend: RuntimeBackend("deno"),
	}).normalize(); err == nil {
		t.Fatal("expected unsupported runtime backend to fail")
	}
}

func TestPackageExecutionIndexesPrioritizesLargerTestPackages(t *testing.T) {
	result := &Result{Packages: []PackageResult{
		{
			PackagePath: "example.test/small",
			Tests:       []Test{{Name: "TestSmall"}},
		},
		{
			PackagePath: "example.test/large",
			Tests: []Test{
				{Name: "TestLargeA"},
				{Name: "TestLargeB"},
				{Name: "TestLargeC"},
			},
		},
		{
			PackagePath: "example.test/medium-b",
			Tests: []Test{
				{Name: "TestMediumB1"},
				{Name: "TestMediumB2"},
			},
		},
		{
			PackagePath: "example.test/medium-a",
			Tests: []Test{
				{Name: "TestMediumA1"},
				{Name: "TestMediumA2"},
			},
		},
	}}

	got := packageExecutionIndexes(result, []int{0, 1, 2, 3})
	want := []int{1, 3, 2, 0}
	if !slices.Equal(got, want) {
		t.Fatalf("expected execution indexes %v, got %v", want, got)
	}
}

func TestRenderRunnerChangesToPackageSourceDir(t *testing.T) {
	req := &normalizedRequest{}
	runner := renderRunner(PackageResult{
		PackagePath: "example.test/pkg",
		SourceDir:   "/workspace/pkg",
		Tests: []Test{{
			Name:        "TestCwd",
			PackagePath: "example.test/pkg",
		}},
	}, req)

	if !strings.Contains(runner, "process.chdir(\"/workspace/pkg\")") {
		t.Fatalf("expected runner to chdir to package source dir: %s", runner)
	}
	if !strings.Contains(runner, "await runTests(\"example.test/pkg\"") {
		t.Fatalf("expected runner to execute package tests: %s", runner)
	}
}

func TestRenderBrowserRunnerAvoidsProcessAPIs(t *testing.T) {
	// Render a browser runner for one package.
	req := &normalizedRequest{
		RuntimeBackend: RuntimeBackendBrowser,
	}
	runner := renderPackageRunner(PackageResult{
		PackagePath: "example.test/pkg",
		SourceDir:   "/workspace/pkg",
		Tests: []Test{{
			Name:        "TestBrowser",
			PackagePath: "example.test/pkg",
		}},
	}, req)

	// The runner imports vitest and never touches process.
	if strings.Contains(runner, "process.") {
		t.Fatalf("browser runner should not use process APIs: %s", runner)
	}
	if !strings.Contains(runner, "import { test } from \"vitest\"") {
		t.Fatalf("expected browser runner to use Vitest: %s", runner)
	}
	if !strings.Contains(runner, "await runTests(\"example.test/pkg\"") {
		t.Fatalf("expected browser runner to execute package tests: %s", runner)
	}
}

func TestRenderBrowserRunnerReportsProcessExit(t *testing.T) {
	// Render a browser runner for one package.
	req := &normalizedRequest{
		RuntimeBackend: RuntimeBackendBrowser,
	}
	runner := renderPackageRunner(PackageResult{
		PackagePath: "example.test/pkg",
		SourceDir:   "/workspace/pkg",
		Tests: []Test{{
			Name:        "TestBrowser",
			PackagePath: "example.test/pkg",
		}},
	}, req)

	// The runner reports a process exit as a failure.
	if !strings.Contains(runner, "__goscriptProcessExitCode") {
		t.Fatalf("expected browser runner to classify process exit: %s", runner)
	}
	if !strings.Contains(runner, "goscript process exited with code") {
		t.Fatalf("expected browser runner to report process exit code: %s", runner)
	}
	if !strings.Contains(runner, "__goscriptOK = exitCode === 0") {
		t.Fatalf("expected zero exit to pass and nonzero exit to fail: %s", runner)
	}
}

func TestRenderBrowserRunnerHonorsPanicOnExitZero(t *testing.T) {
	req := &normalizedRequest{
		RuntimeBackend: RuntimeBackendBrowser,
		PanicOnExit0:   true,
	}
	runner := renderPackageRunner(PackageResult{
		PackagePath: "example.test/pkg",
		SourceDir:   "/workspace/pkg",
		Tests: []Test{{
			Name:        "TestBrowser",
			PackagePath: "example.test/pkg",
		}},
	}, req)

	if !strings.Contains(runner, "exitCode === 0 && true") {
		t.Fatalf("expected panic-on-exit-zero to reject os.Exit(0): %s", runner)
	}
	if !strings.Contains(runner, "unexpected os.Exit(0) during test") {
		t.Fatalf("expected panic-on-exit-zero error text: %s", runner)
	}
}

func TestRenderCombinedRunnerChangesToEachPackageSourceDir(t *testing.T) {
	// Render a combined runner for two packages.
	req := &normalizedRequest{}
	runner := renderCombinedRunner(&Result{Packages: []PackageResult{
		{
			PackagePath: "example.test/one",
			SourceDir:   "/workspace/one",
			Tests: []Test{{
				Name:        "TestOne",
				PackagePath: "example.test/one",
			}},
		},
		{
			PackagePath: "example.test/two",
			SourceDir:   "/workspace/two",
			Tests: []Test{{
				Name:        "TestTwo",
				PackagePath: "example.test/two",
			}},
		},
	}}, []int{0, 1}, req)

	// Each package runs in its own source directory.
	if !strings.Contains(runner, "await __goscriptRunPackage(\"example.test/one\", \"/workspace/one\"") {
		t.Fatalf("expected combined runner to pass first package source dir: %s", runner)
	}
	if !strings.Contains(runner, "await __goscriptRunPackage(\"example.test/two\", \"/workspace/two\"") {
		t.Fatalf("expected combined runner to pass second package source dir: %s", runner)
	}
	if !strings.Contains(runner, "process.chdir(packageDir)") {
		t.Fatalf("expected combined runner to chdir before each package: %s", runner)
	}
}

func TestRenderTypeScriptProjectDisablesAmbientTypePackages(t *testing.T) {
	// Render a package project.
	req := &normalizedRequest{
		WorkDir:    "/work",
		OutputRoot: "/work/output",
	}

	// The project disables ambient type packages.
	tsconfig := renderTypeScriptProject(req, "runner-0.ts", "tsconfig-0.json", false)
	if !strings.Contains(tsconfig, "\"types\": []") {
		t.Fatalf("expected generated tsconfig to disable ambient @types packages: %s", tsconfig)
	}
	if !strings.Contains(tsconfig, "\"goscript-node.d.ts\"") {
		t.Fatalf("expected generated tsconfig to include GoScript node ambient declarations: %s", tsconfig)
	}
	if strings.Contains(tsconfig, "\"incremental\": true") || strings.Contains(tsconfig, "\"tsBuildInfoFile\"") {
		t.Fatalf("expected generated tsconfig to keep one-shot typecheck by default: %s", tsconfig)
	}
	if strings.Contains(tsconfig, "output/**/*.ts") {
		t.Fatalf("expected generated tsconfig to typecheck from runner roots, not output globs: %s", tsconfig)
	}
}

func TestRenderBrowserTypeScriptProjectsExcludeNodeAmbientDeclarations(t *testing.T) {
	// Render the projects for the browser backend.
	req := &normalizedRequest{
		WorkDir:        "/work",
		OutputRoot:     "/work/output",
		RuntimeBackend: RuntimeBackendBrowser,
	}

	// The package project leaves out the node declarations.
	packageTSConfig := renderTypeScriptProject(req, "runner-0.ts", "tsconfig-0.json", false)
	if strings.Contains(packageTSConfig, "goscript-node.d.ts") {
		t.Fatalf("browser package tsconfig should not include node ambient declarations: %s", packageTSConfig)
	}
	if !strings.Contains(packageTSConfig, "goscript-browser.d.ts") {
		t.Fatalf("browser package tsconfig should include browser ambient declarations: %s", packageTSConfig)
	}

	// The aggregate project leaves them out too.
	aggregateTSConfig := renderRuntimeTypeScriptProject(req, false)
	if strings.Contains(aggregateTSConfig, "goscript-node.d.ts") {
		t.Fatalf("browser aggregate tsconfig should not include node ambient declarations: %s", aggregateTSConfig)
	}
	if !strings.Contains(aggregateTSConfig, "goscript-browser.d.ts") {
		t.Fatalf("browser aggregate tsconfig should include browser ambient declarations: %s", aggregateTSConfig)
	}
	for _, tsconfig := range []string{packageTSConfig, aggregateTSConfig} {
		if !strings.Contains(tsconfig, `"vitest": ["./goscript-browser.d.ts"]`) {
			t.Fatalf("browser tsconfig must resolve the test API without loading host Vitest declarations: %s", tsconfig)
		}
	}
}

func TestRenderTypeScriptProjectUsesNodeTypesWhenAvailable(t *testing.T) {
	req := &normalizedRequest{
		WorkDir:    "/work",
		OutputRoot: "/work/output",
	}

	tsconfig := renderTypeScriptProject(req, "runner-0.ts", "tsconfig-0.json", true)
	if !strings.Contains(tsconfig, "\"types\": [\"node\"]") {
		t.Fatalf("expected generated tsconfig to opt into node types: %s", tsconfig)
	}
}

func TestRenderRuntimeTypeScriptProjectDisablesEmit(t *testing.T) {
	// Render the aggregate project.
	req := &normalizedRequest{
		WorkDir:    "/work",
		OutputRoot: "/work/output",
	}

	// The aggregate project only type-checks.
	tsconfig := renderRuntimeTypeScriptProject(req, false)
	if !strings.Contains(tsconfig, "\"noEmit\": true") {
		t.Fatalf("expected aggregate tsconfig to disable emit: %s", tsconfig)
	}
	if strings.Contains(tsconfig, "\"incremental\": true") || strings.Contains(tsconfig, "\"tsBuildInfoFile\"") {
		t.Fatalf("expected aggregate tsconfig to keep one-shot typecheck by default: %s", tsconfig)
	}
	if !strings.Contains(tsconfig, "\"runner-*.ts\"") {
		t.Fatalf("expected aggregate tsconfig to typecheck generated runner roots: %s", tsconfig)
	}
	if !strings.Contains(tsconfig, "./output/@goscript/*") {
		t.Fatalf("expected aggregate tsconfig path aliases to reference output root: %s", tsconfig)
	}
	if strings.Contains(tsconfig, "output/**/*.ts") {
		t.Fatalf("expected aggregate tsconfig to typecheck from runner roots, not output globs: %s", tsconfig)
	}
}

func TestMaterializeRuntimeModuleShimsReexportsGeneratedTypeScript(t *testing.T) {
	// Write generated TypeScript for the runtime packages.
	workDir := t.TempDir()
	outputRoot := filepath.Join(workDir, "output")
	for _, name := range []string{
		"errors/index.ts",
		"github.com/s4wave/spacewave/core/plugin/space/config.gs.ts",
	} {
		path := filepath.Join(outputRoot, "@goscript", filepath.FromSlash(name))
		if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
			t.Fatalf("create output parent: %v", err)
		}
		if err := os.WriteFile(path, []byte("export const value = 1\n"), 0o644); err != nil {
			t.Fatalf("write output file: %v", err)
		}
	}

	// Materialize the module shims over it.
	req := &normalizedRequest{
		WorkDir:        workDir,
		OutputRoot:     outputRoot,
		RuntimeBackend: RuntimeBackendBun,
	}
	phase := materializeRuntimeModuleShims(req)
	if phase.Failed() {
		t.Fatalf("materialize shims: %s", phase.Error)
	}
	for _, root := range []string{workDir, outputRoot} {
		for _, name := range []string{
			"errors/index.js",
			"github.com/s4wave/spacewave/core/plugin/space/config.gs.js",
		} {
			path := filepath.Join(root, "node_modules", "@goscript", filepath.FromSlash(name))
			data, err := os.ReadFile(path)
			if err != nil {
				t.Fatalf("read shim %s: %v", name, err)
			}
			text := string(data)
			if !strings.Contains(text, ".ts\"") {
				t.Fatalf("shim should re-export generated TypeScript: %s", text)
			}
			if strings.Contains(text, workDir) {
				t.Fatalf("shim should use a portable relative import, got: %s", text)
			}
		}
	}
}

func TestRenderTypeScriptProjectsCanUseIncrementalBuildInfo(t *testing.T) {
	// Enable incremental type checking.
	req := &normalizedRequest{
		WorkDir:              "/work",
		OutputRoot:           "/work/output",
		IncrementalTypeCheck: true,
	}

	// The package project keeps its build info.
	packageTSConfig := renderTypeScriptProject(req, "runner-0.ts", "tsconfig-0.json", false)
	if !strings.Contains(packageTSConfig, "\"incremental\": true") ||
		!strings.Contains(packageTSConfig, "\"tsBuildInfoFile\": \".goscript/tsconfig-0.tsbuildinfo\"") {
		t.Fatalf("expected package tsconfig to cache package typecheck state: %s", packageTSConfig)
	}

	// The aggregate project keeps its own build info.
	aggregateTSConfig := renderRuntimeTypeScriptProject(req, false)
	if !strings.Contains(aggregateTSConfig, "\"incremental\": true") ||
		!strings.Contains(aggregateTSConfig, "\"tsBuildInfoFile\": \".goscript/tsconfig.tsbuildinfo\"") {
		t.Fatalf("expected aggregate tsconfig to cache typecheck state: %s", aggregateTSConfig)
	}
}

func requirePackageResult(t *testing.T, result *Result, packagePath string) PackageResult {
	t.Helper()

	if result != nil {
		for _, pkg := range result.Packages {
			if pkg.PackagePath == packagePath {
				return pkg
			}
		}
	}
	t.Fatalf("missing package result %q in %#v", packagePath, result)
	return PackageResult{}
}

func writeFixture(t *testing.T, files map[string]string) string {
	t.Helper()

	dir := t.TempDir()
	for name, contents := range files {
		path := filepath.Join(dir, name)
		if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
			t.Fatal(err.Error())
		}
		if err := os.WriteFile(path, []byte(contents), 0o644); err != nil {
			t.Fatal(err.Error())
		}
	}
	return dir
}

// writeBrowserTestPackages writes stub npm packages for the browser test
// dependencies, so that the runner finds them installed.
func writeBrowserTestPackages(t *testing.T, moduleDir string) {
	t.Helper()

	deps, err := goscript.BrowserTestDependencies()
	if err != nil {
		t.Fatal(err.Error())
	}
	for name := range deps {
		dir := filepath.Join(moduleDir, "node_modules", filepath.FromSlash(name))
		if err := os.MkdirAll(dir, 0o755); err != nil {
			t.Fatal(err.Error())
		}
		if err := os.WriteFile(filepath.Join(dir, "package.json"), []byte(`{"name":`+strconv.Quote(name)+`}`), 0o644); err != nil {
			t.Fatal(err.Error())
		}
	}
}

func writeExecutable(t *testing.T, path string, contents string) {
	t.Helper()

	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		t.Fatal(err.Error())
	}
	if err := os.WriteFile(path, []byte(contents), 0o755); err != nil {
		t.Fatal(err.Error())
	}
}

func TestNormalizeKeepsReportAsync(t *testing.T) {
	norm, err := (&Request{Patterns: []string{"."}, ReportAsync: true}).normalize()
	if err != nil {
		t.Fatalf("normalize request: %v", err)
	}
	if !norm.ReportAsync {
		t.Fatal("expected the async report request to be kept")
	}
}

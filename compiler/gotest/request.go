package gotest

import (
	"io"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
	"time"

	"github.com/pkg/errors"
)

// Request describes one GoScript package-test run.
type Request struct {
	// Dir is the working directory for package loading.
	Dir string
	// Patterns are Go package patterns to test.
	Patterns []string
	// BuildTags are normalized into a Go -tags build flag.
	BuildTags []string
	// OverrideDirs are additional GoScript override roots.
	OverrideDirs []string
	// ProtobufTypeScriptBinding binds .pb.go files to sibling .pb.ts files during compilation.
	ProtobufTypeScriptBinding bool
	// Run is the optional Go test name regexp.
	Run string
	// Count is the number of times to run matched tests.
	Count int
	// Bench is the optional Go benchmark name regexp; benchmarks run only
	// when it is set, as with go test -bench.
	Bench string
	// BenchTime is the minimum time to run each benchmark (default 1s).
	BenchTime time.Duration
	// Short reports true from testing.Short in generated tests.
	Short bool
	// Timeout bounds compile, typecheck, and execution.
	Timeout time.Duration
	// Verbose emits test-level output.
	Verbose bool
	// Stream receives the output of the tests as they run, when it is set
	// with Verbose and a single package is tested, as go test -v writes it,
	// rather than only in the PackageResult when the package is done. A
	// package whose output was streamed has PackageResult.Streamed set.
	Stream io.Writer
	// PanicOnExit0 makes os.Exit(0) fail like go test's -test.paniconexit0.
	PanicOnExit0 bool
	// WorkDir stores generated runner files and logs.
	WorkDir string
	// OutputRoot stores generated TypeScript packages.
	OutputRoot string
	// Parallelism limits concurrent package typecheck/runtime subprocesses.
	Parallelism int
	// RuntimeBackend selects the JavaScript host used for package runtime tests.
	RuntimeBackend RuntimeBackend
	// BrowserChannel selects an installed browser for the browser backend,
	// such as "chrome", instead of the browser that Playwright downloads.
	BrowserChannel string
	// BrowserArgs are additional command-line arguments for the browser
	// launched by the browser backend, such as "--enable-unsafe-webgpu".
	BrowserArgs []string
	// RuntimeGroups allows package runtimes to share worker Bun processes.
	RuntimeGroups bool
	// IncrementalTypeCheck reuses TypeScript build-info files inside WorkDir.
	IncrementalTypeCheck bool
	// ReportAsync asks for the async report of each compiled test binary in
	// the result (see compiler.AsyncReport).
	ReportAsync bool
	// EliminateDeadCode compiles each test binary with dead code
	// elimination, keeping all of the code of the packages under test.
	EliminateDeadCode bool
}

// normalizedRequest contains validated, absolute paths and normalized test options.
type normalizedRequest struct {
	Dir                       string
	Patterns                  []string
	BuildFlags                []string
	OverrideDirs              []string
	ProtobufTypeScriptBinding bool
	Run                       string
	Count                     int
	Bench                     string
	BenchTime                 time.Duration
	Short                     bool
	Timeout                   time.Duration
	Verbose                   bool
	Stream                    io.Writer
	PanicOnExit0              bool
	WorkDir                   string
	OutputRoot                string
	Parallelism               int
	RuntimeBackend            RuntimeBackend
	BrowserChannel            string
	BrowserArgs               []string
	RuntimeGroups             bool
	IncrementalTypeCheck      bool
	ReportAsync               bool
	EliminateDeadCode         bool

	// stream is whether the output of the tests is streamed to Stream: a
	// single package is tested (see streamsOutput).
	stream bool
}

// RuntimeBackend selects the JavaScript host used for package runtime tests.
type RuntimeBackend string

const (
	// RuntimeBackendBun runs generated package-test modules directly in Bun.
	RuntimeBackendBun RuntimeBackend = "bun"
	// RuntimeBackendBrowser runs generated package-test modules in Chromium.
	RuntimeBackendBrowser RuntimeBackend = "browser"
)

// DefaultParallelism returns the default package subprocess concurrency.
func DefaultParallelism() int {
	parallelism := runtime.GOMAXPROCS(0)
	if parallelism < 1 {
		return 1
	}
	if parallelism > 8 {
		return 8
	}
	return parallelism
}

func (r *Request) normalize() (*normalizedRequest, error) {
	if r == nil {
		return nil, errors.New("goscript test request cannot be nil")
	}

	dir := strings.TrimSpace(r.Dir)
	if dir == "" {
		dir = "."
	}
	absDir, err := filepath.Abs(dir)
	if err != nil {
		return nil, errors.Wrap(err, "resolve test working directory")
	}

	patterns := normalizePatterns(r.Patterns)
	if len(patterns) == 0 {
		return nil, errors.New("at least one Go package pattern is required")
	}

	count := r.Count
	if count == 0 {
		count = 1
	}
	if count < 0 {
		return nil, errors.New("test count must be positive")
	}

	// A zero benchmark time defaults to one second.
	benchTime := r.BenchTime
	if benchTime == 0 {
		benchTime = time.Second
	}
	if benchTime < 0 {
		return nil, errors.New("benchmark time must be positive")
	}

	buildTags := normalizeBuildTags(r.BuildTags)
	var buildFlags []string
	if len(buildTags) != 0 {
		buildFlags = append(buildFlags, "-tags="+strings.Join(buildTags, ","))
	}
	overrideDirs, err := normalizeOverrideDirs(r.OverrideDirs)
	if err != nil {
		return nil, err
	}

	workDir := strings.TrimSpace(r.WorkDir)
	if workDir != "" {
		var err error
		workDir, err = filepath.Abs(workDir)
		if err != nil {
			return nil, errors.Wrap(err, "resolve test work directory")
		}
	}

	outputRoot := strings.TrimSpace(r.OutputRoot)
	if outputRoot != "" {
		var err error
		outputRoot, err = filepath.Abs(outputRoot)
		if err != nil {
			return nil, errors.Wrap(err, "resolve test output root")
		}
	}

	parallelism := r.Parallelism
	if parallelism == 0 {
		parallelism = DefaultParallelism()
	}
	if parallelism < 0 {
		return nil, errors.New("test parallelism must be positive")
	}

	runtimeBackend := r.RuntimeBackend
	if runtimeBackend == "" {
		runtimeBackend = RuntimeBackendBun
	}
	switch runtimeBackend {
	case RuntimeBackendBun, RuntimeBackendBrowser:
	default:
		return nil, errors.Errorf("unsupported runtime backend %q", runtimeBackend)
	}

	return &normalizedRequest{
		Dir:                       absDir,
		Patterns:                  patterns,
		BuildFlags:                buildFlags,
		OverrideDirs:              overrideDirs,
		ProtobufTypeScriptBinding: r.ProtobufTypeScriptBinding,
		Run:                       strings.TrimSpace(r.Run),
		Count:                     count,
		Bench:                     strings.TrimSpace(r.Bench),
		BenchTime:                 benchTime,
		Short:                     r.Short,
		Timeout:                   r.Timeout,
		Verbose:                   r.Verbose,
		Stream:                    r.Stream,
		PanicOnExit0:              r.PanicOnExit0,
		WorkDir:                   workDir,
		OutputRoot:                outputRoot,
		Parallelism:               parallelism,
		RuntimeBackend:            runtimeBackend,
		BrowserChannel:            strings.TrimSpace(r.BrowserChannel),
		BrowserArgs:               r.BrowserArgs,
		RuntimeGroups:             r.RuntimeGroups,
		IncrementalTypeCheck:      r.IncrementalTypeCheck,
		ReportAsync:               r.ReportAsync,
		EliminateDeadCode:         r.EliminateDeadCode,
	}, nil
}

func normalizeOverrideDirs(dirs []string) ([]string, error) {
	if len(dirs) == 0 {
		return nil, nil
	}
	var normalized []string
	seen := make(map[string]bool)
	for _, dir := range dirs {
		dir = strings.TrimSpace(dir)
		if dir == "" {
			continue
		}
		abs, err := filepath.Abs(dir)
		if err != nil {
			return nil, errors.Wrap(err, "resolve override directory")
		}
		if seen[abs] {
			continue
		}
		seen[abs] = true
		normalized = append(normalized, abs)
	}
	return normalized, nil
}

func normalizePatterns(patterns []string) []string {
	if len(patterns) == 0 {
		return nil
	}
	normalized := make([]string, 0, len(patterns))
	for _, pattern := range patterns {
		pattern = strings.TrimSpace(pattern)
		if pattern != "" {
			normalized = append(normalized, pattern)
		}
	}
	return normalized
}

func normalizeBuildTags(tags []string) []string {
	seen := make(map[string]bool)
	var normalized []string
	for _, value := range tags {
		for _, tag := range strings.FieldsFunc(value, func(r rune) bool {
			return r == ',' || r == ' ' || r == '\t' || r == '\n'
		}) {
			tag = strings.TrimSpace(tag)
			if tag == "" || seen[tag] {
				continue
			}
			seen[tag] = true
			normalized = append(normalized, tag)
		}
	}
	slices.Sort(normalized)
	return normalized
}

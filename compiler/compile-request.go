package compiler

import (
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strings"
)

// DependencyMode describes how much of the loaded package graph to keep.
type DependencyMode string

const (
	// DependencyModeRequested keeps only requested package nodes.
	DependencyModeRequested DependencyMode = "requested"
	// DependencyModeAll keeps reachable dependency package nodes.
	DependencyModeAll DependencyMode = "all"
)

// RuntimeEmissionMode describes how runtime packages should be handled.
type RuntimeEmissionMode string

const (
	// RuntimeEmissionModeEmit emits required runtime packages with output.
	RuntimeEmissionModeEmit RuntimeEmissionMode = "emit"
	// RuntimeEmissionModeReference references runtime packages without emitting them.
	RuntimeEmissionModeReference RuntimeEmissionMode = "reference"
)

// CompileRequest describes one compiler invocation after adapter normalization.
type CompileRequest struct {
	// Patterns are the Go package patterns requested by the caller.
	Patterns []string
	// Dir is the working directory for package loading.
	Dir string
	// OutputPath is the root where TypeScript output would be written.
	OutputPath string
	// CacheRoot is the explicit compiler cache root. Empty disables caching.
	CacheRoot string
	// BuildFlags are forwarded to the Go package loader.
	BuildFlags []string
	// OverrideDirs are additional GoScript override roots.
	OverrideDirs []string
	// DeferredFunctions selects exported package functions loaded through dynamic imports.
	// Selected packages initialize on first invocation instead of during startup.
	DeferredFunctions []string
	// PackageBlocklist rejects package paths in the loaded dependency closure.
	PackageBlocklist []string
	// DependencyMode controls whether dependencies are included in the graph.
	DependencyMode DependencyMode
	// HostSources uses the compiler host's build constraints for source selection.
	HostSources bool
	// RuntimeEmissionMode controls runtime package emission policy.
	RuntimeEmissionMode RuntimeEmissionMode
	// ProtobufTypeScriptBinding binds .pb.go files to sibling .pb.ts files.
	ProtobufTypeScriptBinding bool
	// AdditionalBindingRoots extends the roots searched for protobuf TypeScript bindings.
	AdditionalBindingRoots []string
	// Tests controls whether package loading includes Go package-test variants.
	Tests bool
	// DisableEmitBuiltin controls whether runtime packages are emitted.
	DisableEmitBuiltin bool
	// ReportAsync asks for an async report in the result (see AsyncReport).
	// It does not change the output.
	ReportAsync bool
	// EliminateDeadCode leaves unreachable functions and methods of a
	// program build out of the output.
	EliminateDeadCode bool
	// ExternalEmbeds selects the embedded files written as separate files.
	ExternalEmbeds *ExternalEmbedPolicy
}

// CompileRequestOwner owns adapter input normalization and validation.
type CompileRequestOwner struct{}

// NewCompileRequestOwner creates a compile request owner.
func NewCompileRequestOwner() *CompileRequestOwner {
	return &CompileRequestOwner{}
}

// NewRequest builds a request from public compiler config and package patterns.
func (o *CompileRequestOwner) NewRequest(conf Config, patterns []string) *CompileRequest {
	dir := conf.Dir
	if dir == "" {
		dir = "."
	}

	dependencyMode := DependencyModeAll
	if conf.SkipDependencies {
		dependencyMode = DependencyModeRequested
	}
	cacheRoot := strings.TrimSpace(conf.CacheRoot)
	runtimeEmissionMode := RuntimeEmissionModeEmit
	if conf.DisableEmitBuiltin {
		runtimeEmissionMode = RuntimeEmissionModeReference
	}

	return &CompileRequest{
		Patterns:                  normalizePatterns(patterns),
		Dir:                       strings.TrimSpace(dir),
		OutputPath:                strings.TrimSpace(conf.OutputPath),
		CacheRoot:                 cacheRoot,
		BuildFlags:                slices.Clone(conf.BuildFlags),
		OverrideDirs:              slices.Clone(conf.OverrideDirs),
		PackageBlocklist:          normalizePackageBlocklist(conf.PackageBlocklist),
		DeferredFunctions:         normalizePackageBlocklist(conf.DeferredFunctions),
		DependencyMode:            dependencyMode,
		HostSources:               conf.HostSources,
		RuntimeEmissionMode:       runtimeEmissionMode,
		ProtobufTypeScriptBinding: conf.ProtobufTypeScriptBinding,
		AdditionalBindingRoots:    slices.Clone(conf.AdditionalBindingRoots),
		DisableEmitBuiltin:        conf.DisableEmitBuiltin,
		ReportAsync:               conf.ReportAsync,
		EliminateDeadCode:         conf.EliminateDeadCode,
		ExternalEmbeds:            normalizeExternalEmbeds(conf.ExternalEmbeds, conf.ExternalEmbedMinSize),
	}
}

// normalizeExternalEmbeds returns the policy for the given patterns, sorted
// and without duplicates, or nil if there are none.
func normalizeExternalEmbeds(patterns []string, minSize int64) *ExternalEmbedPolicy {
	var cleaned []string
	for _, pattern := range patterns {
		if pattern = strings.TrimSpace(pattern); pattern != "" {
			cleaned = append(cleaned, pattern)
		}
	}
	if len(cleaned) == 0 {
		return nil
	}
	slices.Sort(cleaned)
	return &ExternalEmbedPolicy{Patterns: slices.Compact(cleaned), MinSize: minSize}
}

// Validate returns request diagnostics that must stop compilation before output.
func (o *CompileRequestOwner) Validate(req *CompileRequest) []Diagnostic {
	if req == nil {
		return []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:nil",
			Message:  "compile request is nil",
		}}
	}

	var diagnostics []Diagnostic
	if len(req.Patterns) == 0 {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:no-packages",
			Message:  "at least one Go package pattern is required",
			Detail:   "Use goscript compile --package . from inside a Go module.",
		})
	}
	if strings.TrimSpace(req.OutputPath) == "" {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:no-output",
			Message:  "output path root must be specified",
		})
	}
	if strings.TrimSpace(req.Dir) == "" {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:no-working-dir",
			Message:  "working directory must be specified",
		})
	} else {
		info, err := os.Stat(req.Dir)
		switch {
		case err != nil:
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:working-dir",
				Message:  "working directory is not readable",
				Detail:   err.Error(),
			})
		case !info.IsDir():
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:working-dir",
				Message:  "working directory must be a directory",
			})
		case !hasGoMod(req.Dir):
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:no-module",
				Message:  "working directory is not inside a Go module",
				Detail:   "Run goscript from a directory containing go.mod, or pass --dir for a module directory.",
			})
		}
	}
	if req.DependencyMode != DependencyModeRequested && req.DependencyMode != DependencyModeAll {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:dependency-mode",
			Message:  "dependency mode is invalid",
		})
	}
	if req.HostSources && (req.DependencyMode != DependencyModeRequested || runtime.GOOS == "js") {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:host-sources",
			Message:  "host source selection requires a native compiler and --skip-dependencies",
		})
	}
	if req.RuntimeEmissionMode != RuntimeEmissionModeEmit &&
		req.RuntimeEmissionMode != RuntimeEmissionModeReference {
		diagnostics = append(diagnostics, Diagnostic{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/request:runtime-emission-mode",
			Message:  "runtime emission mode is invalid",
		})
	}
	for _, flag := range req.BuildFlags {
		if strings.TrimSpace(flag) == "" {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:empty-build-flag",
				Message:  "build flags must not contain empty values",
			})
		}
	}
	for _, dir := range req.OverrideDirs {
		dir = strings.TrimSpace(dir)
		if dir == "" {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:empty-override-dir",
				Message:  "override directories must not be empty",
			})
			continue
		}
		info, err := os.Stat(dir)
		switch {
		case err != nil:
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:override-dir",
				Message:  "override directory is not readable",
				Detail:   err.Error(),
			})
		case !info.IsDir():
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:override-dir",
				Message:  "override path must be a directory",
				Detail:   dir,
			})
		}
	}

	for _, pattern := range req.Patterns {
		trimmed := strings.TrimSpace(pattern)
		if trimmed == "" {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:empty-package",
				Message:  "package pattern must not be empty",
			})
			continue
		}
		if strings.HasSuffix(filepath.Base(trimmed), ".go") {
			diagnostics = append(diagnostics, Diagnostic{
				Severity: DiagnosticSeverityError,
				Code:     "goscript/request:single-file-unsupported",
				Message:  "single-file compilation is not supported by the v2 compiler",
				Detail:   "Use a package pattern such as . or ./path from inside a Go module.",
			})
		}
	}

	return diagnostics
}

func normalizePatterns(patterns []string) []string {
	if len(patterns) == 0 {
		return nil
	}

	normalized := make([]string, 0, len(patterns))
	for _, pattern := range patterns {
		normalized = append(normalized, strings.TrimSpace(pattern))
	}
	return normalized
}

func normalizePackageBlocklist(paths []string) []string {
	var normalized []string
	seen := make(map[string]bool)
	for _, path := range paths {
		for part := range strings.SplitSeq(path, ",") {
			part = strings.TrimSpace(part)
			if part == "" || seen[part] {
				continue
			}
			seen[part] = true
			normalized = append(normalized, part)
		}
	}
	return normalized
}

func hasGoMod(dir string) bool {
	abs, err := filepath.Abs(dir)
	if err != nil {
		return false
	}

	for {
		if _, err := os.Stat(filepath.Join(abs, "go.mod")); err == nil {
			return true
		}
		parent := filepath.Dir(abs)
		if parent == abs {
			return false
		}
		abs = parent
	}
}

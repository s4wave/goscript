package compiler

import (
	"github.com/pkg/errors"
)

// Config is the public compiler configuration.
type Config struct {
	// Dir is the working directory for the compiler.
	Dir string
	// OutputPath is the output path root.
	OutputPath string
	// CacheRoot is the explicit compiler cache root. Empty disables caching.
	CacheRoot string
	// BuildFlags are the Go build flags to use during package loading.
	BuildFlags []string
	// OverrideDirs are additional GoScript override roots.
	OverrideDirs []string
	// DeferredFunctions selects exported package functions loaded through dynamic imports.
	// Selected packages initialize on first invocation instead of during startup.
	DeferredFunctions []string
	// PackageBlocklist rejects package paths in the loaded dependency closure.
	PackageBlocklist []string
	// SkipDependencies compiles only the requested packages. By default the
	// compiler also emits every package they import, so the output runs alone.
	SkipDependencies bool
	// HostSources selects Go files for the compiler host instead of js/wasm.
	// The caller supplies imported packages, including platform services.
	// Requires SkipDependencies. Cgo remains disabled.
	HostSources bool
	// DisableEmitBuiltin controls whether runtime packages are emitted.
	DisableEmitBuiltin bool
	// ProtobufTypeScriptBinding binds .pb.go files to sibling .pb.ts files.
	ProtobufTypeScriptBinding bool
	// AdditionalBindingRoots extends the roots searched for protobuf TypeScript bindings.
	AdditionalBindingRoots []string
	// ReportAsync asks for an async report in the compilation result (see
	// AsyncReport). It does not change the output.
	ReportAsync bool
	// EliminateDeadCode leaves the functions and methods that a program
	// build cannot reach out of the output (see semantic-dead-code.go). It
	// applies only to builds of main packages.
	EliminateDeadCode bool
	// ExternalEmbeds are path.Match patterns of the base names of the files of
	// embed.FS variables that are written as separate files beside the package
	// output, which the runtime fetches when they are first opened (see
	// ExternalEmbedPolicy).
	ExternalEmbeds []string
	// ExternalEmbedMinSize is the size in bytes from which a file that matches
	// ExternalEmbeds is written as a separate file.
	ExternalEmbedMinSize int64
}

// Validate checks that the config is non-nil.
func (c *Config) Validate() error {
	if c == nil {
		return errors.New("config cannot be nil")
	}
	return nil
}

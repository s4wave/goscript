package tsworkspace

import (
	"bytes"
	"context"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strings"
	"time"

	jsoniter "github.com/aperturerobotics/json-iterator-lite"
	"github.com/pkg/errors"
)

// Phase names a TypeScript workspace execution phase.
type Phase string

const (
	// PhaseWorkspace covers workspace file preparation and tool discovery.
	PhaseWorkspace Phase = "workspace"
	// PhaseTypeCheck covers TypeScript type checking.
	PhaseTypeCheck Phase = "typecheck"
	// PhaseRuntime covers TypeScript runtime execution.
	PhaseRuntime Phase = "runtime"

	// NodeAmbientTypesFile names the GoScript runtime ambient declarations.
	NodeAmbientTypesFile = "goscript-node.d.ts"
)

// Owner owns TypeScript test workspace files, tool discovery, and execution.
type Owner struct {
	workDir string
	toolDir string
}

// NewOwner creates a TypeScript workspace owner.
func NewOwner(workDir, toolDir string) *Owner {
	return &Owner{
		workDir: workDir,
		toolDir: toolDir,
	}
}

// WorkDir returns the workspace directory.
func (o *Owner) WorkDir() string {
	if o == nil {
		return ""
	}
	return o.workDir
}

// EnsureNodeAmbientTypes writes host runtime declarations needed by emitted tests.
func (o *Owner) EnsureNodeAmbientTypes() Result {
	// Tool discovery can use another checkout; its types are not workspace-visible.
	if NodeTypesPresent(o.workDir) {
		return o.WriteFile(PhaseWorkspace, NodeAmbientTypesFile, "")
	}
	return o.WriteFile(PhaseWorkspace, NodeAmbientTypesFile, nodeAmbientTypes)
}

// WriteFile writes a workspace-relative file.
func (o *Owner) WriteFile(phase Phase, name string, data string) Result {
	// Create the workspace directory.
	if o == nil || o.workDir == "" {
		return Result{Phase: phase, Error: "TypeScript workspace directory is empty"}
	}
	if err := os.MkdirAll(o.workDir, 0o755); err != nil {
		return Result{Phase: phase, Error: errors.Wrap(err, "create TypeScript workspace").Error()}
	}

	// Write the file under its workspace path.
	path, err := o.workspacePath(name)
	if err != nil {
		return Result{Phase: phase, Error: err.Error()}
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return Result{Phase: phase, Error: errors.Wrap(err, "create TypeScript workspace file parent").Error()}
	}
	if err := os.WriteFile(path, []byte(data), 0o644); err != nil {
		return Result{Phase: phase, Error: errors.Wrap(err, "write TypeScript workspace file").Error()}
	}
	return Result{Phase: phase}
}

// WriteJSON writes an indented JSON workspace file.
func (o *Owner) WriteJSON(phase Phase, name string, value any) Result {
	data, err := renderJSON(value)
	if err != nil {
		return Result{Phase: phase, Error: err.Error()}
	}
	return o.WriteFile(phase, name, data)
}

// RunTool finds and executes a TypeScript workspace tool.
func (o *Owner) RunTool(ctx context.Context, phase Phase, dir string, name string, args ...string) Result {
	return o.RunToolLines(ctx, phase, dir, nil, name, args...)
}

// RunToolLines runs a TypeScript workspace tool as [Owner.RunTool] does,
// also calling line, if it is not nil, with each line of its output as the
// tool writes it, without its line ending.
func (o *Owner) RunToolLines(ctx context.Context, phase Phase, dir string, line func(string), name string, args ...string) Result {
	// Locate the tool, running a node script with bun when it is present.
	tool, err := o.FindTool(name)
	if err != nil {
		return Result{Phase: phase, Error: err.Error()}
	}
	if dir == "" {
		dir = o.workDir
	}
	command := append([]string{tool}, args...)
	if nodeScript(tool) {
		if bun, err := exec.LookPath("bun"); err == nil {
			command = append([]string{bun}, command...)
		}
	}

	// Run the tool in its own process group, killed with it on cancel.
	start := time.Now()
	cmd := exec.CommandContext(ctx, command[0], command[1:]...)
	configureToolCommand(cmd)
	cmd.Cancel = func() error {
		killToolCommand(cmd)
		return nil
	}
	cmd.WaitDelay = 5 * time.Second

	// Capture stdout and stderr together and run it in dir.
	// Both streams share one writer, so os/exec writes them from one
	// goroutine; line also sees the output when it is set.
	cmd.Dir = dir
	var output bytes.Buffer
	var out io.Writer = &output
	var lines *lineWriter
	if line != nil {
		lines = &lineWriter{line: line}
		out = io.MultiWriter(&output, lines)
	}
	cmd.Stdout = out
	cmd.Stderr = out

	// Run it, then pass on a last line that has no line ending.
	err = cmd.Run()
	if lines != nil {
		lines.flush()
	}

	// Report the command, its output and how long it ran.
	result := Result{
		Phase:   phase,
		Command: command,
		Output:  output.String(),
		Elapsed: time.Since(start),
	}
	if err != nil {
		result.Error = err.Error()
	}
	return result
}

// FindTool locates a TypeScript workspace tool.
func (o *Owner) FindTool(name string) (string, error) {
	// Use an absolute name as given.
	if filepath.IsAbs(name) {
		return name, nil
	}

	// Search node_modules/.bin above the tool, work and current directories,
	// then PATH.
	starts := []string{o.toolDir, o.workDir, currentWorkingDirectory()}
	for _, start := range starts {
		if start == "" {
			continue
		}
		for current := start; current != ""; current = filepath.Dir(current) {
			candidate := filepath.Join(current, "node_modules", ".bin", name)
			info, err := os.Stat(candidate)
			if err == nil && !info.IsDir() {
				return candidate, nil
			}
			if parent := filepath.Dir(current); parent == current {
				break
			}
		}
	}
	if path, err := exec.LookPath(name); err == nil {
		return path, nil
	}
	return "", errors.New(name + " not found in PATH or ancestor node_modules/.bin")
}

// nodeScript reports whether the tool is a script whose shebang names node.
// RunTool runs such scripts with Bun, which the workspace already requires, so
// hosts without Node can type check.
func nodeScript(tool string) bool {
	// Read the first line of the tool.
	f, err := os.Open(tool)
	if err != nil {
		return false
	}
	defer f.Close()
	head := make([]byte, 128)
	n, _ := f.Read(head)
	line, _, _ := bytes.Cut(head[:n], []byte("\n"))

	// Match a shebang whose interpreter or argument is node.
	if !bytes.HasPrefix(line, []byte("#!")) {
		return false
	}
	fields := strings.Fields(string(line[2:]))
	return slices.ContainsFunc(fields, func(field string) bool {
		return filepath.Base(field) == "node"
	})
}

func (o *Owner) workspacePath(name string) (string, error) {
	// Accept only a relative path that stays inside the workspace.
	if filepath.IsAbs(name) {
		return "", errors.Errorf("TypeScript workspace path must be relative: %s", name)
	}
	clean := filepath.Clean(name)
	if clean == "." || clean == ".." || strings.HasPrefix(clean, ".."+string(filepath.Separator)) {
		return "", errors.Errorf("TypeScript workspace path escapes workspace: %s", name)
	}
	return filepath.Join(o.workDir, clean), nil
}

// NodeTypeRoots returns existing @types roots visible from the provided dirs.
func NodeTypeRoots(dirs ...string) []string {
	// Take the nearest @types above each directory, once each, sorted.
	seen := make(map[string]bool)
	var roots []string
	for _, start := range append(dirs, currentWorkingDirectory()) {
		if start == "" {
			continue
		}
		for current := start; current != ""; current = filepath.Dir(current) {
			candidate := filepath.Join(current, "node_modules", "@types")
			info, err := os.Stat(candidate)
			if err == nil && info.IsDir() && !seen[candidate] {
				seen[candidate] = true
				roots = append(roots, candidate)
				break
			}
			if parent := filepath.Dir(current); parent == current {
				break
			}
		}
	}
	slices.Sort(roots)
	return roots
}

// NodeTypesPresent reports whether @types/node is visible from any provided directory.
func NodeTypesPresent(dirs ...string) bool {
	seen := make(map[string]bool)
	for _, start := range dirs {
		if start == "" {
			continue
		}
		for current := start; current != ""; current = filepath.Dir(current) {
			if seen[current] {
				if parent := filepath.Dir(current); parent == current {
					break
				}
				continue
			}
			seen[current] = true
			candidate := filepath.Join(current, "node_modules", "@types", "node")
			info, err := os.Stat(candidate)
			if err == nil && info.IsDir() {
				return true
			}
			if parent := filepath.Dir(current); parent == current {
				break
			}
		}
	}
	return false
}

func currentWorkingDirectory() string {
	wd, err := os.Getwd()
	if err != nil {
		return ""
	}
	return wd
}

const nodeAmbientTypes = `declare const process: {
  env?: Record<string, string | undefined>
  chdir?: (directory: string) => void
  cwd?: () => string
  exit?: (code?: number) => never
}

declare var gc: (() => void) | undefined

declare namespace NodeJS {
  type Timeout = ReturnType<typeof setTimeout>
}

declare module 'node:fs' {
  export function mkdirSync(...args: unknown[]): unknown
}

declare module 'node:os' {
  export function tmpdir(): string
}

declare module 'node:path' {
  export function join(...parts: string[]): string
}
`

func renderJSON(value any) (string, error) {
	// Write the value with two-space indent and a trailing newline.
	stream := jsoniter.NewStream(nil, 512, 2)
	if err := writeJSONValue(stream, value); err != nil {
		return "", errors.Wrap(err, "marshal TypeScript workspace JSON")
	}
	stream.WriteRaw("\n")
	if stream.Error != nil {
		return "", errors.Wrap(stream.Error, "marshal TypeScript workspace JSON")
	}
	return string(stream.Buffer()), nil
}

func writeJSONValue(stream *jsoniter.Stream, value any) error {
	switch typed := value.(type) {
	case nil:
		stream.WriteNil()
	case bool:
		stream.WriteBool(typed)
	case string:
		stream.WriteString(typed)
	case []string:
		stream.WriteArrayStart()
		for idx, item := range typed {
			if idx != 0 {
				stream.WriteMore()
			}
			stream.WriteString(item)
		}
		stream.WriteArrayEnd()
	case []any:
		stream.WriteArrayStart()
		for idx, item := range typed {
			if idx != 0 {
				stream.WriteMore()
			}
			if err := writeJSONValue(stream, item); err != nil {
				return err
			}
		}
		stream.WriteArrayEnd()
	case map[string]string:
		return writeJSONObject(stream, typed, func(value string) error {
			stream.WriteString(value)
			return nil
		})
	case map[string][]string:
		return writeJSONObject(stream, typed, func(value []string) error {
			return writeJSONValue(stream, value)
		})
	case map[string]any:
		return writeJSONObject(stream, typed, func(value any) error {
			return writeJSONValue(stream, value)
		})
	default:
		return errors.Errorf("unsupported TypeScript workspace JSON value %T", value)
	}
	return nil
}

func writeJSONObject[T any](stream *jsoniter.Stream, fields map[string]T, writeValue func(T) error) error {
	// Write the fields in sorted key order.
	stream.WriteObjectStart()
	keys := make([]string, 0, len(fields))
	for key := range fields {
		keys = append(keys, key)
	}
	slices.Sort(keys)
	for idx, key := range keys {
		if idx != 0 {
			stream.WriteMore()
		}
		stream.WriteObjectField(key)
		if err := writeValue(fields[key]); err != nil {
			return err
		}
	}
	stream.WriteObjectEnd()
	return nil
}

// lineWriter calls line with each complete line written to it, without
// its line ending.
type lineWriter struct {
	line    func(string)
	partial []byte
}

// Write passes each line that p completes to line, keeps the rest for the
// next Write, and never fails.
func (w *lineWriter) Write(p []byte) (int, error) {
	n := len(p)
	if len(w.partial) > 0 {
		i := bytes.IndexByte(p, '\n')
		if i < 0 {
			w.partial = append(w.partial, p...)
			return n, nil
		}
		w.partial = append(w.partial, p[:i]...)
		line := w.partial
		if len(line) > 0 && line[len(line)-1] == '\r' {
			line = line[:len(line)-1]
		}
		w.line(string(line))
		w.partial = w.partial[:0]
		p = p[i+1:]
	}
	for len(p) > 0 {
		i := bytes.IndexByte(p, '\n')
		if i < 0 {
			w.partial = append(w.partial[:0], p...)
			break
		}
		line := p[:i]
		if len(line) > 0 && line[len(line)-1] == '\r' {
			line = line[:len(line)-1]
		}
		w.line(string(line))
		p = p[i+1:]
	}
	return n, nil
}

// flush calls line with the rest of the output, which has no line ending.
func (w *lineWriter) flush() {
	if len(w.partial) > 0 {
		w.line(string(w.partial))
		w.partial = nil
	}
}

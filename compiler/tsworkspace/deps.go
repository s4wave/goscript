package tsworkspace

import (
	"bytes"
	"context"
	"io/fs"
	"maps"
	"os"
	"path/filepath"
	"slices"
	"strings"

	"github.com/pkg/errors"
)

var (
	fromKeywordBytes   = []byte("from")
	importKeywordBytes = []byte("import")
)

// ImportedPackages returns the npm packages from packages, which maps package
// names to versions, that are imported by the TypeScript and JavaScript files
// under root. A missing root imports nothing.
func ImportedPackages(root string, packages map[string]string) (map[string]string, error) {
	// With no candidate packages, nothing can be imported.
	imported := make(map[string]string)
	if len(packages) == 0 {
		return imported, nil
	}
	if err := scanImportedPackages(root, packages, imported); err != nil {
		return nil, errors.Wrap(err, "scan imported npm packages")
	}
	return imported, nil
}

// scanImportedPackages adds the packages imported by the script files under
// root to imported.
func scanImportedPackages(root string, packages, imported map[string]string) error {
	return filepath.WalkDir(root, func(path string, d fs.DirEntry, err error) error {
		// Skip a missing root and everything that is not a script.
		if errors.Is(err, fs.ErrNotExist) {
			return nil
		}
		if err != nil || d.IsDir() || !scriptFile(path) {
			return err
		}

		// Record each candidate package that the script imports.
		data, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		scanScriptImports(data, packages, imported)
		if len(imported) == len(packages) {
			return filepath.SkipAll
		}
		return nil
	})
}

// scanScriptImports scans static imports and exports, side-effect imports, and
// dynamic imports in data and records matching candidate packages in imported.
func scanScriptImports(data []byte, packages, imported map[string]string) {
	// Match \bfrom\s*['"]([^'"\n]+)['"] directly without regexp backtracking.
	for pos := 0; pos < len(data); {
		rel := bytes.Index(data[pos:], fromKeywordBytes)
		if rel < 0 {
			break
		}
		idx := pos + rel
		pos = idx + len(fromKeywordBytes)
		if idx > 0 && isImportWordByte(data[idx-1]) {
			continue
		}
		if spec, next, ok := parseQuotedSpecifier(data, pos); ok {
			pos = next
			recordImportedSpecifier(spec, packages, imported)
			if len(imported) == len(packages) {
				return
			}
		}
	}

	// Match ^\s*import\s*['"]...['"] and \bimport\(\s*['"]...['"].
	for pos := 0; pos < len(data); {
		rel := bytes.Index(data[pos:], importKeywordBytes)
		if rel < 0 {
			break
		}
		idx := pos + rel
		after := idx + len(importKeywordBytes)
		pos = after
		var scanFrom int
		if after < len(data) && data[after] == '(' {
			if idx > 0 && isImportWordByte(data[idx-1]) {
				continue
			}
			scanFrom = after + 1
		} else if isLineStartWithSpace(data, idx) {
			scanFrom = after
		} else {
			continue
		}
		if spec, next, ok := parseQuotedSpecifier(data, scanFrom); ok {
			pos = next
			recordImportedSpecifier(spec, packages, imported)
			if len(imported) == len(packages) {
				return
			}
		}
	}
}

func isImportWordByte(b byte) bool {
	return (b >= 'a' && b <= 'z') || (b >= 'A' && b <= 'Z') || (b >= '0' && b <= '9') || b == '_'
}

func isImportSpaceByte(b byte) bool {
	return b == ' ' || b == '\t' || b == '\n' || b == '\r' || b == '\f'
}

func isLineStartWithSpace(data []byte, idx int) bool {
	for i := idx - 1; i >= 0; i-- {
		switch data[i] {
		case '\n':
			return true
		case ' ', '\t', '\r', '\f':
			continue
		default:
			return false
		}
	}
	return true
}

func parseQuotedSpecifier(data []byte, pos int) ([]byte, int, bool) {
	for pos < len(data) && isImportSpaceByte(data[pos]) {
		pos++
	}
	if pos >= len(data) || (data[pos] != '\'' && data[pos] != '"') {
		return nil, pos, false
	}
	start := pos + 1
	end := start
	for end < len(data) {
		b := data[end]
		if b == '\'' || b == '"' {
			if end == start {
				return nil, end + 1, false
			}
			return data[start:end], end + 1, true
		}
		if b == '\n' {
			return nil, end + 1, false
		}
		end++
	}
	return nil, end, false
}

func recordImportedSpecifier(spec []byte, packages, imported map[string]string) {
	name := npmPackageNameBytes(spec)
	if len(name) == 0 {
		return
	}
	if version, ok := packages[string(name)]; ok {
		imported[string(name)] = version
	}
}

// scriptFile reports whether path is a TypeScript or JavaScript source file.
func scriptFile(path string) bool {
	switch filepath.Ext(path) {
	case ".ts", ".js", ".mts", ".mjs":
		return !strings.HasSuffix(path, ".d.ts")
	}
	return false
}

// npmPackageName returns the npm package name of a bare module specifier,
// or "" for a relative, absolute, or scheme-qualified specifier.
func npmPackageName(specifier string) string {
	if specifier == "" || specifier[0] == '.' || specifier[0] == '/' || strings.IndexByte(specifier, ':') >= 0 {
		return ""
	}
	firstSlash := strings.IndexByte(specifier, '/')
	if specifier[0] == '@' {
		if firstSlash < 0 {
			return ""
		}
		rest := specifier[firstSlash+1:]
		if secondSlash := strings.IndexByte(rest, '/'); secondSlash >= 0 {
			return specifier[:firstSlash+1+secondSlash]
		}
		return specifier
	}
	if firstSlash >= 0 {
		return specifier[:firstSlash]
	}
	return specifier
}

func npmPackageNameBytes(specifier []byte) []byte {
	if len(specifier) == 0 || specifier[0] == '.' || specifier[0] == '/' || bytes.IndexByte(specifier, ':') >= 0 {
		return nil
	}
	firstSlash := bytes.IndexByte(specifier, '/')
	if specifier[0] == '@' {
		if firstSlash < 0 {
			return nil
		}
		rest := specifier[firstSlash+1:]
		if secondSlash := bytes.IndexByte(rest, '/'); secondSlash >= 0 {
			return specifier[:firstSlash+1+secondSlash]
		}
		return specifier
	}
	if firstSlash >= 0 {
		return specifier[:firstSlash]
	}
	return specifier
}

// EnsurePackageJSON writes the module package metadata used by Bun, with the
// given npm dependencies, which map package names to versions.
func (o *Owner) EnsurePackageJSON(dependencies map[string]string) Result {
	manifest := map[string]any{"type": "module"}
	if len(dependencies) > 0 {
		manifest["dependencies"] = dependencies
	}
	return o.WriteJSON(PhaseWorkspace, "package.json", manifest)
}

// InstallDependencies installs the given npm dependencies into the workspace
// with bun install, unless they already resolve from the workspace, such as
// from a node_modules directory of an enclosing project.
func (o *Owner) InstallDependencies(ctx context.Context, dependencies map[string]string) Result {
	// Install only when some dependency does not resolve.
	missing := slices.DeleteFunc(slices.Sorted(maps.Keys(dependencies)), func(name string) bool {
		return packageResolves(o.workDir, name)
	})
	if len(missing) == 0 {
		return Result{Phase: PhaseWorkspace}
	}

	// Install from the workspace package.json, naming what was missing.
	result := o.RunTool(ctx, PhaseWorkspace, o.workDir, "bun", "install", "--no-progress")
	if result.Failed() {
		result.Error = "install npm dependencies " + strings.Join(missing, ", ") + ": " + result.Error
	}
	return result
}

// packageResolves reports whether the npm package resolves from dir through
// a node_modules directory of dir or one of its ancestors.
func packageResolves(dir, name string) bool {
	for {
		info, err := os.Stat(filepath.Join(dir, "node_modules", filepath.FromSlash(name), "package.json"))
		if err == nil && !info.IsDir() {
			return true
		}
		parent := filepath.Dir(dir)
		if parent == dir {
			return false
		}
		dir = parent
	}
}

package compiler

import (
	"context"
	"go/types"
	"maps"
	"os"
	"os/exec"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"testing"
)

// overrideSignatureCheck reports each registered method that cannot have a
// signature of the Go type of its name. Packages of the same name can each
// declare one, so a type agrees when one of them does.
const overrideSignatureCheck = `
let failed = false
for (const [name, candidates] of goTypes) {
  const info = $.getTypeByName(name) as any
  if (!info?.methods?.length) continue
  const problems = candidates.map(({ iface, methods }) => {
    const wrong = info.methods.filter((method: any) => {
      const want = methods.find((sig) => sig.name === method.name)
      return want === undefined || !methodSignaturesMatch(method, want)
    })
    const missing = methods.filter(
      (sig) => iface && !info.methods.some((method: any) => method.name === sig.name),
    )
    return [...wrong, ...missing].map((method: any) => method.name)
  })
  if (problems.every((names) => names.length !== 0)) {
    failed = true
    console.log(name + ': ' + problems[0].join(', '))
  }
}
if (failed) process.exit(1)
`

// TestOverrideMethodSignatures checks the method signatures that the override
// packages of the standard library register by hand against those of Go. A
// type assertion to an interface compares them with the signatures of compiled
// types, so a wrong one makes a valid assertion fail.
func TestOverrideMethodSignatures(t *testing.T) {
	// The registrations run as TypeScript.
	bun, err := exec.LookPath("bun")
	if err != nil {
		t.Skip("bun is not installed")
	}
	root, err := filepath.Abs("..")
	if err != nil {
		t.Fatal(err)
	}
	facts, diagnostics := buildOverrideFacts(context.Background(), nil)
	if diagnosticsHaveErrors(diagnostics) {
		t.Fatalf("override facts: %#v", diagnostics)
	}

	// Describe the methods of each Go type as compiled code describes them.
	owner := NewLoweringOwner(nil)
	goTypes := make(map[string][]string)
	var paths []string
	var imports strings.Builder
	for _, goPkg := range loadOverrideGoPackages(t, facts) {
		paths = append(paths, goPkg.PkgPath)
		imports.WriteString("import '@goscript/" + goPkg.PkgPath + "/index.js'\n")
		scope := goPkg.Types.Scope()
		for _, name := range scope.Names() {
			typeName, ok := scope.Lookup(name).(*types.TypeName)
			if !ok || typeName.IsAlias() {
				continue
			}
			typ := typeName.Type()
			iface := types.IsInterface(typ)
			if !iface {
				typ = types.NewPointer(typ)
			}
			var methods []string
			for selection := range types.NewMethodSet(typ).Methods() {
				methods = append(methods, owner.runtimeMethodSignature(selection.Obj().(*types.Func), make(map[types.Type]bool)))
			}
			key := goPkg.Name + "." + name
			goTypes[key] = append(goTypes[key], "{ iface: "+strconv.FormatBool(iface)+", methods: ["+strings.Join(methods, ", ")+"] }")
		}
	}

	// Emit the overrides and their declared native dependencies together.
	// The signature check runs before the JavaScript build on a clean checkout.
	dir := t.TempDir()
	comp, err := NewCompiler(&Config{Dir: root, OutputPath: dir}, nil, nil)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := comp.CompilePackages(t.Context(), paths...); err != nil {
		t.Fatal(err)
	}

	// Compare them with the registered ones.
	var script strings.Builder
	script.WriteString("import * as $ from '@goscript/builtin/index.js'\n" +
		"import { methodSignaturesMatch } from '@goscript/builtin/type/type-match.js'\n")
	script.WriteString(imports.String())
	script.WriteString("const goTypes: [string, { iface: boolean; methods: $.MethodSignature[] }[]][] = [\n")
	for _, name := range slices.Sorted(maps.Keys(goTypes)) {
		script.WriteString("  [" + strconv.Quote(name) + ", [" + strings.Join(goTypes[name], ", ") + "]],\n")
	}
	script.WriteString("]\n" + overrideSignatureCheck)
	writeFixtureFile(t, dir, "check.ts", script.String())
	writeFixtureFile(t, dir, "tsconfig.json", `{"compilerOptions":{"paths":{"@goscript/*":["./@goscript/*"]}}}`)
	if err := os.Symlink(filepath.Join(root, "node_modules"), filepath.Join(dir, "node_modules")); err != nil {
		t.Fatal(err)
	}
	cmd := exec.CommandContext(t.Context(), bun, "run", "check.ts")
	cmd.Dir = dir
	if out, err := cmd.CombinedOutput(); err != nil {
		t.Fatalf("registered method signatures differ from Go: %v\n%s", err, out)
	}
}

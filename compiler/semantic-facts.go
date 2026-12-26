package compiler

import (
	"crypto/sha256"
	"encoding/hex"
	"go/token"
	"go/types"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
)

// universeFactsPackage collects facts about objects without a package, such
// as the error interface's Error method. Every package can reach them.
const universeFactsPackage = ""

// packageFactDigests digests the whole-program facts attached to the objects
// each package defines, keyed by the defining package path.
//
// Whole-program analysis can change a package's facts from outside it: a
// dependent that passes an async callback makes the callee async, an async
// implementation makes the interface method it implements async, and taking
// the address of an exported variable makes it a variable reference. Lowering
// a package reads these facts only for objects in its import closure, so the
// digests of that closure decide whether its lowered output can be reused.
func (m *SemanticModel) packageFactDigests() map[string]string {
	fset := m.fileSet()
	facts := make(map[string][]string, len(m.packages)+1)
	buf := make([]byte, 0, 128)

	add := func(kind string, obj types.Object, value string) {
		pkgPath := universeFactsPackage
		if obj.Pkg() != nil {
			pkgPath = obj.Pkg().Path()
		}
		buf = append(buf[:0], kind...)
		buf = append(buf, '|')
		buf = appendObjectFactID(buf, fset, obj)
		buf = append(buf, '|')
		buf = append(buf, value...)
		facts[pkgPath] = append(facts[pkgPath], string(buf))
	}

	for fn, semFn := range m.functions {
		pkgPath := universeFactsPackage
		if fn.Pkg() != nil {
			pkgPath = fn.Pkg().Path()
		}
		buf = append(buf[:0], "func|"...)
		buf = appendObjectFactID(buf, fset, fn)
		buf = append(buf, '|')
		buf = strconv.AppendBool(buf, semFn.async)
		buf = append(buf, '|')
		buf = strconv.AppendBool(buf, semFn.hasBody)
		buf = append(buf, '|')
		buf = strconv.AppendBool(buf, semFn.deferred)
		facts[pkgPath] = append(facts[pkgPath], string(buf))
	}
	for key, node := range m.valueNodes {
		if key.Pkg() != nil {
			add("func", key, strconv.FormatBool(node.async))
		}
	}
	for fn := range m.asyncInterfaceMethodObjs {
		add("async-interface-method", fn, "")
	}
	for fn := range m.asyncOverrideFunctions {
		add("async-override-function", fn, "")
	}

	// The open methods of package-level interfaces decide the calls of
	// format functions that format their values in other packages.
	for fn := range m.openMethods {
		if receiver := receiverNamedType(fn.Type().(*types.Signature).Recv().Type()); receiver != nil &&
			receiver.Obj().Pkg() != nil && receiver.Obj().Parent() == receiver.Obj().Pkg().Scope() {
			add("open-interface-method", fn, "")
		}
	}
	for obj := range m.needsVarRef {
		add("var-ref", obj, "")
	}
	for obj := range m.addressTaken {
		add("address-taken", obj, "")
	}
	for obj := range m.changedVars {
		add("changed-var", obj, "")
	}
	for obj := range m.effectFreeFuncs {
		add("effect-free", obj, "")
	}

	// A renamed package's runtime name is in the output of every package
	// that names its types, all of which import it.
	for pkgPath, name := range m.runtimePackageNames {
		facts[pkgPath] = append(facts[pkgPath], "runtime-name|"+name)
	}

	// Each package adds the facts it computed itself.
	for pkgPath, semPkg := range m.packages {
		if len(semPkg.localFacts) != 0 {
			facts[pkgPath] = append(facts[pkgPath], semPkg.localFacts...)
		}
		facts[pkgPath] = append(facts[pkgPath], m.funcValueShapeFacts(semPkg)...)
		facts[pkgPath] = append(facts[pkgPath], m.reflectTwinFacts(semPkg)...)
		for obj := range semPkg.deferredVars {
			add("deferred-var", obj, "")
		}
	}

	digests := make(map[string]string, len(facts))
	var joinBuf []byte
	for pkgPath, lines := range facts {
		slices.Sort(lines)
		compact := slices.Compact(lines)
		totalLen := max(len(compact)-1, 0)
		for _, line := range compact {
			totalLen += len(line)
		}
		if cap(joinBuf) < totalLen {
			joinBuf = make([]byte, 0, totalLen)
		} else {
			joinBuf = joinBuf[:0]
		}
		for i, line := range compact {
			if i > 0 {
				joinBuf = append(joinBuf, '\n')
			}
			joinBuf = append(joinBuf, line...)
		}
		sum := sha256.Sum256(joinBuf)
		digests[pkgPath] = hex.EncodeToString(sum[:])
	}
	return digests
}

// fileSet returns the file set shared by the loaded packages.
func (m *SemanticModel) fileSet() *token.FileSet {
	for _, semPkg := range m.packages {
		if semPkg != nil && semPkg.source != nil && semPkg.source.Fset != nil {
			return semPkg.source.Fset
		}
	}
	return nil
}

// objectFactID names obj stably across compiles of the same package source:
// its name and its declaring file and offset, ignoring //line directives.
// Generic instances share their origin's ID.
func objectFactID(fset *token.FileSet, obj types.Object) string {
	if fset == nil || !obj.Pos().IsValid() {
		return obj.Name()
	}
	var stack [64]byte
	return string(appendObjectFactID(stack[:0], fset, obj))
}

func appendObjectFactID(buf []byte, fset *token.FileSet, obj types.Object) []byte {
	buf = append(buf, obj.Name()...)
	if fset == nil || !obj.Pos().IsValid() {
		return buf
	}
	pos := fset.PositionFor(obj.Pos(), false)
	buf = append(buf, '@')
	filename := pos.Filename
	if strings.IndexByte(filename, '\\') < 0 {
		if idx := strings.LastIndexByte(filename, '/'); idx >= 0 && idx+1 < len(filename) {
			filename = filename[idx+1:]
		} else if idx >= 0 {
			filename = filepath.Base(filename)
		}
	} else {
		filename = filepath.Base(filename)
	}
	buf = append(buf, filename...)
	buf = append(buf, ':')
	return strconv.AppendInt(buf, int64(pos.Offset), 10)
}

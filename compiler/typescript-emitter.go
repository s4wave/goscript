//nolint:tangle // mutually recursive statement AST renderer
package compiler

import (
	"bytes"
	"context"
	"io"
	"maps"
	"os"
	"path/filepath"
	"runtime"
	"slices"
	"strconv"
	"strings"
	"sync"

	"golang.org/x/sync/errgroup"
)

// emitBodyBufferPool reuses temporary buffers used to render a file body before
// scanning imports and assembling the final output string.
var emitBodyBufferPool = sync.Pool{
	New: func() any { return new(bytes.Buffer) },
}

// TypeScriptEmitOwner owns deterministic TypeScript file emission.
type TypeScriptEmitOwner struct {
	runtimeOwner *RuntimeContractOwner
}

// NewTypeScriptEmitOwner creates the TypeScript emit owner.
func NewTypeScriptEmitOwner(runtimeOwners ...*RuntimeContractOwner) *TypeScriptEmitOwner {
	runtimeOwner := NewRuntimeContractOwner()
	if len(runtimeOwners) != 0 && runtimeOwners[0] != nil {
		runtimeOwner = runtimeOwners[0]
	}
	return &TypeScriptEmitOwner{runtimeOwner: runtimeOwner}
}

// Emit renders each package of a lowered program and writes it to the
// request's output tree as soon as it is rendered, so the output of the whole
// program is never held at once. When stored is not nil it receives each
// package written without errors and its files, called from several
// goroutines at once. Emit consumes the program: a package's lowered files are
// dropped once it is written. It returns the written packages in program
// order.
func (o *TypeScriptEmitOwner) Emit(
	ctx context.Context,
	req *CompileRequest,
	program *LoweredProgram,
	stored func(pkg *loweredPackage, files map[string]string),
) ([]string, []Diagnostic) {
	if err := ctx.Err(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	if req == nil {
		return nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/emitter:no-request",
			Message:  "TypeScript emission requires a compile request",
		}}
	}
	if program == nil {
		return nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/emitter:no-program",
			Message:  "TypeScript emission requires a lowered program",
		}}
	}

	// Each worker renders, writes and stores one package at a time, and
	// records its result in the package's own slot.
	written := make([]bool, len(program.packages))
	results := make([][]Diagnostic, len(program.packages))
	group, groupCtx := errgroup.WithContext(ctx)
	group.SetLimit(runtime.GOMAXPROCS(0))
	for idx, pkg := range program.packages {
		group.Go(func() error {
			if err := groupCtx.Err(); err != nil {
				return err
			}
			files := o.renderPackage(pkg, program.trimTypeInfo)
			written[idx], results[idx] = writePackage(req, pkg, files)
			if stored != nil && len(results[idx]) == 0 {
				stored(pkg, files)
			}
			pkg.files = nil
			return nil
		})
	}
	if err := group.Wait(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}

	// Report in program order.
	var compiled []string
	var diagnostics []Diagnostic
	for idx, pkg := range program.packages {
		diagnostics = append(diagnostics, results[idx]...)
		if written[idx] {
			compiled = append(compiled, pkg.pkgPath)
		}
	}
	return compiled, diagnostics
}

// writePackage writes the rendered files of one package to the request
// output root. It reports whether the package's index was written.
func writePackage(req *CompileRequest, pkg *loweredPackage, files map[string]string) (bool, []Diagnostic) {
	pkgDir := filepath.Join(req.OutputPath, "@goscript", filepath.FromSlash(pkg.pkgPath))
	if err := os.MkdirAll(pkgDir, 0o755); err != nil {
		return false, []Diagnostic{emitError("create package output", pkg.pkgPath, err)}
	}
	var diagnostics []Diagnostic
	for _, file := range pkg.files {
		filePath := "@goscript/" + pkg.pkgPath + "/" + file.outputName
		path := filepath.Join(req.OutputPath, filepath.FromSlash(filePath))
		if err := writeOutputFile(path, files[filePath]); err != nil {
			diagnostics = append(diagnostics, emitError("write TypeScript file", path, err))
		}
		diagnostics = append(diagnostics, writeAssets(pkgDir, file.assets)...)
	}
	indexPath := "@goscript/" + pkg.pkgPath + "/index.ts"
	if err := writeOutputFile(filepath.Join(pkgDir, "index.ts"), files[indexPath]); err != nil {
		return false, append(diagnostics, emitError("write package index", pkg.pkgPath, err))
	}
	return true, diagnostics
}

// writeAssets writes the external embedded files of a lowered file (see
// [ExternalEmbedPolicy]) into the package output directory pkgDir.
func writeAssets(pkgDir string, assets map[string][]byte) []Diagnostic {
	var diagnostics []Diagnostic
	for name, data := range assets {
		path := filepath.Join(pkgDir, filepath.FromSlash(name))
		err := os.MkdirAll(filepath.Dir(path), 0o755)
		if err == nil {
			err = writeOutputFile(path, string(data))
		}
		if err != nil {
			diagnostics = append(diagnostics, emitError("write embedded file", path, err))
		}
	}
	return diagnostics
}

// writeOutputFile replaces an output file and reports write, truncation, or
// close failures. A file that already holds contents is left untouched, so an
// unchanged output keeps its modification time.
func writeOutputFile(path string, contents string) error {
	if existing, err := os.ReadFile(path); err == nil && string(existing) == contents {
		return nil
	}
	file, err := os.OpenFile(path, os.O_WRONLY|os.O_CREATE|os.O_TRUNC, 0o644)
	if err != nil {
		return err
	}
	written, writeErr := file.WriteString(contents)
	closeErr := file.Close()
	if writeErr != nil {
		return writeErr
	}
	if written != len(contents) {
		return io.ErrShortWrite
	}
	return closeErr
}

// EmitToMemory renders a lowered program into deterministic slash-path files.
func (o *TypeScriptEmitOwner) EmitToMemory(
	ctx context.Context,
	program *LoweredProgram,
) (map[string]string, []Diagnostic) {
	if err := ctx.Err(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}
	if program == nil {
		return nil, []Diagnostic{{
			Severity: DiagnosticSeverityError,
			Code:     "goscript/emitter:no-program",
			Message:  "TypeScript emission requires a lowered program",
		}}
	}
	// Packages render independently, so each worker fills its own map and the
	// maps merge once rendering ends.
	rendered := make([]map[string]string, len(program.packages))
	group, groupCtx := errgroup.WithContext(ctx)
	group.SetLimit(runtime.GOMAXPROCS(0))
	for idx, pkg := range program.packages {
		group.Go(func() error {
			if err := groupCtx.Err(); err != nil {
				return err
			}
			rendered[idx] = o.renderPackage(pkg, program.trimTypeInfo)
			return nil
		})
	}
	if err := group.Wait(); err != nil {
		return nil, []Diagnostic{contextCanceledDiagnostic(err)}
	}

	files := make(map[string]string)
	for _, pkgFiles := range rendered {
		maps.Copy(files, pkgFiles)
	}
	return files, nil
}

// renderPackage renders the files of one lowered package, its external
// embedded files and its index, by slash path.
func (o *TypeScriptEmitOwner) renderPackage(pkg *loweredPackage, trimTypeInfo bool) map[string]string {
	// Reuse one pooled body buffer across all files in the package.
	files := make(map[string]string, len(pkg.files)+1)
	bodyBuf := emitBodyBufferPool.Get().(*bytes.Buffer)
	for _, file := range pkg.files {
		files["@goscript/"+pkg.pkgPath+"/"+file.outputName] = o.renderLoweredFileWithBuf(bodyBuf, pkg, file, trimTypeInfo)
		for name, data := range file.assets {
			files["@goscript/"+pkg.pkgPath+"/"+name] = string(data)
		}
	}
	if bodyBuf.Cap() <= 1<<20 {
		bodyBuf.Reset()
		emitBodyBufferPool.Put(bodyBuf)
	}
	files["@goscript/"+pkg.pkgPath+"/index.ts"] = renderIndex(pkg)
	return files
}

// renderLoweredFile orders imports, declarations, and the optional main invocation.
func (o *TypeScriptEmitOwner) renderLoweredFile(pkg *loweredPackage, file *loweredFile, trimTypeInfo bool) string {
	bodyBuf := emitBodyBufferPool.Get().(*bytes.Buffer)
	out := o.renderLoweredFileWithBuf(bodyBuf, pkg, file, trimTypeInfo)
	if bodyBuf.Cap() <= 1<<20 {
		bodyBuf.Reset()
		emitBodyBufferPool.Put(bodyBuf)
	}
	return out
}

func (o *TypeScriptEmitOwner) renderLoweredFileWithBuf(bodyBuf *bytes.Buffer, pkg *loweredPackage, file *loweredFile, trimTypeInfo bool) string {
	// Render the body into bodyBuf first so imports can be filtered against it.
	bodyBuf.Reset()
	o.renderLoweredFileBodyInto(bodyBuf, pkg, file, trimTypeInfo)
	body := bodyBuf.Bytes()

	// The header names the Go source of the file.
	var b strings.Builder
	b.Grow(len(body) + 128 + len(file.imports)*96)
	if file.sourcePath != "" {
		b.WriteString("// Generated file based on ")
		b.WriteString(filepath.Base(file.sourcePath))
		b.WriteString("\n// Updated when compliance tests are re-run, DO NOT EDIT!\n\n")
	}

	// A file with a function too large to type check is not checked.
	if file.noCheck {
		b.WriteString("// @ts-nocheck\n")
	}

	// Each import binds the namespace of its package. Omit the default
	// @goscript/builtin namespace import when the file body never references it.
	builtinImp := o.runtimeOwner.BuiltinImport()
	hasRemovableBuiltin := false
	hasSideEffectNamespace := false
	for _, imp := range file.imports {
		if !imp.bare && !imp.typeOnly && !imp.sideEffect && imp.alias == builtinImp.Alias && imp.source == builtinImp.Source {
			hasRemovableBuiltin = true
		}
		if !imp.bare && !imp.typeOnly && imp.sideEffect && imp.alias != "" {
			hasSideEffectNamespace = true
		}
	}
	usesBuiltin := !hasRemovableBuiltin || bodyReferencesIdentifierBytes(body, builtinImp.Alias)
	wroteImport := false
	for _, imp := range file.imports {
		if !imp.bare && !imp.typeOnly && !imp.sideEffect && imp.alias == builtinImp.Alias && imp.source == builtinImp.Source && !usesBuiltin {
			continue
		}
		wroteImport = true
		if imp.bare {
			b.WriteString("import \"")
			b.WriteString(imp.source)
			b.WriteString("\"\n")
			continue
		}
		b.WriteString("import ")
		if imp.typeOnly {
			b.WriteString("type ")
		}
		b.WriteString("* as ")
		b.WriteString(imp.alias)
		b.WriteString(" from \"")
		b.WriteString(imp.source)
		b.WriteString("\"\n")
	}

	// TypeScript drops a namespace import that the file reads only as types,
	// which would skip the package's initialization. A bare import keeps the
	// module edge unless the file calls through the namespace.
	if hasSideEffectNamespace {
		called := calledNamespacesBytes(body, file.imports)
		var sideEffectImports map[string]bool
		for _, imp := range file.imports {
			if imp.bare || imp.typeOnly || !imp.sideEffect || called[imp.alias] || sideEffectImports[imp.source] {
				continue
			}
			if sideEffectImports == nil {
				sideEffectImports = make(map[string]bool)
			}
			sideEffectImports[imp.source] = true
			wroteImport = true
			b.WriteString("import \"")
			b.WriteString(imp.source)
			b.WriteString("\"\n")
		}
	}
	if wroteImport {
		b.WriteString("\n")
	}
	b.Write(body)

	// The file ends in one newline.
	out := b.String()
	if end := len(strings.TrimRight(out, "\n")); end < len(out) {
		return out[:end+1]
	}
	return out + "\n"
}

// renderLoweredFileBodyInto renders the declarations of file into b.
func (o *TypeScriptEmitOwner) renderLoweredFileBodyInto(b *bytes.Buffer, pkg *loweredPackage, file *loweredFile, trimTypeInfo bool) {
	// Pre-grow the buffer and emit any package-name registrations.
	if est := estimateLoweredFileSize(file); b.Cap() < est {
		b.Grow(est)
	}
	if len(file.typePackageNames) != 0 {
		quoted := make([]string, len(file.typePackageNames))
		for idx, name := range file.typePackageNames {
			quoted[idx] = strconv.Quote(name)
		}
		b.WriteString(o.runtimeOwner.QualifiedHelper(RuntimeHelperRegisterTypePackagePath))
		b.WriteString("(")
		b.WriteString(strconv.Quote(file.typePackagePath))
		b.WriteString(", [")
		b.WriteString(strings.Join(quoted, ", "))
		b.WriteString("])\n\n")
	}
	hasMain := false
	wroteDecl := false
	writeSeparator := func() {
		if wroteDecl {
			b.WriteString("\n")
		}
		wroteDecl = true
	}

	// Render each lowered declaration in order with blank-line separation.
	writeDecl := func(decl loweredDecl) {
		// Emit structs, functions, and raw text declarations.
		if decl.structType != nil {
			writeSeparator()
			renderStruct(b, decl.structType, o.runtimeOwner, trimTypeInfo)
			return
		}
		if decl.function != nil {
			writeSeparator()
			renderFunction(b, decl.function)
			renderFunctionTwin(b, decl.function.twin)
			if decl.function.name == "main" {
				hasMain = true
			}
			return
		}
		writeSeparator()
		b.WriteString(decl.code)
		b.WriteString("\n")
	}
	for _, decl := range file.decls {
		if decl.typeIndexExport != "" && decl.code != "" {
			writeDecl(decl)
		}
	}
	for _, decl := range sortedStructDecls(file.decls) {
		if decl.structType != nil {
			writeDecl(decl)
		}
	}
	for _, decl := range file.decls {
		if decl.structType != nil || (decl.typeIndexExport != "" && decl.code != "") {
			continue
		}
		writeDecl(decl)
	}
	if pkg.name == "main" && hasMain {
		writeSeparator()
		b.WriteString("if (")
		b.WriteString(o.runtimeOwner.QualifiedHelper(RuntimeHelperIsMainScript))
		b.WriteString("(import.meta)) {\n")
		b.WriteString("\tawait " + o.runtimeOwner.QualifiedHelper(RuntimeHelperRunMain) + "(main)\n")
		b.WriteString("}\n")
	}
}

// calledNamespaces returns the aliases of the namespace imports that code
// calls through, as alias.name( outside strings and comments. TypeScript keeps
// a namespace import that the file calls through.
func calledNamespacesBytes(code []byte, imports []loweredImport) map[string]bool {
	// Collect side-effect namespace aliases to watch for member calls.
	var aliases map[string]bool
	for _, imp := range imports {
		if imp.alias != "" && imp.sideEffect {
			if aliases == nil {
				aliases = make(map[string]bool, 4)
			}
			aliases[imp.alias] = true
		}
	}
	if len(aliases) == 0 {
		return nil
	}
	var called map[string]bool
	n := len(code)
	for idx := 0; idx < n; {
		char := code[idx]
		switch {
		case char == '"' || char == '\'' || char == '`':
			idx = skipTSStringBytes(code, idx)
		case char == '/' && idx+1 < n && code[idx+1] == '/':
			end := bytes.IndexByte(code[idx+2:], '\n')
			if end < 0 {
				return called
			}
			idx += end + 2
		case char == '/' && idx+1 < n && code[idx+1] == '*':
			end := bytes.Index(code[idx+2:], blockCommentEnd)
			if end < 0 {
				return called
			}
			idx += end + 4
		case isTSIdentByte(char):
			end := idx + 1
			for end < n && isTSIdentByte(code[end]) {
				end++
			}
			afterMember := idx > 0 && code[idx-1] == '.'
			if afterMember || end >= n || code[end] != '.' {
				idx = end
				continue
			}
			aliasBytes := code[idx:end]
			idx = end
			if !aliases[string(aliasBytes)] {
				continue
			}
			memberEnd := end + 1
			for memberEnd < n && isTSIdentByte(code[memberEnd]) {
				memberEnd++
			}
			if memberEnd > end+1 && memberEnd < n && code[memberEnd] == '(' {
				if called == nil {
					called = make(map[string]bool, len(aliases))
				}
				called[string(aliasBytes)] = true
				if len(called) == len(aliases) {
					return called
				}
			}
		default:
			idx++
		}
	}
	return called
}

var blockCommentEnd = []byte("*/")

// bodyReferencesIdentifierBytes reports whether code contains ident as a
// standalone non-member identifier outside single/double-quoted strings and
// comments. Template literals are scanned conservatively so ${...} expressions
// are never missed.
func bodyReferencesIdentifier(code, ident string) bool {
	return bodyReferencesIdentifierBytes([]byte(code), ident)
}

func bodyReferencesIdentifierBytes(code []byte, ident string) bool {
	// Scan code bytes for a standalone occurrence of ident.
	if ident == "" {
		return false
	}
	first := ident[0]
	identLen := len(ident)
	n := len(code)
	for idx := 0; idx < n; {
		char := code[idx]
		switch {
		case char == '"' || char == '\'':
			idx = skipTSStringBytes(code, idx)
		case char == '/' && idx+1 < n && code[idx+1] == '/':
			end := bytes.IndexByte(code[idx+2:], '\n')
			if end < 0 {
				return false
			}
			idx += end + 2
		case char == '/' && idx+1 < n && code[idx+1] == '*':
			end := bytes.Index(code[idx+2:], blockCommentEnd)
			if end < 0 {
				return false
			}
			idx += end + 4
		case isTSIdentByte(char):
			end := idx + 1
			for end < n && isTSIdentByte(code[end]) {
				end++
			}
			if end-idx == identLen && char == first && (idx == 0 || code[idx-1] != '.') && string(code[idx:end]) == ident {
				return true
			}
			idx = end
		default:
			idx++
		}
	}
	return false
}

// skipTSStringBytes returns the index after the string or template literal that
// starts at start. A template's substitutions are skipped with it.
func skipTSStringBytes(code []byte, start int) int {
	quote := code[start]
	for idx := start + 1; idx < len(code); idx++ {
		switch code[idx] {
		case '\\':
			idx++
		case quote:
			return idx + 1
		}
	}
	return len(code)
}

// isTSIdentByte reports whether char can appear in an ASCII TypeScript
// identifier.
func isTSIdentByte(char byte) bool {
	return char == '_' || char == '$' || char >= '0' && char <= '9' ||
		char >= 'a' && char <= 'z' || char >= 'A' && char <= 'Z'
}

// estimateLoweredFileSize reserves approximate builder capacity without rendering.
func estimateLoweredFileSize(file *loweredFile) int {
	if file == nil {
		return 0
	}
	size := 128 + len(file.imports)*96 + len(file.decls)*32
	for _, imp := range file.imports {
		size += len(imp.alias) + len(imp.source)
	}
	for _, decl := range file.decls {
		size += len(decl.code)
		if decl.function != nil {
			size += estimateLoweredFunctionSize(decl.function)
		}
		if decl.structType != nil {
			size += estimateLoweredStructSize(decl.structType)
		}
	}
	return size
}

// estimateLoweredStructSize includes field accessors, metadata, and methods.
func estimateLoweredStructSize(structType *loweredStruct) int {
	if structType == nil {
		return 0
	}
	size := 256 + len(structType.name) + len(structType.typeName) + len(structType.fields)*128
	for _, field := range structType.fields {
		size += len(field.name) + len(field.runtimeName) + len(field.typ) + len(field.zero) + len(field.runtimeType) +
			len(field.doc) + len(field.tag)
	}
	for idx := range structType.methods {
		size += estimateLoweredFunctionSize(&structType.methods[idx])
	}
	return size
}

// estimateLoweredFunctionSize includes the signature, bindings, and lowered body.
func estimateLoweredFunctionSize(fn *loweredFunction) int {
	if fn == nil {
		return 0
	}
	size := 192 + len(fn.name) + len(fn.result) + len(fn.receiverAlias) + len(fn.receiverType) + len(fn.receiverValue)
	for _, typeParam := range fn.typeParams {
		size += len(typeParam) + 2
	}
	for _, param := range fn.params {
		size += len(param.name) + len(param.typ) + 4
	}
	for _, result := range fn.namedResults {
		size += len(result.name) + len(result.typ) + len(result.zero) + len(result.returnExpr) + 16
	}
	size += estimateLoweredStmtsSize(fn.paramBindings)
	size += estimateLoweredStmtsSize(fn.body)
	return size + estimateLoweredFunctionSize(fn.twin)
}

// estimateLoweredStmtsSize accounts for nested control flow and source comments.
func estimateLoweredStmtsSize(stmts []loweredStmt) int {
	size := len(stmts) * 24
	for _, stmt := range stmts {
		size += len(stmt.text) + len(stmt.leading)*16
		for _, line := range stmt.leading {
			size += len(line)
		}
		size += estimateLoweredStmtsSize(stmt.children)
		size += estimateLoweredStmtsSize(stmt.elseBody)
		if stmt.rangeFunc != nil {
			size += len(stmt.rangeFunc.value) + len(stmt.rangeFunc.params)*16 + estimateLoweredStmtsSize(stmt.rangeFunc.body)
		}
		if stmt.switchStmt != nil {
			size += len(stmt.switchStmt.value)
			for _, switchCase := range stmt.switchStmt.cases {
				size += len(switchCase.values)*16 + estimateLoweredStmtsSize(switchCase.body)
				for _, value := range switchCase.values {
					size += len(value)
				}
			}
		}
		if stmt.typeSwitch != nil {
			size += len(stmt.typeSwitch.value) + len(stmt.typeSwitch.varName) + estimateLoweredStmtsSize(stmt.typeSwitch.defaultBody)
			for _, switchCase := range stmt.typeSwitch.cases {
				for _, typ := range switchCase.types {
					size += len(typ)
				}
				for _, typ := range switchCase.tsTypes {
					size += len(typ)
				}
				size += estimateLoweredStmtsSize(switchCase.body)
			}
		}
	}
	return size
}

// sortedStructDecls emits zero-value dependencies before their containing structs.
func sortedStructDecls(decls []loweredDecl) []loweredDecl {
	structs := make([]loweredDecl, 0)
	// A single field default can construct multiple local types. Break
	// ties in declaration order so map iteration cannot affect the output.
	var names []string
	for _, decl := range decls {
		if decl.structType == nil {
			continue
		}
		structs = append(structs, decl)
		names = append(names, decl.structType.name)
	}
	if len(structs) < 2 {
		return structs
	}
	byName := make(map[string]loweredDecl, len(structs))
	for _, decl := range structs {
		byName[decl.structType.name] = decl
	}
	visiting := make(map[string]bool, len(structs))
	visited := make(map[string]bool, len(structs))
	sorted := make([]loweredDecl, 0, len(structs))
	var visit func(loweredDecl)
	visit = func(decl loweredDecl) {
		name := decl.structType.name
		if visited[name] || visiting[name] {
			return
		}
		visiting[name] = true
		for _, dep := range structZeroValueDeps(decl.structType, names) {
			if depDecl, ok := byName[dep]; ok {
				visit(depDecl)
			}
		}
		visiting[name] = false
		visited[name] = true
		sorted = append(sorted, decl)
	}
	for _, decl := range structs {
		visit(decl)
	}
	return sorted
}

// structZeroValueDeps finds local struct constructors referenced by field defaults.
func structZeroValueDeps(structType *loweredStruct, names []string) []string {
	var deps []string
	for _, field := range structType.fields {
		if !field.structValue {
			continue
		}
		for _, name := range names {
			if name == structType.name {
				continue
			}
			if strings.Contains(field.zero, "new "+name+"(") {
				deps = append(deps, name)
			}
		}
	}
	return deps
}

// renderStructAssign emits the __goscriptAssign method, which copies the
// fields of another value of the struct type into this one by literal keys.
// assignStruct uses it instead of copying the fields by their type info,
// which is much slower.
func renderStructAssign(b *bytes.Buffer, structType *loweredStruct, runtimeOwner *RuntimeContractOwner) {
	// The method copies each field of source into the receiver by its kind.
	b.WriteString("\n\tpublic __goscriptAssign(source: ")
	b.WriteString(structType.name)
	b.WriteString("): this {\n")
	for _, field := range structType.fields {
		b.WriteString("\t\t")
		switch {
		case field.plainValue:
			b.WriteString("this.")
			b.WriteString(field.name)
			b.WriteString(" = source.")
			b.WriteString(field.name)
		case field.directClone:
			b.WriteString("this.")
			b.WriteString(field.name)
			b.WriteString(".__goscriptAssign(source.")
			b.WriteString(field.name)
			b.WriteString(")")
		case field.structValue:
			b.WriteString(runtimeOwner.QualifiedHelper(RuntimeHelperAssignStruct))
			b.WriteString("(this.")
			b.WriteString(field.name)
			b.WriteString(", source.")
			b.WriteString(field.name)
			b.WriteString(")")
		default:
			// Other fields are copied by their type info, except that an
			// interface or type parameter field needs none, so it allocates
			// no type literal per assignment.
			b.WriteString("this." + field.name + " = " + runtimeOwner.QualifiedHelper(RuntimeHelperAssignFieldValue))
			b.WriteString("(this." + field.name + ", source." + field.name)
			if !field.interfaceValue {
				b.WriteString(", " + field.copyType)
			}
			b.WriteString(")")
		}
		b.WriteString("\n")
	}
	b.WriteString("\t\treturn this\n\t}\n")
}

// renderPositionalStructConstructor emits the constructor of a positional
// struct class, which takes the value marker and then the value of each field
// in field order. It stores each value as it is: the caller passes values that
// the new struct owns, such as copies. An omitted value is the field's zero
// value.
func renderPositionalStructConstructor(b *bytes.Buffer, structType *loweredStruct, runtimeOwner *RuntimeContractOwner) {
	// The parameters are the marker and the fields, whose names end in $,
	// which no Go identifier does, so that they hide no type of a zero value.
	b.WriteString("\tconstructor(__goscriptValue?: boolean")
	for _, field := range structType.fields {
		b.WriteString(", " + field.name + "$?: " + field.typ)
	}
	b.WriteString(") {\n")

	// Each field takes its value or its zero value.
	for _, field := range structType.fields {
		zero := field.zero
		if zero == "null" || field.typeParamValue {
			zero = "(" + zero + " as " + field.typ + ")"
			zero = strings.Replace(zero, "(null as", "(null! as", 1)
		}
		b.WriteString("\t\tthis." + field.name + " = " + field.name + "$ ?? " + zero + "\n")
	}

	// Every instance carries the marker, false for a pointer's struct, so
	// that all instances of a class have one shape.
	b.WriteString("\t\t;(this as any).__goStructValue = __goscriptValue === true\n\t}\n\n")
}

// renderPositionalStructClone emits the clone method of a positional struct
// class, which passes a copy of each field to the constructor.
func renderPositionalStructClone(b *bytes.Buffer, structType *loweredStruct, runtimeOwner *RuntimeContractOwner) {
	b.WriteString("\tpublic " + structType.cloneMethod + "(): " + structType.name + " {\n")
	b.WriteString("\t\treturn " + genericCloneStart(structType, runtimeOwner) + "new " + structType.name + "(true")
	for _, field := range structType.fields {
		b.WriteString(", " + positionalFieldCopy(field, "this."+field.name, runtimeOwner))
	}
	b.WriteString(")" + genericCloneEnd(structType) + "\n\t}\n")
}

// genericCloneStart returns the start of the expression of the clone method
// of structType that gives the copy the methods of the instantiated type of
// the original, for a generic struct type (see lowerGenericInstance), and
// genericCloneEnd its end.
func genericCloneStart(structType *loweredStruct, runtimeOwner *RuntimeContractOwner) string {
	if !structType.generic {
		return ""
	}
	return runtimeOwner.QualifiedHelper(RuntimeHelperCopyGenericInstance) + "(this, "
}

// genericCloneEnd returns the end of the expression started by
// genericCloneStart.
func genericCloneEnd(structType *loweredStruct) string {
	if !structType.generic {
		return ""
	}
	return ")"
}

// positionalFieldCopy returns the expression that copies value, the value of
// field, by the field's kind.
func positionalFieldCopy(field loweredStructField, value string, runtimeOwner *RuntimeContractOwner) string {
	switch {
	case field.directClone:
		return value + ".clone()"
	case field.structValue:
		return runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue) + "(" +
			runtimeOwner.QualifiedHelper(RuntimeHelperCloneStructValue) + "(" + value + "))"
	case field.arrayValue:
		return runtimeOwner.QualifiedHelper(RuntimeHelperCloneArrayValue) + "(" + value + ", " + field.copyType + ")"
	case field.typeParamValue:
		return runtimeOwner.QualifiedHelper(RuntimeHelperCopyElement) + "(" + value + ")"
	default:
		return value
	}
}

// structFreshInitParam names the constructor parameter of a generic struct
// class that says that the values of its type parameter fields in init are
// fresh, so that it takes them without copies.
const structFreshInitParam = "__goscriptFresh"

// renderStruct emits field storage, value-copy operations, methods, and metadata.
func renderStruct(b *bytes.Buffer, structType *loweredStruct, runtimeOwner *RuntimeContractOwner, trimTypeInfo bool) {
	markStructValue := runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue)
	cloneStructValue := runtimeOwner.QualifiedHelper(RuntimeHelperCloneStructValue)
	cloneArrayValue := runtimeOwner.QualifiedHelper(RuntimeHelperCloneArrayValue)
	copyElement := runtimeOwner.QualifiedHelper(RuntimeHelperCopyElement)
	if structType.exported {
		b.WriteString("export ")
	}
	b.WriteString("class ")
	b.WriteString(structType.name)
	b.WriteString(" {\n")

	// Each field is an own property of the instance, as in a plain object,
	// so that a struct value is one object and its fields are read directly.
	for _, field := range structType.fields {
		writeLineComment(b, "\t", field.doc)
		b.WriteString("\tpublic declare ")
		b.WriteString(field.name)
		b.WriteString(": ")
		b.WriteString(field.typ)
		b.WriteString("\n\n")
	}

	// A positional class takes its field values in order and copies itself
	// field by field.
	if structType.positional {
		renderPositionalStructConstructor(b, structType, runtimeOwner)
		renderPositionalStructClone(b, structType, runtimeOwner)
		renderStructBody(b, structType, runtimeOwner, trimTypeInfo)
		return
	}

	// The constructor copies each initial value in by its kind. A generic
	// struct takes values of type parameter fields as they are when the
	// caller says that they are fresh (see lowerNamedStructZeroValueExpr).
	b.WriteString("\tconstructor(init?: Partial<{")
	freshParam := false
	for idx, field := range structType.fields {
		if idx != 0 {
			b.WriteString(", ")
		}
		b.WriteString(field.name)
		b.WriteString("?: ")
		b.WriteString(field.typ)
		freshParam = freshParam || field.typeParamValue
	}
	b.WriteString("}>, __goscriptValue?: boolean")
	if freshParam {
		b.WriteString(", " + structFreshInitParam + "?: boolean")
	}
	b.WriteString(") {\n")
	for _, field := range structType.fields {
		b.WriteString("\t\tthis.")
		b.WriteString(field.name)
		b.WriteString(" = ")
		if field.directClone {
			b.WriteString("init?.")
			b.WriteString(field.name)
			b.WriteString(" ? init.")
			b.WriteString(field.name)
			b.WriteString(".clone() : ")
			b.WriteString(field.zero)
		} else if field.structValue {
			b.WriteString("init?.")
			b.WriteString(field.name)
			b.WriteString(" ? ")
			b.WriteString(markStructValue)
			b.WriteString("(")
			b.WriteString(cloneStructValue)
			b.WriteString("(init.")
			b.WriteString(field.name)
			b.WriteString(")) : ")
			b.WriteString(field.zero)
		} else if field.arrayValue {
			b.WriteString("init?.")
			b.WriteString(field.name)
			b.WriteString(" !== undefined ? ")
			b.WriteString(cloneArrayValue)
			b.WriteString("(init.")
			b.WriteString(field.name)
			b.WriteString(", ")
			b.WriteString(field.copyType)
			b.WriteString(") : ")
			b.WriteString(field.zero)
		} else if field.typeParamValue {
			// A type argument may be a struct or array type, whose values
			// are copied when they are one at run time.
			b.WriteString("init?.")
			b.WriteString(field.name)
			b.WriteString(" !== undefined ? (" + structFreshInitParam + " === true ? init.")
			b.WriteString(field.name)
			b.WriteString(" : ")
			b.WriteString(copyElement)
			b.WriteString("(init.")
			b.WriteString(field.name)
			b.WriteString(")) : (")
			if field.zero == "null" {
				b.WriteString("null!")
			} else {
				b.WriteString(field.zero)
			}
			b.WriteString(" as ")
			b.WriteString(field.typ)
			b.WriteString(")")
		} else {
			b.WriteString("init?.")
			b.WriteString(field.name)
			b.WriteString(" ?? ")
			b.WriteString("(")
			if field.zero == "null" {
				b.WriteString("null!")
			} else {
				b.WriteString(field.zero)
			}
			b.WriteString(" as ")
			b.WriteString(field.typ)
			b.WriteString(")")
		}
		b.WriteString("\n")
	}

	// A struct value carries the marker as its own property, set here so
	// that each class stores it at one site. Every instance has the
	// property, false for a pointer's struct, so that all instances of a
	// class have one shape and marking one later changes no shape.
	b.WriteString("\t\t;(this as any).__goStructValue = __goscriptValue === true\n\t}\n\n")

	// The clone method copies the struct through its constructor.
	b.WriteString("\tpublic ")
	b.WriteString(structType.cloneMethod)
	b.WriteString("(): ")
	b.WriteString(structType.name)
	b.WriteString(" {\n\t\treturn ")
	b.WriteString(genericCloneStart(structType, runtimeOwner))
	b.WriteString("new ")
	b.WriteString(structType.name)
	b.WriteString("(this, true)")
	b.WriteString(genericCloneEnd(structType))
	b.WriteString("\n\t}\n")
	renderStructBody(b, structType, runtimeOwner, trimTypeInfo)
}

// renderStructBody emits the members of a struct class that follow its clone
// method: the assign method, the methods, the prototype setup and the type
// info, and closes the class.
func renderStructBody(b *bytes.Buffer, structType *loweredStruct, runtimeOwner *RuntimeContractOwner, trimTypeInfo bool) {
	registerStructType := runtimeOwner.QualifiedHelper(RuntimeHelperRegisterStructType)

	// The assign method and the methods follow the clone method.
	renderStructAssign(b, structType, runtimeOwner)
	for _, method := range structType.methods {
		if method.metadataOnly {
			continue
		}
		b.WriteString("\n")
		renderMethod(b, &method)
		if method.twin != nil {
			b.WriteString("\n")
			renderMethod(b, method.twin)
		}
	}

	// A static block sets up the prototype.
	if structType.prototypeSetup != "" {
		b.WriteString("\n\tstatic {\n\t\t")
		b.WriteString(structType.prototypeSetup)
		b.WriteString("\n\t}\n")
	}

	// The type info registers the struct with the runtime, once for a type
	// declared in a function.
	b.WriteString("\n\tstatic __typeInfo = ")
	if structType.registration != "" {
		b.WriteString(structType.registration + " ??= ")
	}
	b.WriteString(registerStructType)
	b.WriteString("(\n")
	b.WriteString("\t\t")
	b.WriteString(strconvQuote(structType.typeName))
	b.WriteString(",\n\t\t() => new ")
	b.WriteString(structType.name)
	b.WriteString("(),\n\t\t")
	if len(structType.methods) == 0 {
		b.WriteString("[]")
	} else {
		b.WriteString("() => [")
		for idx, method := range structType.methods {
			if idx != 0 {
				b.WriteString(", ")
			}
			b.WriteString(runtimeMethodSignatureExpr(method, trimTypeInfo))
		}
		b.WriteString("]")
	}
	b.WriteString(",\n\t\t")
	b.WriteString(structType.name)
	fields := structType.fields
	if structType.reflectedFields != nil {
		fields = structType.reflectedFields
	}
	if len(fields) > 0 {
		b.WriteString(",\n\t\t() => [")
		for idx, field := range fields {
			if idx != 0 {
				b.WriteString(", ")
			}
			if trimTypeInfo {
				b.WriteString(trimmedRuntimeStructFieldInfoExpr(field.runtimeType, field.name, field.runtimeName, field.tag, field.goSize, field.anonymous))
			} else {
				b.WriteString(runtimeStructFieldInfoExpr(
					runtimeOwner.QualifiedHelper(RuntimeHelperStructField),
					field.runtimeType,
					field.name,
					field.runtimeName,
					field.tag,
					field.pkgPath,
					field.goSize,
					field.anonymous,
					field.index,
					field.offset,
					field.exported,
				))
			}
		}
		b.WriteString("]")
	}
	b.WriteString("\n\t)\n")
	b.WriteString("}\n")
}

// runtimeMethodSignatureExpr selects the requested metadata representation.
func runtimeMethodSignatureExpr(method loweredFunction, trimTypeInfo bool) string {
	if trimTypeInfo && method.runtimeTrimmedSignature != "" {
		return method.runtimeTrimmedSignature
	}
	if method.runtimeSignature != "" {
		return method.runtimeSignature
	}
	methodName := method.name
	if method.runtimeName != "" {
		methodName = method.runtimeName
	}
	return "{ name: " + strconvQuote(methodName) + ", args: [], returns: [] }"
}

// trimmedRuntimeStructFieldInfoExpr retains field lookup and value-shape metadata.
func trimmedRuntimeStructFieldInfoExpr(
	runtimeType string,
	storageKey string,
	runtimeName string,
	tag string,
	goSize string,
	anonymous bool,
) string {
	name := runtimeName
	if name == "" {
		name = storageKey
	}
	fields := []string{
		"name: " + strconvQuote(name),
		"key: " + strconvQuote(storageKey),
		"type: " + runtimeType,
	}
	if tag != "" {
		fields = append(fields, "tag: "+strconvQuote(tag))
	}
	if anonymous {
		fields = append(fields, "anonymous: true")
	}
	if goSize != "" {
		fields = append(fields, "goSize: "+goSize)
	}
	return "{ " + strings.Join(fields, ", ") + " }"
}

// writeLineComment preserves multiline comment text at the requested indentation.
func writeLineComment(b *bytes.Buffer, indent string, comment string) {
	comment = strings.TrimSpace(comment)
	if comment == "" {
		return
	}
	for line := range strings.SplitSeq(comment, "\n") {
		line = strings.TrimRight(line, "\r")
		if strings.TrimSpace(line) == "" {
			b.WriteString(indent)
			b.WriteString("//\n")
			continue
		}
		b.WriteString(indent)
		b.WriteString("// ")
		b.WriteString(line)
		b.WriteString("\n")
	}
}

// renderFunction emits a declaration with receiver bindings and deferred cleanup.
func renderFunction(b *bytes.Buffer, fn *loweredFunction) {
	if fn.exported {
		b.WriteString("export ")
	}
	if fn.async {
		b.WriteString("async ")
	}
	b.WriteString("function ")
	b.WriteString(fn.name)
	renderFunctionTypeParams(b, fn)
	b.WriteString("(")
	for idx, param := range fn.params {
		if idx != 0 {
			b.WriteString(", ")
		}
		b.WriteString(param.name)
		b.WriteString(": ")
		b.WriteString(param.typ)
	}
	b.WriteString("): ")
	b.WriteString(fn.result)
	b.WriteString(" {\n")
	if fn.receiverAlias != "" && fn.receiverAlias != "_" {
		writeIndent(b, 1)
		if fn.receiverMutable {
			b.WriteString("let ")
		} else {
			b.WriteString("const ")
		}
		b.WriteString(fn.receiverAlias)
		if fn.receiverType != "" {
			b.WriteString(": ")
			b.WriteString(fn.receiverType)
		}
		b.WriteString(" = ")
		b.WriteString(receiverValue(fn))
		b.WriteString(";\n")
	}
	renderStmts(b, fn.paramBindings, 1)
	renderNamedResults(b, fn.namedResults, 1)
	renderBodyWithDefer(b, fn, 1)
	if fn.deferState == nil || !fn.deferState.recover {
		renderUnreachableReturn(b, fn, 1)
	}
	b.WriteString("}\n")
}

// renderFunctionTwin emits the twin of a package function and the statement
// that links the function to it.
func renderFunctionTwin(b *bytes.Buffer, twin *loweredFunction) {
	// A function without a twin emits nothing.
	if twin == nil {
		return
	}

	// The twin follows its function, then the statement that links them.
	b.WriteString("\n")
	renderFunction(b, twin)
	b.WriteString(twin.attach)
	b.WriteString("\n")
}

// renderMethod emits a class method with its lowered receiver and return contract.
func renderMethod(b *bytes.Buffer, fn *loweredFunction) {
	writeIndent(b, 1)
	b.WriteString("public ")
	if fn.prototypeDeclaration {
		b.WriteString("declare ")
		b.WriteString(fn.name)
		b.WriteString(": (")
		for idx, param := range fn.params {
			if idx != 0 {
				b.WriteString(", ")
			}
			b.WriteString(param.name + ": " + param.typ)
		}
		b.WriteString(") => " + fn.result + "\n")
		return
	}
	if fn.async {
		b.WriteString("async ")
	}
	b.WriteString(fn.name)
	renderFunctionTypeParams(b, fn)
	b.WriteString("(")
	for idx, param := range fn.params {
		if idx != 0 {
			b.WriteString(", ")
		}
		b.WriteString(param.name)
		b.WriteString(": ")
		b.WriteString(param.typ)
	}
	b.WriteString("): ")
	b.WriteString(fn.result)
	b.WriteString(" {\n")
	if fn.receiverAlias != "" && fn.receiverAlias != "_" {
		writeIndent(b, 2)
		if fn.receiverMutable {
			b.WriteString("let ")
		} else {
			b.WriteString("const ")
		}
		b.WriteString(fn.receiverAlias)
		if fn.receiverType != "" {
			b.WriteString(": ")
			b.WriteString(fn.receiverType)
		}
		b.WriteString(" = ")
		b.WriteString(receiverValue(fn))
		b.WriteString(";\n")
	}
	renderStmts(b, fn.paramBindings, 2)
	renderNamedResults(b, fn.namedResults, 2)
	renderBodyWithDefer(b, fn, 2)
	if fn.deferState == nil || !fn.deferState.recover {
		renderUnreachableReturn(b, fn, 2)
	}
	writeIndent(b, 1)
	b.WriteString("}\n")
}

// renderUnreachableReturn closes non-void paths that lowering marks unreachable.
func renderUnreachableReturn(b *bytes.Buffer, fn *loweredFunction, indent int) {
	if fn.result == "void" || fn.result == "globalThis.Promise<void>" {
		return
	}
	if loweredStmtsEndWithTerminal(fn.body) {
		return
	}
	writeIndent(b, indent)
	b.WriteString("throw new globalThis.Error(\"goscript: unreachable return\")\n")
}

// loweredStmtsEndWithTerminal recognizes a final textual return or throw.
func loweredStmtsEndWithTerminal(stmts []loweredStmt) bool {
	if len(stmts) == 0 {
		return false
	}
	last := stmts[len(stmts)-1]
	text := strings.TrimSpace(last.text)
	return strings.HasPrefix(text, "return") || strings.HasPrefix(text, "throw ")
}

// renderFunctionTypeParams omits the generic parameter list when it is empty.
func renderFunctionTypeParams(b *bytes.Buffer, fn *loweredFunction) {
	if len(fn.typeParams) == 0 {
		return
	}
	b.WriteString("<")
	for idx, typeParam := range fn.typeParams {
		if idx != 0 {
			b.WriteString(", ")
		}
		b.WriteString(typeParam)
	}
	b.WriteString(">")
}

// receiverValue selects an explicit lowered receiver or the class instance.
func receiverValue(fn *loweredFunction) string {
	if fn.receiverValue != "" {
		return fn.receiverValue
	}
	return "this"
}

// renderNamedResults initializes named return variables before the function body.
func renderNamedResults(b *bytes.Buffer, results []loweredNamedResult, indent int) {
	for _, result := range results {
		writeIndent(b, indent)
		b.WriteString("let ")
		b.WriteString(result.name)
		if result.typ != "" {
			b.WriteString(": ")
			b.WriteString(result.typ)
		}
		b.WriteString(" = ")
		b.WriteString(result.zero)
		b.WriteString("\n")
	}
}

// renderDeferStack selects disposal semantics from the lowered defer contract.
func renderDeferStack(b *bytes.Buffer, state *loweredDeferState, indent int) {
	if state == nil || !state.used {
		return
	}
	writeIndent(b, indent)
	if state.recover {
		if state.async {
			b.WriteString("const __defer = new $.AsyncDisposableStack()\n")
			return
		}
		b.WriteString("const __defer = new $.DisposableStack()\n")
		return
	}
	if state.async {
		b.WriteString("await using __defer = new $.AsyncDisposableStack()\n")
		return
	}
	b.WriteString("using __defer = new $.DisposableStack()\n")
}

// renderBodyWithDefer emits the defer stack, body, and trailing return for a
// function. Defer stacks that may call recover use explicit disposal so panic
// unwinding calls disposePanic() in the catch clause, and recover() cannot
// observe unrelated async panics. Every other way out of the body, an early
// return too, calls dispose() in the finally clause, after the result is
// evaluated; the stack is empty by then if the body or the catch clause has
// disposed of it. Other defer stacks keep the plain using-declaration shape.
func renderBodyWithDefer(b *bytes.Buffer, fn *loweredFunction, indent int) {
	if fn.deferState == nil || !fn.deferState.used || !fn.deferState.recover {
		renderDeferStack(b, fn.deferState, indent)
		renderStmts(b, fn.body, indent)
		return
	}
	renderDeferStack(b, fn.deferState, indent)
	writeIndent(b, indent)
	b.WriteString("try {\n")
	renderStmts(b, fn.body, indent+1)
	writeIndent(b, indent)
	b.WriteString("} catch (e) {\n")
	writeIndent(b, indent+1)
	if fn.deferState.async {
		b.WriteString("await __defer.disposePanic(e)\n")
	} else {
		b.WriteString("__defer.disposePanic(e)\n")
	}
	writeIndent(b, indent+1)
	b.WriteString("if (!$.recovered(e)) {\n")
	writeIndent(b, indent+2)
	b.WriteString("throw e\n")
	writeIndent(b, indent+1)
	b.WriteString("}\n")
	writeIndent(b, indent)
	b.WriteString("} finally {\n")
	writeIndent(b, indent+1)
	if fn.deferState.async {
		b.WriteString("await __defer.dispose()\n")
	} else {
		b.WriteString("__defer.dispose()\n")
	}
	writeIndent(b, indent)
	b.WriteString("}\n")
	if fn.recoverReturn != "" {
		writeIndent(b, indent)
		b.WriteString(fn.recoverReturn)
		b.WriteString("\n")
	}
}

// renderStmts preserves control-flow nesting and automatic-semicolon boundaries.
func renderStmts(b *bytes.Buffer, stmts []loweredStmt, indent int) {
	for idx, stmt := range stmts {
		renderLeadingLines(b, stmt.leading, indent)
		if stmt.rangeFunc != nil {
			renderRangeFunc(b, stmt.rangeFunc, indent)
			continue
		}
		if stmt.switchStmt != nil {
			renderSwitch(b, stmt.switchStmt, indent)
			continue
		}
		if stmt.typeSwitch != nil {
			renderTypeSwitch(b, stmt.typeSwitch, indent)
			continue
		}
		writeIndent(b, indent)
		if stmt.text == "" && (stmt.hasBlock || len(stmt.children) != 0) {
			b.WriteString("{\n")
			renderStmts(b, stmt.children, indent+1)
			writeIndent(b, indent)
			b.WriteString("}\n")
			continue
		}
		if startsWithASIHazard(stmt.text) {
			// A statement that starts with a parenthesis or bracket would
			// continue the previous line's expression.
			b.WriteString(";")
		}
		writeIndentedText(b, stmt.text, indent)
		if !stmt.hasBlock && len(stmt.children) == 0 {
			if idx+1 < len(stmts) && needsASIBarrier(stmt, stmts[idx+1]) {
				b.WriteString(";")
			}
			b.WriteString("\n")
			continue
		}
		b.WriteString(" {\n")
		renderStmts(b, stmt.children, indent+1)
		writeIndent(b, indent)
		b.WriteString("}")
		if len(stmt.elseBody) == 0 {
			b.WriteString("\n")
			continue
		}
		b.WriteString(" else {\n")
		renderStmts(b, stmt.elseBody, indent+1)
		writeIndent(b, indent)
		b.WriteString("}\n")
	}
}

// startsWithASIHazard reports whether a statement starts with a parenthesis
// or bracket, which JavaScript would read as continuing a previous line.
func startsWithASIHazard(text string) bool {
	trimmed := strings.TrimLeft(text, " \t")
	return strings.HasPrefix(trimmed, "(") || strings.HasPrefix(trimmed, "[")
}

// needsASIBarrier prevents adjacent statements from becoming one JS expression.
func needsASIBarrier(current loweredStmt, next loweredStmt) bool {
	if current.text == "" ||
		current.hasBlock ||
		len(current.children) != 0 ||
		current.rangeFunc != nil ||
		current.switchStmt != nil ||
		current.typeSwitch != nil {
		return false
	}
	if strings.HasSuffix(strings.TrimSpace(current.text), ";") {
		return false
	}
	nextText := strings.TrimLeft(next.text, " \t")
	return strings.HasPrefix(nextText, "(") || strings.HasPrefix(nextText, "[")
}

// renderLeadingLines preserves source comments and blank lines before a statement.
func renderLeadingLines(b *bytes.Buffer, lines []string, indent int) {
	for _, line := range lines {
		if strings.TrimSpace(line) == "" {
			b.WriteString("\n")
			continue
		}
		writeIndent(b, indent)
		b.WriteString(line)
		b.WriteString("\n")
	}
}

// writeIndentedText indents continuation lines of already-lowered statement text.
func writeIndentedText(b *bytes.Buffer, text string, indent int) {
	line, rest, more := strings.Cut(text, "\n")
	b.WriteString(line)
	for more {
		line, rest, more = strings.Cut(rest, "\n")
		b.WriteByte('\n')
		if line != "" {
			writeIndent(b, indent)
			b.WriteString(line)
		}
	}
}

// renderSwitch emits grouped case labels and their lowered bodies.
func renderSwitch(b *bytes.Buffer, stmt *loweredSwitch, indent int) {
	writeIndent(b, indent)
	if stmt.label != "" {
		b.WriteString(stmt.label + ": ")
	}
	b.WriteString("switch (")
	b.WriteString(stmt.value)
	b.WriteString(") {\n")
	for _, switchCase := range stmt.cases {
		if switchCase.defaultCase {
			writeIndent(b, indent+1)
			b.WriteString("default:\n")
		} else {
			for _, value := range switchCase.values {
				writeIndent(b, indent+1)
				b.WriteString("case ")
				b.WriteString(value)
				b.WriteString(":\n")
			}
		}
		renderSwitchBody(b, switchCase.body, switchCase.fallsThrough, indent+1)
	}
	writeIndent(b, indent)
	b.WriteString("}\n")
}

// renderSwitchBody isolates declarations and preserves explicit fallthrough.
func renderSwitchBody(b *bytes.Buffer, body []loweredStmt, fallsThrough bool, indent int) {
	writeIndent(b, indent)
	b.WriteString("{\n")
	renderStmts(b, body, indent+1)
	if !fallsThrough {
		writeIndent(b, indent+1)
		b.WriteString("break\n")
	}
	writeIndent(b, indent)
	b.WriteString("}\n")
}

// renderRangeFunc carries returns and labeled branches through yield callbacks.
func renderRangeFunc(b *bytes.Buffer, stmt *loweredRangeFunc, indent int) {
	// Declare pending branches in the scope that resumes them.
	if stmt.returnBranch != nil {
		if len(stmt.returnBranch.branches) != 0 {
			writeIndent(b, indent)
			b.WriteString("let ")
			b.WriteString(stmt.returnBranch.branchFlag)
			b.WriteString(" = 0\n")
		}
		writeIndent(b, indent)
		b.WriteString("let ")
		b.WriteString(stmt.returnBranch.hasReturn)
		b.WriteString(" = false\n")
		if stmt.returnBranch.value != "" {
			writeIndent(b, indent)
			b.WriteString("let ")
			b.WriteString(stmt.returnBranch.value)
			b.WriteString(": ")
			b.WriteString(stmt.returnBranch.resultType)
			b.WriteString(" | undefined\n")
		}
	}

	// Run the iterator with its lowered yield callback.
	writeIndent(b, indent)
	if stmt.async {
		b.WriteString(";await (async () => {\n")
	} else {
		b.WriteString(";(() => {\n")
	}
	writeIndent(b, indent+1)
	if stmt.async {
		b.WriteString("await ")
	}
	b.WriteString(stmt.value)
	b.WriteString("!(")
	if stmt.async {
		b.WriteString("async ")
	}
	b.WriteString("(")
	b.WriteString(strings.Join(stmt.params, ", "))
	b.WriteString(") => {\n")
	renderStmts(b, stmt.body, indent+2)
	writeIndent(b, indent+2)
	b.WriteString("return true\n")
	writeIndent(b, indent+1)
	b.WriteString("})\n")
	writeIndent(b, indent)
	b.WriteString("})()\n")

	// Resume labeled branches before forwarding a pending function return.
	if stmt.returnBranch == nil {
		return
	}
	for idx, branch := range stmt.returnBranch.branches {
		writeIndent(b, indent)
		b.WriteString("if (")
		b.WriteString(stmt.returnBranch.branchFlag)
		b.WriteString(" === ")
		b.WriteString(strconv.Itoa(idx + 1))
		b.WriteString(") {\n")
		renderStmts(b, branch.body, indent+1)
		writeIndent(b, indent)
		b.WriteString("}\n")
	}
	writeIndent(b, indent)
	b.WriteString("if (")
	b.WriteString(stmt.returnBranch.hasReturn)
	b.WriteString(") {\n")
	writeIndent(b, indent+1)
	writeIndentedText(b, stmt.returnText, indent+1)
	b.WriteString("\n")
	writeIndent(b, indent)
	b.WriteString("}\n")
}

// renderNamedStructConversion evaluates the input once before converting fields.
func renderNamedStructConversion(expr *loweredNamedStructConversionExpr) string {
	if expr == nil {
		return "undefined"
	}
	if expr.castOnly {
		return "$.namedStructConversion<" + expr.castTarget + ">(" + expr.value.text + ")"
	}
	fields := make([]string, 0, len(expr.fields))
	for _, field := range expr.fields {
		fields = append(fields, field.name+": "+expr.temp+"."+field.name)
	}
	body := "const " + expr.temp + " = " + expr.value.text + "; return " +
		expr.helper + "(new " + expr.target + "({" + strings.Join(fields, ", ") + "}))"

	// A positional class takes the copies of the fields in order.
	if expr.positional {
		copies := make([]string, 0, len(expr.fields)+1)
		copies = append(copies, "true")
		for _, field := range expr.fields {
			copies = append(copies, field.copy)
		}
		body = "const " + expr.temp + " = " + expr.value.text + "; return new " + expr.target + "(" + strings.Join(copies, ", ") + ")"
	}
	if expr.value.async {
		return "(await (async () => { " + body + " })())"
	}
	return "(() => { " + body + " })()"
}

// renderTypeSwitch evaluates its operand once before testing runtime types. The
// operand is declared any, because TypeScript cannot infer the type of one that
// a case body feeds back into, such as the top of a stack the body appends to.
func renderTypeSwitch(b *bytes.Buffer, stmt *loweredTypeSwitch, indent int) {
	writeIndent(b, indent)
	b.WriteString("{\n")
	writeIndent(b, indent+1)
	b.WriteString("const " + typeSwitchValueName + ": any = ")
	b.WriteString(stmt.value)
	b.WriteString("\n")
	writeIndent(b, indent+1)
	if stmt.label != "" {
		b.WriteString(stmt.label + ": ")
	}
	if stmt.site != "" {
		b.WriteString("switch ($.typeSwitchCase(" + typeSwitchValueName + ", " + stmt.site + ")) {\n")
	} else {
		b.WriteString("switch (true) {\n")
	}
	for idx, switchCase := range stmt.cases {
		if stmt.site != "" {
			renderTypeSwitchSiteCase(b, stmt.varName, stmt.varRef, idx, switchCase, indent+2)
			continue
		}
		renderTypeSwitchCase(b, stmt.varName, stmt.varRef, switchCase, indent+2)
	}
	if len(stmt.defaultBody) != 0 {
		writeIndent(b, indent+2)
		b.WriteString("default:\n")
		renderTypeSwitchInlineBody(b, stmt.varName, stmt.varRef || stmt.defaultRef, "any", typeSwitchValueName, stmt.defaultBody, indent+3)
		writeIndent(b, indent+3)
		b.WriteString("break\n")
	}
	writeIndent(b, indent+1)
	b.WriteString("}\n")
	writeIndent(b, indent)
	b.WriteString("}\n")
}

// renderTypeSwitchCase binds the narrowed value for a matching type alternative.
func renderTypeSwitchCase(b *bytes.Buffer, varName string, varRef bool, switchCase loweredTypeSwitchCase, indent int) {
	if len(switchCase.types) == 0 {
		return
	}
	writeIndent(b, indent)
	b.WriteString("case ")
	for idx, typ := range switchCase.types {
		if idx != 0 {
			b.WriteString(" || ")
		}
		switch {
		case typ == typeSwitchNilCase:
			// A typed nil is boxed as an object, so only a nil interface is null.
			b.WriteString(typeSwitchValueName + " == null")
		case len(switchCase.types) == 1:
			b.WriteString("$.typeAssert<")
			b.WriteString(typeSwitchAssertType(switchCase, 0))
			b.WriteString(">(" + typeSwitchValueName + ", " + typ + ").ok")
		default:
			b.WriteString("$.is(" + typeSwitchValueName + ", " + typ + ")")
		}
	}
	b.WriteString(":\n")
	renderTypeSwitchInlineBody(b, varName, varRef || switchCase.varRef, typeSwitchCaseVariableType(switchCase), switchCase.binding, switchCase.body, indent+1)
	writeIndent(b, indent+1)
	b.WriteString("break\n")
}

// renderTypeSwitchSiteCase renders the clause of a switch with a site, which
// typeSwitchCase selects by its index, and binds the narrowed value.
func renderTypeSwitchSiteCase(b *bytes.Buffer, varName string, varRef bool, idx int, switchCase loweredTypeSwitchCase, indent int) {
	writeIndent(b, indent)
	b.WriteString("case " + strconv.Itoa(idx) + ":\n")
	renderTypeSwitchInlineBody(b, varName, varRef || switchCase.varRef, typeSwitchCaseVariableType(switchCase), switchCase.binding, switchCase.body, indent+1)
	writeIndent(b, indent+1)
	b.WriteString("break\n")
}

// typeSwitchAssertType selects the emitted assertion type for one alternative.
func typeSwitchAssertType(switchCase loweredTypeSwitchCase, idx int) string {
	if idx < len(switchCase.tsTypes) && switchCase.tsTypes[idx] != "" {
		return switchCase.tsTypes[idx]
	}
	return "any"
}

// typeSwitchCaseVariableType narrows only cases containing one runtime type.
func typeSwitchCaseVariableType(switchCase loweredTypeSwitchCase) string {
	if len(switchCase.types) == 1 {
		return typeSwitchAssertType(switchCase, 0)
	}
	return ""
}

// renderTypeSwitchInlineBody scopes the case variable and its lowered statements.
func renderTypeSwitchInlineBody(
	b *bytes.Buffer,
	varName string,
	varRef bool,
	varType string,
	value string,
	body []loweredStmt,
	indent int,
) {
	if varName == "" {
		writeIndent(b, indent)
		b.WriteString("{\n")
		renderStmts(b, body, indent+1)
		writeIndent(b, indent)
		b.WriteString("}\n")
		return
	}
	writeIndent(b, indent)
	b.WriteString("{\n")
	writeIndent(b, indent+1)
	b.WriteString("let ")
	b.WriteString(varName)
	if varRef {
		if varType == "" {
			varType = "any"
		}
		b.WriteString(": $.VarRef<")
		b.WriteString(varType)
		b.WriteString("> = $.varRef(")
		b.WriteString(value)
		b.WriteString(")\n")
		renderStmts(b, body, indent+1)
		writeIndent(b, indent)
		b.WriteString("}\n")
		return
	}
	if varType != "" {
		b.WriteString(": ")
		b.WriteString(varType)
	}
	b.WriteString(" = ")
	b.WriteString(value)
	b.WriteString("\n")
	renderStmts(b, body, indent+1)
	writeIndent(b, indent)
	b.WriteString("}\n")
}

// renderIndex emits sorted value, type, and initialization imports for a package.
func renderIndex(pkg *loweredPackage) string {
	var lines []string
	for _, file := range pkg.files {
		if file.sideEffect {
			lines = append(lines, "import \"./"+file.outputName+"\"")
		}
		if file.exportAll {
			lines = append(lines, "export * from \"./"+file.outputName+"\"")
		}
		exports := slices.Clone(file.exports)
		slices.Sort(exports)
		if len(exports) != 0 {
			lines = append(lines, "export { "+strings.Join(exports, ", ")+" } from \"./"+file.outputName+"\"")
		}
		typeExports := slices.Clone(file.typeExports)
		slices.Sort(typeExports)
		if len(typeExports) != 0 {
			lines = append(lines, "export type { "+strings.Join(typeExports, ", ")+" } from \"./"+file.outputName+"\"")
		}
	}
	slices.Sort(lines)
	if pkg.initModule {
		lines = append(lines,
			"import { __goscript_package_init } from \"./"+packageInitModule+"\"",
			"await __goscript_package_init()")
	}
	if len(lines) == 0 && pkg.moduleIndex {
		return "export {}\n"
	}
	if len(lines) == 0 {
		return ""
	}
	return strings.Join(lines, "\n") + "\n"
}

// writeIndent emits one tab per nesting level.
func writeIndent(b *bytes.Buffer, indent int) {
	const tabs = "\t\t\t\t\t\t\t\t"
	for ; indent > len(tabs); indent -= len(tabs) {
		b.WriteString(tabs)
	}
	b.WriteString(tabs[:max(indent, 0)])
}

// strconvQuote escapes a string literal for emitted TypeScript.
func strconvQuote(value string) string {
	return strconv.Quote(value)
}

// emitError reports an output failure with the affected subject.
func emitError(action string, subject string, err error) Diagnostic {
	return Diagnostic{
		Severity: DiagnosticSeverityError,
		Code:     "goscript/emitter:write",
		Message:  "failed to " + action,
		Detail:   subject + ": " + err.Error(),
	}
}

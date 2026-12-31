package compiler

import (
	"cmp"
	"encoding/base64"
	"go/ast"
	"go/token"
	"go/types"
	"maps"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"
	"unicode/utf8"
)

func collectGoEmbedPath(ctx lowerFileContext, diagPos token.Pos, pkgDir, absPath string, all bool) ([]goEmbedFile, []Diagnostic) {
	info, err := os.Stat(absPath)
	if err != nil {
		return nil, []Diagnostic{ctx.goEmbedReadDiagnostic(err)}
	}
	if !info.IsDir() {
		file, diagnostics := ctx.readGoEmbedAbsFile(pkgDir, absPath)
		if len(diagnostics) != 0 {
			return nil, diagnostics
		}
		return []goEmbedFile{file}, nil
	}

	var files []goEmbedFile
	var readDiagnostics []Diagnostic
	if err := filepath.WalkDir(absPath, func(path string, entry os.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if path != absPath && !all && (strings.HasPrefix(entry.Name(), ".") || strings.HasPrefix(entry.Name(), "_")) {
			if entry.IsDir() {
				return filepath.SkipDir
			}
			return nil
		}
		if entry.IsDir() {
			return nil
		}
		file, diagnostics := ctx.readGoEmbedAbsFile(pkgDir, path)
		if len(diagnostics) != 0 {
			readDiagnostics = diagnostics
			return errGoEmbedRead
		}
		files = append(files, file)
		return nil
	}); err != nil {
		if len(readDiagnostics) != 0 {
			return nil, readDiagnostics
		}
		return nil, []Diagnostic{ctx.goEmbedReadDiagnostic(err)}
	}
	if len(files) == 0 {
		return nil, []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "go:embed directory matched no files")}
	}
	return files, nil
}

func readGoEmbedFile(ctx lowerFileContext, cleanPattern string) ([]byte, []Diagnostic) {
	file, diagnostics := ctx.readGoEmbedAbsFile(filepath.Dir(ctx.sourcePath), filepath.Join(filepath.Dir(ctx.sourcePath), filepath.FromSlash(cleanPattern)))
	if len(diagnostics) != 0 {
		return nil, diagnostics
	}
	return file.data, nil
}

func (ctx lowerFileContext) readGoEmbedAbsFile(pkgDir, absPath string) (goEmbedFile, []Diagnostic) {
	relPath, err := filepath.Rel(pkgDir, absPath)
	if err != nil {
		return goEmbedFile{}, []Diagnostic{ctx.goEmbedReadDiagnostic(err)}
	}
	data, err := os.ReadFile(absPath)
	if err != nil {
		return goEmbedFile{}, []Diagnostic{ctx.goEmbedReadDiagnostic(err)}
	}
	return goEmbedFile{path: filepath.ToSlash(relPath), data: data}, nil
}

func (ctx lowerFileContext) goEmbedReadDiagnostic(err error) Diagnostic {
	return Diagnostic{
		Severity: DiagnosticSeverityError,
		Code:     "goscript/lowering:embed",
		Message:  "failed to read go:embed file",
		Detail:   ctx.semPkg.pkgPath + ": " + err.Error(),
	}
}

func isEmbedFSType(typ types.Type) bool {
	named, _ := types.Unalias(typ).(*types.Named)
	if named == nil || named.Obj() == nil || named.Obj().Pkg() == nil {
		return false
	}
	return named.Obj().Pkg().Path() == "embed" && named.Obj().Name() == "FS"
}

// embeddedBytesLiteralMin is the length from which embedded data is written
// as base64 text instead of an array literal of its bytes.
const embeddedBytesLiteralMin = 128

// embeddedBytesLiteral returns a new Uint8Array of the bytes of an embedded
// file. Large files are decoded from text, which is about a third of the size
// of an array literal and much faster for the engine to parse: UTF-8 files
// from a string literal of their characters, which is smaller than base64 and
// compresses much better, and other files from base64.
func (o *LoweringOwner) embeddedBytesLiteral(data []byte) string {
	// Small files are array literals.
	if len(data) < embeddedBytesLiteralMin {
		return byteSliceLiteral(data)
	}

	// UTF-8 text is a string literal, unless its escapes make it longer than base64.
	encoded := base64.StdEncoding.EncodeToString(data)
	if text, ok := embeddedTextLiteral(data, len(encoded)+2); ok {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperBytesFromText) + "(" + text + ")"
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperBytesFromBase64) + "(\"" + encoded + "\")"
}

// embeddedTextLiteral returns a JavaScript string literal of the characters of
// the UTF-8 text data, whose UTF-8 encoding is data again. It reports false
// when data is not valid UTF-8 or the literal would be longer than limit.
func embeddedTextLiteral(data []byte, limit int) (string, bool) {
	// Only valid UTF-8 encodes back to the same bytes.
	if !utf8.Valid(data) {
		return "", false
	}
	var b strings.Builder
	b.Grow(len(data) + 2)
	b.WriteByte('"')

	// Each character is written as itself or an escape, while the literal fits.
	for _, r := range string(data) {
		writeTextLiteralRune(&b, r)
		if b.Len() > limit {
			return "", false
		}
	}

	// The closing quote ends the literal.
	b.WriteByte('"')
	return b.String(), b.Len() <= limit
}

// writeTextLiteralRune writes the character r into a double-quoted JavaScript
// string literal, escaping quotes, backslashes, control characters and the
// line and paragraph separators.
func writeTextLiteralRune(b *strings.Builder, r rune) {
	switch {
	case r == '"':
		b.WriteString(`\"`)
	case r == '\\':
		b.WriteString(`\\`)
	case r == '\n':
		b.WriteString(`\n`)
	case r == '\r':
		b.WriteString(`\r`)
	case r == '\t':
		b.WriteString(`\t`)
	case r < 0x20 || r == 0x7f || r == 0x2028 || r == 0x2029:
		hexDigits := strconv.FormatInt(int64(r), 16)
		b.WriteString(`\u` + strings.Repeat("0", 4-len(hexDigits)) + hexDigits)
	default:
		b.WriteRune(r)
	}
}

func byteSliceLiteral(data []byte) string {
	values := make([]string, 0, len(data))
	for _, value := range data {
		values = append(values, strconv.FormatUint(uint64(value), 10))
	}
	return "new Uint8Array([" + strings.Join(values, ", ") + "])"
}

// lowerGoStringLiteral returns the JavaScript string literal of a Go string
// constant. A Go string is represented by a JavaScript string with one
// character per UTF-8 byte, so each byte that is not printable ASCII is
// written as a \xNN escape.
func lowerGoStringLiteral(value string) string {
	// The literal has at least a character per byte, and the quotes.
	var b strings.Builder
	b.Grow(len(value) + 2)
	b.WriteByte('"')

	// Each byte is written as itself, an escape or its \xNN code.
	for i := 0; i < len(value); i++ {
		c := value[i]
		switch {
		case c == '"':
			b.WriteString(`\"`)
		case c == '\\':
			b.WriteString(`\\`)
		case c == '\n':
			b.WriteString(`\n`)
		case c == '\r':
			b.WriteString(`\r`)
		case c == '\t':
			b.WriteString(`\t`)
		case c >= 0x20 && c < 0x7f:
			b.WriteByte(c)
		default:
			b.WriteString(`\x`)
			b.WriteByte("0123456789abcdef"[c>>4])
			b.WriteByte("0123456789abcdef"[c&0xf])
		}
	}

	// The closing quote ends the literal.
	b.WriteByte('"')
	return b.String()
}

func (o *LoweringOwner) lowerTypeSpec(ctx lowerFileContext, spec *ast.TypeSpec) (loweredDecl, []Diagnostic) {
	obj, _ := ctx.semPkg.source.TypesInfo.Defs[spec.Name].(*types.TypeName)
	if obj == nil {
		return loweredDecl{}, nil
	}
	if alias, ok := obj.Type().(*types.Alias); ok {
		loweredType := o.tsTypeFor(ctx, alias.Rhs())
		if signature, ok := types.Unalias(alias.Rhs()).Underlying().(*types.Signature); ok {
			loweredType = o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
		}
		typeName := safeIdentifier(obj.Name())
		code := "type " + typeName + " = " + loweredType
		typeIndexExport := ""
		if ctx.topLevel {
			code = "export " + code
			typeIndexExport = typeName
		}
		return loweredDecl{code: code, typeIndexExport: typeIndexExport}, nil
	}
	named, _ := obj.Type().(*types.Named)
	if named == nil {
		return loweredDecl{}, nil
	}
	semType := ctx.model.semanticType(named)
	if semType == nil {
		return loweredDecl{}, nil
	}
	if _, ok := named.Underlying().(*types.Struct); ok {
		lowered, diagnostics := o.lowerStructType(ctx, semType)
		return loweredDecl{structType: lowered}, diagnostics
	}
	if iface, ok := named.Underlying().(*types.Interface); ok {
		return o.lowerInterfaceType(ctx, semType, iface), nil
	}
	loweredType := o.tsTypeFor(ctx, named.Underlying())
	if signature, ok := named.Underlying().(*types.Signature); ok {
		loweredType = o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
	}
	typeName := safeIdentifier(semType.name)
	code := "type " + typeName + " = " + loweredType
	typeIndexExport := ""
	if ctx.topLevel {
		code = "export " + code
		typeIndexExport = typeName
	}
	var registrations []string
	if registration := o.lowerNamedCompositeTypeRegistration(ctx, named); registration != "" {
		registrations = append(registrations, registration)
	}
	if registration := o.lowerNamedValueTypeRegistration(ctx, named); registration != "" {
		registrations = append(registrations, registration)
	}
	if len(registrations) > 0 {
		return loweredDecl{
			code:            code + "\n\n" + strings.Join(registrations, "\n\n"),
			typeIndexExport: typeIndexExport,
			sideEffect:      true,
		}, nil
	}
	return loweredDecl{code: code, typeIndexExport: typeIndexExport}, nil
}

// lowerNamedCompositeTypeRegistration registers the runtime type information
// of a top-level, non-generic named map, slice or array type under its Go
// type string, so that code given only the type's name, such as
// encoding/json decoding a field of the type, can resolve its key and
// element types.
func (o *LoweringOwner) lowerNamedCompositeTypeRegistration(ctx lowerFileContext, named *types.Named) string {
	// A generic or local type has no single Go type string to register.
	if !ctx.topLevel || named.TypeParams().Len() != 0 {
		return ""
	}
	if named.Obj() == nil || named.Obj().Pkg() == nil || localNamedType(named) {
		return ""
	}
	switch named.Underlying().(type) {
	case *types.Map, *types.Slice, *types.Array:
	default:
		return ""
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperRegisterNamedType) + "(" +
		strconv.Quote(goRuntimeTypeString(named)) + ", " +
		o.runtimeTypeInfoExpr(named.Underlying()) + ");"
}

// registersNamedValueMethods reports whether a package-level named type is
// a non-generic, non-struct, non-interface type with methods, whose method
// sets lowerNamedValueTypeRegistration registers.
func registersNamedValueMethods(named *types.Named) bool {
	// Generic types and types without methods have no single method set.
	if named.TypeParams().Len() != 0 || named.NumMethods() == 0 {
		return false
	}

	// Only package-level types are registered by name.
	obj := named.Obj()
	if obj == nil || obj.Pkg() == nil || obj.Parent() != obj.Pkg().Scope() {
		return false
	}

	// Struct and interface types carry their methods in their own boxes.
	switch named.Underlying().(type) {
	case *types.Struct, *types.Interface:
		return false
	}
	return true
}

// lowerNamedValueTypeRegistration registers the method sets of a named type
// selected by registersNamedValueMethods and of a pointer to it, so that values
// of the type created at run time, as by reflect, box into interfaces with
// their methods.
func (o *LoweringOwner) lowerNamedValueTypeRegistration(ctx lowerFileContext, named *types.Named) string {
	if !ctx.topLevel || !registersNamedValueMethods(named) {
		return ""
	}

	// Register the value and pointer method sets that are not empty.
	var registrations []string
	for _, methodSetType := range []types.Type{named, types.NewPointer(named)} {
		if o.methodSet(methodSetType).Len() == 0 {
			continue
		}
		methods := o.genericMethodDescriptorsForType(ctx, named, methodSetType, make(map[types.Type]bool))
		signatures := o.genericMethodSignatureDescriptors(ctx, methodSetType)
		if methods == "" || signatures == "" {
			continue
		}
		registrations = append(registrations,
			o.runtimeOwner.QualifiedHelper(RuntimeHelperRegisterNamedValueType)+"(\n\t"+
				strconv.Quote(goRuntimeTypeString(methodSetType))+",\n\t"+
				methods+",\n\t"+signatures+"\n);")
	}
	return strings.Join(registrations, "\n\n")
}

func (o *LoweringOwner) lowerInterfaceType(ctx lowerFileContext, semType *semanticType, iface *types.Interface) loweredDecl {
	iface.Complete()
	typeName := safeIdentifier(semType.name)
	code := "type " + typeName + " = " + o.tsInterfaceType(ctx, iface)
	typeIndexExport := ""
	if ctx.topLevel {
		code = "export " + code
		typeIndexExport = typeName
	}
	methodSignatures := "[]"
	if iface.NumMethods() > 0 {
		if ctx.trimTypeInfo {
			methodSignatures = "() => " + o.runtimeTrimmedMethodSignatures(iface)
		} else {
			methodSignatures = "() => " + o.runtimeMethodSignatures(iface)
		}
	}
	code = code + "\n\n" + o.runtimeOwner.QualifiedHelper(RuntimeHelperRegisterInterfaceType) +
		"(\n\t" + strconv.Quote(runtimeNamedTypeName(semType.named)) +
		",\n\tnull,\n\t" + methodSignatures + "\n);"
	return loweredDecl{code: code, typeIndexExport: typeIndexExport, sideEffect: true}
}

func (o *LoweringOwner) tsInterfaceType(ctx lowerFileContext, iface *types.Interface) string {
	if iface.NumMethods() == 0 {
		return "any"
	}
	methods := make([]string, 0, iface.NumMethods())
	for i := range iface.NumMethods() {
		methods = append(methods, o.tsMethodSignature(ctx, iface.Method(i)))
	}
	return "{\n\t" + strings.Join(methods, "\n\t") + "\n}"
}

func (o *LoweringOwner) tsMethodSignature(ctx lowerFileContext, method *types.Func) string {
	signature, _ := method.Type().(*types.Signature)
	if signature == nil {
		return method.Name() + "(): unknown"
	}
	async := o.functionAsync(ctx, method)
	params := o.tsSignatureParamsFor(ctx, signature, async)
	if signature.Recv() != nil && len(genericReceiverTypeParams(signature.Recv().Type())) != 0 {
		hidden := "__typeArgs: $.GenericTypeArgs | undefined"
		if params == "" {
			params = hidden
		} else {
			params = hidden + ", " + params
		}
	}

	// A method that //goscript:sync marks keeps implementations that the
	// coloring made async assignable; its calls assert the result.
	if ctx.model.syncDirective(method) {
		return method.Name() + "(" + params + "): " + asyncCompatibleResultType(o.tsSignatureResultFor(ctx, signature))
	}
	return method.Name() + "(" + params + "): " +
		asyncCompatibleMethodResultType(o.tsSignatureResultFor(ctx, signature), async)
}

func (o *LoweringOwner) runtimeMethodSignatures(iface *types.Interface) string {
	return o.runtimeMethodSignaturesWithSeen(iface, make(map[types.Type]bool))
}

func (o *LoweringOwner) runtimeMethodSignaturesWithSeen(iface *types.Interface, seen map[types.Type]bool) string {
	n := iface.NumMethods()
	if n == 0 {
		return "[]"
	}
	var b strings.Builder
	b.Grow(n * 64)
	b.WriteByte('[')
	for i := range n {
		if i > 0 {
			b.WriteString(", ")
		}
		o.writeRuntimeReceiverMethodSignature(&b, iface.Method(i), false, seen)
	}
	b.WriteByte(']')
	return b.String()
}

func (o *LoweringOwner) runtimeTrimmedMethodSignatures(iface *types.Interface) string {
	return o.runtimeTrimmedMethodSignaturesWithSeen(iface, make(map[types.Type]bool))
}

func (o *LoweringOwner) runtimeTrimmedMethodSignaturesWithSeen(iface *types.Interface, seen map[types.Type]bool) string {
	n := iface.NumMethods()
	if n == 0 {
		return "[]"
	}
	var b strings.Builder
	b.Grow(n * 64)
	b.WriteByte('[')
	for i := range n {
		if i > 0 {
			b.WriteString(", ")
		}
		b.WriteString(o.runtimeTrimmedMethodSignature(iface.Method(i), seen))
	}
	b.WriteByte(']')
	return b.String()
}

func (o *LoweringOwner) runtimeMethodAssertSignaturesWithSeen(ctx lowerFileContext, iface *types.Interface, seen map[types.Type]bool) string {
	n := iface.NumMethods()
	if n == 0 {
		return "[]"
	}
	var b strings.Builder
	b.Grow(n * 64)
	b.WriteByte('[')
	for i := range n {
		if i > 0 {
			b.WriteString(", ")
		}
		b.WriteString(o.runtimeMethodAssertSignature(ctx, iface.Method(i), seen))
	}
	b.WriteByte(']')
	return b.String()
}

func (o *LoweringOwner) runtimeMethodSignature(method *types.Func, seen map[types.Type]bool) string {
	return o.runtimeReceiverMethodSignature(method, false, seen)
}

// runtimeReceiverMethodSignature describes a method of a type's method set.
// A method that is only in the method set of a pointer to the type, such as
// one with a pointer receiver, is marked so that the runtime can leave it
// out of the method set of a value that is not addressable, as Go does.
func (o *LoweringOwner) runtimeReceiverMethodSignature(method *types.Func, pointerOnly bool, seen map[types.Type]bool) string {
	var b strings.Builder
	b.Grow(64)
	o.writeRuntimeReceiverMethodSignature(&b, method, pointerOnly, seen)
	return b.String()
}

func (o *LoweringOwner) writeRuntimeReceiverMethodSignature(b *strings.Builder, method *types.Func, pointerOnly bool, seen map[types.Type]bool) {
	b.WriteString(o.runtimeOwner.QualifiedHelper(RuntimeHelperMethodSignature))
	b.WriteByte('(')
	var quoteBuf [32]byte
	b.Write(strconv.AppendQuote(quoteBuf[:0], method.Name()))

	signature, _ := method.Type().(*types.Signature)
	variadic := signature != nil && signature.Variadic()

	// The arguments are positional, so the parameters and results are given
	// whenever a later argument is.
	flags := pointerOnly || variadic
	if signature != nil {
		if signature.Params().Len() != 0 || signature.Results().Len() != 0 || flags {
			b.WriteString(", ")
			o.writeRuntimeMethodParameters(b, signature.Params(), seen)
		}
		if signature.Results().Len() != 0 || flags {
			b.WriteString(", ")
			o.writeRuntimeMethodParameters(b, signature.Results(), seen)
		}
	}

	// A pointer-receiver method and a variadic method are marked.
	if flags {
		if pointerOnly {
			b.WriteString(", true")
		} else {
			b.WriteString(", false")
		}
	}
	if variadic {
		b.WriteString(", true")
	}
	b.WriteByte(')')
}

func (o *LoweringOwner) runtimeTrimmedMethodSignature(method *types.Func, seen map[types.Type]bool) string {
	return o.runtimeTrimmedReceiverMethodSignature(method, false, seen)
}

func (o *LoweringOwner) runtimeTrimmedReceiverMethodSignature(method *types.Func, pointerOnly bool, seen map[types.Type]bool) string {
	// Only a pointer-receiver method is marked, as it is not in the value's method set.
	pointerReceiver := ""
	if pointerOnly {
		pointerReceiver = ", pointerReceiver: true"
	}
	signature, _ := method.Type().(*types.Signature)
	if signature == nil {
		return "{ name: " + strconv.Quote(method.Name()) + ", args: [], returns: []" + pointerReceiver + " }"
	}
	variadic := ""
	if signature.Variadic() {
		variadic = ", variadic: true"
	}
	return "{ name: " + strconv.Quote(method.Name()) +
		", args: " + o.runtimeTrimmedMethodArgs(signature.Params()) +
		", returns: " + o.runtimeTrimmedMethodReturns(signature.Results(), seen) + pointerReceiver + variadic + " }"
}

// hasPointerReceiver reports whether method is declared with a pointer
// receiver.
func hasPointerReceiver(method *types.Func) bool {
	signature, _ := method.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return false
	}
	_, ok := types.Unalias(signature.Recv().Type()).(*types.Pointer)
	return ok
}

func (o *LoweringOwner) runtimeMethodAssertSignature(ctx lowerFileContext, method *types.Func, seen map[types.Type]bool) string {
	signature, _ := method.Type().(*types.Signature)
	if signature == nil {
		return "{ name: " + strconv.Quote(method.Name()) + ", args: [], returns: [] }"
	}
	variadic := ""
	if signature.Variadic() {
		variadic = ", variadic: true"
	}
	return "{ name: " + strconv.Quote(method.Name()) +
		", args: " + o.runtimeMethodAssertArgs(ctx, signature.Params(), seen) +
		", returns: " + o.runtimeMethodAssertReturns(ctx, signature.Results(), seen) + variadic + " }"
}

func (o *LoweringOwner) runtimeMethodParameters(tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	var b strings.Builder
	b.Grow(tuple.Len() * 32)
	o.writeRuntimeMethodParameters(&b, tuple, seen)
	return b.String()
}

func (o *LoweringOwner) writeRuntimeMethodParameters(b *strings.Builder, tuple *types.Tuple, seen map[types.Type]bool) {
	if tuple == nil || tuple.Len() == 0 {
		b.WriteString("[]")
		return
	}
	b.WriteByte('[')
	var quoteBuf [32]byte
	for i := range tuple.Len() {
		if i > 0 {
			b.WriteString(", ")
		}
		param := tuple.At(i)
		value := o.runtimeTypeInfoExprWithSeen(param.Type(), seen)
		if name := param.Name(); name != "" {
			b.WriteByte('[')
			b.Write(strconv.AppendQuote(quoteBuf[:0], name))
			b.WriteString(", ")
			b.WriteString(value)
			b.WriteByte(']')
		} else {
			b.WriteString(value)
		}
	}
	b.WriteByte(']')
}

func (o *LoweringOwner) runtimeTrimmedMethodArgs(tuple *types.Tuple) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	typeKind := o.runtimeOwner.QualifiedHelper(RuntimeHelperTypeKind)
	arg := "{ type: { kind: " + typeKind + ".Basic, name: \"unknown\" } }"
	args := make([]string, 0, tuple.Len())
	for range tuple.Len() {
		args = append(args, arg)
	}
	return "[" + strings.Join(args, ", ") + "]"
}

func (o *LoweringOwner) runtimeMethodAssertArgs(ctx lowerFileContext, tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	args := make([]string, 0, tuple.Len())
	for idx := range tuple.Len() {
		param := tuple.At(idx)
		name := param.Name()
		if name == "" {
			name = "_p" + strconv.Itoa(idx)
		}
		args = append(args, "{ name: "+strconv.Quote(name)+", type: "+o.runtimeTypeAssertInfoExprWithSeen(ctx, param.Type(), seen)+" }")
	}
	return "[" + strings.Join(args, ", ") + "]"
}

func (o *LoweringOwner) runtimeTrimmedMethodReturns(tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	var b strings.Builder
	b.Grow(tuple.Len() * 32)
	b.WriteByte('[')
	for i := range tuple.Len() {
		if i > 0 {
			b.WriteString(", ")
		}
		b.WriteString("{ type: ")
		b.WriteString(o.runtimeTypeInfoExprWithSeen(tuple.At(i).Type(), seen))
		b.WriteString(" }")
	}
	b.WriteByte(']')
	return b.String()
}

func (o *LoweringOwner) runtimeMethodAssertReturns(ctx lowerFileContext, tuple *types.Tuple, seen map[types.Type]bool) string {
	if tuple == nil || tuple.Len() == 0 {
		return "[]"
	}
	results := make([]string, 0, tuple.Len())
	for idx := range tuple.Len() {
		result := tuple.At(idx)
		name := result.Name()
		if name == "" {
			name = "_r" + strconv.Itoa(idx)
		}
		results = append(results, "{ name: "+strconv.Quote(name)+", type: "+o.runtimeTypeAssertInfoExprWithSeen(ctx, result.Type(), seen)+" }")
	}
	return "[" + strings.Join(results, ", ") + "]"
}

func (o *LoweringOwner) lowerStructType(ctx lowerFileContext, semType *semanticType) (*loweredStruct, []Diagnostic) {
	lowered := &loweredStruct{
		exported: ctx.topLevel,
		// Re-export every top-level named type from the package barrel, not just
		// Go-exported ones. GoScript emits all types (an unexported type still
		// becomes `export type`/`export class` in its file module), and a
		// cross-package caller must be able to spell them: an exported function
		// can take or return an unexported type, as with variadic functional
		// options (func New(opts ...option)).
		indexExported:        ctx.topLevel,
		protobufPreserveJSON: ctx.protobufTSAdapter && o.protobufTypeScriptAdapterPreserveJSON(ctx, semType, make(map[*types.Named]bool)),
		name:                 safeIdentifier(semType.name),
		typeName:             runtimeNamedTypeName(semType.named),
		cloneMethod:          "clone",
		generic:              semType.named.TypeParams().Len() != 0,
		registration:         o.hoistRegistration(ctx, semType.named),
		fields:               make([]loweredStructField, 0, len(semType.fields)),
	}
	for idx, field := range semType.fields {
		structValue := isStructValueType(field.typ)
		if named := namedStructType(field.typ); named != nil && !o.canSpellNamedType(ctx, named) {
			structValue = false
		}
		fieldName := tsStructFieldName(field.name, idx)
		runtimeName := ""
		if fieldName != field.name {
			runtimeName = field.name
		}

		// A type declared in a generic function knows its type arguments.
		runtimeType := o.runtimeTypeInfoExpr(field.typ)
		if !ctx.topLevel && typeResolvesAtRuntime(ctx, field.typ) {
			runtimeType = o.runtimeTypeAssertInfoExpr(ctx, field.typ)
		} else {
			// A decoder can reach a field through reflection before any value
			// of its type has been converted to an interface.
			runtimeType = o.overrideTypeInfo(ctx, field.typ, runtimeType)
		}

		// Copies of an array field pass its descriptor, made once.
		copyType := runtimeType
		if isArrayType(field.typ) {
			copyType = o.lowerArrayTypeInfo(ctx, field.typ)
		}
		lowered.fields = append(lowered.fields, loweredStructField{
			name:           fieldName,
			runtimeName:    runtimeName,
			typ:            o.tsStructFieldTypeFor(ctx, field.typ),
			zero:           o.lowerZeroValueExprFor(ctx, field.typ),
			runtimeType:    runtimeType,
			copyType:       copyType,
			messageType:    protobufTypeScriptBindingMessageType(field.typ),
			doc:            field.doc,
			tag:            field.tag,
			pkgPath:        field.pkgPath,
			goSize:         o.overrideSizeExpr(field.typ),
			index:          field.index,
			offset:         field.offset,
			anonymous:      field.embedded,
			exported:       field.exported,
			structValue:    structValue,
			directClone:    structValue && o.hasGeneratedClone(namedStructType(field.typ)),
			arrayValue:     isArrayType(field.typ),
			typeParamValue: typeParamMayHoldValueType(field.typ),
			plainValue:     isPlainAssignType(field.typ),
			interfaceValue: types.IsInterface(field.typ),
		})
	}

	methodDecls := o.methodDeclsForType(ctx, semType.named)
	explicitMethods := make(map[string]bool, len(methodDecls)+len(semType.fields))
	for _, field := range semType.fields {
		explicitMethods[field.name] = true
	}
	if len(methodDecls) != 0 {
		lowered.methods = make([]loweredFunction, 0, len(methodDecls))
		for _, methodDecl := range methodDecls {
			if methodDecl != nil {
				explicitMethods[methodDecl.Name.Name] = true
			}
		}
	}
	var diagnostics []Diagnostic
	for _, methodDecl := range methodDecls {
		// An unreachable method keeps only its runtime metadata.
		if dead, ok := o.deadMethodMetadata(ctx, semType.named, methodDecl); ok {
			lowered.methods = append(lowered.methods, dead)
			continue
		}
		lowerDecl := methodDecl
		methodSourcePath := sourcePos(ctx.semPkg.source, methodDecl.Pos()).file
		if ctx.protobufTSAdapter &&
			methodSourcePath == ctx.sourcePath &&
			!protobufTypeScriptAdapterOneofBranch(semType) &&
			protobufTypeScriptBindingReplacesMethodName(methodDecl.Name.Name) &&
			(!lowered.protobufPreserveJSON || !protobufTypeScriptBindingJSONMethodName(methodDecl.Name.Name)) {
			bodyless := *methodDecl
			bodyless.Body = nil
			lowerDecl = &bodyless
		}
		method, methodDiagnostics := o.lowerFuncDecl(ctx.withDeclFile(methodDecl), lowerDecl)
		diagnostics = append(diagnostics, methodDiagnostics...)
		if method != nil {
			lowered.methods = append(lowered.methods, *method)
		}
	}
	for _, field := range semType.fields {
		methods := o.lowerEmbeddedMethodForwarders(
			ctx.withReceiverTypeParams(genericReceiverTypeParams(semType.named)),
			semType.named,
			field,
			explicitMethods,
		)
		lowered.methods = append(lowered.methods, methods...)
	}

	// Rename the generated copy method when a field, a declared method or a
	// promoted method forwarder already uses the name.
	if explicitMethods["clone"] {
		lowered.cloneMethod = "__goscriptClone"
	}
	lowered.positional = o.hasGeneratedClassShape(semType.named)
	if base := o.opaqueStructBase(ctx, semType.named); base != nil {
		lowered.reflectedFields = lowered.fields
		lowered.fields = []loweredStructField{{
			name:        opaqueStructField,
			typ:         o.tsTypeFor(ctx, base),
			zero:        o.lowerZeroValueExprFor(ctx, base),
			structValue: true,
		}}
	}
	return lowered, diagnostics
}

// deadMethodMetadata returns the metadata-only lowering of a method of a
// struct type that dead code elimination found unreachable, and whether it is.
func (o *LoweringOwner) deadMethodMetadata(ctx lowerFileContext, named *types.Named, decl *ast.FuncDecl) (loweredFunction, bool) {
	// A reachable method or one without type information is lowered.
	fnObj, _ := ctx.semPkg.source.TypesInfo.Defs[decl.Name].(*types.Func)
	if fnObj == nil || ctx.liveQueries.methodLive(ctx.model, named, decl.Name.Name) {
		return loweredFunction{}, false
	}

	// The type's method list describes the method as before.
	pointerOnly := hasPointerReceiver(fnObj)
	return loweredFunction{
		metadataOnly:            true,
		name:                    methodMemberName(decl.Name.Name),
		runtimeName:             decl.Name.Name,
		runtimeSignature:        o.runtimeReceiverMethodSignature(fnObj, pointerOnly, make(map[types.Type]bool)),
		runtimeTrimmedSignature: o.runtimeTrimmedReceiverMethodSignature(fnObj, pointerOnly, make(map[types.Type]bool)),
	}, true
}

func protobufTypeScriptAdapterOneofBranch(semType *semanticType) bool {
	if semType == nil {
		return false
	}
	branch := false
	for _, field := range semType.fields {
		if strings.Contains(field.tag, "protobuf_oneof") {
			return false
		}
		if strings.Contains(field.tag, "oneof") {
			branch = true
		}
	}
	return branch
}

func (o *LoweringOwner) protobufTypeScriptAdapterPreserveJSON(
	ctx lowerFileContext,
	semType *semanticType,
	seen map[*types.Named]bool,
) bool {
	if semType == nil || semType.named == nil {
		return false
	}
	named := semType.named.Origin()
	if named == nil || seen[named] {
		return false
	}
	seen[named] = true
	for _, methodDecl := range o.methodDeclsForType(ctx, named) {
		if methodDecl == nil || !protobufTypeScriptBindingJSONMethodName(methodDecl.Name.Name) {
			continue
		}
		if sourcePos(ctx.semPkg.source, methodDecl.Pos()).file != ctx.sourcePath {
			return true
		}
	}
	for _, field := range semType.fields {
		if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, field.typ, seen) {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) protobufTypeScriptAdapterTypeHasCustomJSON(
	ctx lowerFileContext,
	typ types.Type,
	seen map[*types.Named]bool,
) bool {
	if typ == nil {
		return false
	}
	if alias, ok := typ.(*types.Alias); ok {
		if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, alias.Rhs(), seen) {
			return true
		}
		if args := alias.TypeArgs(); args != nil {
			for t := range args.Types() {
				if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, t, seen) {
					return true
				}
			}
		}
		return false
	}
	if named, ok := types.Unalias(typ).(*types.Named); ok {
		if o.protobufTypeScriptAdapterNamedTypeHasCustomJSON(ctx, named) {
			return true
		}
		if obj := named.Obj(); obj != nil && obj.Pkg() != nil && obj.Pkg().Path() == ctx.semPkg.pkgPath {
			semType := ctx.model.semanticTypeOrOrigin(named)
			if semType != nil && o.protobufTypeScriptAdapterPreserveJSON(ctx, semType, seen) {
				return true
			}
		}
		origin := named.Origin()
		if origin != nil {
			if seen[origin] {
				return false
			}
			seen[origin] = true
		}
		if args := named.TypeArgs(); args != nil {
			for t := range args.Types() {
				if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, t, seen) {
					return true
				}
			}
		}
		if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, named.Underlying(), seen) {
			return true
		}
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Pointer:
		return o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, typed.Elem(), seen)
	case *types.Slice:
		return o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, typed.Elem(), seen)
	case *types.Array:
		return o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, typed.Elem(), seen)
	case *types.Map:
		return o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, typed.Key(), seen) ||
			o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, typed.Elem(), seen)
	case *types.Struct:
		for i := range typed.NumFields() {
			field := typed.Field(i)
			if o.protobufTypeScriptAdapterTypeHasCustomJSON(ctx, field.Type(), seen) {
				return true
			}
		}
	}
	return false
}

func (o *LoweringOwner) protobufTypeScriptAdapterNamedTypeHasCustomJSON(
	ctx lowerFileContext,
	named *types.Named,
) bool {
	if named == nil {
		return false
	}
	methodSet := o.pointerMethodSet(named)
	for _, name := range []string{"MarshalJSON", "MarshalProtoJSON", "UnmarshalJSON", "UnmarshalProtoJSON"} {
		selection := methodSet.Lookup(nil, name)
		if selection == nil {
			continue
		}
		method, ok := selection.Obj().(*types.Func)
		if !ok {
			continue
		}
		sourcePath := sourcePos(ctx.semPkg.source, method.Pos()).file
		if sourcePath == "" || strings.HasSuffix(sourcePath, ".pb.go") {
			continue
		}
		return true
	}
	return false
}

func (o *LoweringOwner) lowerEmbeddedMethodForwarders(
	ctx lowerFileContext,
	outer *types.Named,
	field semanticField,
	explicitMethods map[string]bool,
) []loweredFunction {
	// Only an embedded field promotes methods.
	if !field.embedded {
		return nil
	}

	// Methods of a named non-struct type lower to free functions taking the
	// receiver, so its forwarders pass the field value, or a reference to the
	// field for a pointer method, instead of selecting a method on it.
	var valueReceiver *types.Named
	var valueMethodSet *types.MethodSet
	var methodSetType types.Type
	if named := namedStructType(field.typ); named != nil {
		methodSetType = types.NewPointer(field.typ)
		valueMethodSet = o.methodSet(field.typ)
	} else if pointerToNamedStructType(field.typ) != nil {
		methodSetType = field.typ
	} else if _, ok := types.Unalias(field.typ).Underlying().(*types.Interface); ok {
		methodSetType = field.typ
	} else if named, ok := types.Unalias(field.typ).(*types.Named); ok {
		valueReceiver = named.Origin()
		methodSetType = types.NewPointer(field.typ)
		valueMethodSet = o.methodSet(field.typ)
	} else {
		return nil
	}

	// Collect forwarding methods for each entry in the embedded field's method set.
	methodSet := o.methodSet(methodSetType)
	if methodSet.Len() == 0 {
		return nil
	}
	var methods []loweredFunction
	for i := range methodSet.Len() {
		selection := methodSet.At(i)
		// Runtime member names are not package qualified, so the first
		// method of a name wins: explicitMethods records every forwarder.
		method, _ := selection.Obj().(*types.Func)
		if method == nil || explicitMethods[method.Name()] {
			continue
		}

		// An unexported method of another compiled package is promoted too,
		// so that the outer type implements interfaces with unexported
		// methods. An override package has only its exported methods. A
		// member of the outer type's package with the same name wins, from
		// whichever field it is promoted, because that is the one the
		// package's own code names.
		external := !ast.IsExported(method.Name()) && method.Pkg() != nil && method.Pkg().Path() != ctx.semPkg.pkgPath
		if external {
			if o.facts.HasPackage(method.Pkg().Path()) {
				continue
			}
			if own, _, _ := types.LookupFieldOrMethod(outer, true, ctx.semPkg.source.Types, method.Name()); own != nil {
				continue
			}
		}
		signature, _ := method.Type().(*types.Signature)
		if signature == nil {
			continue
		}
		// A method promoted from an embedded struct value is only in the
		// method set of a pointer to the outer type when it is not in the
		// method set of the embedded value.
		pointerOnly := valueMethodSet != nil && valueMethodSet.Lookup(method.Pkg(), method.Name()) == nil
		async := o.functionAsync(ctx, method)
		lowered := loweredFunction{
			async:                   async,
			sourcePath:              ctx.sourcePath,
			name:                    methodMemberName(method.Name()),
			runtimeName:             method.Name(),
			runtimeSignature:        o.runtimeReceiverMethodSignature(method, pointerOnly, make(map[types.Type]bool)),
			runtimeTrimmedSignature: o.runtimeTrimmedReceiverMethodSignature(method, pointerOnly, make(map[types.Type]bool)),
			result:                  asyncResultType("any", async),
			deferState:              &loweredDeferState{},
		}

		// An unreachable forwarder keeps only its runtime metadata.
		if !ctx.liveQueries.methodLive(ctx.model, outer, method.Name()) {
			lowered.metadataOnly = true
			methods = append(methods, lowered)
			explicitMethods[method.Name()] = true
			continue
		}
		var genericArgs string
		if !o.methodSelectionUsesOverridePackage(ctx, selection) {
			genericArgs = o.genericReceiverTypeArgsExpr(ctx, selection)
		}
		if strings.Contains(genericArgs, "__typeArgs") {
			lowered.params = append(lowered.params, loweredParam{
				name: "__typeArgs",
				typ:  "$.GenericTypeArgs | undefined",
			})
		}
		args := make([]string, 0, signature.Params().Len())
		for idx := range signature.Params().Len() {
			param := signature.Params().At(idx)
			name := safeParamName(param, idx)
			args = append(args, name)
			lowered.params = append(lowered.params, loweredParam{name: name, typ: "any"})
		}
		// A value method of a named non-struct type, the field's own or one
		// promoted from deeper in it, is a free function taking the receiver.
		// A pointer method of the field's own type takes a reference to the
		// field, so that it can change the field.
		receiver, target := valueReceiver, "this."+tsStructFieldName(field.name, 0)
		if receiver != nil && isPointerType(signature.Recv().Type()) {
			target = o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldRef) + "(this, " + strconv.Quote(tsStructFieldName(field.name, 0)) + ")"
		}
		if receiver == nil {
			targetType := o.tsEmbeddedForwarderTargetType(ctx, field.typ)
			if named := methodReceiverNamedType(method); namedNonInterfaceNonStructType(named) {
				receiver = named.Origin()
			}
			address := receiver != nil && isPointerType(signature.Recv().Type())
			target = o.embeddedForwarderTargetExpr(ctx, field, selection, targetType, address)
		}

		// The forwarder calls the method, and its twin the method's twin.
		forward := embeddedForwarderTarget{field: field, selection: selection, method: method, receiver: receiver, target: target, genericArgs: genericArgs, args: args}
		call, body := o.embeddedForwarderCall(ctx, forward, method.Name())
		if async {
			call = "await " + call
		}
		lowered.body = append(body, loweredStmt{text: "return " + call})
		lowered.twin = o.embeddedForwarderTwin(ctx, lowered, forward)
		methods = append(methods, lowered)
		explicitMethods[method.Name()] = true
	}
	return methods
}

// embeddedForwarderTarget is the method that the forwarder of a promoted
// method calls: the embedded field it is promoted from, the selection of the
// method, the named non-struct type whose method function takes the receiver,
// if any, the receiver expression, and the arguments.
type embeddedForwarderTarget struct {
	field       semanticField
	selection   *types.Selection
	method      *types.Func
	receiver    *types.Named
	target      string
	genericArgs string
	args        []string
}

// embeddedForwarderCall returns the call of the method member name, the
// method or its twin, that the forwarder of forward makes, and the statements
// that precede it.
func (o *LoweringOwner) embeddedForwarderCall(ctx lowerFileContext, forward embeddedForwarderTarget, name string) (string, []loweredStmt) {
	callArgs := forward.args
	if forward.genericArgs != "" {
		callArgs = append([]string{forward.genericArgs}, callArgs...)
	}
	// Free method functions take the receiver before the type arguments.
	if forward.receiver != nil {
		callArgs = append([]string{forward.target}, callArgs...)
		return o.methodFunctionExpr(ctx, forward.receiver, forward.method, forward.method.Name()) + "(" + strings.Join(callArgs, ", ") + ")", nil
	}
	call := forward.target + "." + name + "(" + strings.Join(callArgs, ", ") + ")"

	// A method that observes its receiver gets the reference to the embedded
	// field, through the prototype of its class when the file can name it.
	ref, ok := o.embeddedForwarderIdentityReceiver(ctx, forward.field, forward.selection, forward.method)
	if !ok {
		return call, nil
	}
	if prototype, ok := o.pointerMethodPrototype(ctx, forward.method, name); ok {
		return prototype + ".call(" + strings.Join(append([]string{ref}, callArgs...), ", ") + ")", nil
	}
	callArgs = append([]string{"__receiver"}, callArgs...)
	body := []loweredStmt{{text: "const __receiver = " + ref}}
	return identityReceiverCallee("__receiver", name) + "(" + strings.Join(callArgs, ", ") + ")", body
}

// embeddedForwarderTwin returns the twin of fwd, the forwarder of a promoted
// method, which reflect.Value.Call calls: it calls the twin of a method of a
// struct type that has one, or of an interface method the one of the dynamic
// value, if it has one. It is nil when the method has none.
func (o *LoweringOwner) embeddedForwarderTwin(ctx lowerFileContext, fwd loweredFunction, forward embeddedForwarderTarget) *loweredFunction {
	// Only a program with twins has them, and a method of a named non-struct
	// type has none.
	if ctx.model.reflectTwins == nil || forward.receiver != nil {
		return nil
	}

	// The twin calls the method's twin, found when the program runs for an
	// interface method with a func parameter.
	var call string
	var body []loweredStmt
	switch {
	case isInterfaceMethod(forward.method) && signatureHasFuncParam(forward.method.Type().(*types.Signature)):
		callArgs := append([]string{forward.target, strconv.Quote(forward.method.Name())}, forward.args...)
		call = o.runtimeOwner.QualifiedHelper(RuntimeHelperCallReflectTwin) + "(" + strings.Join(callArgs, ", ") + ")"
	case ctx.model.reflectTwin(forward.method):
		call, body = o.embeddedForwarderCall(ctx, forward, forward.method.Name()+reflectTwinSuffix)
	default:
		return nil
	}

	// It is an async copy of the forwarder.
	twin := fwd
	twin.name = methodMemberName(forward.method.Name() + reflectTwinSuffix)
	twin.async = true
	twin.result = asyncResultType("any", true)
	twin.body = append(body, loweredStmt{text: "return await " + call})
	twin.deferState = &loweredDeferState{}
	return &twin
}

// signatureHasFuncParam reports whether a parameter of signature has a func
// type.
func signatureHasFuncParam(signature *types.Signature) bool {
	params := signature.Params()
	for i := range params.Len() {
		param := params.At(i)
		if _, ok := types.Unalias(param.Type()).Underlying().(*types.Signature); ok {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) embeddedForwarderTargetExpr(
	ctx lowerFileContext,
	field semanticField,
	selection *types.Selection,
	targetType string,
	address bool,
) string {
	pointerValue := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue)
	expr := pointerValue + "<" + targetType + ">(this." + tsStructFieldName(field.name, 0) + ")"
	if selection == nil || len(selection.Index()) <= 1 {
		return expr
	}

	typ := field.typ
	fields := selection.Index()[:len(selection.Index())-1]
	for i, index := range fields {
		structType, ok := types.Unalias(derefPointerType(typ)).Underlying().(*types.Struct)
		if !ok || index < 0 || index >= structType.NumFields() {
			return expr
		}
		field := structType.Field(index)
		name := tsStructFieldName(field.Name(), index)
		if address && i == len(fields)-1 && !isPointerType(field.Type()) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperFieldRef) + "(" + expr + ", " + strconv.Quote(name) + ")"
		}
		expr += "." + name
		typ = field.Type()
		expr = o.embeddedForwarderSelectableExpr(ctx, typ, expr)
	}
	return expr
}

func (o *LoweringOwner) embeddedForwarderSelectableExpr(ctx lowerFileContext, typ types.Type, expr string) string {
	pointerValue := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue)
	if named := pointerToNamedStructType(typ); named != nil {
		return pointerValue + "<any>(" + expr + ")"
	}
	if _, ok := types.Unalias(typ).Underlying().(*types.Interface); ok {
		return pointerValue + "<any>(" + expr + ")"
	}
	return expr
}

func (o *LoweringOwner) tsEmbeddedForwarderTargetType(ctx lowerFileContext, typ types.Type) string {
	if named := pointerToNamedStructType(typ); named != nil {
		return o.namedTypeExpr(ctx, named)
	}
	if named := namedStructType(typ); named != nil {
		return o.namedTypeExpr(ctx, named)
	}
	return "Exclude<" + o.tsStructFieldTypeFor(ctx, typ) + ", null>"
}

func (o *LoweringOwner) methodDeclsForType(ctx lowerFileContext, named *types.Named) []*ast.FuncDecl {
	// Look up the receiver type's methods from the prebuilt package index when available.
	if named == nil {
		return nil
	}
	var methods []*ast.FuncDecl
	if ctx.methodIndex != nil {
		indexed := ctx.methodIndex[namedOriginOrSelf(named)]
		if len(indexed) == 0 {
			return nil
		}
		methods = make([]*ast.FuncDecl, len(indexed))
		for idx, item := range indexed {
			methods[idx] = item.decl
		}
	} else {
		for _, file := range ctx.semPkg.source.Syntax {
			for _, decl := range file.Decls {
				fnDecl, ok := decl.(*ast.FuncDecl)
				if !ok || fnDecl.Recv == nil {
					continue
				}
				fnObj, _ := ctx.semPkg.source.TypesInfo.Defs[fnDecl.Name].(*types.Func)
				if fnObj == nil {
					continue
				}
				signature, _ := fnObj.Type().(*types.Signature)
				if signature == nil || signature.Recv() == nil {
					continue
				}
				if sameNamedTypeOrigin(receiverNamedType(signature.Recv().Type()), named) {
					methods = append(methods, fnDecl)
				}
			}
		}
	}
	slices.SortFunc(methods, func(a, b *ast.FuncDecl) int {
		return cmp.Compare(a.Name.Name, b.Name.Name)
	})
	return methods
}

func receiverNamedTypeFromDecl(ctx lowerFileContext, decl *ast.FuncDecl) *types.Named {
	if decl == nil || decl.Recv == nil {
		return nil
	}
	fnObj, _ := ctx.semPkg.source.TypesInfo.Defs[decl.Name].(*types.Func)
	if fnObj == nil {
		return nil
	}
	signature, _ := fnObj.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return nil
	}
	return receiverNamedType(signature.Recv().Type())
}

func (o *LoweringOwner) lowerNamedReceiverMethodDecl(
	ctx lowerFileContext,
	decl *ast.FuncDecl,
	receiver *types.Named,
) (*loweredFunction, []Diagnostic) {
	fnObj, _ := ctx.semPkg.source.TypesInfo.Defs[decl.Name].(*types.Func)
	if fnObj == nil {
		return nil, nil
	}
	signature, _ := fnObj.Type().(*types.Signature)
	if signature == nil || signature.Recv() == nil {
		return nil, nil
	}
	protobufSync := o.protobufGeneratedSyncMethod(ctx, fnObj)
	async := o.functionAsync(ctx, fnObj)
	if protobufSync {
		async = false
	}
	functionCtx := ctx.withSignature(signature)
	receiverTypeParams := genericReceiverTypeParams(signature.Recv().Type())
	if len(receiverTypeParams) != 0 {
		functionCtx = functionCtx.withReceiverTypeParams(receiverTypeParams)
	}
	resultCtx := functionCtx.withAsyncFunction(async)
	result := o.tsSignatureResultFor(resultCtx, signature)
	receiverName := "recv"
	if len(decl.Recv.List) != 0 && len(decl.Recv.List[0].Names) != 0 {
		receiverName = safeIdentifier(decl.Recv.List[0].Names[0].Name)
	}
	deferState := &loweredDeferState{}
	lowered := &loweredFunction{
		exported:      ctx.topLevel,
		indexExported: ctx.topLevel,
		async:         async,
		sourcePath:    sourcePos(ctx.semPkg.source, decl.Pos()).file,
		name:          methodFunctionName(receiver, decl.Name.Name),
		result:        asyncResultType(result, async),
		deferState:    deferState,
		params: []loweredParam{{
			name: receiverName,
			typ:  o.tsReceiverTypeFor(ctx, signature.Recv().Type()),
		}},
		namedResults: o.lowerNamedResults(functionCtx, signature),
	}
	if len(receiverTypeParams) != 0 {
		lowered.params = append(lowered.params, loweredParam{
			name: "__typeArgs",
			typ:  "$.GenericTypeArgs | undefined",
		})
	}
	if len(decl.Recv.List) != 0 && len(decl.Recv.List[0].Names) != 0 {
		receiverObj := ctx.semPkg.source.TypesInfo.Defs[decl.Recv.List[0].Names[0]]
		_, receiverPointer := signature.Recv().Type().(*types.Pointer)
		needsVarRef := !receiverPointer && receiverObj != nil && ctx.model.objectNeedsVarRef(receiverObj)
		// An array value receiver is a copy, so it is cloned when the method
		// can modify it, as callers pass their array itself.
		cloneArray := !receiverPointer && receiverObj != nil && isArrayType(receiverObj.Type()) &&
			(needsVarRef || bodyAssignsTo(ctx, decl.Body, receiverObj))
		if needsVarRef || cloneArray {
			rawName := ctx.tempName("Receiver")
			lowered.params[0].name = rawName
			value := rawName
			if cloneArray {
				value = o.lowerArrayClone(functionCtx, receiverObj.Type(), rawName)
			}
			if needsVarRef {
				value = o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")"
			}
			lowered.paramBindings = append(lowered.paramBindings, loweredStmt{
				text: "let " + receiverName + ": " + o.tsVariableTypeFor(ctx, receiverObj.Type(), needsVarRef) + " = " + value,
			})
		}
	}
	for idx := range signature.Params().Len() {
		param := signature.Params().At(idx)
		lowered.params, lowered.paramBindings = o.appendLoweredParam(functionCtx, lowered.params, lowered.paramBindings, param, idx, decl.Body == nil || async)
	}
	if site, ok := o.callSiteParam(ctx, fnObj); ok {
		lowered.params = append(lowered.params, site)
	}
	if flag, ok := o.borrowFlagParam(ctx, fnObj); ok {
		lowered.params = append(lowered.params, flag)
	}
	if decl.Body != nil {
		return lowered, o.lowerFuncBody(functionCtx, lowered, decl, fnObj, protobufSync)
	}
	if zeroReturn, ok := o.lowerBodylessReturnStmt(functionCtx, signature); ok {
		lowered.body = []loweredStmt{{text: zeroReturn}}
	}
	return lowered, nil
}

// lowerFuncBody lowers the body of a declared function or method into lowered.
// The context is that of the function's signature.
func (o *LoweringOwner) lowerFuncBody(
	ctx lowerFileContext,
	lowered *loweredFunction,
	decl *ast.FuncDecl,
	fnObj *types.Func,
	protobufSync bool,
) []Diagnostic {
	// The body reads the pointer receiver and parameters through locals.
	deferState := lowered.deferState
	bodyCtx := ctx.withAsyncFunction(lowered.async).withProtobufGeneratedSyncFunction(protobufSync).withDeferState(deferState).
		withSyncDirectiveFunction(ctx.model.syncDirective(fnObj) && ctx.reflectTwin == nil).withCallSiteFunction(ctx.model.isCallSiteFunction(fnObj))
	bodyCtx, prelude, recovering := o.analyzeFuncBody(bodyCtx, decl, fnObj, lowered.receiverAlias)
	body, diagnostics := o.lowerBlock(bodyCtx, decl.Body)
	lowered.body = slices.Concat(recovering, prelude, body)

	// A deferred call can recover and can suspend, which the body then does.
	if deferState.used {
		lowered.recoverReturn = o.recoverReturnStmt(bodyCtx, ctx.signature)
	}
	if deferState.async && bodyCtx.syncDirectiveFunction {
		diagnostics = append(diagnostics, bodyCtx.syncDirectiveSuspendsAt(decl.Pos(), "a call it defers may suspend"))
	}
	if deferState.async && !lowered.async {
		lowered.async = true
		lowered.result = asyncResultType(o.tsSignatureResultFor(ctx.withAsyncFunction(true), ctx.signature), true)
	}
	return diagnostics
}

// bodyAssignsTo reports whether body assigns to obj or to an element or field
// of it, as in v = x, v[i] = x, v.f++, or a range loop that assigns to them.
func bodyAssignsTo(ctx lowerFileContext, body *ast.BlockStmt, obj types.Object) bool {
	// A declaration without a body, such as an assembly stub, assigns nothing.
	if body == nil {
		return false
	}

	// Assigning through an index or a field of obj modifies obj.
	assigns := func(expr ast.Expr) bool {
		for {
			switch e := expr.(type) {
			case *ast.ParenExpr:
				expr = e.X
			case *ast.IndexExpr:
				expr = e.X
			case *ast.SelectorExpr:
				expr = e.X
			case *ast.Ident:
				return ctx.semPkg.source.TypesInfo.Uses[e] == obj
			default:
				return false
			}
		}
	}

	// Closures count too: they share the receiver with the method body. A
	// false return prunes only children, so a found result stops the walk.
	found := false
	ast.Inspect(body, func(node ast.Node) bool {
		if found {
			return false
		}
		switch n := node.(type) {
		case *ast.AssignStmt:
			found = slices.ContainsFunc(n.Lhs, assigns)
		case *ast.IncDecStmt:
			found = assigns(n.X)
		case *ast.RangeStmt:
			found = n.Tok == token.ASSIGN && (assigns(n.Key) || assigns(n.Value))
		}
		return !found
	})
	return found
}

// lowerFuncDecl lowers a declared function or method, with its twin when it
// has one (see lowering-reflect-twins.go).
func (o *LoweringOwner) lowerFuncDecl(ctx lowerFileContext, decl *ast.FuncDecl) (*loweredFunction, []Diagnostic) {
	lowered, diagnostics := o.lowerFuncDeclBody(ctx, decl)
	if lowered != nil {
		lowered.twin = o.lowerReflectTwin(ctx, decl, lowered)
	}
	return lowered, diagnostics
}

// lowerFuncDeclBody lowers a declared function or method, or its twin when
// ctx has the twin's callback parameters.
func (o *LoweringOwner) lowerFuncDeclBody(ctx lowerFileContext, decl *ast.FuncDecl) (*loweredFunction, []Diagnostic) {
	fnObj, _ := ctx.semPkg.source.TypesInfo.Defs[decl.Name].(*types.Func)
	if fnObj == nil {
		return nil, nil
	}
	signature, _ := fnObj.Type().(*types.Signature)
	if signature == nil {
		return nil, nil
	}
	protobufSync := o.protobufGeneratedSyncMethod(ctx, fnObj)
	async := o.functionAsync(ctx, fnObj)
	if protobufSync {
		async = false
	}
	if decl.Name.Name == "main" || ctx.reflectTwin != nil {
		async = true
	}
	functionCtx := ctx.withSignature(signature)
	var receiverTypeParams []*types.TypeParam
	if signature.Recv() != nil {
		receiverTypeParams = genericReceiverTypeParams(signature.Recv().Type())
		functionCtx = functionCtx.withReceiverTypeParams(receiverTypeParams)
	}
	resultCtx := functionCtx.withAsyncFunction(async)
	result := o.tsSignatureResultFor(resultCtx, signature)
	deferState := &loweredDeferState{}
	name := safeIdentifier(decl.Name.Name)
	blankName := decl.Name.Name == "_"
	initFunc := ctx.topLevel && decl.Name.Name == "init" && decl.Recv == nil
	if blankName {
		name = ctx.tempName("BlankFunc")
	} else if initFunc {
		name = ctx.tempName("Init")
	}
	runtimeName := ""
	if decl.Recv != nil && !blankName {
		name = methodMemberName(decl.Name.Name)
		runtimeName = decl.Name.Name
	}
	if ctx.reflectTwin != nil && decl.Recv != nil {
		name = methodMemberName(decl.Name.Name + reflectTwinSuffix)
	} else if ctx.reflectTwin != nil {
		name += reflectTwinSuffix
	}
	lowered := &loweredFunction{
		exported:      ctx.topLevel && !blankName && !initFunc,
		indexExported: ctx.topLevel && !blankName && !initFunc && (ast.IsExported(decl.Name.Name) || decl.Name.Name == "main"),
		init:          initFunc,
		async:         async,
		sourcePath:    sourcePos(ctx.semPkg.source, decl.Pos()).file,
		name:          name,
		runtimeName:   runtimeName,
		result:        asyncResultType(result, async),
		deferState:    deferState,
		namedResults:  o.lowerNamedResults(functionCtx, signature),
	}
	if decl.Recv != nil {
		pointerOnly := hasPointerReceiver(fnObj)
		lowered.runtimeSignature = o.runtimeReceiverMethodSignature(fnObj, pointerOnly, make(map[types.Type]bool))
		lowered.runtimeTrimmedSignature = o.runtimeTrimmedReceiverMethodSignature(fnObj, pointerOnly, make(map[types.Type]bool))
	}
	if signature.TypeParams() != nil && signature.TypeParams().Len() != 0 {
		lowered.typeParams = signatureTypeParamNames(signature)
		lowered.params = append(lowered.params, loweredParam{
			name: "__typeArgs",
			typ:  "$.GenericTypeArgs | undefined",
		})
	}
	if decl.Recv != nil && len(decl.Recv.List) != 0 && len(decl.Recv.List[0].Names) != 0 {
		o.lowerMethodReceiver(ctx, lowered, decl, signature)
	}
	if len(receiverTypeParams) != 0 {
		lowered.params = append(lowered.params, loweredParam{
			name: "__typeArgs",
			typ:  "$.GenericTypeArgs | undefined",
		})
	}
	firstParam := len(lowered.params)
	for idx := range signature.Params().Len() {
		param := signature.Params().At(idx)
		lowered.params, lowered.paramBindings = o.appendLoweredParam(functionCtx, lowered.params, lowered.paramBindings, param, idx, decl.Body == nil || async)
	}
	params := lowered.params[firstParam:len(lowered.params):len(lowered.params)]
	if site, ok := o.callSiteParam(ctx, fnObj); ok {
		lowered.params = append(lowered.params, site)
	}
	if flag, ok := o.borrowFlagParam(ctx, fnObj); ok {
		lowered.params = append(lowered.params, flag)
	}
	if decl.Body != nil {
		return lowered, o.lowerFuncBody(functionCtx, lowered, decl, fnObj, protobufSync)
	}
	if linked, ok := linknameRuntimeBody(decl); ok {
		lowered.body = []loweredStmt{{text: linked}}
		return lowered, nil
	}
	if linked, ok := o.linknameGoBody(ctx, decl, lowered, params); ok {
		lowered.body = []loweredStmt{{text: linked}}
		return lowered, nil
	}
	if zeroReturn, ok := o.lowerBodylessReturnStmt(functionCtx, signature); ok {
		lowered.body = []loweredStmt{{text: zeroReturn}}
	}
	return lowered, nil
}

// linknameRuntimeBodies are the bodies of bodyless functions linked to
// runtime functions that GoScript implements, by linkname target.
var linknameRuntimeBodies = map[string]string{
	// runtime.rand returns random bits of the builtin ChaCha8 generator,
	// as the runtime does, for the global sources of math/rand and
	// math/rand/v2, and for hash/maphash seeds.
	"runtime.rand": "return $.runtimeRand()",
}

// linknameRuntimeBody returns the body for a bodyless function declaration
// linked by a go:linkname directive to a runtime function in
// linknameRuntimeBodies.
func linknameRuntimeBody(decl *ast.FuncDecl) (string, bool) {
	if decl.Body != nil {
		return "", false
	}
	body, ok := linknameRuntimeBodies[linknameDirectiveTarget(decl)]
	return body, ok
}

// linknameGoBody returns the body of a bodyless function linked to a Go
// function (see linknameGoTarget): a call of the target in the module that
// declares it, passing the parameters through and awaiting it when the
// function is async, which the semantic model derives from the target. A
// target whose call needs arguments beyond its parameters, such as a call
// site or borrow flag, a variadic or generic target, or a parameter without a
// name keeps the zero-value body.
func (o *LoweringOwner) linknameGoBody(ctx lowerFileContext, decl *ast.FuncDecl, lowered *loweredFunction, params []loweredParam) (string, bool) {
	// Resolve a target that lowering can call with the parameters alone.
	target := linknameGoTarget(ctx.semPkg.source, decl)
	if target == nil || ctx.model == nil || o.facts.HasPackage(target.Pkg().Path()) {
		return "", false
	}
	if semFn := ctx.model.semanticFunctionFor(target); semFn == nil || !semFn.hasBody {
		return "", false
	}
	signature, _ := target.Type().(*types.Signature)
	if signature == nil || signature.Variadic() || signature.TypeParams().Len() != 0 || len(params) != signature.Params().Len() {
		return "", false
	}
	if _, ok := o.callSiteParam(ctx, target); ok {
		return "", false
	}
	if _, ok := o.borrowFlagParam(ctx, target); ok {
		return "", false
	}
	alias := ctx.localValueAlias(target)
	if alias == "" {
		return "", false
	}
	args := make([]string, 0, len(params))
	for _, param := range params {
		if param.name == "" || param.name == "_" {
			return "", false
		}
		args = append(args, param.name)
	}

	// Call it, returning its results.
	call := alias + "." + safeIdentifier(target.Name()) + "(" + strings.Join(args, ", ") + ")"
	if lowered.async {
		call = "await " + call
	}
	if signature.Results().Len() == 0 {
		return call, true
	}
	return "return " + call, true
}

// lowerMethodReceiver sets the local that binds the named receiver of the
// method decl to this: a let when the body or a closure in it assigns the
// receiver, and otherwise a const.
func (o *LoweringOwner) lowerMethodReceiver(ctx lowerFileContext, lowered *loweredFunction, decl *ast.FuncDecl, signature *types.Signature) {
	// The local is named after the receiver and set to this.
	receiverName := decl.Recv.List[0].Names[0]
	recvObj := ctx.semPkg.source.TypesInfo.Defs[receiverName]
	lowered.receiverAlias = safeIdentifier(receiverName.Name)
	lowered.receiverValue = "this"
	lowered.receiverMutable = objectAssignedInBlock(ctx, recvObj, decl.Body)

	// A pointer receiver, or a value receiver that is assigned, is typed as
	// the receiver type rather than as this, so that it can be reassigned.
	_, receiverPointer := signature.Recv().Type().(*types.Pointer)
	if receiverPointer || lowered.receiverMutable {
		lowered.receiverType = o.tsReceiverTypeFor(ctx, signature.Recv().Type())
	}

	// A receiver whose address is taken lives in a variable reference, which
	// is typed as the receiver type for the same reason. Assignments set the
	// value of the reference, so its local stays a const.
	if recvObj != nil && ctx.model.objectNeedsVarRef(recvObj) {
		lowered.receiverValue = o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "<" + o.tsReceiverTypeFor(ctx, signature.Recv().Type()) + ">(this)"
		lowered.receiverType = ""
		lowered.receiverMutable = false
	}
}

// objectAssignedInBlock reports whether body, including the closures in it,
// assigns to obj itself, so that its local must be declared with let.
// Assignments to the fields or elements of obj do not rebind its local.
func objectAssignedInBlock(ctx lowerFileContext, obj types.Object, body *ast.BlockStmt) bool {
	// Nothing is assigned without an object, a body, or type information.
	if obj == nil || body == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	// If the enclosing function body was already scanned and never reassigns
	// obj (and obj was declared outside body), no statement inside body can
	// rebind it.
	if ctx.bodyAssigned != nil && !ctx.bodyAssigned[obj] && obj.Pos() < body.Pos() {
		return false
	}

	info := ctx.semPkg.source.TypesInfo
	return blockRebindsObject(info, obj, body.List)
}

func exprRebindsObject(info *types.Info, obj types.Object, expr ast.Expr) bool {
	if expr == nil {
		return false
	}
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	return ok && (info.Uses[ident] == obj || info.Defs[ident] == obj)
}

func blockRebindsObject(info *types.Info, obj types.Object, stmts []ast.Stmt) bool {
	for _, stmt := range stmts {
		if stmtRebindsObject(info, obj, stmt) {
			return true
		}
	}
	return false
}

func stmtRebindsObject(info *types.Info, obj types.Object, stmt ast.Stmt) bool {
	if stmt == nil {
		return false
	}
	switch typed := stmt.(type) {
	case *ast.AssignStmt:
		for _, lhs := range typed.Lhs {
			if exprRebindsObject(info, obj, lhs) {
				return true
			}
		}
		for _, lhs := range typed.Lhs {
			if exprFuncLitsRebindObject(info, obj, lhs) {
				return true
			}
		}
		for _, rhs := range typed.Rhs {
			if exprFuncLitsRebindObject(info, obj, rhs) {
				return true
			}
		}
	case *ast.IncDecStmt:
		return exprRebindsObject(info, obj, typed.X) || exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.RangeStmt:
		if exprRebindsObject(info, obj, typed.Key) || exprRebindsObject(info, obj, typed.Value) {
			return true
		}
		if exprFuncLitsRebindObject(info, obj, typed.Key) || exprFuncLitsRebindObject(info, obj, typed.Value) || exprFuncLitsRebindObject(info, obj, typed.X) {
			return true
		}
		if typed.Body != nil {
			return blockRebindsObject(info, obj, typed.Body.List)
		}
	case *ast.BlockStmt:
		return blockRebindsObject(info, obj, typed.List)
	case *ast.IfStmt:
		if stmtRebindsObject(info, obj, typed.Init) || exprFuncLitsRebindObject(info, obj, typed.Cond) {
			return true
		}
		if typed.Body != nil && blockRebindsObject(info, obj, typed.Body.List) {
			return true
		}
		return stmtRebindsObject(info, obj, typed.Else)
	case *ast.ForStmt:
		if stmtRebindsObject(info, obj, typed.Init) || exprFuncLitsRebindObject(info, obj, typed.Cond) || stmtRebindsObject(info, obj, typed.Post) {
			return true
		}
		if typed.Body != nil {
			return blockRebindsObject(info, obj, typed.Body.List)
		}
	case *ast.SwitchStmt:
		if stmtRebindsObject(info, obj, typed.Init) || exprFuncLitsRebindObject(info, obj, typed.Tag) {
			return true
		}
		if typed.Body != nil {
			return blockRebindsObject(info, obj, typed.Body.List)
		}
	case *ast.TypeSwitchStmt:
		if stmtRebindsObject(info, obj, typed.Init) || stmtRebindsObject(info, obj, typed.Assign) {
			return true
		}
		if typed.Body != nil {
			return blockRebindsObject(info, obj, typed.Body.List)
		}
	case *ast.SelectStmt:
		if typed.Body != nil {
			return blockRebindsObject(info, obj, typed.Body.List)
		}
	case *ast.CaseClause:
		for _, expr := range typed.List {
			if exprFuncLitsRebindObject(info, obj, expr) {
				return true
			}
		}
		return blockRebindsObject(info, obj, typed.Body)
	case *ast.CommClause:
		return stmtRebindsObject(info, obj, typed.Comm) || blockRebindsObject(info, obj, typed.Body)
	case *ast.LabeledStmt:
		return stmtRebindsObject(info, obj, typed.Stmt)
	case *ast.ExprStmt:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.ReturnStmt:
		for _, expr := range typed.Results {
			if exprFuncLitsRebindObject(info, obj, expr) {
				return true
			}
		}
	case *ast.DeferStmt:
		return exprFuncLitsRebindObject(info, obj, typed.Call)
	case *ast.GoStmt:
		return exprFuncLitsRebindObject(info, obj, typed.Call)
	case *ast.SendStmt:
		return exprFuncLitsRebindObject(info, obj, typed.Chan) || exprFuncLitsRebindObject(info, obj, typed.Value)
	case *ast.DeclStmt:
		if gen, ok := typed.Decl.(*ast.GenDecl); ok {
			for _, spec := range gen.Specs {
				if vs, ok := spec.(*ast.ValueSpec); ok {
					for _, val := range vs.Values {
						if exprFuncLitsRebindObject(info, obj, val) {
							return true
						}
					}
				}
			}
		}
	}
	return false
}

func exprFuncLitsRebindObject(info *types.Info, obj types.Object, expr ast.Expr) bool {
	if expr == nil {
		return false
	}
	switch typed := expr.(type) {
	case *ast.BasicLit, *ast.Ident:
		return false
	case *ast.FuncLit:
		return typed.Body != nil && blockRebindsObject(info, obj, typed.Body.List)
	case *ast.ParenExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.SelectorExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.UnaryExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.StarExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.BinaryExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X) || exprFuncLitsRebindObject(info, obj, typed.Y)
	case *ast.IndexExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X) || exprFuncLitsRebindObject(info, obj, typed.Index)
	case *ast.IndexListExpr:
		if exprFuncLitsRebindObject(info, obj, typed.X) {
			return true
		}
		for _, idx := range typed.Indices {
			if exprFuncLitsRebindObject(info, obj, idx) {
				return true
			}
		}
	case *ast.SliceExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X) ||
			exprFuncLitsRebindObject(info, obj, typed.Low) ||
			exprFuncLitsRebindObject(info, obj, typed.High) ||
			exprFuncLitsRebindObject(info, obj, typed.Max)
	case *ast.TypeAssertExpr:
		return exprFuncLitsRebindObject(info, obj, typed.X)
	case *ast.CallExpr:
		if exprFuncLitsRebindObject(info, obj, typed.Fun) {
			return true
		}
		for _, arg := range typed.Args {
			if exprFuncLitsRebindObject(info, obj, arg) {
				return true
			}
		}
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			if exprFuncLitsRebindObject(info, obj, elt) {
				return true
			}
		}
	case *ast.KeyValueExpr:
		return exprFuncLitsRebindObject(info, obj, typed.Key) || exprFuncLitsRebindObject(info, obj, typed.Value)
	}
	return false
}

func rangeBindingAssignedInBody(ctx lowerFileContext, expr ast.Expr, body *ast.BlockStmt) bool {
	// Check whether a named range variable is reassigned inside body.
	ident, ok := expr.(*ast.Ident)
	if !ok || ident.Name == "_" || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	obj := ctx.semPkg.source.TypesInfo.Defs[ident]
	if obj == nil {
		obj = ctx.semPkg.source.TypesInfo.Uses[ident]
	}
	return objectAssignedInBlock(ctx, obj, body)
}

func (o *LoweringOwner) lowerMapRangeBinding(
	ctx lowerFileContext,
	expr ast.Expr,
	name string,
	fallback string,
	tempPrefix string,
	declare bool,
	body *ast.BlockStmt,
) (string, []loweredStmt, []Diagnostic) {
	if expr == nil {
		return fallback, nil, nil
	}
	if ident, ok := expr.(*ast.Ident); ok && ident.Name == "_" {
		return fallback, nil, nil
	}
	if declare {
		obj := rangeBindingObject(ctx, expr)
		if name != "" && obj != nil && !ctx.model.objectNeedsVarRef(obj) &&
			isValueCopyType(obj.Type()) && rangeValueBindingMayChange(ctx, obj, body) {
			// A map holds its own keys and values, so a struct or array
			// that the body changes is a copy.
			rawName := ctx.tempName(tempPrefix)
			return rawName, []loweredStmt{{
				text: "let " + name + " = " + o.lowerValueForTargetTypes(ctx, obj.Type(), obj.Type(), rawName, true),
			}}, nil
		}
		if name == "" || obj == nil || !ctx.model.objectNeedsVarRef(obj) {
			if name != "" {
				return name, nil, nil
			}
			return fallback, nil, nil
		}
		rawName := ctx.tempName(tempPrefix)
		value := rawName
		if isStructValueType(obj.Type()) {
			value = o.lowerStructCloneOf(obj.Type(), value)
		}
		return rawName, []loweredStmt{{
			text: "let " + name + ": " + o.tsVariableTypeFor(ctx, obj.Type(), true) + " = " +
				o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")",
		}}, nil
	}
	rawName := ctx.tempName(tempPrefix)
	left, diagnostics := o.lowerAssignmentTarget(ctx, expr, false)
	value := rawName
	if typ := ctx.semPkg.source.TypesInfo.TypeOf(expr); typ != nil && isValueCopyType(typ) {
		value = o.lowerValueForTargetTypes(ctx, typ, typ, rawName, true)
	}
	return rawName, []loweredStmt{{text: left + " = " + value}}, diagnostics
}

// isValueCopyType reports whether values of typ are structs or arrays, which
// Go copies where they are assigned.
func isValueCopyType(typ types.Type) bool {
	return isStructValueType(typ) || isArrayType(typ)
}

// rangeValueBindingMayChange reports whether the range body may change the
// struct or array variable obj or let another reference reach it: it assigns
// to it or into it, takes its address, calls a pointer method on it, or
// refers to it from a function literal.
func rangeValueBindingMayChange(ctx lowerFileContext, obj types.Object, body *ast.BlockStmt) bool {
	// A range with no body changes nothing.
	if body == nil {
		return false
	}

	// The variable is reached from a chain of selectors and indexes.
	info := ctx.semPkg.source.TypesInfo
	rootIsObj := func(expr ast.Expr) bool {
		return info.Uses[exprRootIdent(expr)] == obj
	}
	changes := false
	ast.Inspect(body, func(node ast.Node) bool {
		if changes {
			return false
		}
		switch typed := node.(type) {
		case *ast.AssignStmt:
			for _, lhs := range typed.Lhs {
				changes = changes || rootIsObj(lhs)
			}
		case *ast.IncDecStmt:
			changes = rootIsObj(typed.X)
		case *ast.RangeStmt:
			changes = (typed.Key != nil && rootIsObj(typed.Key)) || (typed.Value != nil && rootIsObj(typed.Value))
		case *ast.UnaryExpr:
			changes = typed.Op == token.AND && rootIsObj(typed.X)
		case *ast.SliceExpr:
			// Slicing an array takes its address.
			changes = rootIsObj(typed.X)
		case *ast.FuncLit:
			ast.Inspect(typed.Body, func(node ast.Node) bool {
				if ident, ok := node.(*ast.Ident); ok && info.Uses[ident] == obj {
					changes = true
				}
				return !changes
			})
		case *ast.SelectorExpr:
			if selection := info.Selections[typed]; selection != nil && selection.Kind() == types.MethodVal && rootIsObj(typed.X) {
				if signature, ok := selection.Obj().Type().(*types.Signature); ok && signature.Recv() != nil {
					_, changes = signature.Recv().Type().(*types.Pointer)
				}
			}
		}
		return !changes
	})
	return changes
}

func rangeBindingObject(ctx lowerFileContext, expr ast.Expr) types.Object {
	ident, ok := expr.(*ast.Ident)
	if !ok || ident.Name == "_" || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil
	}
	if obj := ctx.semPkg.source.TypesInfo.Defs[ident]; obj != nil {
		return obj
	}
	return ctx.semPkg.source.TypesInfo.Uses[ident]
}

func (o *LoweringOwner) appendLoweredParam(
	ctx lowerFileContext,
	params []loweredParam,
	bindings []loweredStmt,
	param *types.Var,
	idx int,
	asyncCompatible bool,
) ([]loweredParam, []loweredStmt) {
	name := safeParamName(param, idx)
	if param == nil {
		return append(params, loweredParam{name: name, typ: "unknown"}), bindings
	}
	typ := o.tsFuncParamTypeFor(ctx, param.Type(), asyncCompatible)
	if param.Name() == "" || param.Name() == "_" || !ctx.model.objectNeedsVarRef(param) {
		return append(params, loweredParam{name: name, typ: typ}), bindings
	}
	rawName := ctx.tempName("Param")
	params = append(params, loweredParam{name: rawName, typ: typ})
	bindings = append(bindings, loweredStmt{
		text: "let " + name + ": " + o.tsVariableTypeFor(ctx, param.Type(), true) + " = " +
			o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + rawName + ")",
	})
	return params, bindings
}

func (ctx lowerFileContext) withSignature(signature *types.Signature) lowerFileContext {
	ctx.signature = signature
	ctx.borrow = nil
	if signature != nil && signature.TypeParams() != nil && signature.TypeParams().Len() != 0 {
		next := make(map[string]bool, len(ctx.typeParams)+signature.TypeParams().Len())
		maps.Copy(next, ctx.typeParams)
		nextStatic := make(map[string]bool, len(ctx.staticTypeParams)+signature.TypeParams().Len())
		maps.Copy(nextStatic, ctx.staticTypeParams)
		for typeParam := range signature.TypeParams().TypeParams() {
			next[typeParam.Obj().Name()] = true
			if signatureUsesTypeParamAsSliceElem(signature, typeParam) {
				nextStatic[typeParam.Obj().Name()] = true
			}
		}
		ctx.typeParams = next
		ctx.staticTypeParams = nextStatic
	}
	return ctx
}

func (ctx lowerFileContext) withReceiverTypeParams(params []*types.TypeParam) lowerFileContext {
	if len(params) == 0 {
		return ctx
	}
	next := make(map[string]bool, len(ctx.typeParams)+len(params))
	maps.Copy(next, ctx.typeParams)
	for _, param := range params {
		if param != nil && param.Obj() != nil {
			next[param.Obj().Name()] = true
		}
	}
	ctx.typeParams = next
	return ctx
}

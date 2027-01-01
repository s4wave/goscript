package compiler

import (
	"cmp"
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"maps"
	"math"
	"os"
	"path"
	"path/filepath"
	"slices"
	"strconv"
	"strings"

	"github.com/pkg/errors"
)

// addReturnInterfaceValueDeps calls addValue for each returned value of body,
// excluding nested function literals, with its result type.
func addReturnInterfaceValueDeps(
	info *types.Info,
	signature *types.Signature,
	body *ast.BlockStmt,
	addValue func(target, source types.Type),
) {
	// Only a function with a body and results returns values.
	if signature == nil || body == nil || signature.Results().Len() == 0 {
		return
	}

	// Skip the AST walk when no result type is an interface.
	results := signature.Results()
	hasInterface := false
	for idx := range results.Len() {
		if typeIsInterface(results.At(idx).Type()) {
			hasInterface = true
			break
		}
	}
	if !hasInterface {
		return
	}

	// Each return converts its values to the result types.
	targets := make([]types.Type, results.Len())
	for idx := range targets {
		targets[idx] = results.At(idx).Type()
	}

	// A nested function literal converts its returns to its own results.
	ast.Inspect(body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.FuncLit:
			return false
		case *ast.ReturnStmt:
			addValueListDeps(info, targets, typed.Results, addValue)
		}
		return true
	})
}

func addCompositeInterfaceValueDeps(
	info *types.Info,
	lit *ast.CompositeLit,
	addRuntimeTypeDeps func(types.Type),
) {
	if info == nil || lit == nil {
		return
	}
	typ := types.Unalias(info.TypeOf(lit))
	if pointer, ok := typ.Underlying().(*types.Pointer); ok {
		typ = types.Unalias(pointer.Elem())
	}
	switch typed := typ.Underlying().(type) {
	case *types.Array:
		addCompositeElementsRuntimeDeps(info, lit.Elts, typed.Elem(), addRuntimeTypeDeps)
	case *types.Slice:
		addCompositeElementsRuntimeDeps(info, lit.Elts, typed.Elem(), addRuntimeTypeDeps)
	case *types.Map:
		for _, elt := range lit.Elts {
			keyValue, ok := elt.(*ast.KeyValueExpr)
			if !ok {
				continue
			}
			if typeIsInterface(typed.Key()) {
				addRuntimeTypeDeps(info.TypeOf(keyValue.Key))
			}
			if typeIsInterface(typed.Elem()) {
				addRuntimeTypeDeps(info.TypeOf(keyValue.Value))
			}
		}
	case *types.Struct:
		if len(lit.Elts) == 0 {
			return
		}
		hasInterfaceField := false
		for idx := range typed.NumFields() {
			if typeIsInterface(typed.Field(idx).Type()) {
				hasInterfaceField = true
				break
			}
		}
		if !hasInterfaceField {
			return
		}
		nextField := 0
		for _, elt := range lit.Elts {
			fieldIdx := nextField
			value := elt
			if keyValue, ok := elt.(*ast.KeyValueExpr); ok {
				value = keyValue.Value
				if ident, ok := keyValue.Key.(*ast.Ident); ok {
					for idx := range typed.NumFields() {
						if typed.Field(idx).Name() == ident.Name {
							fieldIdx = idx
							break
						}
					}
				}
			} else {
				nextField++
			}
			if fieldIdx < 0 || fieldIdx >= typed.NumFields() {
				continue
			}
			if typeIsInterface(typed.Field(fieldIdx).Type()) {
				addRuntimeTypeDeps(info.TypeOf(value))
			}
		}
	}
}

func addCompositeElementsRuntimeDeps(
	info *types.Info,
	elements []ast.Expr,
	elemType types.Type,
	addRuntimeTypeDeps func(types.Type),
) {
	if !typeIsInterface(elemType) {
		return
	}
	for _, elt := range elements {
		if keyValue, ok := elt.(*ast.KeyValueExpr); ok {
			elt = keyValue.Value
		}
		addRuntimeTypeDeps(info.TypeOf(elt))
	}
}

func typeIsInterface(typ types.Type) bool {
	if typ == nil {
		return false
	}
	_, ok := types.Unalias(typ).Underlying().(*types.Interface)
	return ok
}

func safeIdentifier(value string) string {
	if len(value) == 0 {
		return "_"
	}
	// Fast path: most Go identifiers are already valid ASCII JS identifiers.
	identifier := value
	allValid := true
	for i := 0; i < len(value); i++ {
		c := value[i]
		if !(c == '_' || (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (i != 0 && c >= '0' && c <= '9')) {
			allValid = false
			break
		}
	}
	if !allValid {
		var b strings.Builder
		b.Grow(len(value))
		for idx, r := range value {
			valid := r == '_' || r >= 'a' && r <= 'z' || r >= 'A' && r <= 'Z' || idx != 0 && r >= '0' && r <= '9'
			if valid {
				b.WriteByte(byte(r))
				continue
			}
			if r > 127 {
				b.WriteString("_u")
				b.WriteString(strconv.FormatInt(int64(r), 16))
				continue
			}
			b.WriteByte('_')
		}
		identifier = b.String()
	}
	switch identifier {
	case "abstract", "any", "arguments", "as", "asserts", "async", "await", "boolean",
		"break", "case", "catch", "class", "const", "constructor", "continue", "debugger",
		"declare", "default", "delete", "do", "else", "enum", "eval", "export", "extends", "false",
		"finally", "for", "from", "function", "get", "if", "implements", "import", "in",
		"infer", "instanceof", "interface", "is", "keyof", "let", "module", "namespace",
		"never", "new", "null", "number", "object", "of", "package", "private", "protected",
		"public", "readonly", "require", "return", "set", "static", "string", "super",
		"switch", "symbol", "this", "throw", "true", "try", "type", "typeof", "undefined",
		"unique", "unknown", "var", "void", "while", "with", "yield":
		return "_" + identifier
	default:
		return identifier
	}
}

func methodMemberName(value string) string {
	if safeIdentifier(value) == value {
		return value
	}
	if twin, ok := reflectTwinMemberName(value); ok {
		return twin
	}
	return "[" + strconv.Quote(value) + "]"
}

var defaultParamNames = [...]string{
	"_p0", "_p1", "_p2", "_p3", "_p4", "_p5", "_p6", "_p7",
	"_p8", "_p9", "_p10", "_p11", "_p12", "_p13", "_p14", "_p15",
}

func safeParamName(param *types.Var, idx int) string {
	if param == nil || param.Name() == "" || param.Name() == "_" {
		if idx >= 0 && idx < len(defaultParamNames) {
			return defaultParamNames[idx]
		}
		return "_p" + strconv.Itoa(idx)
	}
	return safeIdentifier(param.Name())
}

// lowerFileShared holds the file-invariant state shared by every value copy of
// lowerFileContext while lowering one file, keeping the value struct small.
type lowerFileShared struct {
	// externalEmbeds selects the embedded files that are written as separate
	// files, which are recorded in embedAssets (see [loweredFile.assets]).
	externalEmbeds *ExternalEmbedPolicy
	embedAssets    map[string][]byte
	model          *SemanticModel
	// liveQueries records the reachability answers the package's lowering
	// reads.
	liveQueries   *liveQueries
	semPkg        *semanticPackage
	importAliases map[string]string
	importPaths   map[string]string
	importNames   map[string]string
	importObjects map[*types.PkgName]string
	sourcePath    string
	localAliases  map[types.Object]string
	// refIndex resolves sibling-file aliases for package-level objects.
	refIndex *packageRefIndex
	// methodIndex maps named receiver origins to their package method decls.
	methodIndex     packageMethodIndex
	lazyPackageVars map[types.Object]bool
	asyncLazy       *asyncLazyState
	// runtimeAliases records the aliases of sibling modules and imported
	// packages referenced as values by lowering, including synthesized
	// constructors and method tables.
	runtimeAliases map[string]bool
	tempNames      *tempNameOwner
	// statics holds the static expressions of the file hoisted out of the
	// code that would evaluate them each time (see hoistStatic).
	statics *staticPool
	// awaitTemp is set when the file uses the temporary variable of
	// conditional awaits (see conditionalAwait), which is then declared.
	awaitTemp *bool
	// funcLitAsync records whether each function literal of the file was
	// lowered async, for the calls through the local that holds it (see
	// fixedFuncLocal).
	funcLitAsync map[*ast.FuncLit]bool
	// namedTypeNames caches namedTypeName per file (immutable file imports/aliases).
	namedTypeNames map[*types.Named]string
	// tsTypes caches tsTypeFor per file when no type parameters or functionTypeDepth apply.
	tsTypes map[types.Type]string
	// bodyScanner is reused across sequential function bodies in one file.
	bodyScanner       *funcBodyScanner
	displayRoot       string
	protobufTSAdapter bool
	trimTypeInfo      bool
}

// lowerFileContext carries source and scope facts through lowering.
type lowerFileContext struct {
	*lowerFileShared
	// tokenFile resolves positions in the current file without a shared FileSet lookup.
	tokenFile    *token.File
	file         *ast.File
	identAliases map[types.Object]string
	// pointerTargets names the locals that hold the struct that a pointer
	// receiver, parameter or local points to (see pointerTargetLocals).
	pointerTargets map[types.Object]string
	// pointerTargetDecls lists the pointer locals in pointerTargets that
	// each statement declares.
	pointerTargetDecls map[ast.Stmt][]*ast.Ident
	identAliasRefs     map[types.Object]bool
	signature          *types.Signature
	typeParams         map[string]bool
	staticTypeParams   map[string]bool
	functionTypeDepth  int
	deferState         *loweredDeferState
	// reflectTwin holds the callback parameters of the function whose twin
	// is being lowered, and twinCallee the callee of the call being lowered
	// when the call passes one of them on to the twin of the callee (see
	// lowering-reflect-twins.go).
	reflectTwin map[types.Object]bool
	twinCallee  ast.Expr
	// hoistArgsCall is the call of a defer or go statement, whose arguments
	// are evaluated into the temporaries of hoistedArgs (see lowerCallArgs).
	// hoistedCallee is set when the call reads its function from a
	// temporary too, a Go function value that takes Go-shaped arguments.
	hoistArgsCall *ast.CallExpr
	hoistedArgs   *[]string
	// borrow holds the borrowed results of the function being lowered and
	// the calls in it that borrow results (see lowering-borrowed-results.go).
	borrow *borrowState
	// commaOkShares holds the locals that share the value of a comma-ok read
	// (see collectCommaOkShares).
	commaOkShares map[*types.Var]bool
	// localLiterals holds the slice literals of the function declaration
	// being lowered, also those of its function literals, that keep arrays
	// (see lowering-local-literals.go).
	localLiterals map[*ast.CompositeLit]bool
	// bodyAssigned holds objects reassigned anywhere in the current function
	// body, letting objectAssignedInBlock skip AST walks when absent.
	bodyAssigned map[types.Object]bool
	// exprTemps maps the operands of a compound assignment target that have
	// side effects to the temporaries that hold their values, which the
	// target reads instead of evaluating them again (see
	// stableCompoundTarget).
	exprTemps map[ast.Expr]string
	// rangeElements are the slices that enclosing range loops index by their
	// own index variable, whose elements s[i] read and write the loop's
	// window directly (see rangeWindowElement).
	rangeElements []rangeElementAccess
	rangeBranch   *loweredRangeBranch
	// gotoJumps maps the labels that gotos can reach to the statements that
	// jump to them (see lowerStmtListAfter).
	gotoJumps map[string]gotoJump
	// gotoHoist holds the variables of a goto state machine declared ahead
	// of it (see lowerGotoDispatch).
	gotoHoist *gotoHoist
	loopLabel string
	// switchLabel labels the switch that an unlabeled break leaves, when a
	// goto loop lies between them.
	switchLabel string
	// loopWindows are the slices whose windows enclosing loops read once,
	// whose elements and lengths read the window (see loopSliceWindows).
	loopWindows []loopSliceWindow
	// nestedFunctions collects the lowered function literals of the current
	// literal body, whose awaits do not make that body async.
	nestedFunctions *[]string
	// rangeLabels maps visible labels to their statements in the current yield.
	rangeLabels map[string]ast.Stmt
	// rangeLoop is the range statement whose body runs in the current yield.
	rangeLoop *ast.RangeStmt

	// Packed scope flags keep lowerFileContext compact on the call stack.
	asyncFunction                 bool
	protobufGeneratedSyncFunction bool
	// syncDirectiveFunction is set in the body of a function that
	// //goscript:sync marks, outside its function literals. Its calls that
	// may suspend are checked to return a value instead of awaited.
	syncDirectiveFunction bool
	// callSiteFunction is set in the body of a function that
	// //goscript:callsite marks, outside its function literals. The call sites
	// it passes link its own (see lowering-call-sites.go).
	callSiteFunction bool
	// recoveringPanic is set in the body of a function that holds the panic it
	// may recover in a local (see recoveringLocal).
	recoveringPanic bool
	hoistedCallee   bool
	// copyValues is whether the struct values lowered are read after the
	// expression that lowers them, as by a method value or a defer or go
	// statement, so that they are copied even for a method or function that
	// only reads them.
	copyValues bool
	// transientAddress is whether a field address being lowered is passed to
	// a transient pointer parameter, so that it may be a new reference
	// rather than the stable one (see markTransientPointers).
	transientAddress    bool
	rangeBreak          bool
	rangeContinue       bool
	functionScopedDecls bool
	switchBreak         bool
	topLevel            bool
	// noGoto records that an enclosing statement subtree contains no goto,
	// including inside function literals, so nested lists need no further scan.
	noGoto bool
}

func (ctx lowerFileContext) diagnosticPosition(pos token.Pos) *DiagnosticPosition {
	if ctx.semPkg == nil {
		return nil
	}
	return diagnosticPositionFromSource(sourcePos(ctx.semPkg.source, pos), ctx.displayRoot)
}

func (ctx lowerFileContext) unsupportedAt(node ast.Node, kind string, subject string, detail string) Diagnostic {
	diag := loweringUnsupported(kind, subject, detail)
	if node != nil {
		diag.Position = ctx.diagnosticPosition(node.Pos())
	}
	return diag
}

func (ctx lowerFileContext) unsupportedPos(pos token.Pos, kind string, subject string, detail string) Diagnostic {
	diag := loweringUnsupported(kind, subject, detail)
	diag.Position = ctx.diagnosticPosition(pos)
	return diag
}

type tempNameOwner struct {
	counters map[string]int
}

func (ctx lowerFileContext) canReferenceNamedType(named *types.Named) bool {
	if named == nil || named.Obj() == nil {
		return true
	}
	return ctx.canReferenceObjectPackage(named.Obj())
}

func (ctx lowerFileContext) canReferenceObjectPackage(obj types.Object) bool {
	if obj == nil || obj.Pkg() == nil || ctx.semPkg == nil {
		return true
	}
	pkgPath := obj.Pkg().Path()
	if pkgPath == "" || pkgPath == ctx.semPkg.pkgPath {
		return true
	}
	if ctx.importPaths[pkgPath] != "" {
		return true
	}
	if ctx.localAlias(obj) != "" {
		return true
	}
	return false
}

func newTempNameOwner() *tempNameOwner {
	return &tempNameOwner{counters: make(map[string]int)}
}

func (ctx lowerFileContext) tempName(prefix string) string {
	if ctx.tempNames == nil {
		return "__goscript" + prefix + "0"
	}
	return ctx.tempNames.next(prefix)
}

func (ctx lowerFileContext) withIdentAliases(aliases map[types.Object]string) lowerFileContext {
	if len(aliases) == 0 {
		return ctx
	}
	if len(ctx.identAliases) != 0 {
		merged := make(map[types.Object]string, len(ctx.identAliases)+len(aliases))
		maps.Copy(merged, ctx.identAliases)
		maps.Copy(merged, aliases)
		ctx.identAliases = merged
		return ctx
	}
	ctx.identAliases = aliases
	return ctx
}

func (ctx lowerFileContext) withIdentRefAliases(aliases map[types.Object]string) lowerFileContext {
	if len(aliases) == 0 {
		return ctx
	}
	ctx = ctx.withIdentAliases(aliases)
	refs := make(map[types.Object]bool, len(ctx.identAliasRefs)+len(aliases))
	maps.Copy(refs, ctx.identAliasRefs)
	for obj := range aliases {
		refs[obj] = true
	}
	ctx.identAliasRefs = refs
	return ctx
}

func (o *tempNameOwner) next(prefix string) string {
	idx := o.counters[prefix]
	o.counters[prefix] = idx + 1
	return "__goscript" + prefix + strconv.Itoa(idx)
}

func (o *LoweringOwner) lowerDecl(ctx lowerFileContext, decl ast.Decl) ([]loweredDecl, []Diagnostic) {
	switch typed := decl.(type) {
	case *ast.GenDecl:
		if typed.Tok == token.IMPORT {
			return nil, nil
		}
		return o.lowerGenDecl(ctx, typed)
	case *ast.FuncDecl:
		// Dead code elimination leaves out unreachable functions and the
		// free functions of unreachable methods of named non-struct types.
		if !ctx.liveQueries.funcDeclLive(ctx.model, ctx.semPkg, typed) {
			return nil, nil
		}
		if typed.Recv != nil {
			if receiver := receiverNamedTypeFromDecl(ctx, typed); receiver != nil && namedStructType(receiver) == nil {
				fn, diagnostics := o.lowerNamedReceiverMethodDecl(ctx, typed, receiver)
				if fn == nil {
					return nil, []Diagnostic{ctx.unsupportedAt(typed, "function", typed.Name.Name, "missing type information")}
				}
				return []loweredDecl{{function: fn}}, diagnostics
			}
			return nil, nil
		}
		fn, diagnostics := o.lowerFuncDecl(ctx, typed)
		if fn == nil {
			return nil, []Diagnostic{ctx.unsupportedAt(typed, "function", typed.Name.Name, "missing type information")}
		}
		return []loweredDecl{{function: fn}}, diagnostics
	default:
		return nil, []Diagnostic{ctx.unsupportedAt(decl, "declaration", ctx.semPkg.pkgPath, "unsupported declaration kind")}
	}
}

func isConstGenDecl(decl ast.Decl) bool {
	genDecl, ok := decl.(*ast.GenDecl)
	return ok && genDecl.Tok == token.CONST
}

func (o *LoweringOwner) lowerGenDecl(ctx lowerFileContext, decl *ast.GenDecl) ([]loweredDecl, []Diagnostic) {
	decls := make([]loweredDecl, 0, len(decl.Specs))
	var diagnostics []Diagnostic
	for _, spec := range decl.Specs {
		switch typed := spec.(type) {
		case *ast.TypeSpec:
			decl, specDiagnostics := o.lowerTypeSpec(ctx, typed)
			diagnostics = append(diagnostics, specDiagnostics...)
			if decl.code != "" || decl.structType != nil {
				decls = append(decls, decl)
			}
		case *ast.ValueSpec:
			embedPatterns := goEmbedPatterns(decl.Doc, typed.Doc)
			if len(typed.Values) == 1 && len(typed.Names) > 1 && tupleResultTypes(ctx, typed.Values[0]) != nil {
				tupleDecls, tupleDiagnostics := o.lowerTupleValueSpec(ctx, decl, typed)
				diagnostics = append(diagnostics, tupleDiagnostics...)
				decls = append(decls, tupleDecls...)
				continue
			}
			for idx, name := range typed.Names {
				if name.Name == "_" && ctx.topLevel && idx < len(typed.Values) &&
					!initializerMayHaveRuntimeEffects(ctx, typed.Values[idx]) {
					continue
				}
				obj := ctx.semPkg.source.TypesInfo.Defs[name]
				if obj == nil {
					continue
				}
				value := o.lowerDeclarationZeroValueExpr(ctx, obj.Type())
				if constObj, ok := obj.(*types.Const); ok {
					if constValue, ok := lowerConstantValueForType(constObj.Val(), constObj.Type()); ok {
						value = constValue
					}
				} else if idx < len(typed.Values) {
					lowered, exprDiagnostics := o.lowerExpr(ctx, typed.Values[idx])
					diagnostics = append(diagnostics, exprDiagnostics...)
					value = o.lowerValueForTarget(ctx, typed.Values[idx], obj.Type(), lowered)
					value = o.lowerTopLevelInitializerValue(ctx, typed.Values[idx], value)
				} else if len(embedPatterns) != 0 {
					embedded, embedDiagnostics := o.lowerGoEmbedValue(ctx, typed.Pos(), obj.Type(), embedPatterns)
					diagnostics = append(diagnostics, embedDiagnostics...)
					if embedded != "" {
						value = embedded
					}
				}
				if _, ok := obj.(*types.Const); !ok && ctx.model.objectNeedsVarRef(obj) {
					value = o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")"
				}
				keyword := strings.TrimSpace(declarationKeyword(ctx))
				if _, ok := obj.(*types.Const); ok || decl.Tok == token.CONST {
					keyword = "const"
				}
				variableType := o.declaredVariableType(ctx, obj)
				declName := o.lowerIdent(ctx, name, true)
				if name.Name == "_" {
					declName = ctx.tempName("Blank")
				}
				lazy := ctx.topLevel && ctx.lazyPackageVars[obj]
				code := keyword + " " + declName + ": " + variableType + " = " + value
				if keyword != "const" && o.inferredValueType(value) == variableType {
					code = keyword + " " + declName + " = " + value
				}
				if o.gotoHoistedDecl(ctx, obj, declName) {
					code = declName + " = " + value
				}
				if lazy {
					keyword = "var"
					code = "var " + declName + ": " + variableType
				}
				indexExport := ""
				if ctx.topLevel && name.Name != "_" {
					code = "export " + code
					if ast.IsExported(name.Name) {
						indexExport = name.Name
					}
				}
				// An initializer that may have effects, such as a call,
				// makes the package index import the file even when the
				// variable is unexported or blank.
				effects := ctx.topLevel && keyword != "const" && idx < len(typed.Values) &&
					initializerMayHaveRuntimeEffects(ctx, typed.Values[idx])
				decls = append(decls, loweredDecl{code: code, indexExport: indexExport, sideEffect: effects})
				if lazy {
					getterName := packageVarGetterName(name.Name)
					initName := packageVarInitName(name.Name)
					initIndexExport := ""
					if ast.IsExported(name.Name) {
						initIndexExport = initName
					}
					getterCode := "export function " + getterName + "(): " + variableType + " {\n\t"
					if strings.Contains(value, "await ") {
						initCode := "export async function " + initName + "(): globalThis.Promise<void> {\n\t" +
							"if (((" + declName + ") as any) === undefined) {\n\t\t" +
							declName + " = " + value + "\n\t}\n}"
						decls = append(decls, loweredDecl{code: initCode, indexExport: initIndexExport})
						decls = append(decls, loweredDecl{packageInit: &packageInitCall{obj: obj, name: initName, async: true}})
						getterCode += "if (((" + declName + ") as any) === undefined) {\n\t\t" +
							"throw new globalThis.Error(" + strconv.Quote("goscript package variable "+name.Name+" read before initialization") + ")\n\t}\n"
					} else {
						initCode := "export function " + initName + "(): void {\n\t" +
							"if (((" + declName + ") as any) === undefined) {\n\t\t" +
							declName + " = " + value + "\n\t}\n}"
						decls = append(decls, loweredDecl{code: initCode, indexExport: initIndexExport})
						// A table of constant data is built when it is first read.
						if !ctx.semPkg.deferredVars[obj] && (idx >= len(typed.Values) || len(typed.Names) != len(typed.Values) ||
							!packageVarInitIsDeferred(ctx.semPkg.source.TypesInfo, typed.Values[idx])) {
							decls = append(decls, loweredDecl{packageInit: &packageInitCall{obj: obj, name: initName}})
						}
						getterCode += "if (((" + declName + ") as any) === undefined) {\n\t\t" +
							initName + "()\n\t}\n"
					}
					getterCode += "\treturn " + declName + "\n}"
					getterIndexExport := ""
					if ast.IsExported(name.Name) {
						getterIndexExport = getterName
					}
					decls = append(decls, loweredDecl{code: getterCode, indexExport: getterIndexExport})
				}
				if ctx.topLevel && name.Name != "_" && keyword != "const" {
					decls = append(decls, o.lowerPackageVarSetter(ctx, name.Name, declName, obj, lazy))
				}
			}
		default:
			diagnostics = append(diagnostics, ctx.unsupportedAt(typed, "declaration", ctx.semPkg.pkgPath, "unsupported general declaration"))
		}
	}
	return decls, diagnostics
}

// lowerPackageVarSetter declares the function that assigns the package variable
// obj from another module, which cannot assign an imported binding. declName is
// the variable's name in TypeScript, and lazy whether a getter initializes it.
func (o *LoweringOwner) lowerPackageVarSetter(
	ctx lowerFileContext,
	name, declName string,
	obj types.Object,
	lazy bool,
) loweredDecl {
	// A variable whose address is taken is assigned through its reference.
	target := declName
	if ctx.model.objectNeedsVarRef(obj) {
		if lazy {
			target = packageVarGetterName(name) + "()"
		}
		target += ".value"
	}

	// Structs and arrays are assigned by value.
	const value = "__goscriptValue"
	assignment := target + " = " + value
	if isStructValueType(obj.Type()) {
		assignment = o.lowerStructAssignment(target, value)
	}
	if isArrayValueType(obj.Type()) {
		assignment = target + " = " + o.lowerArrayAssignment(ctx, target, value, obj.Type())
	}

	// The package index exports the setters of exported variables.
	setterName := packageVarSetterName(name)
	setterType := o.tsPackageVarSetterValueTypeFor(ctx, obj.Type())
	setter := loweredDecl{
		code: "export function " + setterName + "(" + value + ": " + setterType + "): void {\n\t" + assignment + "\n}",
	}
	if ast.IsExported(name) {
		setter.indexExport = setterName
	}
	return setter
}

func (o *LoweringOwner) lowerTopLevelInitializerValue(ctx lowerFileContext, expr ast.Expr, value string) string {
	if !ctx.topLevel || strings.HasPrefix(value, "await ") {
		return value
	}
	if !o.topLevelInitializerNeedsAwait(ctx, expr) {
		return value
	}
	return "await " + value
}

func (o *LoweringOwner) topLevelInitializerNeedsAwait(ctx lowerFileContext, expr ast.Expr) bool {
	if ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	needsAwait := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if needsAwait {
			return false
		}
		if _, ok := node.(*ast.FuncLit); ok {
			return false
		}
		call, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		if o.callExprNeedsAwait(ctx, call) {
			needsAwait = true
			return false
		}
		if o.callUsesOverridePackage(ctx, call.Fun) {
			return true
		}
		// A function of another package is awaited, unless it is effect free
		// and so makes no calls.
		fn := calledFunction(ctx.semPkg.source, call.Fun)
		if fn != nil && fn.Pkg() != nil && fn.Pkg().Path() != ctx.semPkg.pkgPath && !ctx.model.isEffectFreeFunc(fn) {
			needsAwait = true
			return false
		}
		return true
	})
	return needsAwait
}

func initializerMayHaveRuntimeEffects(ctx lowerFileContext, expr ast.Expr) bool {
	hasEffects := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if hasEffects {
			return false
		}
		switch typed := node.(type) {
		case *ast.CallExpr:
			if isEffectFreePackageInitializerCall(ctx, typed) {
				return true
			}
			if callTargetSignature(ctx, typed.Fun) != nil {
				hasEffects = true
				return false
			}
		case *ast.UnaryExpr:
			if typed.Op == token.ARROW {
				hasEffects = true
				return false
			}
		}
		return true
	})
	return hasEffects
}

func isEffectFreePackageInitializerCall(ctx lowerFileContext, call *ast.CallExpr) bool {
	if call == nil {
		return false
	}
	if isEffectFreePackageInitializerBuiltin(ctx, call.Fun) {
		return true
	}
	if isReflectTypeOfCall(ctx, call) {
		return true
	}
	if isReflectTypeForCall(ctx, call) {
		return true
	}
	if isMathBigNewIntCall(ctx, call) {
		return true
	}
	selector, ok := ast.Unparen(call.Fun).(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "Elem" {
		return false
	}
	receiver, ok := ast.Unparen(selector.X).(*ast.CallExpr)
	return ok && isReflectTypeOfCall(ctx, receiver)
}

func isEffectFreePackageInitializerBuiltin(ctx lowerFileContext, expr ast.Expr) bool {
	ident, ok := expr.(*ast.Ident)
	if !ok {
		return false
	}
	if ident.Name != "make" && ident.Name != "new" {
		return false
	}
	_, ok = objectForIdent(ctx, ident).(*types.Builtin)
	return ok
}

func isReflectTypeOfCall(ctx lowerFileContext, call *ast.CallExpr) bool {
	selector, ok := ast.Unparen(call.Fun).(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "TypeOf" {
		return false
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	return pkgName != nil && pkgName.Imported() != nil && pkgName.Imported().Path() == "reflect"
}

func isReflectTypeForCall(ctx lowerFileContext, call *ast.CallExpr) bool {
	fun := ast.Unparen(call.Fun)
	switch typed := fun.(type) {
	case *ast.IndexExpr:
		fun = ast.Unparen(typed.X)
	case *ast.IndexListExpr:
		fun = ast.Unparen(typed.X)
	}
	selector, ok := fun.(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "TypeFor" {
		return false
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	return pkgName != nil && pkgName.Imported() != nil && pkgName.Imported().Path() == "reflect"
}

func isMathBigNewIntCall(ctx lowerFileContext, call *ast.CallExpr) bool {
	selector, ok := ast.Unparen(call.Fun).(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "NewInt" {
		return false
	}
	ident, ok := ast.Unparen(selector.X).(*ast.Ident)
	if !ok {
		return false
	}
	pkgName, _ := objectForIdent(ctx, ident).(*types.PkgName)
	return pkgName != nil && pkgName.Imported() != nil && pkgName.Imported().Path() == "math/big"
}

func packageDeclFiles(semPkg *semanticPackage) map[types.Object]string {
	if semPkg == nil || semPkg.source == nil {
		return nil
	}
	if len(semPkg.source.Syntax) <= 1 {
		return nil
	}
	declFiles := make(map[types.Object]string, len(semPkg.declarations))
	for idx, file := range semPkg.source.Syntax {
		sourcePath := sourceFilePath(semPkg, idx, file)
		for _, decl := range file.Decls {
			recordDeclFileObjects(semPkg.source.TypesInfo, declFiles, sourcePath, decl)
		}
	}
	for _, decl := range semPkg.declarations {
		if decl.object != nil && decl.position.file != "" && declFiles[decl.object] == "" {
			declFiles[decl.object] = decl.position.file
		}
	}
	return declFiles
}

func recordDeclFileObjects(info *types.Info, declFiles map[types.Object]string, sourcePath string, decl ast.Decl) {
	if info == nil || sourcePath == "" {
		return
	}
	switch typed := decl.(type) {
	case *ast.FuncDecl:
		if obj := info.Defs[typed.Name]; obj != nil {
			declFiles[obj] = sourcePath
		}
	case *ast.GenDecl:
		for _, spec := range typed.Specs {
			switch typedSpec := spec.(type) {
			case *ast.TypeSpec:
				if obj := info.Defs[typedSpec.Name]; obj != nil {
					declFiles[obj] = sourcePath
				}
			case *ast.ValueSpec:
				for _, name := range typedSpec.Names {
					if obj := info.Defs[name]; obj != nil {
						declFiles[obj] = sourcePath
					}
				}
			}
		}
	}
}

func packageOutputNames(semPkg *semanticPackage) map[string]string {
	if semPkg == nil || semPkg.source == nil {
		return nil
	}
	outputNames := make(map[string]string, len(semPkg.source.Syntax))
	for idx, syntax := range semPkg.source.Syntax {
		outputSourcePath := sourceFilePath(semPkg, idx, syntax)
		outputNames[outputSourcePath] = sourceOutputName(outputSourcePath)
	}
	return outputNames
}

// lazyPackageVars returns the package variables that initialize lazily through
// a getter. The answer depends only on the package's own syntax and
// initialization order.
func lazyPackageVars(semPkg *semanticPackage) map[types.Object]bool {
	return lazyPackageVarsWithDeclFiles(semPkg, semPkg.cachedDeclFiles())
}

func lazyPackageVarsWithDeclFiles(semPkg *semanticPackage, declFiles map[types.Object]string) map[types.Object]bool {
	varOrder := make(map[types.Object]int)
	for idx, obj := range semPkg.initOrder {
		varOrder[obj] = idx
	}
	funcRefs := packageVarsReferencedFromOtherFileTopLevelCalls(semPkg, declFiles)
	lazy := make(map[types.Object]bool)
	pending := make(map[types.Object]bool)
	forward := make(map[types.Object][]types.Object)
	var inits []packageVarInit
	for idx, file := range semPkg.source.Syntax {
		sourcePath := sourceFilePath(semPkg, idx, file)
		for _, decl := range file.Decls {
			genDecl, ok := decl.(*ast.GenDecl)
			if !ok || genDecl.Tok != token.VAR {
				continue
			}
			for _, spec := range genDecl.Specs {
				valueSpec, ok := spec.(*ast.ValueSpec)
				if !ok {
					continue
				}
				for valueIdx, name := range valueSpec.Names {
					obj, _ := semPkg.source.TypesInfo.Defs[name].(*types.Var)
					if obj == nil {
						continue
					}
					// A large table of constant data is built on first read.
					if valueIdx < len(valueSpec.Values) && len(valueSpec.Names) == len(valueSpec.Values) &&
						packageVarInitIsDeferred(semPkg.source.TypesInfo, valueSpec.Values[valueIdx]) {
						lazy[obj] = true
						continue
					}
					if valueIdx < len(valueSpec.Values) {
						expr := valueSpec.Values[valueIdx]
						if later := laterPackageVarsRead(semPkg, varOrder, obj, expr); len(later) > 0 {
							lazy[obj] = true
							forward[obj] = later
							inits = append(inits, packageVarInit{obj: obj, expr: expr})
							continue
						}
					}
					if valueIdx < len(valueSpec.Values) &&
						initializerReferencesOtherFileObject(semPkg, declFiles, sourcePath, valueSpec.Values[valueIdx]) {
						lazy[obj] = true
						pending[obj] = true
						continue
					}
					if valueIdx < len(valueSpec.Values) &&
						initializerCallsFunctionReferencingOtherFileObject(semPkg, declFiles, sourcePath, valueSpec.Values[valueIdx]) {
						lazy[obj] = true
						pending[obj] = true
						continue
					}
					if valueIdx < len(valueSpec.Values) &&
						initializerCallsFunctionReferencingLaterPackageVar(semPkg, varOrder, obj, valueSpec.Values[valueIdx]) {
						lazy[obj] = true
						pending[obj] = true
						continue
					}
					if valueIdx >= len(valueSpec.Values) &&
						zeroValueReferencesOtherFileObject(semPkg, declFiles, sourcePath, obj.Type()) {
						lazy[obj] = true
						pending[obj] = true
						continue
					}
					if funcRefs[obj] &&
						(valueIdx >= len(valueSpec.Values) ||
							!initializerMayHaveRuntimeEffects(lowerFileContext{lowerFileShared: &lowerFileShared{semPkg: semPkg}}, valueSpec.Values[valueIdx])) {
						lazy[obj] = true
						continue
					}

					// Readers can reach a later declaration through this initializer.
					if valueIdx < len(valueSpec.Values) && len(valueSpec.Names) == len(valueSpec.Values) {
						inits = append(inits, packageVarInit{obj: obj, expr: valueSpec.Values[valueIdx]})
					}
				}
				if len(valueSpec.Values) == 1 && len(valueSpec.Names) > 1 {
					markLazyTuple(semPkg, lazy, pending, valueSpec.Names)
				}
			}
		}
	}
	// A getter can safely call another hoisted getter, for example the
	// getter of a deferred constant table. Only a forward read of an eager
	// declaration has to wait. Reach other pending getters transitively.
	for reader, later := range forward {
		if slices.ContainsFunc(later, func(v types.Object) bool { return !lazy[v] }) {
			pending[reader] = true
		}
	}
	markLazyReaders(semPkg, lazy, pending, inits)
	return lazy
}

// markLazyTuple marks every variable that one call initializes as lazy when any
// of them is, and likewise for pending. The call runs once for all of them,
// so a reader of any must go through its getter.
func markLazyTuple(semPkg *semanticPackage, lazy, pending map[types.Object]bool, names []*ast.Ident) {
	for _, vars := range []map[types.Object]bool{lazy, pending} {
		if !slices.ContainsFunc(names, func(name *ast.Ident) bool { return vars[semPkg.source.TypesInfo.Defs[name]] }) {
			continue
		}
		for _, name := range names {
			if obj := semPkg.source.TypesInfo.Defs[name]; obj != nil {
				vars[obj] = true
			}
		}
	}
}

// packageVarInit is a package variable and its initializer.
type packageVarInit struct {
	obj  *types.Var
	expr ast.Expr
}

// markLazyReaders keeps each reader of a variable that needs a later
// declaration, in this file or another, out of module evaluation too.
// Otherwise its getter may run before that declaration. lowerPackageInit
// schedules these initializers in Go dependency order, including calls
// with effects. Blank variables have no getter.
func markLazyReaders(semPkg *semanticPackage, lazy, pending map[types.Object]bool, inits []packageVarInit) {
	if len(pending) == 0 || len(inits) == 0 {
		return
	}
	// Each pass marks the readers of the variables marked so far.
	for changed := true; changed; {
		changed = false
		for _, init := range inits {
			// A lazy variable may itself read a pending getter.
			if pending[init.obj] || init.obj.Name() == "_" || !initializerReadsVar(semPkg, pending, init.expr) {
				continue
			}

			lazy[init.obj] = true
			pending[init.obj] = true
			changed = true
		}
	}
}

// initializerReadsVar returns whether expr reads a package variable of vars
// outside of function literals, which run later.
func initializerReadsVar(semPkg *semanticPackage, vars map[types.Object]bool, expr ast.Expr) bool {
	reads := false
	ast.Inspect(expr, func(node ast.Node) bool {
		// Stop after a read, and skip function literals, which do not run
		// when the variable is initialized.
		if reads {
			return false
		}
		if _, ok := node.(*ast.FuncLit); ok {
			return false
		}

		// An identifier may use a variable of vars.
		ident, ok := node.(*ast.Ident)
		if !ok {
			return true
		}
		obj, ok := semPkg.source.TypesInfo.Uses[ident].(*types.Var)
		reads = ok && vars[obj]
		return !reads
	})
	return reads
}

func packageVarsReferencedFromOtherFileTopLevelCalls(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
) map[*types.Var]bool {
	refs := make(map[*types.Var]bool)
	if semPkg == nil || semPkg.source == nil || semPkg.source.TypesInfo == nil {
		return refs
	}
	var collectFuncRefs func(rootSource string, fn *types.Func, seen map[*types.Func]bool)
	collectFuncRefs = func(rootSource string, fn *types.Func, seen map[*types.Func]bool) {
		if fn == nil || seen[fn] {
			return
		}
		seen[fn] = true
		decl := functionDeclForObject(semPkg, fn)
		if decl == nil || decl.Body == nil {
			return
		}
		ast.Inspect(decl.Body, func(node ast.Node) bool {
			switch typed := node.(type) {
			case *ast.Ident:
				obj, _ := semPkg.source.TypesInfo.Uses[typed].(*types.Var)
				if obj == nil || obj.Pkg() == nil || obj.Pkg().Path() != semPkg.pkgPath {
					return true
				}
				if declFiles[obj] != "" && declFiles[obj] != rootSource {
					refs[obj] = true
				}
			case *ast.CallExpr:
				called := calledFunction(semPkg.source, typed.Fun)
				if called != nil && called.Pkg() != nil && called.Pkg().Path() == semPkg.pkgPath {
					collectFuncRefs(rootSource, called, seen)
				}
			}
			return true
		})
	}
	for _, file := range semPkg.source.Syntax {
		sourcePath := sourcePos(semPkg.source, file.Pos()).file
		for _, decl := range file.Decls {
			switch typed := decl.(type) {
			case *ast.GenDecl:
				if typed.Tok != token.VAR {
					continue
				}
				for _, spec := range typed.Specs {
					valueSpec, ok := spec.(*ast.ValueSpec)
					if !ok {
						continue
					}
					for _, value := range valueSpec.Values {
						collectTopLevelRefs(semPkg, declFiles, refs, sourcePath, value, collectFuncRefs)
					}
				}
			case *ast.FuncDecl:
				if typed.Name.Name == "init" && typed.Body != nil {
					collectTopLevelRefs(semPkg, declFiles, refs, sourcePath, typed.Body, collectFuncRefs)
				}
			}
		}
	}
	return refs
}

func collectTopLevelRefs(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	refs map[*types.Var]bool,
	sourcePath string,
	node ast.Node,
	collectFuncRefs func(string, *types.Func, map[*types.Func]bool),
) {
	ast.Inspect(node, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.Ident:
			obj, _ := semPkg.source.TypesInfo.Uses[typed].(*types.Var)
			if obj == nil || obj.Pkg() == nil || obj.Pkg().Path() != semPkg.pkgPath {
				return true
			}
			if declFiles[obj] != "" && declFiles[obj] != sourcePath {
				refs[obj] = true
			}
		case *ast.CallExpr:
			called := calledFunction(semPkg.source, typed.Fun)
			if called == nil || called.Pkg() == nil || called.Pkg().Path() != semPkg.pkgPath {
				return true
			}
			collectFuncRefs(sourcePath, called, make(map[*types.Func]bool))
		}
		return true
	})
}

// packageVarIsLazy reports whether obj is a package variable its package
// initializes lazily.
func packageVarIsLazy(ctx lowerFileContext, obj types.Object) bool {
	if obj == nil || obj.Pkg() == nil || ctx.model == nil {
		return false
	}
	semPkg := ctx.model.packageByPath(obj.Pkg().Path())
	return semPkg != nil && semPkg.lazyVars[obj]
}

// lazyPackageVarRead returns an expression reading the lazily initialized
// package variable obj through its getter. qualifier is empty or an import
// alias followed by a dot. In an async function or at the module top level,
// the expression first awaits an asynchronous initializer.
func (o *LoweringOwner) lazyPackageVarRead(ctx lowerFileContext, qualifier string, obj types.Object) string {
	value := qualifier + packageVarGetterName(obj.Name()) + "()"
	if !ctx.asyncFunction && !ctx.topLevel || !o.packageVarHasAsyncLazyInit(ctx, obj) {
		return value
	}
	return "(await " + qualifier + packageVarInitName(obj.Name()) + "(), " + value + ")"
}

// packageVarHasAsyncLazyInit reports whether the package variable obj has an
// initializer that must be awaited.
func (o *LoweringOwner) packageVarHasAsyncLazyInit(ctx lowerFileContext, obj types.Object) bool {
	// Resolve the package that declares obj.
	varObj, _ := obj.(*types.Var)
	if varObj == nil || varObj.Pkg() == nil || ctx.model == nil {
		return false
	}
	semPkg := ctx.model.packageByPath(varObj.Pkg().Path())
	if semPkg == nil || semPkg.source == nil {
		return false
	}

	// Find the initializer among the package's var declarations.
	initCtx := lowerFileContext{
		lowerFileShared: &lowerFileShared{
			model:       ctx.model,
			liveQueries: ctx.liveQueries,
			semPkg:      semPkg,
			asyncLazy:   ctx.asyncLazy,
		},
		topLevel: true,
	}
	for _, file := range semPkg.source.Syntax {
		for _, decl := range file.Decls {
			genDecl, ok := decl.(*ast.GenDecl)
			if !ok || genDecl.Tok != token.VAR {
				continue
			}
			for _, spec := range genDecl.Specs {
				valueSpec, ok := spec.(*ast.ValueSpec)
				if !ok {
					continue
				}
				for idx, ident := range valueSpec.Names {
					if ident.Name != varObj.Name() {
						continue
					}
					if len(valueSpec.Values) == 1 && len(valueSpec.Names) > 1 {
						return o.tupleInitializerNeedsAwait(initCtx, valueSpec.Values[0])
					}
					return idx < len(valueSpec.Values) && o.topLevelInitializerNeedsAwait(initCtx, valueSpec.Values[idx])
				}
			}
		}
	}
	return false
}

// laterPackageVarsRead returns the package variables declared after current
// that expr reads, other than in the bodies of function literals.
func laterPackageVarsRead(
	semPkg *semanticPackage,
	varOrder map[types.Object]int,
	current types.Object,
	expr ast.Expr,
) []types.Object {
	currentIdx, ok := varOrder[current]
	if !ok {
		return nil
	}
	var later []types.Object
	ast.Inspect(expr, func(node ast.Node) bool {
		if _, ok := node.(*ast.FuncLit); ok {
			return false
		}
		ident, ok := node.(*ast.Ident)
		if !ok {
			return true
		}
		obj, ok := semPkg.source.TypesInfo.Uses[ident].(*types.Var)
		if !ok || obj.Pkg() == nil || obj.Pkg().Path() != semPkg.pkgPath {
			return true
		}
		if idx, ok := varOrder[obj]; ok && idx > currentIdx {
			later = append(later, obj)
		}
		return true
	})
	return later
}

func initializerCallsFunctionReferencingLaterPackageVar(
	semPkg *semanticPackage,
	varOrder map[types.Object]int,
	current types.Object,
	expr ast.Expr,
) bool {
	currentIdx, ok := varOrder[current]
	if !ok {
		return false
	}
	references := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if references {
			return false
		}
		call, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		fn := calledFunction(semPkg.source, call.Fun)
		if fn == nil || fn.Pkg() == nil || fn.Pkg().Path() != semPkg.pkgPath {
			return true
		}
		if functionReferencesLaterPackageVar(semPkg, varOrder, currentIdx, fn, nil) {
			references = true
			return false
		}
		return true
	})
	return references
}

func initializerCallsFunctionReferencingOtherFileObject(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	sourcePath string,
	expr ast.Expr,
) bool {
	references := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if references {
			return false
		}
		call, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		fn := calledFunction(semPkg.source, call.Fun)
		if fn == nil || fn.Pkg() == nil || fn.Pkg().Path() != semPkg.pkgPath {
			return true
		}
		if functionReferencesOtherFileObject(semPkg, declFiles, sourcePath, fn, nil) {
			references = true
			return false
		}
		return true
	})
	return references
}

func functionReferencesLaterPackageVar(
	semPkg *semanticPackage,
	varOrder map[types.Object]int,
	currentIdx int,
	fn *types.Func,
	seen map[*types.Func]bool,
) bool {
	if fn == nil {
		return false
	}
	if seen == nil {
		seen = make(map[*types.Func]bool)
	}
	if seen[fn] {
		return false
	}
	seen[fn] = true
	fnDecl := functionDeclForObject(semPkg, fn)
	if fnDecl == nil || fnDecl.Body == nil {
		return false
	}
	references := false
	ast.Inspect(fnDecl.Body, func(node ast.Node) bool {
		if references {
			return false
		}
		if _, ok := node.(*ast.FuncLit); ok {
			return false
		}
		if ident, ok := node.(*ast.Ident); ok {
			if obj, ok := semPkg.source.TypesInfo.Uses[ident].(*types.Var); ok &&
				obj.Pkg() != nil && obj.Pkg().Path() == semPkg.pkgPath {
				if idx, ok := varOrder[obj]; ok && idx > currentIdx {
					references = true
					return false
				}
			}
		}
		if call, ok := node.(*ast.CallExpr); ok {
			called := calledFunction(semPkg.source, call.Fun)
			if called != nil && called.Pkg() != nil && called.Pkg().Path() == semPkg.pkgPath &&
				functionReferencesLaterPackageVar(semPkg, varOrder, currentIdx, called, seen) {
				references = true
				return false
			}
		}
		return true
	})
	return references
}

func functionReferencesOtherFileObject(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	sourcePath string,
	fn *types.Func,
	seen map[*types.Func]bool,
) bool {
	if fn == nil {
		return false
	}
	if seen == nil {
		seen = make(map[*types.Func]bool)
	}
	if seen[fn] {
		return false
	}
	seen[fn] = true
	fnDecl := functionDeclForObject(semPkg, fn)
	if fnDecl == nil || fnDecl.Body == nil {
		return false
	}
	references := false
	ast.Inspect(fnDecl.Body, func(node ast.Node) bool {
		if references {
			return false
		}
		if _, ok := node.(*ast.FuncLit); ok {
			return false
		}
		if lit, ok := node.(*ast.CompositeLit); ok {
			if zeroValueReferencesOtherFileObject(semPkg, declFiles, sourcePath, semPkg.source.TypesInfo.TypeOf(lit)) {
				references = true
				return false
			}
		}
		if ident, ok := node.(*ast.Ident); ok {
			obj := semPkg.source.TypesInfo.Uses[ident]
			if obj != nil && obj.Pkg() != nil && obj.Pkg().Path() == semPkg.pkgPath {
				if declFile := declFiles[obj]; declFile != "" && declFile != sourcePath {
					references = true
					return false
				}
			}
		}
		if call, ok := node.(*ast.CallExpr); ok {
			called := calledFunction(semPkg.source, call.Fun)
			if called != nil && called.Pkg() != nil && called.Pkg().Path() == semPkg.pkgPath &&
				functionReferencesOtherFileObject(semPkg, declFiles, sourcePath, called, seen) {
				references = true
				return false
			}
		}
		return true
	})
	return references
}

// functionDeclForObject returns the declaration for the exact function object,
// or nil for functions without syntax in the package.
func functionDeclForObject(semPkg *semanticPackage, fn *types.Func) *ast.FuncDecl {
	if semPkg == nil {
		return nil
	}
	return semPkg.functionDecls[fn]
}

func initializerReferencesOtherFileObject(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	sourcePath string,
	expr ast.Expr,
) bool {
	references := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if references {
			return false
		}
		if lit, ok := node.(*ast.CompositeLit); ok {
			if zeroValueReferencesOtherFileObject(semPkg, declFiles, sourcePath, semPkg.source.TypesInfo.TypeOf(lit)) {
				references = true
				return false
			}
		}
		ident, ok := node.(*ast.Ident)
		if !ok {
			return true
		}
		obj := semPkg.source.TypesInfo.Uses[ident]
		if obj == nil || obj.Pkg() == nil || obj.Pkg().Path() != semPkg.pkgPath {
			return true
		}
		if declFile := declFiles[obj]; declFile != "" && declFile != sourcePath {
			references = true
			return false
		}
		return true
	})
	return references
}

func zeroValueReferencesOtherFileObject(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	sourcePath string,
	typ types.Type,
) bool {
	return zeroValueReferencesOtherFileObjectSeen(semPkg, declFiles, sourcePath, typ, make(map[types.Type]bool))
}

func zeroValueReferencesOtherFileObjectSeen(
	semPkg *semanticPackage,
	declFiles map[types.Object]string,
	sourcePath string,
	typ types.Type,
	seen map[types.Type]bool,
) bool {
	if typ == nil || seen[typ] {
		return false
	}
	seen[typ] = true
	if named := namedStructType(typ); named != nil {
		if obj := named.Obj(); obj != nil && obj.Pkg() != nil && obj.Pkg().Path() == semPkg.pkgPath {
			if declFile := declFiles[obj]; declFile != "" && declFile != sourcePath {
				return true
			}
		}
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Array:
		return zeroValueReferencesOtherFileObjectSeen(semPkg, declFiles, sourcePath, typed.Elem(), seen)
	case *types.Struct:
		for i := range typed.NumFields() {
			if zeroValueReferencesOtherFileObjectSeen(semPkg, declFiles, sourcePath, typed.Field(i).Type(), seen) {
				return true
			}
		}
	}
	return false
}

// tupleInitializerNeedsAwait reports whether the initializer of a package tuple
// may suspend: in the call itself, in one of its arguments, or while it waits
// for another package's initialization.
func (o *LoweringOwner) tupleInitializerNeedsAwait(ctx lowerFileContext, expr ast.Expr) bool {
	return o.nodeAwaits(ctx, expr) || o.topLevelInitializerNeedsAwait(ctx, expr)
}

// lowerTupleValueSpec lowers a var declaration whose names take the results of
// one call or comma-ok expression. The results share a temporary. When a
// package initializes the names lazily they share its initializer as well, which
// runs once at the tuple's place in Go's initialization order.
func (o *LoweringOwner) lowerTupleValueSpec(
	ctx lowerFileContext,
	decl *ast.GenDecl,
	spec *ast.ValueSpec,
) ([]loweredDecl, []Diagnostic) {
	// A receive names its results. Every other tuple is an array.
	expr := spec.Values[0]
	tempName := ctx.tempName("Tuple")
	result := func(idx int) string { return tempName + "[" + strconv.Itoa(idx) + "]" }
	var right string
	var diagnostics []Diagnostic
	if receive, ok := unwrapParenExpr(expr).(*ast.UnaryExpr); ok && receive.Op == token.ARROW {
		right, diagnostics = o.lowerExpr(ctx, receive.X)
		right = "await " + o.runtimeOwner.QualifiedHelper(RuntimeHelperChanRecvWithOk) + "(" + right + ")"
		result = func(idx int) string { return tempName + []string{".value", ".ok"}[idx] }
	} else {
		right, diagnostics = o.lowerTupleExpr(ctx, expr)
	}

	// The names are all lazy or all eager (see markLazyTuple).
	lazy := ctx.topLevel && slices.ContainsFunc(spec.Names, func(name *ast.Ident) bool {
		return ctx.lazyPackageVars[ctx.semPkg.source.TypesInfo.Defs[name]]
	})
	async := lazy && o.tupleInitializerNeedsAwait(ctx, expr)
	initName := packageVarInitName(tempName)
	var decls []loweredDecl
	var assignments []string
	if async {
		right = o.lowerTopLevelInitializerValue(ctx, expr, right)
	}
	if !lazy {
		decls = append(decls, loweredDecl{
			code:       "const " + tempName + " = " + right,
			sideEffect: ctx.topLevel && initializerMayHaveRuntimeEffects(ctx, expr),
		})
	}

	// Declare each name, with the accessors other modules use.
	for idx, name := range spec.Names {
		obj := ctx.semPkg.source.TypesInfo.Defs[name]
		if obj == nil || name.Name == "_" {
			continue
		}
		value := result(idx)
		if idx == 0 && o.commaOkCopies(ctx, name, expr) {
			value = o.lowerFieldValueCopy(ctx, obj.Type(), value)
		}
		value = o.lowerDeclaredValue(ctx, name, value)
		keyword := "let"
		if _, ok := obj.(*types.Const); ok || decl.Tok == token.CONST {
			keyword = "const"
		}
		declName := o.lowerIdent(ctx, name, true)
		variableType := o.tsVariableTypeFor(ctx, obj.Type(), ctx.model.objectNeedsVarRef(obj))
		code := keyword + " " + declName + ": " + variableType + " = " + value
		if lazy {
			// The lazy variable holds undefined until the initializer runs;
			// declaring it without one keeps the declared type T while the
			// runtime value starts as undefined.
			code = "var " + declName + ": " + variableType
			assignments = append(assignments, declName+" = "+value)
		}
		indexExport := ""
		if ctx.topLevel {
			code = "export " + code
			if ast.IsExported(name.Name) {
				indexExport = name.Name
			}
		}
		decls = append(decls, loweredDecl{code: code, indexExport: indexExport})
		if lazy {
			decls = append(decls, lazyTupleVarAccessors(name.Name, declName, variableType, initName, async)...)
		}
		if ctx.topLevel {
			decls = append(decls, o.lowerPackageVarSetter(ctx, name.Name, declName, obj, lazy))
		}
	}
	if lazy {
		first := ctx.semPkg.source.TypesInfo.Defs[spec.Names[0]]
		decls = append(decls, lazyTupleInitializer(tempName, right, assignments, packageInitCall{
			obj: first, name: initName, async: async,
		})...)
	}
	return decls, diagnostics
}

// lazyTupleVarAccessors declares the functions through which readers reach the
// lazily initialized tuple variable name, declared as declName. tupleInit is
// the initializer it shares with the other results. A getter runs a
// synchronous initializer itself. Readers await an async one first.
func lazyTupleVarAccessors(name, declName, variableType, tupleInit string, async bool) []loweredDecl {
	// Each name can be read first, so each has a function to await.
	exported := ast.IsExported(name)
	var decls []loweredDecl
	beforeRead := tupleInit + "()"
	if async {
		beforeRead = "throw new globalThis.Error(" + strconv.Quote("goscript package variable "+name+" read before initialization") + ")"
		initName := packageVarInitName(name)
		init := loweredDecl{code: "export function " + initName + "(): globalThis.Promise<void> {\n\treturn " + tupleInit + "()\n}"}
		if exported {
			init.indexExport = initName
		}
		decls = append(decls, init)
	}

	// The getter returns the variable once it has a value.
	getterName := packageVarGetterName(name)
	getter := loweredDecl{code: "export function " + getterName + "(): " + variableType + " {\n\t" +
		"if (((" + declName + ") as any) === undefined) {\n\t\t" +
		beforeRead + "\n\t}\n\treturn " + declName + "\n}"}
	if exported {
		getter.indexExport = getterName
	}
	return append(decls, getter)
}

// lazyTupleInitializer declares call's function, which evaluates right once
// into tempName and makes the assignments from it, and schedules the call.
func lazyTupleInitializer(tempName, right string, assignments []string, call packageInitCall) []loweredDecl {
	// Overlapping readers of an async initializer share its promise, so they
	// cannot start another call.
	if call.async {
		pending := tempName + "Pending"
		body := append([]string{"const " + tempName + " = " + right}, assignments...)
		return []loweredDecl{
			{code: "var " + pending + ": globalThis.Promise<void> | undefined"},
			{code: "export function " + call.name + "(): globalThis.Promise<void> {\n\t" +
				"return " + pending + " ??= (async () => {\n\t\t" + strings.Join(body, "\n\t\t") + "\n\t})()\n}"},
			{packageInit: &call},
		}
	}

	// A synchronous initializer runs again only if the first run panicked.
	body := append([]string{tempName + " = " + right}, assignments...)
	return []loweredDecl{
		{code: "var " + tempName + ": any"},
		{code: "export function " + call.name + "(): void {\n\t" +
			"if (" + tempName + " === undefined) {\n\t\t" + strings.Join(body, "\n\t\t") + "\n\t}\n}"},
		{packageInit: &call},
	}
}

func lowerConstantValue(value constant.Value) (string, bool) {
	if value == nil {
		return "", false
	}
	switch value.Kind() {
	case constant.Bool:
		return strconv.FormatBool(constant.BoolVal(value)), true
	case constant.String:
		return lowerGoStringLiteral(constant.StringVal(value)), true
	case constant.Int:
		if intValue, ok := constant.Int64Val(value); ok {
			return strconv.FormatInt(intValue, 10), true
		}
		if uintValue, ok := constant.Uint64Val(value); ok {
			return strconv.FormatUint(uintValue, 10), true
		}
		return value.ExactString(), true
	case constant.Float:
		// ExactString of a fraction is "num/denom", which loses its value
		// to the precedence of the operator around it and to the precision of
		// a literal with that many digits.
		if f, _ := constant.Float64Val(value); !math.IsInf(f, 0) {
			return strconv.FormatFloat(f, 'g', -1, 64), true
		}
		return value.ExactString(), true
	case constant.Complex:
		real, _ := lowerConstantValue(constant.Real(value))
		imag, _ := lowerConstantValue(constant.Imag(value))
		return "$.complex(" + real + ", " + imag + ")", true
	default:
		return "", false
	}
}

func lowerLargeIntegerConstantValue(value constant.Value) (string, bool) {
	if value == nil || value.Kind() != constant.Int || constant.BitLen(value) <= 53 {
		return "", false
	}
	return value.ExactString(), true
}

// lowerConstantValueForType lowers an integer constant to a bigint literal when
// its declared type is bigint-backed (int64/uint64 and named types over them),
// so that const declarations and inlined const references carry the same
// representation as the values they participate in arithmetic with.
func lowerConstantValueForType(value constant.Value, typ types.Type) (string, bool) {
	if value != nil && value.Kind() == constant.Int && isBigIntBackedType(typ) {
		return value.ExactString() + "n", true
	}
	if isFloat32Type(typ) {
		if lowered, ok := lowerFloat32ConstantValue(value); ok {
			return lowered, true
		}
	}
	return lowerConstantValue(value)
}

// lowerFloat32ConstantValue lowers a numeric constant of a float32 type to
// its value rounded to float32 precision, which is how float32 values are
// represented at runtime (see the float32 runtime helper), so that a
// constant compares equal to the same value computed or converted at runtime.
func lowerFloat32ConstantValue(value constant.Value) (string, bool) {
	if value == nil || (value.Kind() != constant.Int && value.Kind() != constant.Float) {
		return "", false
	}
	f, _ := constant.Float64Val(constant.ToFloat(value))
	return strconv.FormatFloat(float64(float32(f)), 'g', -1, 64), true
}

// isWideIntegerConstantExpr reports whether expr is an integer constant
// beyond the safe integers of JavaScript (see lowerWideIntegerConstantValue).
func isWideIntegerConstantExpr(ctx lowerFileContext, expr ast.Expr) bool {
	tv, ok := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)]
	if !ok {
		return false
	}
	_, wide := lowerWideIntegerConstantValue(tv.Value)
	return wide
}

func lowerWideIntegerConstantValue(value constant.Value) (string, bool) {
	if value == nil || value.Kind() != constant.Int || constant.BitLen(value) <= 53 {
		return "", false
	}
	return value.ExactString(), true
}

func lowerConstantStringByteSlice(ctx lowerFileContext, expr ast.Expr) (string, bool) {
	value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr)].Value
	if value == nil || value.Kind() != constant.String {
		return "", false
	}
	return byteSliceLiteral([]byte(constant.StringVal(value))), true
}

func goEmbedPatterns(groups ...*ast.CommentGroup) []string {
	var patterns []string
	for _, group := range groups {
		if group == nil {
			continue
		}
		for _, comment := range group.List {
			text := strings.TrimSpace(comment.Text)
			if after, ok := strings.CutPrefix(text, "//"); ok {
				text = strings.TrimSpace(after)
			}
			if after, ok := strings.CutPrefix(text, "/*"); ok {
				text = strings.TrimSpace(strings.TrimSuffix(after, "*/"))
			}
			if !strings.HasPrefix(text, "go:embed") {
				continue
			}
			patterns = append(patterns, strings.Fields(strings.TrimSpace(strings.TrimPrefix(text, "go:embed")))...)
		}
	}
	return patterns
}

func (o *LoweringOwner) lowerGoEmbedValue(
	ctx lowerFileContext,
	diagPos token.Pos,
	typ types.Type,
	patterns []string,
) (string, []Diagnostic) {
	if isEmbedFSType(typ) {
		return o.lowerGoEmbedFSValue(ctx, diagPos, patterns)
	}
	if len(patterns) != 1 {
		return "", []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed pattern list")}
	}
	cleanPattern, diagnostics := cleanGoEmbedFilePattern(ctx, diagPos, patterns[0])
	if len(diagnostics) != 0 {
		return "", diagnostics
	}
	data, diagnostics := readGoEmbedFile(ctx, cleanPattern)
	if len(diagnostics) != 0 {
		return "", diagnostics
	}
	if isStringType(typ) {
		return lowerGoStringLiteral(string(data)), nil
	}
	if slice, ok := types.Unalias(typ).Underlying().(*types.Slice); ok && isByteType(slice.Elem()) {
		return o.embeddedBytesLiteral(data), nil
	}
	diag := ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed target type")
	diag.Detail = "target type: " + types.TypeString(typ, func(pkg *types.Package) string {
		if pkg == nil {
			return ""
		}
		return pkg.Path()
	})
	return "", []Diagnostic{diag}
}

func (o *LoweringOwner) lowerGoEmbedFSValue(ctx lowerFileContext, diagPos token.Pos, patterns []string) (string, []Diagnostic) {
	embedAlias := ctx.importPaths["embed"]
	if embedAlias == "" {
		return "", []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed FS import")}
	}
	if len(patterns) == 0 {
		return "", []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed pattern list")}
	}

	filesByPath := make(map[string][]byte)
	for _, pattern := range patterns {
		files, diagnostics := expandGoEmbedPattern(ctx, diagPos, pattern)
		if len(diagnostics) != 0 {
			return "", diagnostics
		}
		for _, file := range files {
			filesByPath[file.path] = file.data
		}
	}
	paths := make([]string, 0, len(filesByPath))
	for path := range filesByPath {
		paths = append(paths, path)
	}
	slices.Sort(paths)

	// Each file is inline, or external as the policy selects (see
	// [ExternalEmbedPolicy]), and listed after the inline files.
	entries := make([]string, 0, len(paths))
	var external []string
	for _, path := range paths {
		file := goEmbedFile{path: path, data: filesByPath[path]}
		if ctx.externalEmbeds.external(file.path, int64(len(file.data))) {
			external = append(external, externalEmbedEntry(file, ctx.embedAssets))
			continue
		}
		entries = append(entries, "["+lowerGoStringLiteral(path)+", "+o.embeddedBytesLiteral(file.data)+"]")
	}
	files := "new globalThis.Map<string, Uint8Array>([" + strings.Join(entries, ", ") + "])"
	if len(external) != 0 {
		files += ", [" + strings.Join(external, ", ") + "]"
	}
	builtinAlias := o.runtimeOwner.BuiltinImport().Alias
	return builtinAlias + ".markAsStructValue(new " + embedAlias + ".FS(" + files + "))", nil
}

type goEmbedFile struct {
	path string
	data []byte
}

var errGoEmbedRead = errors.New("go:embed file read failed")

func cleanGoEmbedFilePattern(ctx lowerFileContext, diagPos token.Pos, pattern string) (string, []Diagnostic) {
	cleanPattern, _, diagnostics := cleanGoEmbedPattern(ctx, diagPos, pattern)
	if len(diagnostics) != 0 {
		return "", diagnostics
	}
	if strings.Contains(cleanPattern, "*") {
		return "", []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed pattern")}
	}
	info, err := os.Stat(filepath.Join(filepath.Dir(ctx.sourcePath), filepath.FromSlash(cleanPattern)))
	if err != nil {
		return "", []Diagnostic{ctx.goEmbedReadDiagnostic(err)}
	}
	if info.IsDir() {
		return "", []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed directory target")}
	}
	return cleanPattern, nil
}

func cleanGoEmbedPattern(ctx lowerFileContext, diagPos token.Pos, pattern string) (string, bool, []Diagnostic) {
	pattern = strings.Trim(pattern, "`\"")
	all := false
	if strings.HasPrefix(pattern, "all:") {
		all = true
		pattern = strings.TrimPrefix(pattern, "all:")
	}
	cleanPattern := path.Clean(pattern)
	if pattern == "" ||
		path.IsAbs(pattern) ||
		cleanPattern == "." ||
		cleanPattern == ".." ||
		strings.HasPrefix(cleanPattern, "../") {
		return "", false, []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed pattern")}
	}
	return cleanPattern, all, nil
}

func expandGoEmbedPattern(ctx lowerFileContext, diagPos token.Pos, pattern string) ([]goEmbedFile, []Diagnostic) {
	cleanPattern, all, diagnostics := cleanGoEmbedPattern(ctx, diagPos, pattern)
	if len(diagnostics) != 0 {
		return nil, diagnostics
	}
	pkgDir := filepath.Dir(ctx.sourcePath)
	paths := []string{filepath.Join(pkgDir, filepath.FromSlash(cleanPattern))}
	if strings.Contains(cleanPattern, "*") {
		matches, err := filepath.Glob(filepath.Join(pkgDir, filepath.FromSlash(cleanPattern)))
		if err != nil {
			return nil, []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "unsupported go:embed pattern")}
		}
		if len(matches) == 0 {
			return nil, []Diagnostic{ctx.unsupportedPos(diagPos, "declaration", ctx.semPkg.pkgPath, "go:embed pattern matched no files")}
		}
		paths = matches
	}

	var files []goEmbedFile
	for _, path := range paths {
		collected, diagnostics := collectGoEmbedPath(ctx, diagPos, pkgDir, path, all)
		if len(diagnostics) != 0 {
			return nil, diagnostics
		}
		files = append(files, collected...)
	}
	slices.SortFunc(files, func(a, b goEmbedFile) int {
		return cmp.Compare(a.path, b.path)
	})
	return files, nil
}

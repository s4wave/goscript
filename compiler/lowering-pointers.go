package compiler

import (
	"encoding/hex"
	"go/ast"
	"go/constant"
	"go/token"
	"go/types"
	"slices"
	"strconv"
	"strings"
	"unicode"
)

func (o *LoweringOwner) lowerAddressEqualityExpr(
	ctx lowerFileContext,
	expr *ast.BinaryExpr,
) (string, []Diagnostic, bool) {
	left, leftDiagnostics, leftOK := o.lowerIndexAddressIntegerExpr(ctx, expr.X)
	if !leftOK {
		return "", nil, false
	}
	right, rightDiagnostics, rightOK := o.lowerIndexAddressIntegerExpr(ctx, expr.Y)
	if !rightOK {
		return "", nil, false
	}
	return left + " " + expr.Op.String() + " " + right, append(leftDiagnostics, rightDiagnostics...), true
}

func (o *LoweringOwner) lowerUnsafePointerIntegerExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return "", nil, false
	}
	if value, diagnostics, ok := o.lowerArrayPointerByteAddressExpr(ctx, call.Args[0]); ok {
		return value, diagnostics, true
	}
	return o.lowerIndexByteAddressIntegerExpr(ctx, call.Args[0])
}

// lowerArrayPointerByteAddressExpr lowers a pointer to a non-empty array of
// fixed-size elements, the operand of uintptr(unsafe.Pointer(p)), to the
// synthetic address of the array's first element, so uintptr arithmetic from
// it can address any element, as zeebo/blake3's transposed chain vectors do.
func (o *LoweringOwner) lowerArrayPointerByteAddressExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	pointer, _ := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Pointer)
	if pointer == nil {
		return "", nil, false
	}
	array, _ := types.Unalias(pointer.Elem()).Underlying().(*types.Array)
	if array == nil || array.Len() == 0 {
		return "", nil, false
	}
	if _, size := fixedSizeNumericKind(array.Elem()); size == 0 {
		return "", nil, false
	}
	value, diagnostics := o.lowerExpr(ctx, expr)
	elementSize := goScriptElementByteSize(ctx, array.Elem())
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayPointerByteAddress) +
		"(" + value + ", " + strconv.FormatInt(elementSize, 10) + addressKindArg(array.Elem()) + ")", diagnostics, true
}

// addressKindArg returns the argument that tells the runtime the numeric kind
// of the elements around an address, unless they are what it takes elements
// for: unsigned integers of at most 32 bits.
func addressKindArg(elem types.Type) string {
	switch kind, _ := fixedSizeNumericKind(elem); kind {
	case "", "uint8", "uint16", "uint32":
		return ""
	default:
		return ", " + strconv.Quote(kind)
	}
}

func (o *LoweringOwner) lowerUnsafePointerIdentityExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	expr = unwrapParenExpr(expr)
	if binary, ok := expr.(*ast.BinaryExpr); ok && binary.Op == token.XOR {
		switch {
		case isZeroIntegerExpr(ctx, binary.Y):
			return o.lowerUnsafePointerIdentityExpr(ctx, binary.X)
		case isZeroIntegerExpr(ctx, binary.X):
			return o.lowerUnsafePointerIdentityExpr(ctx, binary.Y)
		}
	}
	call, ok := expr.(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	sourceType := ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])
	if !isUintptrType(targetType) || !isUnsafePointerType(sourceType) {
		return "", nil, false
	}
	if _, _, ok := o.lowerUnsafePointerIntegerExpr(ctx, call.Args[0]); ok {
		return "", nil, false
	}
	value, diagnostics := o.lowerExpr(ctx, call.Args[0])
	return value, diagnostics, true
}

func (o *LoweringOwner) lowerIndexAddressIntegerExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	address, ok := unwrapParenExpr(expr).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND {
		return "", nil, false
	}
	indexExpr, ok := unwrapParenExpr(address.X).(*ast.IndexExpr)
	if !ok {
		return "", nil, false
	}
	target, targetDiagnostics := o.lowerExpr(ctx, indexExpr.X)
	index, indexDiagnostics := o.lowerExpr(ctx, indexExpr.Index)
	diagnostics := append(targetDiagnostics, indexDiagnostics...)
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(indexExpr.X)
	if isStringType(targetType) || isMapType(targetType) {
		return "", diagnostics, false
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexAddress) +
		"(" + o.lowerIndexTarget(ctx, target, targetType) + ", " + o.lowerNumberIndexValue(ctx, indexExpr.Index, index) + ")", diagnostics, true
}

func (o *LoweringOwner) lowerIndexByteAddressIntegerExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	address, ok := unwrapParenExpr(expr).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND {
		return "", nil, false
	}
	indexExpr, ok := unwrapParenExpr(address.X).(*ast.IndexExpr)
	if !ok {
		return "", nil, false
	}
	target, targetDiagnostics, isPart := o.lowerAddressedContainer(ctx, indexExpr.X)
	if !isPart {
		target, targetDiagnostics = o.lowerExpr(ctx, indexExpr.X)
	}
	index, indexDiagnostics := o.lowerExpr(ctx, indexExpr.Index)
	diagnostics := append(targetDiagnostics, indexDiagnostics...)
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(indexExpr.X)
	if isStringType(targetType) || isMapType(targetType) {
		return "", diagnostics, false
	}
	element := indexElementType(targetType)
	if _, size := fixedSizeNumericKind(element); size == 0 {
		return "", diagnostics, false
	}
	if !isPart {
		target = o.lowerIndexTarget(ctx, target, targetType)
	}
	elementSize := goScriptElementByteSize(ctx, element)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexByteAddress) +
		"(" + target + ", " + o.lowerNumberIndexValue(ctx, indexExpr.Index, index) + ", " + strconv.FormatInt(elementSize, 10) + addressKindArg(element) + ")", diagnostics, true
}

func (o *LoweringOwner) lowerPointerValueExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if value, diagnostics, ok := o.lowerUnsafeStringPointerValue(ctx, expr); ok {
		return value, diagnostics
	}
	if value, diagnostics, ok := o.lowerUnsafeStringByteSlicePointerValue(ctx, expr); ok {
		return value, diagnostics
	}
	if ref, diagnostics, ok := o.lowerUnsafeArrayPointerRefExpr(ctx, expr); ok {
		return ref + "!.value", diagnostics
	}
	if value, diagnostics, ok := o.lowerUnsafePointerValueExpr(ctx, expr); ok {
		return value, diagnostics
	}
	if ident, ok := ast.Unparen(expr).(*ast.Ident); ok && ctx.pointerTargets != nil {
		obj := ctx.semPkg.source.TypesInfo.Uses[ident]
		if target := ctx.pointerTargets[obj]; target != "" && ctx.identAliases[obj] == "" {
			return target, nil
		}
	}
	base, diagnostics := o.lowerExpr(ctx, expr)
	typeArg := ""
	if pointer, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(expr)).Underlying().(*types.Pointer); ok {
		typeArg = "<" + o.tsTypeFor(ctx, pointer.Elem()) + ">"
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) + typeArg + "(" + base + ")", diagnostics
}

// pointerTargetLocals returns the locals that hold the structs that pointers
// to structs point to, and the statements that set those of the pointer
// receiver and parameters of decl. The pointers are the receiver, the
// parameters, and the locals that a statement of the body declares, that the
// body never assigns, does not take the address of, and dereferences at least
// twice. A read or write of a field through the pointer then reads the local
// rather than calling $.pointerValue each time. A nil pointer's local panics
// when a field is read or written, as the dereference does. The locals of
// declared pointers are set after their declarations (see
// appendPointerTargetDecls), from the statements that decls maps.
func (o *LoweringOwner) pointerTargetLocals(ctx lowerFileContext, decl *ast.FuncDecl, receiverAlias string) (map[types.Object]string, map[ast.Stmt][]*ast.Ident, []loweredStmt) {
	// A function without a body or syntax has nothing to analyze.
	if decl.Body == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return nil, nil, nil
	}

	// The candidates are the receiver and parameters, and the locals that
	// statements declare, that are pointers to structs.
	candidates := make(map[types.Object]string)
	addParam := func(field *ast.Field, name string) {
		if len(field.Names) == 1 {
			o.addPointerTargetCandidate(ctx, candidates, field.Names[0], name)
		}
	}
	if decl.Recv != nil && len(decl.Recv.List) == 1 && receiverAlias != "" && receiverAlias != "_" {
		addParam(decl.Recv.List[0], receiverAlias)
	}
	for _, field := range fieldsOf(decl.Type.Params) {
		if len(field.Names) == 1 {
			addParam(field, safeIdentifier(field.Names[0].Name))
		}
	}
	declared := o.pointerTargetDeclCandidates(ctx, decl.Body, candidates)
	if len(candidates) == 0 {
		return nil, nil, nil
	}

	// Drop the candidates the body changes, and keep those it dereferences
	// at least twice.
	uses := pointerTargetUses(ctx, decl.Body, candidates)
	targets := make(map[types.Object]string)
	for obj, name := range candidates {
		if uses[obj] >= 2 {
			// The local is read through a type assertion, which TypeScript
			// does not narrow, since calls between reads may change the
			// fields.
			elem := obj.Type().Underlying().(*types.Pointer).Elem()
			targets[obj] = "(" + name + "$ as " + o.tsTypeFor(ctx, elem) + ")"
		}
	}
	if len(targets) == 0 {
		return nil, nil, nil
	}

	// The receiver and parameter locals are set at the start of the body,
	// in order.
	var prelude []loweredStmt
	for _, field := range append(append([]*ast.Field{}, fieldsOf(decl.Recv)...), fieldsOf(decl.Type.Params)...) {
		if len(field.Names) != 1 {
			continue
		}
		obj := ctx.semPkg.source.TypesInfo.Defs[field.Names[0]]
		if _, ok := targets[obj]; ok {
			prelude = append(prelude, loweredStmt{text: "const " + o.pointerTargetLocal(ctx, obj, candidates[obj])})
		}
	}

	// The declared locals are set after the statements that declare them.
	decls := make(map[ast.Stmt][]*ast.Ident)
	for stmt, idents := range declared {
		for _, ident := range idents {
			if _, ok := targets[ctx.semPkg.source.TypesInfo.Defs[ident]]; ok {
				decls[stmt] = append(decls[stmt], ident)
			}
		}
	}
	return targets, decls, prelude
}

// addPointerTargetCandidate adds the variable that ident declares to
// candidates under name, when it is a plain pointer to a struct, held in no
// variable reference or alias.
func (o *LoweringOwner) addPointerTargetCandidate(ctx lowerFileContext, candidates map[types.Object]string, ident *ast.Ident, name string) bool {
	// The variable is a plain pointer to a struct.
	obj := ctx.semPkg.source.TypesInfo.Defs[ident]
	if obj == nil || ident.Name == "_" || ctx.model.objectNeedsVarRef(obj) || !isPointerToStructType(obj.Type()) {
		return false
	}

	// A variable read through an alias is left alone.
	if ctx.identAliases != nil && ctx.identAliases[obj] != "" {
		return false
	}
	candidates[obj] = name
	return true
}

// pointerTargetDeclCandidates adds the pointer to struct locals that the
// statements of the statement lists in body declare to candidates, and
// returns their identifiers by declaring statement. A function with goto
// statements has none, since its statements may be lowered out of order.
func (o *LoweringOwner) pointerTargetDeclCandidates(ctx lowerFileContext, body *ast.BlockStmt, candidates map[types.Object]string) map[ast.Stmt][]*ast.Ident {
	// A function with goto statements declares no candidates.
	if blockHasGoto(body) {
		return nil
	}

	// add records the candidates that one statement declares.
	declared := make(map[ast.Stmt][]*ast.Ident)
	add := func(stmt ast.Stmt, idents []*ast.Ident) {
		for _, ident := range idents {
			if o.addPointerTargetCandidate(ctx, candidates, ident, safeIdentifier(ident.Name)) {
				declared[stmt] = append(declared[stmt], ident)
			}
		}
	}

	// The candidates are declared by short variable declarations and
	// initialized var declarations in statement lists.
	ast.Inspect(body, func(node ast.Node) bool {
		for _, stmt := range stmtListOf(node) {
			add(stmt, declaredIdents(stmt))
		}
		return true
	})
	return declared
}

// stmtListOf returns the statement list of a block, case or select clause.
func stmtListOf(node ast.Node) []ast.Stmt {
	// Other nodes have no statement list.
	switch typed := node.(type) {
	case *ast.BlockStmt:
		return typed.List
	case *ast.CaseClause:
		return typed.Body
	case *ast.CommClause:
		return typed.Body
	}
	return nil
}

// declaredIdents returns the identifiers that a short variable declaration,
// or a var declaration with values, declares.
func declaredIdents(stmt ast.Stmt) []*ast.Ident {
	// A short variable declaration declares its left side.
	if assign, ok := stmt.(*ast.AssignStmt); ok && assign.Tok == token.DEFINE {
		var idents []*ast.Ident
		for _, lhs := range assign.Lhs {
			if ident, ok := lhs.(*ast.Ident); ok {
				idents = append(idents, ident)
			}
		}
		return idents
	}

	// A var declaration declares the names of its specs with values.
	declStmt, ok := stmt.(*ast.DeclStmt)
	if !ok {
		return nil
	}
	gen, ok := declStmt.Decl.(*ast.GenDecl)
	if !ok || gen.Tok != token.VAR {
		return nil
	}
	var idents []*ast.Ident
	for _, spec := range gen.Specs {
		if valueSpec, ok := spec.(*ast.ValueSpec); ok && len(valueSpec.Values) != 0 {
			idents = append(idents, valueSpec.Names...)
		}
	}
	return idents
}

// blockHasGoto reports whether body has a goto statement.
func blockHasGoto(body *ast.BlockStmt) bool {
	// The search stops at the first goto.
	found := false
	ast.Inspect(body, func(node ast.Node) bool {
		if branch, ok := node.(*ast.BranchStmt); ok && branch.Tok == token.GOTO {
			found = true
		}
		return !found
	})
	return found
}

// pointerTargetUses counts the field dereferences of each candidate in body,
// and drops the candidates that body assigns or takes the address of.
func pointerTargetUses(ctx lowerFileContext, body *ast.BlockStmt, candidates map[types.Object]string) map[types.Object]int {
	// drop drops the candidate that expr uses, if any; a declaration of the
	// candidate itself does not drop it.
	info := ctx.semPkg.source.TypesInfo
	uses := make(map[types.Object]int)
	drop := func(expr ast.Expr) {
		if ident, ok := ast.Unparen(expr).(*ast.Ident); ok && info.Defs[ident] == nil {
			delete(candidates, info.ObjectOf(ident))
		}
	}

	// countUpdate counts a field that an assignment operator or an increment
	// or decrement updates once more, since it is read and written.
	countUpdate := func(expr ast.Expr) {
		selector, ok := ast.Unparen(expr).(*ast.SelectorExpr)
		if !ok {
			return
		}
		if ident, ok := ast.Unparen(selector.X).(*ast.Ident); ok {
			if selection := info.Selections[selector]; selection != nil && selection.Kind() == types.FieldVal {
				uses[info.Uses[ident]]++
			}
		}
	}

	// Assignments, increments, range variables and address operations drop
	// candidates, and field selections count dereferences.
	ast.Inspect(body, func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.AssignStmt:
			for _, lhs := range typed.Lhs {
				drop(lhs)
				if typed.Tok != token.ASSIGN && typed.Tok != token.DEFINE {
					countUpdate(lhs)
				}
			}
		case *ast.IncDecStmt:
			drop(typed.X)
			countUpdate(typed.X)
		case *ast.RangeStmt:
			for _, expr := range []ast.Expr{typed.Key, typed.Value} {
				if expr != nil {
					drop(expr)
				}
			}
		case *ast.UnaryExpr:
			if typed.Op == token.AND {
				drop(typed.X)
			}
		case *ast.SelectorExpr:
			if ident, ok := ast.Unparen(typed.X).(*ast.Ident); ok {
				if selection := info.Selections[typed]; selection != nil && selection.Kind() == types.FieldVal {
					uses[info.Uses[ident]]++
				}
			}
		}
		return true
	})
	return uses
}

// pointerTargetLocal returns the declaration, without its keyword, of the
// local that holds the struct that the pointer local name of obj points to.
// It reads the struct inline, so that each site sees the few kinds of
// pointers it is passed (a struct or a variable reference), which is much
// faster than the generic $.pointerTarget, and calls $.pointerTarget for nil
// and boxed pointers.
func (o *LoweringOwner) pointerTargetLocal(ctx lowerFileContext, obj types.Object, name string) string {
	// The pointer is checked for nil, a variable reference, a plain struct,
	// and anything else, which $.pointerTarget handles.
	elem := o.tsTypeFor(ctx, obj.Type().Underlying().(*types.Pointer).Elem())
	slow := o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerTarget) + "<" + elem + ">(" + name + ")"
	pointer := "(" + name + " as any)"
	return name + "$: " + elem + " = " + name + " == null ? " + slow +
		" : " + pointer + ".__isVarRef === true ? " + pointer + ".value" +
		" : " + pointer + ".__goValue === undefined ? " + pointer + " : " + slow
}

// appendPointerTargetDecls appends to out the locals that hold the structs
// that the pointer locals stmt declares point to (see pointerTargetLocals).
// A local whose name is not its plain identifier here is dropped from the
// targets, so that its uses dereference it.
func (o *LoweringOwner) appendPointerTargetDecls(ctx lowerFileContext, stmt ast.Stmt, out []loweredStmt) []loweredStmt {
	// Each declared target gets its local, unless it has another name here.
	for _, ident := range ctx.pointerTargetDecls[stmt] {
		obj := ctx.semPkg.source.TypesInfo.Defs[ident]
		name := safeIdentifier(ident.Name)
		if ctx.identAliases[obj] != "" || o.lowerIdent(ctx, ident, false) != name {
			delete(ctx.pointerTargets, obj)
			continue
		}
		out = append(out, loweredStmt{text: declarationKeyword(ctx) + o.pointerTargetLocal(ctx, obj, name)})
	}
	return out
}

func fieldsOf(list *ast.FieldList) []*ast.Field {
	if list == nil {
		return nil
	}
	return list.List
}

func (o *LoweringOwner) lowerUnsafeStringPointerValue(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return "", nil, false
	}
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil || !isStringType(targetPointer.Elem()) {
		return "", nil, false
	}
	unsafeCall, ok := unwrapParenExpr(call.Args[0]).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 {
		return "", nil, false
	}
	unsafeTargetType := typeFromExpr(ctx, unsafeCall.Fun)
	if unsafeTargetType == nil || !isUnsafePointerType(unsafeTargetType) {
		return "", nil, false
	}
	address, ok := unwrapParenExpr(unsafeCall.Args[0]).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND || !isByteSliceType(ctx.semPkg.source.TypesInfo.TypeOf(address.X)) {
		return "", nil, false
	}
	value, diagnostics := o.lowerExpr(ctx, address.X)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperBytesToString) + "(" + value + ")", diagnostics, true
}

func (o *LoweringOwner) lowerUnsafeStringByteSlicePointerValue(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return "", nil, false
	}
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil || !isByteSliceType(targetPointer.Elem()) {
		return "", nil, false
	}
	unsafeCall, ok := unwrapParenExpr(call.Args[0]).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 {
		return "", nil, false
	}
	unsafeTargetType := typeFromExpr(ctx, unsafeCall.Fun)
	if unsafeTargetType == nil || !isUnsafePointerType(unsafeTargetType) {
		return "", nil, false
	}
	address, ok := unwrapParenExpr(unsafeCall.Args[0]).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND {
		return "", nil, false
	}
	source, ok := localStringSliceHeaderSource(ctx, address.X)
	if !ok {
		return "", nil, false
	}
	value, diagnostics := o.lowerExpr(ctx, source)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToBytes) + "(" + value + ")", diagnostics, true
}

func (o *LoweringOwner) lowerReflectHeaderPointerConversion(
	ctx lowerFileContext,
	targetType types.Type,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil {
		return "", nil, false
	}
	header, _ := types.Unalias(targetPointer.Elem()).(*types.Named)
	if header == nil || header.Obj() == nil || header.Obj().Pkg() == nil || header.Obj().Pkg().Path() != "reflect" {
		return "", nil, false
	}
	unsafeCall, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, unsafeCall.Fun)) {
		return "", nil, false
	}
	address, ok := unwrapParenExpr(unsafeCall.Args[0]).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND {
		return "", nil, false
	}
	switch header.Obj().Name() {
	case "StringHeader":
		if !isStringType(ctx.semPkg.source.TypesInfo.TypeOf(address.X)) {
			return "", nil, false
		}
		value, diagnostics := o.lowerAddressedValueRef(ctx, address.X)
		helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperStringHeaderRef) + "(" + value + ")"
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerCast) + "<" + o.tsTypeFor(ctx, targetType) + ">(" + helper + ")", diagnostics, true
	case "SliceHeader":
		if !isByteSliceType(ctx.semPkg.source.TypesInfo.TypeOf(address.X)) {
			return "", nil, false
		}
		value, diagnostics := o.lowerAddressedValueRef(ctx, address.X)
		helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperSliceHeaderRef) + "(" + value + ")"
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerCast) + "<" + o.tsTypeFor(ctx, targetType) + ">(" + helper + ")", diagnostics, true
	default:
		return "", nil, false
	}
}

func (o *LoweringOwner) lowerUnsafeArrayPointerConversion(
	ctx lowerFileContext,
	targetType types.Type,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	// Ordinary conversions between identical array layouts preserve their ref.
	if !isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(expr)) {
		return "", nil, false
	}

	// Match the target array and the addressable source element.
	if targetType == nil {
		return "", nil, false
	}
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil {
		return "", nil, false
	}
	array, _ := types.Unalias(targetPointer.Elem()).Underlying().(*types.Array)
	if array == nil {
		return "", nil, false
	}
	ref, sourceType, diagnostics, ok := o.lowerUnsafeArrayPointerSourceRef(ctx, expr)
	if !ok {
		return "", nil, false
	}

	// Elements of the array's own type have a window on them, and those of any
	// numeric type have bytes. Other conversions view their storage.
	from, _ := fixedSizeNumericKind(sourceType)
	to, _ := fixedSizeNumericKind(array.Elem())
	if !types.Identical(sourceType, array.Elem()) && (from == "" || from != to && to != "uint8") {
		return "", nil, false
	}

	// Preserve the source element widths when constructing its array view.
	sourceElementSize := goScriptElementByteSize(ctx, sourceType)
	targetElementSize := goScriptElementByteSize(ctx, array.Elem())
	sourceTypeArg := o.tsTypeFor(ctx, array.Elem())
	if sourceType != nil {
		sourceTypeArg = o.tsTypeFor(ctx, sourceType)
	}
	helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayPointerFromIndexRef) +
		"<" + sourceTypeArg + ">(" + ref + ", " +
		strconv.FormatInt(array.Len(), 10) + ", " +
		strconv.FormatInt(sourceElementSize, 10) + ", " +
		strconv.FormatInt(targetElementSize, 10) + addressKindArg(sourceType) + ")"
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerCast) + "<" + o.tsTypeFor(ctx, targetType) + ">(" + helper + ")", diagnostics, true
}

func (o *LoweringOwner) lowerUnsafeArrayPointerSourceRef(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, types.Type, []Diagnostic, bool) {
	if unsafeCall, ok := unwrapParenExpr(expr).(*ast.CallExpr); ok && len(unsafeCall.Args) == 1 {
		if isUnsafePointerType(typeFromExpr(ctx, unsafeCall.Fun)) {
			return o.lowerUnsafeArrayPointerAddressSourceRef(ctx, unsafeCall.Args[0])
		}
		if arg, ok := unsafePointerIdentityCallArg(ctx, unsafeCall); ok {
			return o.lowerUnsafeArrayPointerSourceRef(ctx, arg)
		}
	}
	return o.lowerUnsafeArrayPointerAddressSourceRef(ctx, expr)
}

func (o *LoweringOwner) lowerUnsafeArrayPointerAddressSourceRef(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, types.Type, []Diagnostic, bool) {
	if source, ok := stringHeaderDataSource(ctx, expr); ok {
		value, diagnostics := o.lowerExpr(ctx, source)
		bytes := o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToBytes) + "(" + value + ")"
		ref := o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexRef) + "(" + bytes + ", 0)"
		return ref, types.Typ[types.Uint8], diagnostics, true
	}

	address, ok := unwrapParenExpr(expr).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND {
		return "", nil, nil, false
	}
	index, ok := unwrapParenExpr(address.X).(*ast.IndexExpr)
	if !ok {
		return "", nil, nil, false
	}
	ref, diagnostics := o.lowerAddressExpr(ctx, index)
	return ref, indexElementType(ctx.semPkg.source.TypesInfo.TypeOf(index.X)), diagnostics, true
}

func unsafePointerIdentityCallArg(ctx lowerFileContext, call *ast.CallExpr) (ast.Expr, bool) {
	if call == nil || len(call.Args) != 1 ||
		!isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(call)) ||
		!isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])) {
		return nil, false
	}
	fn := calledFunction(ctx.semPkg.source, call.Fun)
	decl := functionDeclForObject(ctx.semPkg, fn)
	if decl == nil || decl.Type == nil || decl.Type.Params == nil ||
		len(decl.Type.Params.List) != 1 || len(decl.Type.Params.List[0].Names) != 1 ||
		decl.Body == nil {
		return nil, false
	}
	param := objectForIdent(ctx, decl.Type.Params.List[0].Names[0])
	if param == nil {
		return nil, false
	}
	aliases := make(map[types.Object]bool)
	for _, stmt := range decl.Body.List {
		switch typed := stmt.(type) {
		case *ast.AssignStmt:
			if !recordUnsafePointerUintptrAlias(ctx, typed, param, aliases) {
				return nil, false
			}
		case *ast.ReturnStmt:
			if len(typed.Results) == 1 && unsafePointerIdentityReturnExpr(ctx, typed.Results[0], param, aliases) {
				return call.Args[0], true
			}
			return nil, false
		default:
			return nil, false
		}
	}
	return nil, false
}

func recordUnsafePointerUintptrAlias(ctx lowerFileContext, stmt *ast.AssignStmt, param types.Object, aliases map[types.Object]bool) bool {
	if stmt == nil || len(stmt.Lhs) != 1 || len(stmt.Rhs) != 1 {
		return false
	}
	ident, ok := unwrapParenExpr(stmt.Lhs[0]).(*ast.Ident)
	if !ok || ident.Name == "_" {
		return false
	}
	if !unsafePointerUintptrIdentityExpr(ctx, stmt.Rhs[0], param, aliases) {
		return false
	}
	obj := objectForIdent(ctx, ident)
	if obj == nil {
		return false
	}
	aliases[obj] = true
	return true
}

func unsafePointerIdentityReturnExpr(ctx lowerFileContext, expr ast.Expr, param types.Object, aliases map[types.Object]bool) bool {
	expr = unwrapParenExpr(expr)
	if ident, ok := expr.(*ast.Ident); ok {
		return objectForIdent(ctx, ident) == param
	}
	call, ok := expr.(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return false
	}
	return unsafePointerUintptrIdentityExpr(ctx, call.Args[0], param, aliases)
}

func unsafePointerUintptrIdentityExpr(ctx lowerFileContext, expr ast.Expr, param types.Object, aliases map[types.Object]bool) bool {
	expr = unwrapParenExpr(expr)
	if binary, ok := expr.(*ast.BinaryExpr); ok && binary.Op == token.XOR {
		switch {
		case isZeroIntegerExpr(ctx, binary.Y):
			return unsafePointerUintptrIdentityExpr(ctx, binary.X, param, aliases)
		case isZeroIntegerExpr(ctx, binary.X):
			return unsafePointerUintptrIdentityExpr(ctx, binary.Y, param, aliases)
		}
		return false
	}
	if ident, ok := expr.(*ast.Ident); ok {
		obj := objectForIdent(ctx, ident)
		return obj == param || aliases[obj]
	}
	call, ok := expr.(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUintptrType(typeFromExpr(ctx, call.Fun)) {
		return false
	}
	ident, ok := unwrapParenExpr(call.Args[0]).(*ast.Ident)
	return ok && objectForIdent(ctx, ident) == param
}

func stringHeaderDataSource(ctx lowerFileContext, expr ast.Expr) (ast.Expr, bool) {
	selector, ok := unwrapParenExpr(expr).(*ast.SelectorExpr)
	if !ok || selector.Sel.Name != "Data" {
		return nil, false
	}
	call, ok := unwrapParenExpr(selector.X).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return nil, false
	}
	targetPointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if targetPointer == nil {
		return nil, false
	}
	header, _ := types.Unalias(targetPointer.Elem()).(*types.Named)
	if header == nil || header.Obj() == nil || header.Obj().Pkg() == nil ||
		header.Obj().Pkg().Path() != "reflect" || header.Obj().Name() != "StringHeader" {
		return nil, false
	}
	unsafeCall, ok := unwrapParenExpr(call.Args[0]).(*ast.CallExpr)
	if !ok || len(unsafeCall.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, unsafeCall.Fun)) {
		return nil, false
	}
	address, ok := unwrapParenExpr(unsafeCall.Args[0]).(*ast.UnaryExpr)
	if !ok || address.Op != token.AND || !isStringType(ctx.semPkg.source.TypesInfo.TypeOf(address.X)) {
		return nil, false
	}
	return address.X, true
}

func (o *LoweringOwner) lowerAddressedValueRef(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if ident, ok := unwrapParenExpr(expr).(*ast.Ident); ok {
		if obj := objectForIdent(ctx, ident); obj != nil && ctx.model.objectNeedsVarRef(obj) {
			return o.lowerIdent(ctx, ident, true), nil
		}
	}
	value, diagnostics := o.lowerExpr(ctx, expr)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")", diagnostics
}

func localStringSliceHeaderSource(ctx lowerFileContext, expr ast.Expr) (ast.Expr, bool) {
	lit, ok := unwrapParenExpr(expr).(*ast.CompositeLit)
	if !ok {
		return nil, false
	}
	structType, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(lit)).Underlying().(*types.Struct)
	if !ok || structType.NumFields() != 2 {
		return nil, false
	}
	if !isStringType(structType.Field(0).Type()) || !isIntegerType(structType.Field(1).Type()) {
		return nil, false
	}
	var source ast.Expr
	var capacity ast.Expr
	for idx, elt := range lit.Elts {
		fieldIndex := idx
		valueExpr := elt
		if keyed, ok := elt.(*ast.KeyValueExpr); ok {
			valueExpr = keyed.Value
			ident, ok := keyed.Key.(*ast.Ident)
			if !ok {
				return nil, false
			}
			fieldIndex = -1
			for index := range structType.NumFields() {
				if structType.Field(index).Name() == ident.Name {
					fieldIndex = index
					break
				}
			}
			if fieldIndex < 0 {
				return nil, false
			}
		}
		switch fieldIndex {
		case 0:
			source = valueExpr
		case 1:
			capacity = valueExpr
		}
	}
	if source == nil || capacity == nil {
		return nil, false
	}
	if !isStringType(ctx.semPkg.source.TypesInfo.TypeOf(source)) ||
		!isIntegerType(ctx.semPkg.source.TypesInfo.TypeOf(capacity)) {
		return nil, false
	}
	if !isLenCallOfExpr(ctx, capacity, source) {
		return nil, false
	}
	return source, true
}

func isLenCallOfExpr(ctx lowerFileContext, expr ast.Expr, target ast.Expr) bool {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return false
	}
	ident, ok := unwrapParenExpr(call.Fun).(*ast.Ident)
	if !ok || ident.Name != "len" {
		return false
	}
	if objectForIdent(ctx, ident) != types.Universe.Lookup("len") {
		return false
	}
	return sameLoweredSourceExpr(ctx, call.Args[0], target)
}

func sameLoweredSourceExpr(ctx lowerFileContext, left ast.Expr, right ast.Expr) bool {
	left = unwrapParenExpr(left)
	right = unwrapParenExpr(right)
	if leftIdent, ok := left.(*ast.Ident); ok {
		rightIdent, ok := right.(*ast.Ident)
		return ok && objectForIdent(ctx, leftIdent) == objectForIdent(ctx, rightIdent)
	}
	return false
}

// lowerPointerStorageExpr lowers the storage that *expr assigns to.
func (o *LoweringOwner) lowerPointerStorageExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	// Unsafe pointers resolve to the storage they address.
	if ref, diagnostics, ok := o.lowerUnsafeArrayPointerRefExpr(ctx, expr); ok {
		return ref + "!.value", diagnostics
	}
	if value, diagnostics, ok := o.lowerUnsafePointerValueExpr(ctx, expr); ok {
		return value, diagnostics
	}
	if ref, diagnostics, ok := o.lowerUnsafePointerStorageExpr(ctx, expr); ok {
		return ref, diagnostics
	}

	// A pointer to a type parameter may be a struct instance rather than a
	// VarRef, so stores go through the runtime's pointer storage.
	base, diagnostics := o.lowerExpr(ctx, expr)
	if typeParamPointerInScope(ctx, ctx.semPkg.source.TypesInfo.TypeOf(expr)) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericPointerRef) + "(" + base + ").value", diagnostics
	}
	return parenthesizeAwaitedExpr(base) + "!.value", diagnostics
}

// typeParamPointerInScope reports whether typ is a pointer to a type
// parameter in scope.
func typeParamPointerInScope(ctx lowerFileContext, typ types.Type) bool {
	ptr, ok := types.Unalias(typ).(*types.Pointer)
	if !ok {
		return false
	}
	typeParam, ok := types.Unalias(ptr.Elem()).(*types.TypeParam)
	return ok && typeParamInScope(ctx, typeParam)
}

func (o *LoweringOwner) lowerUnsafeArrayPointerRefExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return "", nil, false
	}
	return o.lowerUnsafeArrayPointerConversion(ctx, targetType, call.Args[0])
}

// lowerUnsafePointerValueExpr lowers the value that expr, the conversion of an
// unsafe.Pointer to a pointer type, points to, as an expression that can also
// be assigned to.
func (o *LoweringOwner) lowerUnsafePointerValueExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return "", nil, false
	}
	pointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if pointer == nil || !isUnsafePointerType(ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])) {
		return "", nil, false
	}
	if ref, diagnostics, ok := o.lowerUnsafeNumericRefExpr(ctx, pointer.Elem(), call.Args[0]); ok {
		return ref + ".value", diagnostics, true
	}
	value, diagnostics := o.lowerUnsafePointerOperand(ctx, call.Args[0])

	// A fixed-size numeric value at an address or where an unsafe.Pointer or a
	// pointer to a number points is read from and written to all of its bytes.
	name, size := fixedSizeNumericKind(pointer.Elem())
	_, from := unsafeNumericPointerSource(ctx, call.Args[0])
	if size != 0 && (from != "" || convertedPointerElem(ctx, call.Args[0]) == nil) {
		value += ", " + strconv.Quote(name)
		if from != "" && from != name {
			value += ", " + strconv.Quote(from)
		}
	} else if view, ok := o.lowerUnsafeByteView(ctx, targetType, call.Args[0], value); ok {
		// Any other value is where the pointer leads. A pointer to a struct
		// may be the struct itself.
		if typeParamPointerInScope(ctx, targetType) {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericPointerRef) + "(" + view + ").value", diagnostics, true
		}
		if _, ok := types.Unalias(pointer.Elem()).Underlying().(*types.Struct); ok {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
				"<" + o.tsTypeFor(ctx, pointer.Elem()) + ">(" + view + ")", diagnostics, true
		}
		return view + "!.value", diagnostics, true
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafePointerRef) +
		"<" + o.tsTypeFor(ctx, pointer.Elem()) + ">(" + value + ").value", diagnostics, true
}

// lowerUnsafeNumericRefExpr lowers the unsafe.Pointer(&x) argument of a
// conversion to a pointer to targetType, where x and targetType are fixed-size
// numeric types of the same size, such as (*uint32)(unsafe.Pointer(&f)) for a
// float32 f, to a reference that reinterprets the bits of x as targetType.
// This is the common idiom for float bit conversions without the math package.
func (o *LoweringOwner) lowerUnsafeNumericRefExpr(
	ctx lowerFileContext,
	targetType types.Type,
	arg ast.Expr,
) (string, []Diagnostic, bool) {
	// Match the unsafe.Pointer(&x) argument.
	call, ok := unwrapParenExpr(arg).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return "", nil, false
	}
	addr, ok := unwrapParenExpr(call.Args[0]).(*ast.UnaryExpr)
	if !ok || addr.Op != token.AND {
		return "", nil, false
	}

	// Reinterpret only between fixed-size numeric kinds of the same size.
	fromKind, fromSize := fixedSizeNumericKind(ctx.semPkg.source.TypesInfo.TypeOf(addr.X))
	toKind, toSize := fixedSizeNumericKind(targetType)
	if fromSize == 0 || fromSize != toSize {
		return "", nil, false
	}

	// Wrap the reference to x in one that converts its bits.
	ref, diagnostics := o.lowerExpr(ctx, addr)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsafeNumericRef) +
		"<" + o.tsTypeFor(ctx, targetType) + ">(" + ref + ", " +
		strconv.Quote(fromKind) + ", " + strconv.Quote(toKind) + ")", diagnostics, true
}

// unsafeNumericPointerSource returns the pointer p that expr converts, as in
// unsafe.Pointer(p), and the kind of the fixed-size numeric type it points to,
// or an empty kind for any other expression.
func unsafeNumericPointerSource(ctx lowerFileContext, expr ast.Expr) (ast.Expr, string) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 || !isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
		return nil, ""
	}
	pointer, _ := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(call.Args[0])).Underlying().(*types.Pointer)
	if pointer == nil {
		return nil, ""
	}
	kind, _ := fixedSizeNumericKind(pointer.Elem())
	return call.Args[0], kind
}

// lowerNumericPointerByteAddress lowers expr, the operand unsafe.Pointer(p) of
// a uintptr conversion, to the synthetic byte address of the fixed-size
// numeric value that p points to, for any pointer p, such as one a call
// returns, so that arithmetic on it reaches the elements around the value.
func (o *LoweringOwner) lowerNumericPointerByteAddress(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic, bool) {
	pointer, kind := unsafeNumericPointerSource(ctx, expr)
	if kind == "" {
		return "", nil, false
	}
	value, diagnostics := o.lowerExpr(ctx, pointer)
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerByteAddress) + "(" + value + ", " + strconv.Quote(kind) + ")", diagnostics, true
}

// fixedSizeNumericKind returns the Go name and byte size of the basic kind of
// a fixed-size integer or float type, or a size of 0 for any other type. The
// aliases byte and rune have the names uint8 and int32.
func fixedSizeNumericKind(typ types.Type) (string, int) {
	if typ == nil {
		return "", 0
	}
	basic, ok := types.Unalias(typ).Underlying().(*types.Basic)
	if !ok {
		return "", 0
	}
	basic = types.Typ[basic.Kind()]
	switch basic.Kind() {
	case types.Int8, types.Uint8:
		return basic.Name(), 1
	case types.Int16, types.Uint16:
		return basic.Name(), 2
	case types.Int32, types.Uint32, types.Float32:
		return basic.Name(), 4
	case types.Int64, types.Uint64, types.Float64:
		return basic.Name(), 8
	default:
		return "", 0
	}
}

func (o *LoweringOwner) lowerUnsafePointerStorageExpr(
	ctx lowerFileContext,
	expr ast.Expr,
) (string, []Diagnostic, bool) {
	call, ok := unwrapParenExpr(expr).(*ast.CallExpr)
	if !ok || len(call.Args) != 1 {
		return "", nil, false
	}

	// A call of a function, unlike a conversion, has no target type.
	targetType := typeFromExpr(ctx, call.Fun)
	if targetType == nil {
		return "", nil, false
	}
	pointer, _ := types.Unalias(targetType).Underlying().(*types.Pointer)
	if pointer == nil || !exprContainsUnsafePointerConversion(ctx, call.Args[0]) {
		return "", nil, false
	}
	_, diagnostics := o.lowerExpr(ctx, call.Args[0])
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperUnsupportedPointerRef) +
		"<" + o.tsTypeFor(ctx, pointer.Elem()) + ">(undefined).value", diagnostics, true
}

func exprContainsUnsafePointerConversion(ctx lowerFileContext, expr ast.Expr) bool {
	found := false
	ast.Inspect(expr, func(node ast.Node) bool {
		if found {
			return false
		}
		call, ok := node.(*ast.CallExpr)
		if !ok {
			return true
		}
		if isUnsafePointerType(typeFromExpr(ctx, call.Fun)) {
			found = true
			return false
		}
		return true
	})
	return found
}

func (o *LoweringOwner) lowerIndexExpr(ctx lowerFileContext, expr *ast.IndexExpr) (string, []Diagnostic) {
	if signature := genericFunctionSignature(ctx, expr.X); signature != nil {
		return o.lowerGenericFunctionValue(ctx, expr.X, []ast.Expr{expr.Index}, signature)
	}
	if element, ok := rangeWindowElement(ctx, expr); ok {
		elemType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
		return "(" + element + " as " + o.tsTypeFor(ctx, elemType) + ")", nil
	}
	if element, diagnostics, ok := o.loopWindowElement(ctx, expr); ok {
		elemType := ctx.semPkg.source.TypesInfo.TypeOf(expr)
		return "(" + element + " as " + o.tsTypeFor(ctx, elemType) + ")", diagnostics
	}
	target, targetDiagnostics := o.lowerExpr(ctx, expr.X)
	index, indexDiagnostics := o.lowerExpr(ctx, expr.Index)
	diagnostics := append(targetDiagnostics, indexDiagnostics...)
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)

	// The element type of an uninferred generic result is unknown.
	if genericCallResultUninferred(ctx, expr.X) {
		target = "(" + target + " as " + o.tsTypeFor(ctx, targetType) + ")"
	}
	switch {
	case isStringType(targetType):
		// A constant string lookup needs one byte, not a fresh UTF-8 buffer.
		// Encode each Go byte as a JS code unit, including invalid UTF-8 bytes.
		value := ctx.semPkg.source.TypesInfo.Types[unwrapParenExpr(expr.X)].Value
		if value != nil && value.Kind() == constant.String {
			encoded := hex.EncodeToString([]byte(constant.StringVal(value)))
			var literal strings.Builder
			literal.WriteByte('"')
			for i := 0; i < len(encoded); i += 2 {
				literal.WriteString(`\x`)
				literal.WriteString(encoded[i : i+2])
			}
			literal.WriteByte('"')
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexByteString) + "(" + literal.String() + ", " + o.lowerNumberIndexValue(ctx, expr.Index, index) + ")", diagnostics
		}

		return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexString) + "(" + target + ", " + o.lowerNumberIndexValue(ctx, expr.Index, index) + ")", diagnostics
	case isMapType(targetType):
		return o.lowerMapGetValue(ctx, expr, target, index), diagnostics
	}

	// A type parameter that can be a string reads a byte of the string or
	// the byte slice that it holds.
	if typeParamHasString(targetType) {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperIndexStringOrBytes) + "(" + target + ", " + o.lowerNumberIndexValue(ctx, expr.Index, index) + ")", diagnostics
	}

	// Array elements are read directly; slices and the rest need arrayIndex,
	// or a version of it for the representations of a kind of slice.
	if array, ok := types.Unalias(targetType).Underlying().(*types.Array); ok {
		return o.lowerArrayElement(ctx, expr, target, index, array), diagnostics
	}
	helper := sliceIndexHelper(targetType)
	return o.runtimeOwner.QualifiedHelper(helper) + "(" + o.lowerIndexTarget(ctx, target, targetType) + ", " + o.lowerNumberIndexValue(ctx, expr.Index, index) + ")", diagnostics
}

// sliceIndexHelper returns the runtime helper that reads an element of a
// value of the given type at an index. A slice of a concrete type is a typed
// array if its element type is held in one (see typedSliceArray), and is
// otherwise a plain array or a window object, so typedSliceIndex or
// plainSliceIndex test that representation first, which is much faster than
// the general arrayIndex when the call is not inlined. Each of them is
// arrayIndex for the other representations, so the choice only affects the
// speed. A slice whose element type has a type parameter, and every other
// type, uses arrayIndex.
func sliceIndexHelper(typ types.Type) RuntimeHelper {
	slice, ok := types.Unalias(typ).Underlying().(*types.Slice)
	if !ok || typeContainsTypeParam(slice.Elem()) {
		return RuntimeHelperArrayIndex
	}
	if array, _ := typedSliceArray(slice.Elem()); array != "" {
		return RuntimeHelperTypedSliceIndex
	}
	return RuntimeHelperPlainSliceIndex
}

// lowerArrayElement lowers reading the element of an array value at an index.
// Every representation of an array (a JS array, a typed array or an array
// view) indexes directly, and the length of the array is static, so the read
// needs no dispatch on the representation, unlike that of a slice element.
func (o *LoweringOwner) lowerArrayElement(ctx lowerFileContext, expr *ast.IndexExpr, target, index string, array *types.Array) string {
	// The target is parenthesized unless it is a name or a field of one.
	if !isPlainPropertyPath(target) {
		target = "(" + target + ")"
	}
	return target + "[" + o.lowerArrayElementIndex(ctx, expr.Index, index, array.Len()) + "]"
}

// lowerArrayElementIndex lowers the index of an element of an array of the
// given length, which panics when it is out of range.
func (o *LoweringOwner) lowerArrayElementIndex(ctx lowerFileContext, expr ast.Expr, index string, length int64) string {
	value := o.lowerNumberIndexValue(ctx, expr, index)
	if indexAlwaysBelow(ctx.semPkg.source.TypesInfo, expr, length) {
		return value
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperCheckArrayIndex) + "(" + value + ", " + strconv.FormatInt(length, 10) + ")"
}

// indexAlwaysBelow reports whether the index expr of an array of the given
// length is in range by its form: a constant, which the type checker checks,
// a type with no larger value, or a mask or remainder by a constant.
func indexAlwaysBelow(info *types.Info, expr ast.Expr, length int64) bool {
	expr = ast.Unparen(expr)
	if info.Types[expr].Value != nil {
		return true
	}

	// An array of 256 elements has one for every uint8.
	bits, unsigned := unsignedIntegerBits(info.TypeOf(expr))
	if unsigned && bits <= 16 && int64(1)<<bits <= length {
		return true
	}

	// x & c is at most c for c >= 0, and x % c is below c for unsigned x.
	binary, ok := expr.(*ast.BinaryExpr)
	if !ok {
		return false
	}
	operandBelow := func(operand ast.Expr, limit int64) bool {
		value := info.Types[ast.Unparen(operand)].Value
		if value == nil {
			return false
		}
		n, exact := constant.Int64Val(constant.ToInt(value))
		return exact && n >= 0 && n < limit
	}
	switch binary.Op {
	case token.AND:
		return operandBelow(binary.X, length) || operandBelow(binary.Y, length)
	case token.REM:
		return unsigned && operandBelow(binary.Y, length+1)
	}
	return false
}

// isPlainPropertyPath returns whether the TypeScript expression is a name or
// a chain of property accesses of one, which can be indexed as it is.
func isPlainPropertyPath(expr string) bool {
	// Every character must be part of a name, or a dot or digit after the first.
	for i, r := range expr {
		ok := r == '_' || r == '$' || unicode.IsLetter(r) || (i > 0 && (r == '.' || unicode.IsDigit(r)))
		if !ok {
			return false
		}
	}
	return expr != "" && !strings.HasSuffix(expr, ".")
}

// lowerNumberIndexValue coerces an index or size expression to a JS number when
// its Go type is bigint-backed (int64/uint64/uint/uintptr). Array indices, slice
// bounds, string/byte offsets, and make/len sizes must be number, not bigint.
// A value of an integer type parameter reads the type argument at run time for
// the number, because the type argument may be an int64 or uint64 bigint.
func (o *LoweringOwner) lowerNumberIndexValue(ctx lowerFileContext, expr ast.Expr, value string) string {
	if expr == nil {
		return value
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(expr)
	if isBigIntBackedType(typ) {
		return wideToNumber(o.runtimeOwner, typ, value)
	}
	if name, ok := genericNumericTypeParamName(ctx, typ); ok {
		return o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericIndexNumber) +
			"(__typeArgs, " + strconv.Quote(name) + ", " + value + ")"
	}
	return value
}

// instanceSignature returns the signature of the instance of a generic
// function that callee names, with the type arguments in place of the type
// parameters, or signature, that of the function, if there is no instance.
func instanceSignature(ctx lowerFileContext, callee ast.Expr, signature *types.Signature) *types.Signature {
	// The type checker records the instance at the function's name.
	var ident *ast.Ident
	switch typed := ast.Unparen(callee).(type) {
	case *ast.Ident:
		ident = typed
	case *ast.SelectorExpr:
		ident = typed.Sel
	}

	// A name that is not generic has none.
	instance, ok := ctx.semPkg.source.TypesInfo.Instances[ident].Type.(*types.Signature)
	if !ok {
		return signature
	}
	return instance
}

func (o *LoweringOwner) lowerGenericFunctionValue(
	ctx lowerFileContext,
	callee ast.Expr,
	typeArgExprs []ast.Expr,
	signature *types.Signature,
) (string, []Diagnostic) {
	// An override function that takes no type arguments, such as those of
	// the slices override, is its own value, as calls of it pass none.
	calleeExpr, diagnostics := o.lowerExpr(ctx, callee)
	if !o.calleeTakesTypeArgs(ctx, callee) {
		return calleeExpr, diagnostics
	}

	// Otherwise the value calls the function with the type arguments.
	typeArgs := o.genericTypeArgsExpr(ctx, callee, typeArgExprs)
	signatureCtx := ctx.withFunctionTypeDepth(ctx.functionTypeDepth + 1)
	params := o.tsSignatureParamsFor(signatureCtx, signature, false)
	args := []string{typeArgs}
	if signature.Params() != nil {
		for idx := range signature.Params().Len() {
			args = append(args, safeParamName(signature.Params().At(idx), idx))
		}
	}
	call := o.lowerCallableExpr(ctx, callee, calleeExpr) + "(" + strings.Join(args, ", ") + ")"
	async := o.callNeedsAwait(ctx, callee)
	prefix := ""
	body := call
	if async {
		prefix = "async "
		body = "await " + call
	}
	function := prefix + "(" + params + "): " +
		asyncResultType(o.tsSignatureResultFor(signatureCtx, signature), async) +
		" => " + body

	// The value has the type of the instance, not of the generic function.
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperFunctionValue) +
		"(" + function + ", " + o.functionValueTypeInfo(ctx, instanceSignature(ctx, callee, signature), "") + ")", diagnostics
}

func (o *LoweringOwner) lowerIndexTarget(ctx lowerFileContext, target string, typ types.Type) string {
	if strings.HasPrefix(target, "await ") {
		target = "(" + target + ")"
	}
	if array := pointerToArrayType(typ); array != nil {
		return o.lowerArrayPointerTarget(ctx, target, typ)
	}
	if indexed, ok := o.typeParamIndexedTSType(ctx, typ); ok {
		return "(" + target + " as " + indexed + ")"
	}
	if isNilableType(typ) {
		return target + "!"
	}
	return target
}

// typeParamIndexedTSType returns the TypeScript type to index a value of a
// type parameter whose type set holds only arrays, such as [3]int | [4]int,
// which TypeScript does not know to be indexable.
func (o *LoweringOwner) typeParamIndexedTSType(ctx lowerFileContext, typ types.Type) (string, bool) {
	// Only a type parameter with type terms has a type set to index.
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return "", false
	}
	var terms []types.Type
	if !collectTypeSetTerms(typeParam.Constraint(), &terms) || len(terms) == 0 {
		return "", false
	}

	// Every term must be an array; join their distinct TypeScript types.
	var tsTypes []string
	for _, term := range terms {
		if _, ok := types.Unalias(term).Underlying().(*types.Array); !ok {
			return "", false
		}
		ts := o.tsTypeFor(ctx, term)
		if !slices.Contains(tsTypes, ts) {
			tsTypes = append(tsTypes, ts)
		}
	}
	return strings.Join(tsTypes, " | "), true
}

// typeParamCoreType returns the core type of a type parameter whose type
// terms share one underlying type, such as M ~map[K]V, which range and other
// operations on the type parameter use. Any other type is returned unchanged.
func typeParamCoreType(typ types.Type) types.Type {
	// Only a type parameter has a type set to resolve.
	typeParam, ok := types.Unalias(typ).(*types.TypeParam)
	if !ok {
		return typ
	}

	// All the terms of the type set must share one underlying type.
	var terms []types.Type
	if !collectTypeSetTerms(typeParam.Constraint(), &terms) || len(terms) == 0 {
		return typ
	}
	core := terms[0].Underlying()
	for _, term := range terms[1:] {
		if !types.Identical(core, term.Underlying()) {
			return typ
		}
	}
	return core
}

// coreUnderlying returns the underlying type of typ, or of its core type when
// typ is a type parameter, which is the type that make, indexing and range
// operate on.
func coreUnderlying(typ types.Type) types.Type {
	return types.Unalias(typeParamCoreType(typ)).Underlying()
}

// collectTypeSetTerms appends the type terms of the given constraint to terms,
// and reports false if the constraint has no type terms to collect.
func collectTypeSetTerms(typ types.Type, terms *[]types.Type) bool {
	switch typed := types.Unalias(typ).(type) {
	case *types.Union:
		for i := range typed.Len() {
			if !collectTypeSetTerms(typed.Term(i).Type(), terms) {
				*terms = append(*terms, typed.Term(i).Type())
			}
		}
		return true
	case *types.Named, *types.Interface:
		iface, ok := typed.Underlying().(*types.Interface)
		if !ok {
			return false
		}
		found := false
		for i := range iface.NumEmbeddeds() {
			if collectTypeSetTerms(iface.EmbeddedType(i), terms) {
				found = true
			} else if _, isIface := iface.EmbeddedType(i).Underlying().(*types.Interface); !isIface {
				*terms = append(*terms, iface.EmbeddedType(i))
				found = true
			}
		}
		return found
	}
	return false
}

func (o *LoweringOwner) lowerArrayPointerTarget(ctx lowerFileContext, target string, typ types.Type) string {
	array := pointerToArrayType(typ)
	if array == nil {
		return target
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperPointerValue) +
		"<" + o.tsTypeFor(ctx, array) + ">(" + target + ")"
}

// lowerSliceExpr evaluates the operand before its bounds and preserves capacity.
func (o *LoweringOwner) lowerSliceExpr(ctx lowerFileContext, expr *ast.SliceExpr) (string, []Diagnostic) {
	// Evaluate the operand once, bounding a string view by its declared array.
	var target string
	var diagnostics []Diagnostic
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(expr.X)
	if source, length, ok := unsafeStringArraySource(ctx, expr.X); ok && expr.Slice3 {
		target, diagnostics = o.lowerExpr(ctx, source)
		target = o.runtimeOwner.QualifiedHelper(RuntimeHelperStringToBytes) + "(" + target + ").subarray(0, " + strconv.FormatInt(length, 10) + ")"
		targetType = types.NewSlice(types.Typ[types.Uint8])
	} else if part, partDiagnostics, ok := o.lowerSlicedPart(ctx, expr); ok {
		target, diagnostics = part, partDiagnostics
		targetType = derefPointerType(targetType)
	} else {
		target, diagnostics = o.lowerExpr(ctx, expr.X)
	}

	// Evaluate the slice bounds after its operand, in source order.
	low, lowDiagnostics := o.lowerOptionalExpr(ctx, expr.Low)
	high, highDiagnostics := o.lowerOptionalExpr(ctx, expr.High)
	max, maxDiagnostics := o.lowerOptionalExpr(ctx, expr.Max)
	diagnostics = append(diagnostics, lowDiagnostics...)
	diagnostics = append(diagnostics, highDiagnostics...)
	diagnostics = append(diagnostics, maxDiagnostics...)

	// The bounds are numbers, and a string slices as a string.
	low = o.lowerNumberIndexValue(ctx, expr.Low, low)
	high = o.lowerNumberIndexValue(ctx, expr.High, high)
	max = o.lowerNumberIndexValue(ctx, expr.Max, max)
	helper := RuntimeHelperGoSlice
	if isStringType(targetType) || typeParamHasString(targetType) {
		helper = RuntimeHelperSliceStringOrBytes
	} else {
		target = o.lowerArrayPointerTarget(ctx, target, targetType)
	}

	// The helper takes the max bound of a full slice expression only.
	args := []string{target, low, high}
	if expr.Slice3 {
		args = append(args, max)
	}
	array, _ := types.Unalias(derefPointerType(targetType)).Underlying().(*types.Array)
	ofTypeParam := array != nil && isTypeParamType(array.Elem())
	if ofTypeParam {
		args[0] = "(" + target + " as any[])"
	}
	slice := o.runtimeOwner.QualifiedHelper(helper) + "(" + strings.Join(args, ", ") + ")"
	if ofTypeParam {
		// An array of a type parameter has no TypeScript type of its own.
		slice = "(" + slice + " as " + o.tsTypeFor(ctx, types.NewSlice(array.Elem())) + ")"
	}

	// A constant slice of a read-only table is the same whenever it is
	// taken, so it is made once, on first use, which also panics where Go
	// would.
	if constantTableSlice(ctx, expr) && !strings.Contains(slice, "await ") {
		return o.hoistStatic(ctx, slice), diagnostics
	}
	return slice, diagnostics
}

func (o *LoweringOwner) lowerOptionalExpr(ctx lowerFileContext, expr ast.Expr) (string, []Diagnostic) {
	if expr == nil {
		return "undefined", nil
	}
	return o.lowerExpr(ctx, expr)
}

func (o *LoweringOwner) lowerCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	markStruct bool,
) (string, []Diagnostic) {
	if value, diagnostics, ok := o.lowerPromotedStructCompositeLit(ctx, lit, markStruct); ok {
		return value, diagnostics
	}

	// An empty literal of a type parameter that is a slice or a map, as in M{}
	// for M ~map[K]V, is not its zero value, which is nil.
	switch core := coreUnderlying(ctx.semPkg.source.TypesInfo.TypeOf(lit)).(type) {
	case *types.Slice, *types.Map:
		if value, diagnostics, ok := o.lowerUnnamedCompositeLit(ctx, lit, core); ok {
			return value, diagnostics
		}
	}
	if len(lit.Elts) == 0 {
		if typeParam, ok := types.Unalias(ctx.semPkg.source.TypesInfo.TypeOf(lit)).(*types.TypeParam); ok {
			if typeParamInScope(ctx, typeParam) {
				return o.lowerDeclarationZeroValueExpr(ctx, typeParam), nil
			}
		}
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(lit)
	if named := namedStructType(typ); named != nil {
		return o.lowerStructCompositeLit(ctx, lit, named, markStruct)
	}

	// An element of a pointer type with its & elided, as in
	// []*struct{ n int }{{1}}, is the address of a literal of the element
	// type: a struct of a named type is its own pointer, and any other value
	// lives in a variable reference, as lowerAddressExpr makes.
	if ptr, ok := types.Unalias(typ).Underlying().(*types.Pointer); ok {
		if named := namedStructType(ptr.Elem()); named != nil {
			return o.lowerStructCompositeLit(ctx, lit, named, false)
		}
		if value, diagnostics, ok := o.lowerUnnamedCompositeLit(ctx, lit, ptr.Elem()); ok {
			return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")", diagnostics
		}
	}
	if value, diagnostics, ok := o.lowerUnnamedCompositeLit(ctx, lit, typ); ok {
		return value, diagnostics
	}
	detail := "unsupported composite literal"
	if typ != nil {
		detail += " of type " + typ.String()
	}
	return "undefined", []Diagnostic{ctx.unsupportedAt(lit, "expression", ctx.semPkg.pkgPath, detail)}
}

// lowerUnnamedCompositeLit lowers lit as a literal of typ, an anonymous
// struct, array, slice or map type, or reports false for any other type.
func (o *LoweringOwner) lowerUnnamedCompositeLit(ctx lowerFileContext, lit *ast.CompositeLit, typ types.Type) (string, []Diagnostic, bool) {
	var value string
	var diagnostics []Diagnostic
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Struct:
		value, diagnostics = o.lowerAnonymousStructCompositeLit(ctx, lit, typed)
	case *types.Array:
		value, diagnostics = o.lowerArrayCompositeLit(ctx, lit, typed)
	case *types.Slice:
		value, diagnostics = o.lowerSliceCompositeLit(ctx, lit, typed)
	case *types.Map:
		value, diagnostics = o.lowerMapCompositeLit(ctx, lit, typed)
	default:
		return "", nil, false
	}
	return value, diagnostics, true
}

func (o *LoweringOwner) lowerStructCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	named *types.Named,
	markStruct bool,
) (string, []Diagnostic) {
	// The awaits of the function literals in the fields do not make the
	// literal await.
	ctx, nested := ctx.withNestedFunctions()
	structType, _ := named.Underlying().(*types.Struct)
	values := make([]string, structType.NumFields())
	var prelude []string
	var diagnostics []Diagnostic

	// Each value is copied for its field, and evaluated before the literal
	// when it has calls, so that values are evaluated in source order.
	for idx, elt := range lit.Elts {
		fieldIndex, valueExpr := structLiteralField(structType, idx, elt)
		if fieldIndex < 0 {
			diagnostics = append(diagnostics, ctx.unsupportedAt(elt, "expression", ctx.semPkg.pkgPath, "unsupported struct literal field"))
			continue
		}
		value, valueDiagnostics := o.lowerExpr(ctx, valueExpr)
		diagnostics = append(diagnostics, valueDiagnostics...)
		value = o.lowerValueForTarget(ctx, valueExpr, structType.Field(fieldIndex).Type(), value)
		if compositeLiteralFieldNeedsPreEval(ctx, valueExpr) {
			temp := ctx.tempName("LiteralField")
			prelude = append(prelude, "const "+temp+" = "+value)
			value = temp
		}
		values[fieldIndex] = value
	}

	// An instance of a generic struct takes the zero values of the omitted
	// fields of type parameter types.
	if named.TypeArgs().Len() != 0 {
		for idx, zero := range o.genericStructFieldZeros(ctx, named) {
			if values[idx] == "" {
				values[idx] = zero
			}
		}
	}

	// A positional class takes the values in field order.
	if o.hasGeneratedClone(named) {
		return o.wrapCompositeLitPrelude(o.lowerPositionalStructExpr(ctx, named, markStruct, values), prelude, nested), diagnostics
	}

	// Another class takes an init object of the values.
	fields := make([]string, 0, len(values))
	for idx, value := range values {
		if value != "" {
			fields = append(fields, tsStructFieldName(structType.Field(idx).Name(), idx)+": "+value)
		}
	}
	expr := "new " + o.namedConstructorExpr(ctx, named) + "()"
	if len(fields) != 0 {
		expr = "new " + o.namedConstructorExpr(ctx, named) + "({" + strings.Join(fields, ", ") + "})"
	}
	expr = o.lowerGenericInstance(ctx, named, expr)
	if markStruct {
		expr = o.runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue) + "(" + expr + ")"
	}
	return o.wrapCompositeLitPrelude(expr, prelude, nested), diagnostics
}

// structLiteralField returns the index of the field of structType that elt,
// the element at idx of a struct literal, sets, or -1, and its value.
func structLiteralField(structType *types.Struct, idx int, elt ast.Expr) (int, ast.Expr) {
	// A keyed element names its field.
	if keyed, ok := elt.(*ast.KeyValueExpr); ok {
		ident, ok := keyed.Key.(*ast.Ident)
		if !ok {
			return -1, keyed.Value
		}
		for index := range structType.NumFields() {
			if structType.Field(index).Name() == ident.Name {
				return index, keyed.Value
			}
		}
		return -1, keyed.Value
	}

	// An unkeyed element sets the field at its position.
	if idx < structType.NumFields() {
		return idx, elt
	}
	return -1, elt
}

// wrapCompositeLitPrelude returns expr, evaluated after the statements of
// prelude in a function literal when there are any, awaited when they await.
func (o *LoweringOwner) wrapCompositeLitPrelude(expr string, prelude []string, nested func() []string) string {
	// A literal without a prelude is the expression itself.
	if len(prelude) == 0 {
		return expr
	}
	body := strings.Join(prelude, "; ") + "; return " + expr
	if textAwaits(body, nested()) {
		return "(await (async () => { " + body + " })())"
	}
	return "(() => { " + body + " })()"
}

// lowerPositionalStructExpr returns a new struct of a positional struct class
// (see hasGeneratedClone), a struct value if value, from the values of its
// fields in field order, where an empty value is the field's zero value.
func (o *LoweringOwner) lowerPositionalStructExpr(ctx lowerFileContext, named *types.Named, value bool, values []string) string {
	// Trailing zero values are left out.
	last := len(values)
	for last > 0 && values[last-1] == "" {
		last--
	}

	// The marker comes first, then the values.
	args := make([]string, 0, last+1)
	args = append(args, strconv.FormatBool(value))
	for _, fieldValue := range values[:last] {
		if fieldValue == "" {
			fieldValue = "undefined"
		}
		args = append(args, fieldValue)
	}
	if !value && last == 0 {
		args = args[:0]
	}
	return o.lowerGenericInstance(ctx, named, "new "+o.namedConstructorExpr(ctx, named)+"("+strings.Join(args, ", ")+")")
}

func compositeLiteralFieldNeedsPreEval(ctx lowerFileContext, expr ast.Expr) bool {
	switch typed := unwrapParenExpr(expr).(type) {
	case *ast.CallExpr:
		for _, arg := range typed.Args {
			if compositeLiteralFieldNeedsPreEval(ctx, arg) {
				return true
			}
		}
		if ident, ok := typed.Fun.(*ast.Ident); ok && isBuiltinCallTarget(ctx, ident) {
			return false
		}
		return typeFromExpr(ctx, typed.Fun) == nil
	case *ast.UnaryExpr:
		return typed.Op == token.ARROW || compositeLiteralFieldNeedsPreEval(ctx, typed.X)
	case *ast.BinaryExpr:
		return compositeLiteralFieldNeedsPreEval(ctx, typed.X) ||
			compositeLiteralFieldNeedsPreEval(ctx, typed.Y)
	case *ast.IndexExpr:
		return compositeLiteralFieldNeedsPreEval(ctx, typed.X) ||
			compositeLiteralFieldNeedsPreEval(ctx, typed.Index)
	case *ast.IndexListExpr:
		if compositeLiteralFieldNeedsPreEval(ctx, typed.X) {
			return true
		}
		for _, index := range typed.Indices {
			if compositeLiteralFieldNeedsPreEval(ctx, index) {
				return true
			}
		}
		return false
	case *ast.SliceExpr:
		return compositeLiteralFieldNeedsPreEval(ctx, typed.X) ||
			compositeLiteralFieldNeedsPreEval(ctx, typed.Low) ||
			compositeLiteralFieldNeedsPreEval(ctx, typed.High) ||
			compositeLiteralFieldNeedsPreEval(ctx, typed.Max)
	case *ast.StarExpr:
		return compositeLiteralFieldNeedsPreEval(ctx, typed.X)
	default:
		return false
	}
}

func (o *LoweringOwner) lowerAnonymousStructCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	structType *types.Struct,
) (string, []Diagnostic) {
	fields := make([]string, structType.NumFields())
	for idx := range structType.NumFields() {
		field := structType.Field(idx)
		fields[idx] = tsStructFieldName(field.Name(), idx) + ": (" +
			o.lowerZeroValueExprFor(ctx, field.Type()) + " as " + o.tsStructFieldTypeFor(ctx, field.Type()) + ")"
	}
	var diagnostics []Diagnostic
	for idx, elt := range lit.Elts {
		fieldName := ""
		fieldType := types.Type(nil)
		fieldIndex := -1
		valueExpr := elt
		if keyed, ok := elt.(*ast.KeyValueExpr); ok {
			valueExpr = keyed.Value
			if ident, ok := keyed.Key.(*ast.Ident); ok {
				for index := range structType.NumFields() {
					field := structType.Field(index)
					if field.Name() == ident.Name {
						fieldName = tsStructFieldName(field.Name(), index)
						fieldIndex = index
						fieldType = field.Type()
						break
					}
				}
			}
		}
		if fieldName == "" && idx < structType.NumFields() {
			field := structType.Field(idx)
			fieldName = tsStructFieldName(field.Name(), idx)
			fieldIndex = idx
			fieldType = field.Type()
		}
		if fieldName == "" {
			diagnostics = append(diagnostics, ctx.unsupportedAt(elt, "expression", ctx.semPkg.pkgPath, "unsupported anonymous struct literal field"))
			continue
		}
		value, valueDiagnostics := o.lowerExpr(ctx, valueExpr)
		diagnostics = append(diagnostics, valueDiagnostics...)
		value = o.lowerValueForTarget(ctx, valueExpr, fieldType, value)
		field := fieldName + ": " + value
		if fieldIndex >= 0 {
			fields[fieldIndex] = field
			continue
		}
		fields = append(fields, field)
	}
	return o.lowerAnonymousStructValue("{"+strings.Join(fields, ", ")+"}", structType), diagnostics
}

// lowerAnonymousStructValue marks an anonymous struct object as a struct value
// that carries its type, so copies clone it like a named struct.
func (o *LoweringOwner) lowerAnonymousStructValue(object string, structType *types.Struct) string {
	if structType.NumFields() == 0 {
		return object
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperAnonymousStructValue) + "(" +
		object + ", " + o.runtimeTypeInfoExpr(structType) + ")"
}

// lowerArrayCompositeLit preserves element values without expanding empty arrays into source.
func (o *LoweringOwner) lowerArrayCompositeLit(
	ctx lowerFileContext,
	lit *ast.CompositeLit,
	array *types.Array,
) (string, []Diagnostic) {
	// Reuse declaration initialization so each mutable element gets its own zero value.
	if len(lit.Elts) == 0 {
		return o.lowerZeroValueExprFor(ctx, array), nil
	}

	// Overlay explicit elements on the array's implicit zero values.
	values := make([]string, int(array.Len()))
	for idx := range values {
		values[idx] = o.lowerElementZeroValueExpr(ctx, array.Elem())
	}
	nextIndex := 0
	allByteConstants := isByteType(array.Elem())
	var diagnostics []Diagnostic
	for _, elt := range lit.Elts {
		index := nextIndex
		valueExpr := elt
		if keyed, ok := elt.(*ast.KeyValueExpr); ok {
			valueExpr = keyed.Value
			parsed, keyConst := constIntExpr(ctx, keyed.Key)
			if keyConst {
				index = parsed
			}
			if !keyConst {
				key, keyDiagnostics := o.lowerExpr(ctx, keyed.Key)
				diagnostics = append(diagnostics, keyDiagnostics...)
				parsed, err := strconv.Atoi(key)
				if err == nil {
					index = parsed
				}
			}
		}
		if index >= 0 && index < len(values) {
			if isByteType(array.Elem()) {
				if folded, ok := foldByteConstant(ctx, valueExpr); ok {
					values[index] = folded
					nextIndex = index + 1
					continue
				}
			}
			value, valueDiagnostics := o.lowerExpr(ctx, valueExpr)
			diagnostics = append(diagnostics, valueDiagnostics...)
			if isByteType(array.Elem()) {
				allByteConstants = false
				values[index] = value
			} else {
				values[index] = o.lowerValueForTarget(ctx, valueExpr, array.Elem(), value)
			}
		}
		nextIndex = index + 1
	}
	if isByteType(array.Elem()) {
		if allByteConstants && len(values) >= 1024 {
			data := make([]byte, len(values))
			for idx, value := range values {
				parsed, _ := strconv.ParseUint(value, 10, 8)
				data[idx] = byte(parsed)
			}
			return o.lowerArrayValue(o.runtimeOwner.BuiltinImport().Alias+".bytesFromHex("+strconv.Quote(hex.EncodeToString(data))+")", array), diagnostics
		}
		return o.lowerArrayValue("new Uint8Array(["+strings.Join(values, ", ")+"])", array), diagnostics
	}
	return o.lowerArrayLiteralValue(ctx, "["+strings.Join(values, ", ")+"]", array), diagnostics
}

// lowerArrayValue marks array storage as a Go array value, so bulk slice copies
// clone it. Arrays of struct or array elements carry their descriptor so the
// clone can copy each element, and arrays of float elements carry it so that
// fmt formats the elements at their precision.
func (o *LoweringOwner) lowerArrayValue(storage string, array *types.Array) string {
	helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayValue)
	if !arrayValueCarriesType(array) {
		return helper + "(" + storage + ")"
	}
	return helper + "(" + storage + ", " + o.runtimeTypeInfoExpr(array) + ")"
}

// lowerArrayLiteralValue marks the storage of an array composite literal as
// lowerArrayValue does, with a descriptor created once for the file, since
// the literal makes a new array each time the code runs. An array of a type
// parameter in scope carries the descriptor of its type argument, and is a byte
// array where that is a byte.
func (o *LoweringOwner) lowerArrayLiteralValue(ctx lowerFileContext, storage string, array *types.Array) string {
	helper := o.runtimeOwner.QualifiedHelper(RuntimeHelperArrayValue)
	typeParam, ok := types.Unalias(array.Elem()).(*types.TypeParam)
	inScope := ok && typeParamInScope(ctx, typeParam)
	if inScope {
		helper = o.runtimeOwner.QualifiedHelper(RuntimeHelperGenericArrayValue)
		storage = "__typeArgs, " + strconv.Quote(typeParam.Obj().Name()) + ", " + storage
	}
	ofTypeParam := inScope && typeParamMayHoldValueType(typeParam)
	if !ofTypeParam && !arrayValueCarriesType(array) {
		return helper + "(" + storage + ")"
	}
	return helper + "(" + storage + ", " + o.lowerArrayTypeInfo(ctx, array) + ")"
}

// arrayValueCarriesType reports whether an array value carries its
// descriptor: one of struct, array or float elements (see lowerArrayValue).
func arrayValueCarriesType(array *types.Array) bool {
	elem := types.Unalias(array.Elem()).Underlying()
	_, isStruct := elem.(*types.Struct)
	_, isArray := elem.(*types.Array)
	return isStruct || isArray || isFloatType(elem)
}

package compiler

import (
	"bytes"
	"go/ast"
	"go/token"
	"go/types"
	"regexp"
	"strconv"
	"strings"

	"golang.org/x/tools/go/packages"
)

func (o *LoweringOwner) shortDeclTypeAnnotation(ctx lowerFileContext, lhs ast.Expr, rhs ast.Expr) string {
	ident, ok := lhs.(*ast.Ident)
	if !ok {
		return ""
	}
	obj := ctx.semPkg.source.TypesInfo.Defs[ident]
	if obj == nil {
		return ""
	}

	// A local that always holds its literal takes the literal's exact type.
	if rhs != nil && fixedFuncLocal(ctx, obj) != nil {
		return ""
	}
	if signature := unnamedSignatureForType(obj.Type()); signature != nil {
		typ := o.tsAsyncCompatibleFunctionTypeFor(ctx, signature)
		if ctx.model.objectNeedsVarRef(obj) {
			typ = "$.VarRef<" + typ + ">"
		}
		return ": " + typ
	}
	if rhs != nil && isInterfaceType(obj.Type()) && (isIdentLikeExpr(rhs) || (o.callsOverridePackage(ctx, rhs) && isReassignedLocal(ctx, obj))) {
		return ": " + o.tsVariableTypeFor(ctx, obj.Type(), ctx.model.objectNeedsVarRef(obj))
	}
	if rhs != nil && shortDeclFeedsOwnInit(ctx, obj, rhs) {
		return ": " + o.tsVariableTypeFor(ctx, obj.Type(), ctx.model.objectNeedsVarRef(obj))
	}

	// A value without its own expression, such as an element of an untyped
	// tuple or a received value, has no type to infer and always takes its Go
	// type. Otherwise a nil-able local takes its Go type, so a later nil
	// assignment typechecks, and one that is never assigned again keeps the
	// type inferred from its value.
	typ := ": " + o.tsVariableTypeFor(ctx, obj.Type(), ctx.model.objectNeedsVarRef(obj))
	if rhs == nil {
		return typ
	}
	if !shortDeclNeedsTypeAnnotation(obj.Type()) ||
		(!ctx.model.objectNeedsVarRef(obj) && !isReassignedLocal(ctx, obj)) {
		return ""
	}
	return typ
}

// callsOverridePackage reports whether expr is a call to a function or method
// declared by an override package. Hand-written override signatures may
// return an interface as non-nullable, as reflect's Type.Elem does, so a
// variable declared from the call needs the Go type's nullable annotation
// to be assigned a nil-able value later.
func (o *LoweringOwner) callsOverridePackage(ctx lowerFileContext, expr ast.Expr) bool {
	// Only a call can reach an override package function.
	call, _ := ast.Unparen(expr).(*ast.CallExpr)
	if call == nil {
		return false
	}
	var ident *ast.Ident
	switch fun := ast.Unparen(call.Fun).(type) {
	case *ast.Ident:
		ident = fun
	case *ast.SelectorExpr:
		ident = fun.Sel
	default:
		return false
	}
	fn, _ := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Func)
	return fn != nil && fn.Pkg() != nil && o.facts.HasPackage(fn.Pkg().Path())
}

// inferredValueType returns the type TypeScript infers for a let binding
// initialized to the lowered value, or "" when the value is not one whose type
// is evident: a literal, a struct value or a VarRef holding one of those.
func (o *LoweringOwner) inferredValueType(value string) string {
	if inner, ok := strings.CutPrefix(value, o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef)+"("); ok {
		if inner, ok := strings.CutSuffix(inner, ")"); ok {
			if typ := o.inferredValueType(inner); typ != "" {
				return "$.VarRef<" + typ + ">"
			}
		}
		return ""
	}
	if inner, ok := strings.CutPrefix(value, o.runtimeOwner.QualifiedHelper(RuntimeHelperMarkAsStructValue)+"(new "); ok {
		if typ, ok := strings.CutSuffix(inner, "())"); ok && isQualifiedTSName(typ) {
			return typ
		}
		return ""
	}
	switch {
	case value == "true" || value == "false":
		return "boolean"
	case numericLiteralPattern.MatchString(value):
		if strings.HasSuffix(value, "n") {
			return "bigint"
		}
		return "number"
	}
	if _, err := strconv.Unquote(value); err == nil && strings.HasPrefix(value, `"`) {
		return "string"
	}
	return ""
}

// numericLiteralPattern matches a lowered integer, float or bigint literal.
var numericLiteralPattern = regexp.MustCompile(`^-?[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?n?$`)

// isQualifiedTSName reports whether name is a type name with an optional
// package qualifier and no type arguments.
func isQualifiedTSName(name string) bool {
	for _, part := range strings.Split(name, ".") {
		if !token.IsIdentifier(part) {
			return false
		}
	}
	return true
}

// isReassignedLocal reports whether the local variable obj is assigned
// after its declaration, by an assignment, a redeclaring :=, an increment or
// a range assignment.
func isReassignedLocal(ctx lowerFileContext, obj types.Object) bool {
	return ctx.localAssignments().reassigned[obj]
}

// fixedLocalValue returns the expression that the local variable obj always
// holds: obj is declared by := to the expression, never assigned again and
// never referenced by pointer.
func fixedLocalValue(ctx lowerFileContext, obj types.Object) ast.Expr {
	assignments := ctx.localAssignments()
	if assignments.reassigned[obj] || ctx.model.objectNeedsVarRef(obj) {
		return nil
	}
	return assignments.values[obj]
}

// fixedFuncLocal returns the function literal that the local variable obj
// always holds, so a call through obj calls the literal.
func fixedFuncLocal(ctx lowerFileContext, obj types.Object) *ast.FuncLit {
	lit, _ := fixedLocalValue(ctx, obj).(*ast.FuncLit)
	return lit
}

// isMadeLocal reports whether expr names a local variable that always holds
// the result of the make builtin, which is never nil.
func isMadeLocal(ctx lowerFileContext, expr ast.Expr) bool {
	ident, ok := ast.Unparen(expr).(*ast.Ident)
	if !ok {
		return false
	}
	obj, ok := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Var)
	if !ok {
		return false
	}
	call, ok := fixedLocalValue(ctx, obj).(*ast.CallExpr)
	if !ok {
		return false
	}
	fun, ok := ast.Unparen(call.Fun).(*ast.Ident)
	if !ok {
		return false
	}
	builtin, ok := ctx.semPkg.source.TypesInfo.Uses[fun].(*types.Builtin)
	return ok && builtin.Name() == "make"
}

func (ctx lowerFileContext) localAssignments() *localAssignments {
	pkg := ctx.semPkg
	pkg.assignmentsOnce.Do(func() {
		pkg.assignments = collectLocalAssignments(pkg.source)
	})
	return pkg.assignments
}

// collectLocalAssignments finds how the variables of pkg are assigned. An
// identifier on the left of an assignment that is not the variable's
// declaring identifier assigns it again.
func collectLocalAssignments(pkg *packages.Package) *localAssignments {
	assignments := &localAssignments{
		reassigned: make(map[types.Object]bool),
		values:     make(map[types.Object]ast.Expr),
	}
	info := pkg.TypesInfo
	for _, file := range pkg.Syntax {
		for _, decl := range file.Decls {
			switch typed := decl.(type) {
			case *ast.FuncDecl:
				if typed.Body != nil {
					collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
				}
			case *ast.GenDecl:
				for _, spec := range typed.Specs {
					if vs, ok := spec.(*ast.ValueSpec); ok {
						for _, val := range vs.Values {
							collectLocalAssignmentsInExpr(info, assignments, val)
						}
					}
				}
			}
		}
	}
	return assignments
}

func markLocalAssigned(info *types.Info, reassigned map[types.Object]bool, target ast.Expr) {
	if target == nil {
		return
	}
	ident, ok := ast.Unparen(target).(*ast.Ident)
	if !ok {
		return
	}
	if obj := info.ObjectOf(ident); obj != nil && ident.Pos() != obj.Pos() {
		reassigned[obj] = true
	}
}

func collectLocalAssignmentsInStmts(info *types.Info, assignments *localAssignments, stmts []ast.Stmt) {
	for _, stmt := range stmts {
		collectLocalAssignmentsInStmt(info, assignments, stmt)
	}
}

func collectLocalAssignmentsInStmt(info *types.Info, assignments *localAssignments, stmt ast.Stmt) {
	if stmt == nil {
		return
	}
	switch typed := stmt.(type) {
	case *ast.AssignStmt:
		for _, lhs := range typed.Lhs {
			markLocalAssigned(info, assignments.reassigned, lhs)
			collectLocalAssignmentsInExpr(info, assignments, lhs)
		}
		for _, rhs := range typed.Rhs {
			collectLocalAssignmentsInExpr(info, assignments, rhs)
		}
		if typed.Tok == token.DEFINE && len(typed.Lhs) == len(typed.Rhs) {
			for idx, lhs := range typed.Lhs {
				ident, ok := lhs.(*ast.Ident)
				if !ok {
					continue
				}
				if obj := info.Defs[ident]; obj != nil {
					assignments.values[obj] = ast.Unparen(typed.Rhs[idx])
				}
			}
		}
	case *ast.IncDecStmt:
		markLocalAssigned(info, assignments.reassigned, typed.X)
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.RangeStmt:
		if typed.Tok == token.ASSIGN {
			markLocalAssigned(info, assignments.reassigned, typed.Key)
			markLocalAssigned(info, assignments.reassigned, typed.Value)
		}
		collectLocalAssignmentsInExpr(info, assignments, typed.Key)
		collectLocalAssignmentsInExpr(info, assignments, typed.Value)
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.BlockStmt:
		collectLocalAssignmentsInStmts(info, assignments, typed.List)
	case *ast.IfStmt:
		collectLocalAssignmentsInStmt(info, assignments, typed.Init)
		collectLocalAssignmentsInExpr(info, assignments, typed.Cond)
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
		collectLocalAssignmentsInStmt(info, assignments, typed.Else)
	case *ast.ForStmt:
		collectLocalAssignmentsInStmt(info, assignments, typed.Init)
		collectLocalAssignmentsInExpr(info, assignments, typed.Cond)
		collectLocalAssignmentsInStmt(info, assignments, typed.Post)
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.SwitchStmt:
		collectLocalAssignmentsInStmt(info, assignments, typed.Init)
		collectLocalAssignmentsInExpr(info, assignments, typed.Tag)
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.TypeSwitchStmt:
		collectLocalAssignmentsInStmt(info, assignments, typed.Init)
		collectLocalAssignmentsInStmt(info, assignments, typed.Assign)
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.CaseClause:
		for _, expr := range typed.List {
			collectLocalAssignmentsInExpr(info, assignments, expr)
		}
		collectLocalAssignmentsInStmts(info, assignments, typed.Body)
	case *ast.SelectStmt:
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.CommClause:
		collectLocalAssignmentsInStmt(info, assignments, typed.Comm)
		collectLocalAssignmentsInStmts(info, assignments, typed.Body)
	case *ast.LabeledStmt:
		collectLocalAssignmentsInStmt(info, assignments, typed.Stmt)
	case *ast.ExprStmt:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.ReturnStmt:
		for _, res := range typed.Results {
			collectLocalAssignmentsInExpr(info, assignments, res)
		}
	case *ast.DeferStmt:
		collectLocalAssignmentsInExpr(info, assignments, typed.Call)
	case *ast.GoStmt:
		collectLocalAssignmentsInExpr(info, assignments, typed.Call)
	case *ast.SendStmt:
		collectLocalAssignmentsInExpr(info, assignments, typed.Chan)
		collectLocalAssignmentsInExpr(info, assignments, typed.Value)
	case *ast.DeclStmt:
		if gen, ok := typed.Decl.(*ast.GenDecl); ok {
			for _, spec := range gen.Specs {
				if vs, ok := spec.(*ast.ValueSpec); ok {
					for _, val := range vs.Values {
						collectLocalAssignmentsInExpr(info, assignments, val)
					}
				}
			}
		}
	}
}

func collectLocalAssignmentsInExpr(info *types.Info, assignments *localAssignments, expr ast.Expr) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.Ident, *ast.BasicLit:
		return
	case *ast.FuncLit:
		if typed.Body != nil {
			collectLocalAssignmentsInStmts(info, assignments, typed.Body.List)
		}
	case *ast.ParenExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.SelectorExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.UnaryExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.StarExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.BinaryExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
		collectLocalAssignmentsInExpr(info, assignments, typed.Y)
	case *ast.IndexExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
		collectLocalAssignmentsInExpr(info, assignments, typed.Index)
	case *ast.IndexListExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
		for _, idx := range typed.Indices {
			collectLocalAssignmentsInExpr(info, assignments, idx)
		}
	case *ast.SliceExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
		collectLocalAssignmentsInExpr(info, assignments, typed.Low)
		collectLocalAssignmentsInExpr(info, assignments, typed.High)
		collectLocalAssignmentsInExpr(info, assignments, typed.Max)
	case *ast.TypeAssertExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.X)
	case *ast.CallExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.Fun)
		for _, arg := range typed.Args {
			collectLocalAssignmentsInExpr(info, assignments, arg)
		}
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			collectLocalAssignmentsInExpr(info, assignments, elt)
		}
	case *ast.KeyValueExpr:
		collectLocalAssignmentsInExpr(info, assignments, typed.Key)
		collectLocalAssignmentsInExpr(info, assignments, typed.Value)
	}
}

func collectReassignedLocalReads(ctx lowerFileContext, info *types.Info, expr ast.Expr, reads *map[types.Object]bool) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.BasicLit:
		return
	case *ast.Ident:
		if local, ok := info.Uses[typed].(*types.Var); ok && !local.IsField() && local.Parent() != local.Pkg().Scope() && isReassignedLocal(ctx, local) {
			if *reads == nil {
				*reads = make(map[types.Object]bool)
			}
			(*reads)[local] = true
		}
	case *ast.ParenExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
	case *ast.SelectorExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
	case *ast.UnaryExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
	case *ast.StarExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
	case *ast.BinaryExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
		collectReassignedLocalReads(ctx, info, typed.Y, reads)
	case *ast.IndexExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
		collectReassignedLocalReads(ctx, info, typed.Index, reads)
	case *ast.IndexListExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
		for _, idx := range typed.Indices {
			collectReassignedLocalReads(ctx, info, idx, reads)
		}
	case *ast.SliceExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
		collectReassignedLocalReads(ctx, info, typed.Low, reads)
		collectReassignedLocalReads(ctx, info, typed.High, reads)
		collectReassignedLocalReads(ctx, info, typed.Max, reads)
	case *ast.TypeAssertExpr:
		collectReassignedLocalReads(ctx, info, typed.X, reads)
	case *ast.CallExpr:
		collectReassignedLocalReads(ctx, info, typed.Fun, reads)
		for _, arg := range typed.Args {
			collectReassignedLocalReads(ctx, info, arg, reads)
		}
	case *ast.CompositeLit:
		for _, elt := range typed.Elts {
			collectReassignedLocalReads(ctx, info, elt, reads)
		}
	case *ast.KeyValueExpr:
		collectReassignedLocalReads(ctx, info, typed.Key, reads)
		collectReassignedLocalReads(ctx, info, typed.Value, reads)
	case *ast.FuncLit:
		ast.Inspect(typed, func(node ast.Node) bool {
			if ident, ok := node.(*ast.Ident); ok {
				if local, ok := info.Uses[ident].(*types.Var); ok && !local.IsField() && local.Parent() != local.Pkg().Scope() && isReassignedLocal(ctx, local) {
					if *reads == nil {
						*reads = make(map[types.Object]bool)
					}
					(*reads)[local] = true
				}
			}
			return true
		})
	}
}

// shortDeclFeedsOwnInit reports whether obj, declared as obj := init, is read by
// an assignment to a local variable that init also reads. TypeScript infers the
// declared type of obj from init, and init reads the assigned variable at its
// narrowed type, which depends on the assigned expression and so on obj. The
// cycle is an implicit any unless obj has an annotation.
func shortDeclFeedsOwnInit(ctx lowerFileContext, obj types.Object, init ast.Expr) bool {
	// Most initializers read no variable that is assigned again.
	info := ctx.semPkg.source.TypesInfo
	var reads map[types.Object]bool
	collectReassignedLocalReads(ctx, info, init, &reads)
	if len(reads) == 0 {
		return false
	}

	// Find the enclosing block that bounds assignments to the read locals.
	var scope ast.Node
	for _, node := range enclosingNodes(ctx.file, obj.Pos(), obj.Pos()) {
		if _, ok := node.(*ast.BlockStmt); ok {
			scope = node
			break
		}
	}
	if scope == nil {
		return false
	}

	feeds := false
	ast.Inspect(scope, func(node ast.Node) bool {
		assign, ok := node.(*ast.AssignStmt)
		if !ok || assign.Tok != token.ASSIGN || len(assign.Lhs) != len(assign.Rhs) {
			return !feeds
		}
		for idx, lhs := range assign.Lhs {
			ident, ok := lhs.(*ast.Ident)
			if !ok || !reads[info.Uses[ident]] {
				continue
			}
			ast.Inspect(assign.Rhs[idx], func(node ast.Node) bool {
				if ident, ok := node.(*ast.Ident); ok && info.Uses[ident] == obj {
					feeds = true
				}
				return !feeds
			})
		}
		return !feeds
	})
	return feeds
}

func isIdentLikeExpr(expr ast.Expr) bool {
	_, ok := ast.Unparen(expr).(*ast.Ident)
	return ok
}

// shortDeclNeedsTypeAnnotation reports whether a variable of typ can be
// assigned nil where the type inferred from its first value cannot, as that of
// an address is never nil.
func shortDeclNeedsTypeAnnotation(typ types.Type) bool {
	switch types.Unalias(typ).Underlying().(type) {
	case *types.Pointer, *types.Map, *types.Slice, *types.Chan:
		return true
	default:
		return false
	}
}

func (o *LoweringOwner) lowerTupleTargetAssignmentStmt(
	ctx lowerFileContext,
	lhs ast.Expr,
	value string,
	declare bool,
) (loweredStmt, []Diagnostic) {
	if !declare {
		if index, ok := unwrapParenExpr(lhs).(*ast.IndexExpr); ok && isMapType(ctx.semPkg.source.TypesInfo.TypeOf(index.X)) {
			targetType := assignmentTargetType(ctx, lhs)
			value = o.lowerValueForTarget(ctx, lhs, targetType, value)
			stmts, diagnostics := o.lowerMapIndexUpdateStmts(ctx, index, token.ASSIGN, value, targetType, false)
			if len(stmts) != 0 {
				return stmts[0], diagnostics
			}
			return loweredStmt{}, diagnostics
		}
		if stmt, diagnostics, ok := o.lowerStarTargetAssignmentStmt(ctx, lhs, value); ok {
			return stmt, diagnostics
		}
		if setter, ok := o.packageVarSetterForAssignment(ctx, lhs); ok {
			return loweredStmt{text: setter + "(" + value + ")"}, nil
		}
	}
	left, diagnostics := o.lowerAssignmentTarget(ctx, lhs, declare)
	if !declare && isStructValueType(assignmentTargetType(ctx, lhs)) {
		return loweredStmt{text: o.lowerStructAssignmentTo(ctx, lhs, left, value)}, diagnostics
	}
	if targetType := assignmentTargetType(ctx, lhs); !declare && isArrayValueType(targetType) {
		return loweredStmt{text: o.lowerArrayAssignmentTo(ctx, lhs, left, value, targetType)}, diagnostics
	}
	prefix := ""
	if declare {
		value = o.lowerDeclaredValue(ctx, lhs, value)
		if ident, ok := lhs.(*ast.Ident); ok && o.gotoHoistedDecl(ctx, ctx.semPkg.source.TypesInfo.Defs[ident], left) {
			return loweredStmt{text: left + " = " + value}, diagnostics
		}
		prefix = declarationKeyword(ctx)
		left += o.shortDeclTypeAnnotation(ctx, lhs, nil)
	}
	return loweredStmt{text: prefix + left + " = " + value}, diagnostics
}

func (o *LoweringOwner) lowerStarTargetAssignmentStmt(
	ctx lowerFileContext,
	lhs ast.Expr,
	right string,
) (loweredStmt, []Diagnostic, bool) {
	star, ok := unwrapParenExpr(lhs).(*ast.StarExpr)
	if !ok {
		return loweredStmt{}, nil, false
	}
	if isStructValueType(ctx.semPkg.source.TypesInfo.TypeOf(lhs)) {
		pointer, diagnostics := o.lowerPointerValueExpr(ctx, star.X)
		return loweredStmt{text: o.lowerStructAssignment(pointer, right)}, diagnostics, true
	}
	if targetType := ctx.semPkg.source.TypesInfo.TypeOf(lhs); isArrayValueType(targetType) {
		pointer, diagnostics := o.lowerPointerValueExpr(ctx, star.X)
		return loweredStmt{text: o.lowerArrayAssignment(ctx, pointer, right, targetType)}, diagnostics, true
	}
	pointer, diagnostics := o.lowerPointerStorageExpr(ctx, star.X)
	return loweredStmt{text: pointer + " = " + right}, diagnostics, true
}

// structAssignCopiesDeeply reports whether $.assignStruct copies a value of
// typ into existing storage without sharing any of its mutable parts: every
// field is a basic value or a reference, or a struct or array of such fields.
// A field of a type parameter, which the struct's assign method copies as it
// is, may hold a struct or array value.
func structAssignCopiesDeeply(typ types.Type, depth int) bool {
	if depth > 16 {
		return false
	}
	switch typed := types.Unalias(typ).(type) {
	case *types.TypeParam:
		return false
	case *types.Named:
		if typed.TypeArgs().Len() != 0 {
			return false
		}
	}
	switch typed := types.Unalias(typ).Underlying().(type) {
	case *types.Struct:
		for idx := range typed.NumFields() {
			if !structAssignCopiesDeeply(typed.Field(idx).Type(), depth+1) {
				return false
			}
		}
	case *types.Array:
		return structAssignCopiesDeeply(typed.Elem(), depth+1)
	}
	return true
}

// lowerStructAssignment preserves the addresses of an existing struct's fields.
func (o *LoweringOwner) lowerStructAssignment(target, value string) string {
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperAssignStruct) + "(" + target + ", " + value + ")"
}

// lowerStructAssignmentTo copies value into the existing struct that lhs
// names. A local variable is also assigned the result, which is the same
// struct, so that TypeScript forgets what it narrowed about its fields.
func (o *LoweringOwner) lowerStructAssignmentTo(ctx lowerFileContext, lhs ast.Expr, left, value string) string {
	// A struct of a generated class copies the value by the class's own
	// assign method, which returns the struct; any other struct by the
	// runtime helper.
	assignment := o.lowerStructAssignment(left, value)
	if o.isGeneratedStructClass(namedStructType(assignmentTargetType(ctx, lhs))) {
		assignment = parenthesizeAwaitedExpr(left) + ".__goscriptAssign(" + value + ")"
	}

	// A local variable is assigned the result.
	ident, ok := unwrapParenExpr(lhs).(*ast.Ident)
	if !ok {
		return assignment
	}
	obj, ok := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Var)
	if !ok || obj.Pkg() == nil || obj.Parent() == obj.Pkg().Scope() {
		return assignment
	}
	return left + " = " + assignment
}

// isArrayValueType reports whether typ is an array type with elements, whose
// assignment copies into the existing array.
func isArrayValueType(typ types.Type) bool {
	if typ == nil || isTypeParamType(typ) {
		return false
	}
	array, ok := types.Unalias(typ).Underlying().(*types.Array)
	return ok && array.Len() > 0
}

// lowerArrayAssignment copies the array value into the existing array
// target element by element, assigning struct and array elements in place,
// as Go assigns an array, so that pointers to its elements stay valid.
func (o *LoweringOwner) lowerArrayAssignment(ctx lowerFileContext, target, value string, typ types.Type) string {
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperAssignFieldValue) + "(" + target + ", " + value + ", " + o.lowerArrayTypeInfo(ctx, typ) + ")"
}

// lowerArrayClone copies value, an array of type typ. The copy takes the type
// info of the array only if its elements are copied by their type, as those of
// a type parameter that may stand for a struct or array type are.
func (o *LoweringOwner) lowerArrayClone(ctx lowerFileContext, typ types.Type, value string) string {
	elem := types.Unalias(typ).Underlying().(*types.Array).Elem()
	typeInfo := ""
	if typeParamMayHoldValueType(elem) || (!isPlainAssignType(elem) && !isInterfaceType(elem)) {
		typeInfo = ", " + o.lowerArrayTypeInfo(ctx, typ)
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperCloneArrayValue) + "(" + value + typeInfo + ")"
}

// lowerArrayTypeInfo returns the runtime type info of the array type typ
// for a copy of an array value, which runs each time the code does. A type
// parameter in scope is described by its type argument, and so an instance of
// a generic array type by its elements, which its name does not tell. A
// descriptor that no type parameter or local type changes is created once for
// the file.
func (o *LoweringOwner) lowerArrayTypeInfo(ctx lowerFileContext, typ types.Type) string {
	if named, ok := types.Unalias(typ).(*types.Named); ok && named.TypeArgs().Len() != 0 {
		typ = named.Underlying()
	}
	return o.hoistTypeInfo(ctx, typ, o.runtimeTypeAssertInfoExpr(ctx, typ))
}

// hoistTypeInfo hoists info, the runtime type info of typ, if no type
// parameter or local type changes it (see hoistStatic). A type name is looked
// up as it is.
func (o *LoweringOwner) hoistTypeInfo(ctx lowerFileContext, typ types.Type, info string) string {
	if strings.HasPrefix(info, "\"") || !typeIsHoistable(typ) {
		return info
	}
	return o.hoistStatic(ctx, info)
}

// freshArrayReplacesLocal reports whether the array value assigned to lhs
// can replace the array of the local variable that lhs names, as before
// arrays were copied into their storage: value is an array that nothing
// else refers to, a composite literal, the result of a call compiled from
// Go or a moved local (see shouldCloneStructValue), and nothing refers to
// the variable's array or its elements, by their addresses, a slice of it,
// a pointer method or a function literal (see isUnaliasedLocalValue), so no
// pointer can see the elements the assignment replaces.
func (o *LoweringOwner) freshArrayReplacesLocal(ctx lowerFileContext, lhs, value ast.Expr) bool {
	ident, ok := unwrapParenExpr(lhs).(*ast.Ident)
	return ok && !o.shouldCloneStructValue(ctx, value) && isUnaliasedLocalValue(ctx, ident)
}

// lowerArrayAssignmentTo copies value into the existing array that lhs
// names. A local variable is also assigned the result, which is the same
// array.
func (o *LoweringOwner) lowerArrayAssignmentTo(ctx lowerFileContext, lhs ast.Expr, left, value string, typ types.Type) string {
	// The array is copied into its storage.
	assignment := o.lowerArrayAssignment(ctx, left, value, typ)

	// A local variable is assigned the result.
	ident, ok := unwrapParenExpr(lhs).(*ast.Ident)
	if !ok {
		return assignment
	}
	obj, ok := ctx.semPkg.source.TypesInfo.Uses[ident].(*types.Var)
	if !ok || obj.Pkg() == nil || obj.Parent() == obj.Pkg().Scope() {
		return assignment
	}
	return left + " = " + assignment
}

func (o *LoweringOwner) lowerTupleReassignmentStmt(
	ctx lowerFileContext,
	stmt *ast.AssignStmt,
	right string,
	diagnostics []Diagnostic,
) ([]loweredStmt, []Diagnostic) {
	tempName := ctx.tempName("Tuple")
	stmts := []loweredStmt{{text: "let " + tempName + ": any = " + right}}
	for idx, lhs := range stmt.Lhs {
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		declare := stmt.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs)
		value := tempName + "[" + strconv.Itoa(idx) + "]"
		value = o.lowerTupleAssignmentValueForTarget(ctx, stmt, lhs, idx, value)
		targetStmt, targetDiagnostics := o.lowerTupleTargetAssignmentStmt(ctx, lhs, value, declare)
		diagnostics = append(diagnostics, targetDiagnostics...)
		stmts = append(stmts, targetStmt)
	}
	return stmts, diagnostics
}

// lowerShortDeclShadowAliases saves outer values and renames declarations whose
// initializers would otherwise refer to the new bindings in TypeScript.
type shortDeclShadowScanner struct {
	owner      *LoweringOwner
	ctx        lowerFileContext
	info       *types.Info
	assign     *ast.AssignStmt
	defsBuf    [4]types.Object
	defs       []types.Object
	defsByName map[string]types.Object
	oldAliases map[types.Object]string
	newAliases map[types.Object]string
	newDefs    []types.Object
	prelude    []loweredStmt
}

func (s *shortDeclShadowScanner) lookupDef(name string) types.Object {
	if s.defsByName != nil {
		return s.defsByName[name]
	}
	for idx := len(s.defs) - 1; idx >= 0; idx-- {
		if s.defs[idx].Name() == name {
			return s.defs[idx]
		}
	}
	return nil
}

func (s *shortDeclShadowScanner) reserve(def types.Object) {
	if _, exists := s.newAliases[def]; exists {
		return
	}
	if s.newAliases == nil {
		s.newAliases = make(map[types.Object]string)
	}
	s.newAliases[def] = ""
	s.newDefs = append(s.newDefs, def)
}

func (s *shortDeclShadowScanner) visitUse(ident *ast.Ident, used types.Object) {
	// Match uses of an outer variable whose name is redeclared on the left.
	def := s.lookupDef(ident.Name)
	if def == nil || objectDeclaredInAssignRHS(used, s.assign) {
		return
	}

	// A package or builtin function is not a value, so its old value
	// needs no alias: it is still lowered by name after the new
	// binding, as in len := len(a).
	_, isPackage := used.(*types.PkgName)
	_, isBuiltin := used.(*types.Builtin)
	if !isPackage && !isBuiltin && s.oldAliases[used] == "" {
		if s.oldAliases == nil {
			s.oldAliases = make(map[types.Object]string)
		}
		alias := s.ctx.tempName("Shadow")
		value := s.owner.lowerIdent(s.ctx, ident, false)
		s.oldAliases[used] = alias
		s.prelude = append(s.prelude, loweredStmt{text: "let " + alias + " = " + value})
	}
	if used != def {
		s.reserve(def)
	}
}

func (s *shortDeclShadowScanner) walkExpr(expr ast.Expr) {
	if expr == nil {
		return
	}
	switch typed := expr.(type) {
	case *ast.BasicLit:
		return
	case *ast.Ident:
		if s.lookupDef(typed.Name) == nil {
			return
		}
		obj := s.info.Uses[typed]
		if _, isType := obj.(*types.TypeName); obj != nil && !isType {
			s.visitUse(typed, obj)
		}
	case *ast.ParenExpr:
		s.walkExpr(typed.X)
	case *ast.SelectorExpr:
		s.walkExpr(typed.X)
	case *ast.UnaryExpr:
		s.walkExpr(typed.X)
	case *ast.StarExpr:
		s.walkExpr(typed.X)
	case *ast.BinaryExpr:
		s.walkExpr(typed.X)
		s.walkExpr(typed.Y)
	case *ast.IndexExpr:
		s.walkExpr(typed.X)
		s.walkExpr(typed.Index)
	case *ast.IndexListExpr:
		s.walkExpr(typed.X)
		for _, idx := range typed.Indices {
			s.walkExpr(idx)
		}
	case *ast.SliceExpr:
		s.walkExpr(typed.X)
		s.walkExpr(typed.Low)
		s.walkExpr(typed.High)
		s.walkExpr(typed.Max)
	case *ast.TypeAssertExpr:
		s.walkExpr(typed.X)
		s.walkExpr(typed.Type)
	case *ast.CallExpr:
		s.walkExpr(typed.Fun)
		for _, arg := range typed.Args {
			s.walkExpr(arg)
		}
	case *ast.CompositeLit:
		s.walkExpr(typed.Type)
		for _, elt := range typed.Elts {
			s.walkExpr(elt)
		}
	case *ast.KeyValueExpr:
		if _, ok := typed.Key.(*ast.Ident); !ok {
			s.walkExpr(typed.Key)
		}
		s.walkExpr(typed.Value)
	default:
		var inspect func(ast.Node) bool
		inspect = func(node ast.Node) bool {
			switch sub := node.(type) {
			case *ast.Ident:
				if s.lookupDef(sub.Name) == nil {
					return false
				}
				obj := s.info.Uses[sub]
				if _, isType := obj.(*types.TypeName); obj != nil && !isType {
					s.visitUse(sub, obj)
				}
				return false
			case *ast.SelectorExpr:
				ast.Inspect(sub.X, inspect)
				return false
			case *ast.KeyValueExpr:
				if _, ok := sub.Key.(*ast.Ident); ok {
					ast.Inspect(sub.Value, inspect)
					return false
				}
			}
			return true
		}
		ast.Inspect(expr, inspect)
	}
}

// walkShortDeclValueUses visits initializer uses in source order, excluding type
// names, selector names, and bare literal keys from shadow alias analysis.
func walkShortDeclValueUses(info *types.Info, expr ast.Expr, visit func(*ast.Ident, types.Object)) {
	var inspect func(ast.Node) bool
	inspect = func(node ast.Node) bool {
		switch typed := node.(type) {
		case *ast.Ident:
			obj := info.Uses[typed]
			if _, isType := obj.(*types.TypeName); obj != nil && !isType {
				visit(typed, obj)
			}
		case *ast.SelectorExpr:
			ast.Inspect(typed.X, inspect)
			return false
		case *ast.KeyValueExpr:
			if _, ok := typed.Key.(*ast.Ident); ok {
				ast.Inspect(typed.Value, inspect)
				return false
			}
		}
		return true
	}
	ast.Inspect(expr, inspect)
}

func (o *LoweringOwner) lowerShortDeclShadowAliases(
	ctx lowerFileContext,
	assign *ast.AssignStmt,
) (map[types.Object]string, map[types.Object]string, []loweredStmt) {
	// Resolve the new bindings once for both old-value and new-name aliases.
	// Keep the scanner on the stack so non-shadowing declarations allocate nothing.
	s := shortDeclShadowScanner{
		owner:  o,
		ctx:    ctx,
		info:   ctx.semPkg.source.TypesInfo,
		assign: assign,
	}
	s.defs = s.defsBuf[:0]
	for _, expr := range assign.Lhs {
		ident, ok := expr.(*ast.Ident)
		if !ok || ident.Name == "_" {
			continue
		}
		if obj := s.info.Defs[ident]; obj != nil {
			s.defs = append(s.defs, obj)
		}
	}
	if len(s.defs) == 0 {
		return nil, nil, nil
	}
	if len(s.defs) > 4 {
		s.defsByName = make(map[string]types.Object, len(s.defs))
		for _, obj := range s.defs {
			s.defsByName[obj.Name()] = obj
		}
	}

	// Visit each initializer once. Reserve new aliases in encounter order, but
	// assign their names after all old-value aliases to preserve emitted names.
	for _, rhs := range assign.Rhs {
		s.walkExpr(rhs)
		for _, def := range s.defs {
			if _, exists := s.newAliases[def]; !exists && o.mapIndexDefaultUsesShortDeclName(ctx, rhs, def.Name()) {
				s.reserve(def)
			}
		}
	}
	for _, def := range s.defs {
		if _, exists := s.newAliases[def]; !exists && shortDeclDefShadowsOuterName(ctx, def.Name(), def) {
			s.reserve(def)
		}
	}
	for _, def := range s.newDefs {
		s.newAliases[def] = ctx.tempName("Shadow")
	}
	return s.oldAliases, s.newAliases, s.prelude
}

func shortDeclDefShadowsOuterName(ctx lowerFileContext, name string, def types.Object) bool {
	for scope := def.Parent(); scope != nil; scope = scope.Parent() {
		if scope == def.Parent() {
			continue
		}
		obj := scope.Lookup(name)
		if scope.Parent() == types.Universe {
			if obj == nil {
				return false
			}
			if _, isTypeName := obj.(*types.TypeName); isTypeName {
				return true
			}
			if _, isFunc := obj.(*types.Func); isFunc {
				return sameSourceFile(ctx, obj.Pos(), def.Pos()) && obj.Pos() < def.Pos()
			}
			return false
		}
		if obj != nil && obj.Pos().IsValid() && obj.Pos() < def.Pos() {
			return true
		}
	}
	return false
}

func sameSourceFile(ctx lowerFileContext, left token.Pos, right token.Pos) bool {
	if !left.IsValid() || !right.IsValid() || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	leftPos := sourcePos(ctx.semPkg.source, left)
	rightPos := sourcePos(ctx.semPkg.source, right)
	return leftPos.file != "" && leftPos.file == rightPos.file
}

func valueSpecUsesOuterName(ctx lowerFileContext, spec *ast.ValueSpec, name string, def types.Object) bool {
	if spec == nil || name == "" || def == nil {
		return false
	}
	usesOuter := false
	for _, value := range spec.Values {
		ast.Inspect(value, func(node ast.Node) bool {
			ident, ok := node.(*ast.Ident)
			if !ok || ident.Name != name {
				return true
			}
			obj := ctx.semPkg.source.TypesInfo.Uses[ident]
			if obj != nil && obj != def {
				usesOuter = true
				return false
			}
			return true
		})
		if usesOuter {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) mapIndexDefaultUsesShortDeclName(
	ctx lowerFileContext,
	rhs ast.Expr,
	name string,
) bool {
	index, ok := unwrapParenExpr(rhs).(*ast.IndexExpr)
	if !ok || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return false
	}
	mapType, _ := coreUnderlying(ctx.semPkg.source.TypesInfo.TypeOf(index.X)).(*types.Map)
	if mapType == nil {
		return false
	}
	named := namedStructType(mapType.Elem())
	if named == nil || named.Obj() == nil {
		return false
	}
	return safeIdentifier(named.Obj().Name()) == safeIdentifier(name) &&
		!strings.Contains(o.namedTypeExpr(ctx, named), ".")
}

func objectDeclaredInAssignRHS(obj types.Object, assign *ast.AssignStmt) bool {
	if obj == nil || assign == nil {
		return false
	}
	pos := obj.Pos()
	return pos.IsValid() && assign.Pos() < pos && pos < assign.End()
}

func (o *LoweringOwner) lowerDeclaredValue(ctx lowerFileContext, lhs ast.Expr, value string) string {
	ident, ok := lhs.(*ast.Ident)
	if !ok {
		return value
	}
	obj := ctx.semPkg.source.TypesInfo.Defs[ident]
	if obj == nil || !ctx.model.objectNeedsVarRef(obj) {
		return value
	}
	return o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + value + ")"
}

// lowerParallelAssignStmt lowers a tuple assignment of several values: the
// target operands that need it (see stableTupleTargets), then each value
// into a temporary, then each target in turn.
func (o *LoweringOwner) lowerParallelAssignStmt(ctx lowerFileContext, stmt *ast.AssignStmt) ([]loweredStmt, []Diagnostic) {
	// The target operands go first, then the values.
	ctx, stmts, diagnostics := o.stableTupleTargets(ctx, stmt.Lhs)
	tempPrefix := ctx.tempName("Assign") + "_"
	for idx, rhs := range stmt.Rhs {
		right, rightDiagnostics := o.lowerExpr(ctx, rhs)
		diagnostics = append(diagnostics, rightDiagnostics...)
		typeAnnotation := ""
		if idx < len(stmt.Lhs) {
			targetType := ctx.semPkg.source.TypesInfo.TypeOf(stmt.Lhs[idx])
			if targetType != nil {
				right = o.lowerValueForTarget(ctx, rhs, targetType, right)
				typeAnnotation = ": " + o.tsVariableTypeFor(ctx, targetType, false)
			}
		}
		stmts = append(stmts, loweredStmt{text: "let " + tempPrefix + strconv.Itoa(idx) + typeAnnotation + " = " + right})
	}
	for idx, lhs := range stmt.Lhs {
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		declare := stmt.Tok == token.DEFINE && isShortAssignTargetNew(ctx, lhs)
		targetStmt, targetDiagnostics := o.lowerTupleTargetAssignmentStmt(ctx, lhs, tempPrefix+strconv.Itoa(idx), declare)
		diagnostics = append(diagnostics, targetDiagnostics...)
		stmts = append(stmts, targetStmt)
	}
	return stmts, diagnostics
}

func allShortAssignTargetsNew(ctx lowerFileContext, exprs []ast.Expr) bool {
	for _, expr := range exprs {
		if ident, ok := expr.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		if !isShortAssignTargetNew(ctx, expr) {
			return false
		}
	}
	return true
}

func (o *LoweringOwner) tupleDeclarationNeedsElementStatements(ctx lowerFileContext, stmt *ast.AssignStmt) bool {
	return tupleDeclarationNeedsElementStatements(ctx, stmt.Lhs) ||
		tupleDeclarationRHSUsesNewName(ctx, stmt.Lhs, stmt.Rhs[0]) ||
		o.commaOkCopies(ctx, stmt.Lhs[0], stmt.Rhs[0]) ||
		o.tupleAssignmentNeedsTargetConversion(ctx, stmt)
}

func tupleDeclarationNeedsElementStatements(ctx lowerFileContext, exprs []ast.Expr) bool {
	for _, expr := range exprs {
		ident, ok := expr.(*ast.Ident)
		if !ok || ident.Name == "_" {
			continue
		}
		obj := ctx.semPkg.source.TypesInfo.Defs[ident]
		if obj != nil && (ctx.model.objectNeedsVarRef(obj) || shortDeclNeedsTypeAnnotation(obj.Type())) {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) tupleAssignmentNeedsTargetConversion(ctx lowerFileContext, stmt *ast.AssignStmt) bool {
	sourceResults := tupleResultTypes(ctx, stmt.Rhs[0])
	if sourceResults == nil {
		return false
	}
	genericResults := genericCallTupleResultTypeParamIndexes(ctx, stmt.Rhs[0])
	for idx, lhs := range stmt.Lhs {
		if idx >= sourceResults.Len() {
			break
		}
		if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
			continue
		}
		targetType := ctx.semPkg.source.TypesInfo.TypeOf(lhs)
		if targetType == nil {
			continue
		}
		if genericResults[idx] {
			return true
		}
		value := "__tupleValue"
		if !sameIntegerRepresentation(targetType, sourceResults.At(idx).Type()) &&
			o.lowerValueForTargetTypes(ctx, targetType, sourceResults.At(idx).Type(), value, false) != value {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) lowerTupleAssignmentValueForTarget(
	ctx lowerFileContext,
	stmt *ast.AssignStmt,
	lhs ast.Expr,
	idx int,
	value string,
) string {
	sourceResults := tupleResultTypes(ctx, stmt.Rhs[0])
	if sourceResults == nil || idx >= sourceResults.Len() {
		return value
	}
	targetType := ctx.semPkg.source.TypesInfo.TypeOf(lhs)
	if targetType == nil {
		return value
	}

	// The value of a comma-ok read is copied for a variable that may change.
	if idx == 0 && o.commaOkCopies(ctx, lhs, stmt.Rhs[0]) {
		return o.lowerFieldValueCopy(ctx, targetType, value)
	}

	// Each return wraps an integer result to its width.
	if !sameIntegerRepresentation(targetType, sourceResults.At(idx).Type()) {
		value = o.lowerValueForTargetTypes(ctx, targetType, sourceResults.At(idx).Type(), value, false)
	}
	if genericCallTupleResultTypeParamIndexes(ctx, stmt.Rhs[0])[idx] {
		return "(" + value + " as " + o.tsTypeFor(ctx, targetType) + ")"
	}
	return value
}

func tupleDeclarationRHSUsesNewName(ctx lowerFileContext, lhs []ast.Expr, rhs ast.Expr) bool {
	names := make(map[string]bool)
	for _, expr := range lhs {
		ident, ok := expr.(*ast.Ident)
		if !ok || ident.Name == "_" || ctx.semPkg.source.TypesInfo.Defs[ident] == nil {
			continue
		}
		names[ident.Name] = true
	}
	if len(names) == 0 {
		return false
	}
	usesName := false
	ast.Inspect(rhs, func(node ast.Node) bool {
		ident, ok := node.(*ast.Ident)
		if ok && names[ident.Name] {
			usesName = true
			return false
		}
		return true
	})
	return usesName
}

func isShortAssignTargetNew(ctx lowerFileContext, expr ast.Expr) bool {
	ident, ok := expr.(*ast.Ident)
	if !ok {
		return false
	}
	return ctx.semPkg.source.TypesInfo.Defs[ident] != nil
}

func allBlankIdents(exprs []ast.Expr) bool {
	if len(exprs) == 0 {
		return false
	}
	for _, expr := range exprs {
		ident, ok := expr.(*ast.Ident)
		if !ok || ident.Name != "_" {
			return false
		}
	}
	return true
}

func labeledTextCannotPrefix(text string) bool {
	return strings.HasPrefix(text, "let ") || strings.HasPrefix(text, "var ") || strings.HasPrefix(text, "const ") || strings.HasPrefix(text, "class ")
}

func isChannelReceiveExpr(expr ast.Expr) bool {
	receive, ok := expr.(*ast.UnaryExpr)
	return ok && receive.Op == token.ARROW
}

func (o *LoweringOwner) lowerReturnStmt(ctx lowerFileContext, stmt *ast.ReturnStmt) (string, []Diagnostic) {
	if ctx.rangeBranch != nil {
		return o.lowerRangeFuncReturnStmt(ctx, stmt)
	}
	if o.returnNeedsNamedResultDefer(ctx) {
		return o.lowerNamedResultDeferReturnStmt(ctx, stmt)
	}
	if len(stmt.Results) == 0 {
		if result, ok := o.lowerNamedResultReturn(ctx); ok {
			return "return " + result, nil
		}
		return "return", nil
	}
	if len(stmt.Results) == 1 {
		expr, diagnostics := o.lowerExpr(ctx, stmt.Results[0])
		if result, ok := o.lowerTupleReturnExpr(ctx, stmt.Results[0], expr); ok {
			return result, diagnostics
		}
		if returnType := singleReturnType(ctx); returnType != nil {
			expr = borrowedReturn(ctx, stmt.Results, 0, expr, o.lowerValueForTarget(ctx, stmt.Results[0], returnType, expr))
			if genericCallResultUsesTypeParam(ctx, stmt.Results[0]) {
				expr = "(" + expr + " as " + o.tsTypeFor(ctx, returnType) + ")"
			}
		}
		expr = elideTailReturnAwait(ctx, stmt.Results[0], expr)
		return "return " + expr, diagnostics
	}
	parts := make([]string, 0, len(stmt.Results))
	var diagnostics []Diagnostic
	for idx, result := range stmt.Results {
		expr, exprDiagnostics := o.lowerExpr(ctx, result)
		diagnostics = append(diagnostics, exprDiagnostics...)
		if ctx.signature != nil && ctx.signature.Results() != nil && idx < ctx.signature.Results().Len() {
			expr = borrowedReturn(ctx, stmt.Results, idx, expr, o.lowerValueForTarget(ctx, result, ctx.signature.Results().At(idx).Type(), expr))
		}
		parts = append(parts, expr)
	}
	return "return [" + strings.Join(parts, ", ") + "]", diagnostics
}

// newDeferState returns the state to lower the deferred calls of body with.
func newDeferState(body *ast.BlockStmt) *loweredDeferState {
	return &loweredDeferState{used: body != nil && jumpsBackOverDefer(body)}
}

// jumpsBackOverDefer reports whether a loop or a goto of body may run a defer
// statement before a return above it, which is lowered first.
func jumpsBackOverDefer(body *ast.BlockStmt) bool {
	if body == nil {
		return false
	}
	var defers, jumps bool
	walkDeferJumpStmts(body.List, false, &defers, &jumps)
	return defers && jumps
}

// walkDeferJumpStmts walks statements without descending into expressions or
// nested function literals, since defer and goto only occur as statements.
func walkDeferJumpStmts(stmts []ast.Stmt, loop bool, defers, jumps *bool) {
	for _, stmt := range stmts {
		if *defers && *jumps {
			return
		}
		walkDeferJumpStmt(stmt, loop, defers, jumps)
	}
}

func walkDeferJumpStmt(stmt ast.Stmt, loop bool, defers, jumps *bool) {
	if stmt == nil || (*defers && *jumps) {
		return
	}
	switch typed := stmt.(type) {
	case *ast.DeferStmt:
		*defers = true
		if loop {
			*jumps = true
		}
	case *ast.BranchStmt:
		if typed.Tok == token.GOTO {
			*jumps = true
		}
	case *ast.BlockStmt:
		walkDeferJumpStmts(typed.List, loop, defers, jumps)
	case *ast.IfStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, loop, defers, jumps)
		}
		walkDeferJumpStmt(typed.Else, loop, defers, jumps)
	case *ast.ForStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, true, defers, jumps)
		}
	case *ast.RangeStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, true, defers, jumps)
		}
	case *ast.SwitchStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, loop, defers, jumps)
		}
	case *ast.TypeSwitchStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, loop, defers, jumps)
		}
	case *ast.SelectStmt:
		if typed.Body != nil {
			walkDeferJumpStmts(typed.Body.List, loop, defers, jumps)
		}
	case *ast.CaseClause:
		walkDeferJumpStmts(typed.Body, loop, defers, jumps)
	case *ast.CommClause:
		walkDeferJumpStmts(typed.Body, loop, defers, jumps)
	case *ast.LabeledStmt:
		walkDeferJumpStmt(typed.Stmt, loop, defers, jumps)
	}
}

func (o *LoweringOwner) returnNeedsNamedResultDefer(ctx lowerFileContext) bool {
	return ctx.deferState != nil && ctx.deferState.used && signatureHasNamedResults(ctx.signature)
}

// lowerNamedResultDeferReturnStmt sets the named results to the returned
// values, if any, runs the deferred calls, which can change them, and returns
// them.
func (o *LoweringOwner) lowerNamedResultDeferReturnStmt(ctx lowerFileContext, stmt *ast.ReturnStmt) (string, []Diagnostic) {
	var lines []string
	var value string
	var diagnostics []Diagnostic
	if len(stmt.Results) != 0 {
		lines, value, diagnostics = o.lowerNamedResultReturnValue(ctx, stmt)
	}
	return strings.Join(append(lines, o.lowerNamedResultsReturn(ctx, value)), "\n"), diagnostics
}

// lowerNamedResultsReturn runs the deferred calls, if they can change the named
// results, and returns those. A blank result is returned from value.
func (o *LoweringOwner) lowerNamedResultsReturn(ctx lowerFileContext, value string) string {
	text := ""
	if o.returnNeedsNamedResultDefer(ctx) {
		text = o.lowerDeferDisposeStmt(ctx) + "\n"
	}
	result, _ := o.lowerNamedResultReturnWithExplicitTemp(ctx, value)
	return text + "return " + result
}

// lowerNamedResultReturnValue lowers the operands of a return statement and
// sets the named results to them. It returns the statements and the variable
// that holds the returned value.
func (o *LoweringOwner) lowerNamedResultReturnValue(ctx lowerFileContext, stmt *ast.ReturnStmt) ([]string, string, []Diagnostic) {
	// Every operand is evaluated before the first result is set.
	lines, value, diagnostics := o.lowerReturnValue(ctx, stmt)
	temp := ctx.tempName("Return")
	lines = append(lines, "const "+temp+": "+o.tsSignatureResultFor(ctx, ctx.signature)+" = "+value)

	// A blank result has no variable to set.
	results := ctx.signature.Results()
	for idx := range results.Len() {
		result := results.At(idx)
		if result.Name() == "_" {
			continue
		}
		target := safeIdentifier(result.Name())
		if ctx.model.objectNeedsVarRef(result) {
			target += ".value"
		}
		source := temp
		if results.Len() > 1 {
			source += "[" + strconv.Itoa(idx) + "]"
		}
		lines = append(lines, target+" = "+source)
	}
	return lines, temp, diagnostics
}

// lowerReturnValue lowers the operands of a return statement to the value that
// the function returns, a tuple if it has several results, and the statements
// that the value depends on, if any.
func (o *LoweringOwner) lowerReturnValue(ctx lowerFileContext, stmt *ast.ReturnStmt) ([]string, string, []Diagnostic) {
	// A call can return all of the results.
	results := ctx.signature.Results()
	if len(stmt.Results) == 1 && results.Len() > 1 {
		expr, diagnostics := o.lowerExpr(ctx, stmt.Results[0])
		if prefix, tuple, ok := o.lowerTupleReturnValue(ctx, stmt.Results[0], expr); ok {
			return []string{prefix}, tuple, diagnostics
		}
		return nil, expr, diagnostics
	}

	// Each operand converts to the type of its result.
	values := make([]string, 0, len(stmt.Results))
	var diagnostics []Diagnostic
	for idx, operand := range stmt.Results {
		expr, exprDiagnostics := o.lowerExpr(ctx, operand)
		diagnostics = append(diagnostics, exprDiagnostics...)
		values = append(values, o.lowerValueForTarget(ctx, operand, results.At(idx).Type(), expr))
	}
	if len(values) == 1 {
		return nil, values[0], diagnostics
	}
	return nil, "[" + strings.Join(values, ", ") + "]", diagnostics
}

// signatureHasNamedResults reports whether the results of signature are
// named, if only as blank.
func signatureHasNamedResults(signature *types.Signature) bool {
	return signature != nil && signature.Results().Len() != 0 && signature.Results().At(0).Name() != ""
}

// signatureHasUnsetResults reports whether some result of signature is unnamed
// or blank, so that no variable holds it.
func signatureHasUnsetResults(signature *types.Signature) bool {
	if signature == nil {
		return false
	}
	for result := range signature.Results().Variables() {
		if result.Name() == "" || result.Name() == "_" {
			return true
		}
	}
	return false
}

// namedResultShadowAliases names the variables that exprs declare and that hide
// a named result of the enclosing function.
func namedResultShadowAliases(ctx lowerFileContext, exprs ...ast.Expr) map[types.Object]string {
	if ctx.signature == nil {
		return nil
	}
	var aliases map[types.Object]string
	for _, expr := range exprs {
		ident, ok := expr.(*ast.Ident)
		if !ok {
			continue
		}
		if def := ctx.semPkg.source.TypesInfo.Defs[ident]; def != nil && shadowsNamedResult(ctx, def) {
			if aliases == nil {
				aliases = make(map[types.Object]string)
			}
			aliases[def] = ctx.tempName("Shadow")
		}
	}
	return aliases
}

// shadowsNamedResult reports whether def hides a named result of the enclosing
// function. A return in the scope of def can set that result, so def needs
// another name in TypeScript.
func shadowsNamedResult(ctx lowerFileContext, def types.Object) bool {
	if ctx.signature == nil {
		return false
	}
	for result := range ctx.signature.Results().Variables() {
		if result.Name() == def.Name() && result != def {
			return true
		}
	}
	return false
}

func (o *LoweringOwner) lowerNamedResultReturnWithExplicitTemp(ctx lowerFileContext, explicitTemp string) (string, bool) {
	if explicitTemp == "" {
		return o.lowerNamedResultReturn(ctx)
	}
	parts := make([]string, 0, ctx.signature.Results().Len())
	hasNamedResult := false
	multi := ctx.signature.Results().Len() > 1
	for idx := range ctx.signature.Results().Len() {
		result := ctx.signature.Results().At(idx)
		name := result.Name()
		if name == "" || name == "_" {
			source := explicitTemp
			if multi {
				source += "[" + strconv.Itoa(idx) + "]"
			}
			parts = append(parts, source)
			if name != "" {
				hasNamedResult = true
			}
			continue
		}
		hasNamedResult = true
		parts = append(parts, o.lowerNamedResultValue(ctx, result))
	}
	if !hasNamedResult {
		return "", false
	}
	if len(parts) == 1 {
		return parts[0], true
	}
	return "[" + strings.Join(parts, ", ") + "]", true
}

// lowerDeferDisposeStmt runs the deferred calls before a return. An async
// function awaits them even if none has suspended so far, since a defer
// statement further down can make the stack async.
func (o *LoweringOwner) lowerDeferDisposeStmt(ctx lowerFileContext) string {
	if ctx.asyncFunction || ctx.deferState != nil && ctx.deferState.async {
		return "await __defer.dispose()"
	}
	return "__defer.dispose()"
}

func (o *LoweringOwner) lowerBodylessReturnStmt(ctx lowerFileContext, signature *types.Signature) (string, bool) {
	if signature.Results().Len() == 0 {
		return "", false
	}
	if signature.Results().Len() == 1 {
		result := signature.Results().At(0)
		return "return " + o.lowerDeclarationZeroValueExpr(ctx, result.Type()), true
	}
	results := make([]string, 0, signature.Results().Len())
	for result := range signature.Results().Variables() {
		results = append(results, o.lowerDeclarationZeroValueExpr(ctx, result.Type()))
	}
	return "return [" + strings.Join(results, ", ") + "]", true
}

// lowerRangeFuncReturnStmt lowers a return in the body of a range over a
// function: it records the return for the statement after the loop and stops
// the iterator. Named results are set here, as Go does, so that the iterator
// and the deferred calls see them and can change them before they are returned.
func (o *LoweringOwner) lowerRangeFuncReturnStmt(ctx lowerFileContext, stmt *ast.ReturnStmt) (string, []Diagnostic) {
	branch := ctx.rangeBranch
	ctx = ctx.withoutRangeBranch()
	var lines []string
	var diagnostics []Diagnostic
	if len(stmt.Results) != 0 {
		var value string
		if signatureHasNamedResults(ctx.signature) {
			lines, value, diagnostics = o.lowerNamedResultReturnValue(ctx, stmt)
		} else {
			lines, value, diagnostics = o.lowerReturnValue(ctx, stmt)
		}
		if branch.value != "" {
			lines = append(lines, branch.value+" = "+value)
		}
	} else if branch.value != "" {
		if result, ok := o.lowerNamedResultReturn(ctx); ok {
			lines = append(lines, branch.value+" = "+result)
		}
	}
	lines = append(lines, branch.hasReturn+" = true", "return false")
	return strings.Join(lines, "\n"), diagnostics
}

// lowerRangeFuncPendingReturn resumes a return recorded by branch after its
// loop, in the body of the loop around it or in the function itself.
func (o *LoweringOwner) lowerRangeFuncPendingReturn(ctx lowerFileContext, branch *loweredRangeBranch) string {
	// The body of another range over a function passes the return on.
	if parent := ctx.rangeBranch; parent != nil {
		text := parent.hasReturn + " = true\n"
		if parent.value != "" {
			text += parent.value + " = " + branch.value + "!\n"
		}
		return text + "return false"
	}

	// The function returns its named results as they are by now.
	value := branch.value
	if value != "" {
		value += "!"
	}
	if signatureHasNamedResults(ctx.signature) {
		return o.lowerNamedResultsReturn(ctx, value)
	}
	return strings.TrimSpace("return " + value)
}

// elideTailReturnAwait drops tail await only after the caller is already known
// async. Function literal lowering still uses await as evidence that the
// generated callback itself must become async.
func elideTailReturnAwait(ctx lowerFileContext, result ast.Expr, expr string) string {
	if !ctx.asyncFunction || ctx.deferState != nil && ctx.deferState.used {
		return expr
	}
	if _, ok := unwrapParenExpr(result).(*ast.CallExpr); !ok {
		return expr
	}
	if call, ok := conditionalAwaitCall(expr); ok {
		return call
	}
	return strings.TrimPrefix(expr, "await ")
}

// conditionalAwaitCall returns the call of a conditional await made by
// conditionalAwait, so that it can be returned without awaiting it.
func conditionalAwaitCall(expr string) (string, bool) {
	// The wrapper is the text conditionalAwait puts around the call, with
	// the assertion of a result type dropped, since the returned call is
	// checked against the result type of the function that returns it.
	t := conditionalAwaitTemp
	prefix := "(" + t + " = "
	suffix := ", " + t + " instanceof Promise ? await " + t + " : " + t + ")"

	// Only an assertion around the whole of the wrapper is dropped: in
	// (wrapper as T).M(), the wrapper is the operand of a call, which
	// would be lost with the rest of the expression after it.
	if typed, ok := strings.CutPrefix(expr, "("); ok && strings.HasPrefix(typed, prefix) && closingParen(expr) == len(expr)-1 {
		if end := strings.LastIndex(typed, suffix+" as "); end >= 0 {
			expr = typed[:end+len(suffix)]
		}
	}
	if !strings.HasPrefix(expr, prefix) || !strings.HasSuffix(expr, suffix) {
		return "", false
	}
	call := expr[len(prefix) : len(expr)-len(suffix)]

	// A nested conditional await would make the call text ambiguous.
	if strings.Contains(call, suffix) {
		return "", false
	}
	return call, true
}

// closingParen returns the index of the parenthesis that closes the one
// that expr starts with, skipping string literals, or -1.
func closingParen(expr string) int {
	depth := 0
	var quote byte
	for i := 0; i < len(expr); i++ {
		c := expr[i]
		switch {
		case quote != 0:
			if c == '\\' {
				i++
			} else if c == quote {
				quote = 0
			}
		case c == '"' || c == '\'' || c == '`':
			quote = c
		case c == '(':
			depth++
		case c == ')':
			depth--
			if depth == 0 {
				return i
			}
		}
	}
	return -1
}

func singleReturnType(ctx lowerFileContext) types.Type {
	if ctx.signature == nil || ctx.signature.Results() == nil || ctx.signature.Results().Len() != 1 {
		return nil
	}
	return ctx.signature.Results().At(0).Type()
}

func (o *LoweringOwner) lowerTupleReturnExpr(ctx lowerFileContext, expr ast.Expr, value string) (string, bool) {
	prefix, tuple, ok := o.lowerTupleReturnValue(ctx, expr, value)
	if !ok {
		return "", false
	}
	return prefix + "\nreturn " + tuple, true
}

func (o *LoweringOwner) lowerTupleReturnValue(ctx lowerFileContext, expr ast.Expr, value string) (string, string, bool) {
	if ctx.signature == nil || ctx.signature.Results() == nil || ctx.signature.Results().Len() < 2 {
		return "", "", false
	}
	sourceResults := tupleResultTypes(ctx, expr)
	if sourceResults == nil || sourceResults.Len() != ctx.signature.Results().Len() {
		return "", "", false
	}
	temp := ctx.tempName("Return")
	genericResults := genericCallTupleResultTypeParamIndexes(ctx, expr)
	parts := make([]string, 0, sourceResults.Len())
	changed := false
	for idx := range sourceResults.Len() {
		part := temp + "[" + strconv.Itoa(idx) + "]"
		targetType := ctx.signature.Results().At(idx).Type()
		converted := part
		if !sameIntegerRepresentation(targetType, sourceResults.At(idx).Type()) {
			converted = o.lowerValueForTargetTypes(ctx, targetType, sourceResults.At(idx).Type(), part, false)
		}
		if genericResults[idx] {
			converted = "(" + converted + " as " + o.tsTypeFor(ctx, targetType) + ")"
		}
		if converted != part {
			changed = true
		}
		part = converted
		parts = append(parts, part)
	}
	if !changed {
		return "", "", false
	}
	return "const " + temp + " = " + value, "[" + strings.Join(parts, ", ") + "]", true
}

func tupleResultTypes(ctx lowerFileContext, expr ast.Expr) *types.Tuple {
	if tuple, ok := ctx.semPkg.source.TypesInfo.TypeOf(expr).(*types.Tuple); ok {
		return tuple
	}
	// A conversion to a function type yields one function value, not the
	// results of its signature.
	call, ok := ast.Unparen(expr).(*ast.CallExpr)
	if !ok || ctx.semPkg.source.TypesInfo.Types[call.Fun].IsType() {
		return nil
	}
	signature := callTargetSignature(ctx, call.Fun)
	if signature == nil || signature.Results() == nil || signature.Results().Len() < 2 {
		return nil
	}
	return signature.Results()
}

func genericCallResultUsesTypeParam(ctx lowerFileContext, expr ast.Expr) bool {
	call, ok := ast.Unparen(expr).(*ast.CallExpr)
	if !ok {
		return false
	}
	signature := genericFunctionSignatureForCall(ctx, call.Fun)
	if signature == nil {
		signature = sourceFunctionSignatureForCall(ctx, call.Fun)
	}
	if signature == nil || signature.Results() == nil || signature.Results().Len() != 1 {
		return false
	}
	return typeContainsTypeParam(signature.Results().At(0).Type())
}

// genericCallResultUninferred reports whether expr calls a generic function
// whose one result uses a type parameter that none of its parameters use.
// TypeScript infers such a type parameter as unknown, since the call passes
// its type arguments as values.
func genericCallResultUninferred(ctx lowerFileContext, expr ast.Expr) bool {
	// Only a call of a generic function has type parameters to infer.
	call, ok := ast.Unparen(expr).(*ast.CallExpr)
	if !ok {
		return false
	}
	signature := genericFunctionSignatureForCall(ctx, call.Fun)
	if signature == nil || signature.Results().Len() != 1 {
		return false
	}

	// Each one that the result uses must be in a parameter.
	for param := range signature.TypeParams().TypeParams() {
		matches := func(typ types.Type) bool { return typ == param }
		inferred := !typeRefersTo(signature.Results().At(0).Type(), matches)
		for v := range signature.Params().Variables() {
			inferred = inferred || typeRefersTo(v.Type(), matches)
		}
		if !inferred {
			return true
		}
	}
	return false
}

func genericCallTupleResultTypeParamIndexes(ctx lowerFileContext, expr ast.Expr) map[int]bool {
	call, ok := ast.Unparen(expr).(*ast.CallExpr)
	if !ok {
		return nil
	}
	signature := genericFunctionSignatureForCall(ctx, call.Fun)
	if signature == nil {
		signature = sourceFunctionSignatureForCall(ctx, call.Fun)
	}
	if signature == nil || signature.Results() == nil || signature.Results().Len() < 2 {
		return nil
	}
	indexes := make(map[int]bool)
	for idx := range signature.Results().Len() {
		if typeContainsTypeParam(signature.Results().At(idx).Type()) {
			indexes[idx] = true
		}
	}
	return indexes
}

func genericFunctionSignatureForCall(ctx lowerFileContext, fun ast.Expr) *types.Signature {
	for {
		switch typed := ast.Unparen(fun).(type) {
		case *ast.IndexExpr:
			fun = typed.X
		case *ast.IndexListExpr:
			fun = typed.X
		default:
			return genericFunctionSignature(ctx, fun)
		}
	}
}

func sourceFunctionSignatureForCall(ctx lowerFileContext, fun ast.Expr) *types.Signature {
	for {
		switch typed := ast.Unparen(fun).(type) {
		case *ast.IndexExpr:
			fun = typed.X
		case *ast.IndexListExpr:
			fun = typed.X
		default:
			if ctx.semPkg == nil || ctx.semPkg.source == nil {
				return nil
			}
			fn := calledFunction(ctx.semPkg.source, fun)
			if fn == nil {
				return nil
			}
			if origin := fn.Origin(); origin != nil {
				fn = origin
			}
			signature, _ := fn.Type().(*types.Signature)
			return signature
		}
	}
}

func (o *LoweringOwner) lowerNamedResults(ctx lowerFileContext, signature *types.Signature) []loweredNamedResult {
	if signature == nil || signature.Results() == nil {
		return nil
	}
	results := make([]loweredNamedResult, 0, signature.Results().Len())
	for result := range signature.Results().Variables() {
		name := result.Name()
		if name == "" || name == "_" {
			continue
		}
		needsVarRef := ctx.model.objectNeedsVarRef(result)
		zero := o.lowerDeclarationZeroValueExpr(ctx, result.Type())
		returnExpr := safeIdentifier(name)
		if needsVarRef {
			zero = o.runtimeOwner.QualifiedHelper(RuntimeHelperVarRef) + "(" + zero + ")"
			returnExpr += ".value"
		}
		typ := o.tsVariableTypeFor(ctx, result.Type(), needsVarRef)
		if o.inferredValueType(zero) == typ {
			typ = ""
		}
		results = append(results, loweredNamedResult{
			name:       safeIdentifier(name),
			typ:        typ,
			zero:       zero,
			returnExpr: returnExpr,
		})
	}
	return results
}

func (o *LoweringOwner) lowerNamedResultReturn(ctx lowerFileContext) (string, bool) {
	if ctx.signature == nil || ctx.signature.Results() == nil || ctx.signature.Results().Len() == 0 {
		return "", false
	}
	parts := make([]string, 0, ctx.signature.Results().Len())
	hasNamedResult := false
	for result := range ctx.signature.Results().Variables() {
		name := result.Name()
		if name == "" {
			parts = append(parts, o.lowerDeclarationZeroValueExpr(ctx, result.Type()))
			continue
		}
		hasNamedResult = true
		if name == "_" {
			parts = append(parts, o.lowerDeclarationZeroValueExpr(ctx, result.Type()))
			continue
		}
		parts = append(parts, o.lowerNamedResultValue(ctx, result))
	}
	if !hasNamedResult {
		return "", false
	}
	if len(parts) == 1 {
		return parts[0], true
	}
	return "[" + strings.Join(parts, ", ") + "]", true
}

// lowerNamedResultValue returns the value of a named result to return. A
// struct or array result that another reference can reach, through its
// address or a function literal, is copied, so that the caller gets a value
// of its own.
func (o *LoweringOwner) lowerNamedResultValue(ctx lowerFileContext, result *types.Var) string {
	// A variable reference result is read through its value.
	value := safeIdentifier(result.Name())
	if ctx.model.objectNeedsVarRef(result) {
		value += ".value"
	}

	// Only a struct or array result that another reference can reach is copied.
	if !isStructValueType(result.Type()) && !isArrayType(result.Type()) {
		return value
	}
	if !ctx.model.objectNeedsVarRef(result) && !namedResultUsedInFuncLit(ctx, result) {
		return value
	}
	return o.lowerValueForTargetTypes(ctx, result.Type(), result.Type(), value, true)
}

// namedResultUsedInFuncLit reports whether a function literal in the function
// that declares result refers to it.
func namedResultUsedInFuncLit(ctx lowerFileContext, result *types.Var) bool {
	// Without the syntax, assume that a function literal uses the result.
	if ctx.file == nil || ctx.semPkg == nil || ctx.semPkg.source == nil {
		return true
	}

	// Find the body of the function that declares the result.
	var body *ast.BlockStmt
	ast.Inspect(ctx.file, func(node ast.Node) bool {
		if body != nil || node == nil || node.Pos() > result.Pos() || node.End() <= result.Pos() {
			return false
		}
		switch typed := node.(type) {
		case *ast.FuncDecl:
			if typed.Body != nil && typed.Type.Pos() <= result.Pos() && result.Pos() < typed.Type.End() {
				body = typed.Body
			}
		case *ast.FuncLit:
			if typed.Type.Pos() <= result.Pos() && result.Pos() < typed.Type.End() {
				body = typed.Body
			}
		}
		return body == nil
	})
	if body == nil {
		return true
	}

	// Look for a use of the result inside a function literal of the body.
	info := ctx.semPkg.source.TypesInfo
	used := false
	ast.Inspect(body, func(node ast.Node) bool {
		// Stop at the first use.
		if used {
			return false
		}

		lit, ok := node.(*ast.FuncLit)
		if !ok {
			return true
		}

		// A function literal that mentions the result uses it.
		ast.Inspect(lit.Body, func(node ast.Node) bool {
			if ident, ok := node.(*ast.Ident); ok && info.Uses[ident] == result {
				used = true
			}
			return !used
		})
		return false
	})
	return used
}

// recoverReturnStmt builds the return statement a defer+recover function runs
// after its deferred recover() swallows a panic: the named results, the zero
// values for unnamed results, or an empty string for a void function (which
// falls through and returns undefined).
func (o *LoweringOwner) recoverReturnStmt(ctx lowerFileContext, signature *types.Signature) string {
	if signature == nil || signature.Results() == nil || signature.Results().Len() == 0 {
		return ""
	}
	if expr, ok := o.lowerNamedResultReturn(ctx); ok {
		return "return " + expr
	}
	if zeroReturn, ok := o.lowerBodylessReturnStmt(ctx, signature); ok {
		return zeroReturn
	}
	return ""
}

func (o *LoweringOwner) lowerForStmt(ctx lowerFileContext, stmt *ast.ForStmt) (loweredStmt, []Diagnostic) {
	bodyCtx := ctx.withoutRangeLoopBranches().withoutLoopLabel()
	loopLabel := ""
	if !ctx.noGoto && stmtsWrapGotoLoop(stmt.Body.List, true) {
		loopLabel = ctx.tempName("Loop")
		bodyCtx = bodyCtx.withLoopLabel(loopLabel)
	}
	initCtx := ctx
	loopCtx := ctx
	var initPrelude []loweredStmt
	if assign, ok := stmt.Init.(*ast.AssignStmt); ok && assign.Tok == token.DEFINE {
		oldAliases, newAliases, prelude := o.lowerShortDeclShadowAliases(ctx, assign)
		if len(oldAliases) != 0 || len(newAliases) != 0 {
			initCtx = ctx.withIdentAliases(oldAliases).withIdentRefAliases(newAliases)
			loopCtx = ctx.withIdentRefAliases(newAliases)
			bodyCtx = bodyCtx.withIdentRefAliases(newAliases)
			initPrelude = prelude
		}
	}

	// The slices that the loop indexes read their windows once (see
	// loopSliceWindows), declared in the init clause, which must then be
	// empty or a declaration.
	windows, windowDecls := o.loopSliceWindows(ctx, stmt, nil, "", stmt.Init, stmt.Cond, stmt.Post, stmt.Body)
	if stmt.Init == nil && stmt.Post == nil {
		// A loop with only a condition reads its windows in the init clause
		// of a for loop.
		loopCtx = loopCtx.withLoopSliceWindows(windows)
		bodyCtx = bodyCtx.withLoopSliceWindows(windows)
		cond := "true"
		var diagnostics []Diagnostic
		if stmt.Cond != nil {
			var condDiagnostics []Diagnostic
			cond, condDiagnostics = o.lowerExpr(loopCtx, stmt.Cond)
			diagnostics = append(diagnostics, condDiagnostics...)
		}
		body, bodyDiagnostics := o.lowerBlock(bodyCtx, stmt.Body)
		diagnostics = append(diagnostics, bodyDiagnostics...)

		// The loop runs while its condition holds.
		text := "while (" + cond + ")"
		if len(windowDecls) != 0 {
			text = "for (let " + strings.Join(windowDecls, ", ") + "; " + cond + "; )"
		}
		if loopLabel != "" {
			text = loopLabel + ": " + text
		}
		return loweredStmt{
			hasBlock: true,
			text:     text,
			children: body,
		}, diagnostics
	}

	// Other loops lower their three clauses into a for loop.
	init := ""
	var diagnostics []Diagnostic
	if stmt.Init != nil {
		lowered, initDiagnostics := o.lowerForInitStmt(initCtx, stmt.Init)
		diagnostics = append(diagnostics, initDiagnostics...)
		init = lowered
	}

	// The windows join an init clause that is empty or a declaration.
	if withWindows, ok := prependLoopInit(init, windowDecls); ok {
		init = withWindows
		loopCtx = loopCtx.withLoopSliceWindows(windows)
		bodyCtx = bodyCtx.withLoopSliceWindows(windows)
	}

	// The condition and post statement read through the windows.
	cond := ""
	if stmt.Cond != nil {
		var condDiagnostics []Diagnostic
		cond, condDiagnostics = o.lowerExpr(loopCtx, stmt.Cond)
		diagnostics = append(diagnostics, condDiagnostics...)
	}
	post := ""
	if stmt.Post != nil {
		lowered, postDiagnostics := o.lowerForPostStmt(loopCtx, stmt.Post)
		diagnostics = append(diagnostics, postDiagnostics...)
		post = lowered
	}

	// So does the body, which the init prelude, if any, precedes.
	body, bodyDiagnostics := o.lowerBlock(bodyCtx, stmt.Body)
	diagnostics = append(diagnostics, bodyDiagnostics...)
	text := "for (" + init + "; " + cond + "; " + post + ")"
	if loopLabel != "" {
		text = loopLabel + ": " + text
	}
	forStmt := loweredStmt{
		hasBlock: true,
		text:     text,
		children: body,
	}
	if len(initPrelude) != 0 {
		return loweredStmt{children: append(initPrelude, forStmt)}, diagnostics
	}
	return forStmt, diagnostics
}

func (o *LoweringOwner) lowerForInitStmt(ctx lowerFileContext, stmt ast.Stmt) (string, []Diagnostic) {
	assign, ok := stmt.(*ast.AssignStmt)
	if !ok {
		lowered, diagnostics := o.lowerStmt(ctx, stmt)
		if len(lowered) == 0 {
			return "", diagnostics
		}
		return strings.TrimSuffix(lowered[0].text, ";"), diagnostics
	}
	if assign.Tok == token.DEFINE && len(assign.Rhs) > 1 && len(assign.Lhs) == len(assign.Rhs) {
		parts := make([]string, 0, len(assign.Lhs))
		var diagnostics []Diagnostic
		for idx, lhs := range assign.Lhs {
			if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
				continue
			}
			left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, true)
			right, rightDiagnostics := o.lowerExpr(ctx, assign.Rhs[idx])
			diagnostics = append(diagnostics, leftDiagnostics...)
			diagnostics = append(diagnostics, rightDiagnostics...)
			right = o.lowerDeclaredValue(ctx, lhs, right)
			parts = append(parts, left+o.shortDeclTypeAnnotation(ctx, lhs, assign.Rhs[idx])+" = "+right)
		}
		return "let " + strings.Join(parts, ", "), diagnostics
	}
	if commaOkAssignsValue(ctx, assign) {
		return o.lowerForClauseStmts(ctx, assign)
	}
	if len(assign.Rhs) == 1 && len(assign.Lhs) > 1 {
		right, diagnostics := o.lowerTupleExpr(ctx, assign.Rhs[0])
		lefts := make([]string, 0, len(assign.Lhs))
		for _, lhs := range assign.Lhs {
			if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
				lefts = append(lefts, "")
				continue
			}
			left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, assign.Tok == token.DEFINE)
			diagnostics = append(diagnostics, leftDiagnostics...)
			lefts = append(lefts, left)
		}
		if assign.Tok == token.DEFINE {
			if allShortAssignTargetsNew(ctx, assign.Lhs) && !o.tupleDeclarationNeedsElementStatements(ctx, assign) {
				return "let [" + strings.Join(lefts, ", ") + "] = " + right, diagnostics
			}
			tempName := ctx.tempName("Tuple")
			parts := []string{tempName + " = " + right}
			for idx, lhs := range assign.Lhs {
				if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
					continue
				}
				value := o.lowerTupleAssignmentValueForTarget(ctx, assign, lhs, idx, tempName+"["+strconv.Itoa(idx)+"]")
				value = o.lowerDeclaredValue(ctx, lhs, value)
				parts = append(parts, lefts[idx]+o.shortDeclTypeAnnotation(ctx, lhs, nil)+" = "+value)
			}
			return "let " + strings.Join(parts, ", "), diagnostics
		}
		return "[" + strings.Join(lefts, ", ") + "] = " + right, diagnostics
	}
	lowered, diagnostics := o.lowerStmt(ctx, stmt)
	if len(lowered) == 0 {
		return "", diagnostics
	}
	return strings.TrimSuffix(lowered[0].text, ";"), diagnostics
}

func (o *LoweringOwner) lowerForPostStmt(ctx lowerFileContext, stmt ast.Stmt) (string, []Diagnostic) {
	if assign, ok := stmt.(*ast.AssignStmt); ok && len(assign.Rhs) == 1 && len(assign.Lhs) > 1 && !commaOkAssignsValue(ctx, assign) {
		right, diagnostics := o.lowerTupleExpr(ctx, assign.Rhs[0])
		lefts := make([]string, 0, len(assign.Lhs))
		for _, lhs := range assign.Lhs {
			if ident, ok := lhs.(*ast.Ident); ok && ident.Name == "_" {
				lefts = append(lefts, "")
				continue
			}
			left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, false)
			diagnostics = append(diagnostics, leftDiagnostics...)
			lefts = append(lefts, left)
		}
		return "[" + strings.Join(lefts, ", ") + "] = " + right, diagnostics
	}
	if assign, ok := stmt.(*ast.AssignStmt); ok && assign.Tok == token.ASSIGN && len(assign.Rhs) > 1 && len(assign.Rhs) == len(assign.Lhs) {
		lefts := make([]string, 0, len(assign.Lhs))
		rights := make([]string, 0, len(assign.Rhs))
		var diagnostics []Diagnostic
		for _, lhs := range assign.Lhs {
			left, leftDiagnostics := o.lowerAssignmentTarget(ctx, lhs, false)
			diagnostics = append(diagnostics, leftDiagnostics...)
			lefts = append(lefts, left)
		}
		for idx, rhs := range assign.Rhs {
			right, rightDiagnostics := o.lowerExpr(ctx, rhs)
			diagnostics = append(diagnostics, rightDiagnostics...)
			if idx < len(assign.Lhs) {
				targetType := ctx.semPkg.source.TypesInfo.TypeOf(assign.Lhs[idx])
				right = o.lowerValueForTarget(ctx, rhs, targetType, right)
			}
			rights = append(rights, right)
		}
		return "[" + strings.Join(lefts, ", ") + "] = [" + strings.Join(rights, ", ") + "]", diagnostics
	}

	return o.lowerForClauseStmts(ctx, stmt)
}

// commaOkAssignsValue reports whether assign assigns the struct or array value
// of a comma-ok read to a variable that exists already. In a clause of a for
// statement it is not lowered to an array pattern, which would make the
// variable the value that the interface or the map holds.
func commaOkAssignsValue(ctx lowerFileContext, assign *ast.AssignStmt) bool {
	if assign.Tok != token.ASSIGN || len(assign.Lhs) != 2 || len(assign.Rhs) != 1 || !isCommaOkRead(ctx, assign.Rhs[0]) {
		return false
	}
	if ident, ok := assign.Lhs[0].(*ast.Ident); ok && ident.Name == "_" {
		return false
	}
	typ := ctx.semPkg.source.TypesInfo.TypeOf(assign.Lhs[0])
	return typ != nil && holdsCopiedValue(typ)
}

// lowerForClauseStmts lowers stmt, in a clause of a for statement, which takes
// one expression.
func (o *LoweringOwner) lowerForClauseStmts(ctx lowerFileContext, stmt ast.Stmt) (string, []Diagnostic) {
	// A statement that lowers to one statement is the expression.
	lowered, diagnostics := o.lowerStmt(ctx, stmt)
	if len(lowered) == 0 {
		return "", diagnostics
	}
	if len(lowered) == 1 && len(lowered[0].children) == 0 {
		return strings.TrimSuffix(lowered[0].text, ";"), diagnostics
	}

	// Several statements, such as the temporaries of a compound assignment,
	// run in a function of their own.
	var body bytes.Buffer
	renderStmts(&body, lowered, 0)
	return minMaxIIFE([]string{strings.TrimSpace(body.String())}, o.nodeAwaits(ctx, stmt)), diagnostics
}

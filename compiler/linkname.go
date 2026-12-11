package compiler

import (
	"go/ast"
	"go/types"
	"strings"

	"golang.org/x/tools/go/packages"
)

// linknameDirectiveTarget returns the target symbol of the //go:linkname
// directive in decl's doc comment that names decl, such as
// "net/textproto.readMIMEHeader", or "" when there is none.
func linknameDirectiveTarget(decl *ast.FuncDecl) string {
	if decl.Doc == nil {
		return ""
	}
	for _, comment := range decl.Doc.List {
		directive, ok := strings.CutPrefix(comment.Text, "//go:linkname ")
		if !ok {
			continue
		}
		fields := strings.Fields(directive)
		if len(fields) == 2 && fields[0] == decl.Name.Name {
			return fields[1]
		}
	}
	return ""
}

// linknameGoTarget returns the Go function that the bodyless function decl
// of pkg pulls in by a //go:linkname directive, or nil. The target is a
// package-level function of a package pkg imports directly, with a signature
// identical to decl's, such as net/textproto.readMIMEHeader for
// mime/multipart.readMIMEHeader.
//
// GoScript compiles such a declaration as a call of its target: the semantic
// model records the call, so the declaration takes the target's async color,
// and lowering imports the module that declares the target. A target in a
// package outside the import list, a method, or a runtime symbol GoScript
// implements (see linknameRuntimeBodies) is not resolved here. Lowering
// calls only a target its program compiles from Go, not one of an override
// package.
func linknameGoTarget(pkg *packages.Package, decl *ast.FuncDecl) *types.Func {
	// Only a bodyless package function naming pkgpath.name qualifies.
	if pkg == nil || decl.Body != nil || decl.Recv != nil {
		return nil
	}
	target := linknameDirectiveTarget(decl)
	idx := strings.LastIndex(target, ".")
	if idx <= 0 || strings.ContainsAny(target, "()*") || linknameRuntimeBodies[target] != "" {
		return nil
	}
	imported := pkg.Imports[target[:idx]]
	if imported == nil || imported.Types == nil {
		return nil
	}

	// The target must be a function with the declaration's signature.
	fn, _ := imported.Types.Scope().Lookup(target[idx+1:]).(*types.Func)
	local, _ := pkg.TypesInfo.Defs[decl.Name].(*types.Func)
	if fn == nil || local == nil || !types.Identical(fn.Type(), local.Type()) {
		return nil
	}
	return fn
}

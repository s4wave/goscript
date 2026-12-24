package compiler

import (
	"go/types"
	"slices"
)

// typeIsHoistable reports whether the runtime descriptors of the type can be
// hoisted to the top level of the file (see hoistStatic): it has no type
// parameters and refers to no named types declared inside a function.
func typeIsHoistable(typ types.Type) bool {
	return !typeRefersTo(typ, func(typ types.Type) bool {
		switch typ := typ.(type) {
		case *types.TypeParam:
			return true
		case *types.Named:
			return localNamedType(typ)
		}
		return false
	})
}

// typeContainsTypeParam reports whether the type refers to a type parameter.
func typeContainsTypeParam(typ types.Type) bool {
	return typeRefersTo(typ, func(typ types.Type) bool {
		_, ok := typ.(*types.TypeParam)
		return ok
	})
}

// typeRefersTo reports whether matches holds for typ or for a type it is made
// of: an element, field, parameter, result, method or type argument, or what
// the underlying type of a local or generic type is made of. The underlying
// type of any other named type cannot refer to a type parameter or a local
// type except through the type arguments, so it is not visited.
func typeRefersTo(typ types.Type, matches func(typ types.Type) bool) bool {
	// Only a named type can refer to itself.
	var seen []*types.Named
	var visit func(typ types.Type) bool
	visitTuple := func(tuple *types.Tuple) bool {
		for v := range tuple.Variables() {
			if visit(v.Type()) {
				return true
			}
		}
		return false
	}
	visit = func(typ types.Type) bool {
		if typ == nil {
			return false
		}
		typ = types.Unalias(typ)
		if matches(typ) {
			return true
		}
		switch typ := typ.(type) {
		case *types.Named:
			for arg := range typ.TypeArgs().Types() {
				if visit(arg) {
					return true
				}
			}
			generic := typ.TypeParams().Len() != 0 && typ.TypeArgs().Len() == 0
			if !generic && !localNamedType(typ) || slices.Contains(seen, typ) {
				return false
			}
			seen = append(seen, typ)
			return visit(typ.Underlying())
		case *types.Pointer:
			return visit(typ.Elem())
		case *types.Slice:
			return visit(typ.Elem())
		case *types.Array:
			return visit(typ.Elem())
		case *types.Chan:
			return visit(typ.Elem())
		case *types.Map:
			return visit(typ.Key()) || visit(typ.Elem())
		case *types.Struct:
			for field := range typ.Fields() {
				if visit(field.Type()) {
					return true
				}
			}
		case *types.Signature:
			return visitTuple(typ.Params()) || visitTuple(typ.Results())
		case *types.Interface:
			for method := range typ.Methods() {
				if visit(method.Type()) {
					return true
				}
			}
		}
		return false
	}
	return visit(typ)
}

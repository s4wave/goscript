package compiler

import (
	"go/types"
	"strconv"
	"strings"
)

// Function value shapes.
//
// A call through a function value reaches any function whose value the
// program takes with an assignable type. Assignable func types have
// identical underlying signatures, so the analysis groups calls and values by
// the shape of their signature, ignoring parameter names and receivers.
//
// A shape is a string, so that body summaries and fact digests can carry it.
// A type parameter is the wildcard "?", which matches any type: a generic
// function may be instantiated with any type argument, and matching ignores
// whether two occurrences of one type parameter bind the same type, which
// only matches more. A struct or interface type that mentions a type
// parameter is a wildcard as a whole. Two distinct types that print the same,
// such as local types of different functions, share a shape, which also only
// matches more.
//
// The grammar is a prefix tree: "?" for a wildcard, an atom written as its
// length, a colon and its text, or a parenthesized operator followed by its
// operands: "(*" elem ")", "([]" elem ")", "([N]" elem ")", "(map" key
// elem ")", "(chanD" elem ")", "(nNAME" args ")" for an instantiated named
// type, and "(fV,P,R" params results ")" for a signature, where V is 1 for a
// variadic signature and P and R count the params and results.

// funcShapeWildcard is the shape of a type parameter.
const funcShapeWildcard = "?"

// funcValueShape returns the shape of typ's underlying signature, or "" when
// typ is not a func type.
func funcValueShape(typ types.Type) string {
	// Only a func type has a shape.
	signature := signatureForType(typ)
	if signature == nil {
		return ""
	}
	var b strings.Builder
	b.Grow(64)
	writeSignatureShape(&b, signature)
	return b.String()
}

func writeShapeInt(b *strings.Builder, n int64) {
	var buf [20]byte
	b.Write(strconv.AppendInt(buf[:0], n, 10))
}

func writeShapeCountedString(b *strings.Builder, text string) {
	writeShapeInt(b, int64(len(text)))
	b.WriteByte(':')
	b.WriteString(text)
}

// writeSignatureShape writes the shape of signature without its receiver.
func writeSignatureShape(b *strings.Builder, signature *types.Signature) {
	// The operator carries the variadic flag and both counts.
	params, results := signature.Params(), signature.Results()
	b.WriteString("(f")
	if signature.Variadic() {
		b.WriteByte('1')
	} else {
		b.WriteByte('0')
	}
	b.WriteByte(',')
	writeShapeInt(b, int64(params.Len()))
	b.WriteByte(',')
	writeShapeInt(b, int64(results.Len()))

	// The operands are the parameter types, then the result types.
	for i := range params.Len() {
		b.WriteByte(' ')
		writeTypeShape(b, params.At(i).Type())
	}
	for i := range results.Len() {
		b.WriteByte(' ')
		writeTypeShape(b, results.At(i).Type())
	}
	b.WriteByte(')')
}

// writeTypeShape writes the shape of typ.
func writeTypeShape(b *strings.Builder, typ types.Type) {
	typ = types.Unalias(typ)
	switch typed := typ.(type) {
	case *types.Basic:
		writeShapeCountedString(b, typed.Name())
	case *types.TypeParam:
		b.WriteString(funcShapeWildcard)
	case *types.Pointer:
		b.WriteString("(* ")
		writeTypeShape(b, typed.Elem())
		b.WriteByte(')')
	case *types.Slice:
		b.WriteString("([] ")
		writeTypeShape(b, typed.Elem())
		b.WriteByte(')')
	case *types.Array:
		b.WriteString("([")
		writeShapeInt(b, typed.Len())
		b.WriteString("] ")
		writeTypeShape(b, typed.Elem())
		b.WriteByte(')')
	case *types.Map:
		b.WriteString("(map ")
		writeTypeShape(b, typed.Key())
		b.WriteByte(' ')
		writeTypeShape(b, typed.Elem())
		b.WriteByte(')')
	case *types.Chan:
		b.WriteString("(chan")
		writeShapeInt(b, int64(typed.Dir()))
		b.WriteByte(' ')
		writeTypeShape(b, typed.Elem())
		b.WriteByte(')')
	case *types.Signature:
		writeSignatureShape(b, typed)
	case *types.Named:
		writeNamedShape(b, typed)
	default:
		writeAtomShape(b, typ)
	}
}

// writeNamedShape writes a named type as an atom, or as an operator over its
// type arguments when it is an instance.
func writeNamedShape(b *strings.Builder, named *types.Named) {
	// A non-instantiated named type never mentions a type parameter and is an atom.
	args := named.TypeArgs()
	if args.Len() == 0 {
		if named.TypeParams().Len() == 0 {
			if obj := named.Obj(); obj != nil {
				name := obj.Name()
				if pkg := obj.Pkg(); pkg != nil {
					pkgPath := pkg.Path()
					writeShapeInt(b, int64(len(pkgPath)+1+len(name)))
					b.WriteByte(':')
					b.WriteString(pkgPath)
					b.WriteByte('.')
					b.WriteString(name)
					return
				}
				writeShapeCountedString(b, name)
				return
			}
		}
		writeShapeCountedString(b, types.TypeString(named, nil))
		return
	}
	b.WriteString("(n")
	writeShapeCountedString(b, types.TypeString(named.Origin(), nil))
	for i := range args.Len() {
		b.WriteByte(' ')
		writeTypeShape(b, args.At(i))
	}
	b.WriteByte(')')
}

// writeAtomShape writes typ as an atom, or as the wildcard when it mentions a
// type parameter.
func writeAtomShape(b *strings.Builder, typ types.Type) {
	if typeMentionsTypeParam(typ, nil) {
		b.WriteString(funcShapeWildcard)
		return
	}
	writeShapeCountedString(b, types.TypeString(typ, nil))
}

// typeMentionsTypeParam reports whether typ mentions a type parameter.
func typeMentionsTypeParam(typ types.Type, seen map[types.Type]bool) bool {
	if typ == nil {
		return false
	}
	if seen != nil && seen[typ] {
		return false
	}

	// Composite types mention what their parts mention.
	switch typed := types.Unalias(typ).(type) {
	case *types.Basic:
		return false
	case *types.TypeParam:
		return true
	case *types.Named:
		args := typed.TypeArgs()
		if args.Len() == 0 {
			return false
		}
		if seen == nil {
			seen = make(map[types.Type]bool)
		}
		seen[typ] = true
		for i := range args.Len() {
			if typeMentionsTypeParam(args.At(i), seen) {
				return true
			}
		}
		return false
	case *types.Struct:
		if typed.NumFields() == 0 {
			return false
		}
		if seen == nil {
			seen = make(map[types.Type]bool)
		}
		seen[typ] = true
		for i := range typed.NumFields() {
			if typeMentionsTypeParam(typed.Field(i).Type(), seen) {
				return true
			}
		}
		return false
	case *types.Interface:
		if typed.NumMethods() == 0 && typed.NumEmbeddeds() == 0 {
			return false
		}
		if seen == nil {
			seen = make(map[types.Type]bool)
		}
		seen[typ] = true
		for i := range typed.NumMethods() {
			if typeMentionsTypeParam(typed.Method(i).Type(), seen) {
				return true
			}
		}
		for i := range typed.NumEmbeddeds() {
			if typeMentionsTypeParam(typed.EmbeddedType(i), seen) {
				return true
			}
		}
		return false
	case *types.Signature:
		if seen == nil {
			seen = make(map[types.Type]bool)
		}
		seen[typ] = true
		return tupleMentionsTypeParam(typed.Params(), seen) || tupleMentionsTypeParam(typed.Results(), seen)
	case interface{ Elem() types.Type }:
		if seen == nil {
			seen = make(map[types.Type]bool)
		}
		seen[typ] = true
		if m, ok := typed.(*types.Map); ok && typeMentionsTypeParam(m.Key(), seen) {
			return true
		}
		return typeMentionsTypeParam(typed.Elem(), seen)
	}
	return false
}

// tupleMentionsTypeParam reports whether a variable of tuple mentions a type
// parameter.
func tupleMentionsTypeParam(tuple *types.Tuple, seen map[types.Type]bool) bool {
	for i := range tuple.Len() {
		if typeMentionsTypeParam(tuple.At(i).Type(), seen) {
			return true
		}
	}
	return false
}

// funcShapeNode is a parsed shape.
type funcShapeNode struct {
	// op is the operator, the atom text, or the wildcard.
	op string
	// operands holds the operands of an operator.
	operands []*funcShapeNode
	// wild reports whether the node or an operand is a wildcard.
	wild bool
}

// parseFuncShape parses a shape, or returns nil when it is malformed.
func parseFuncShape(shape string) *funcShapeNode {
	node, rest := parseFuncShapeNode(shape)
	if rest != "" {
		return nil
	}
	return node
}

// parseFuncShapeNode parses one node from the start of shape and returns the
// rest.
func parseFuncShapeNode(shape string) (*funcShapeNode, string) {
	// A wildcard stands alone.
	if strings.HasPrefix(shape, funcShapeWildcard) {
		return &funcShapeNode{op: funcShapeWildcard, wild: true}, shape[len(funcShapeWildcard):]
	}

	// An operator runs to the first space or closing parenthesis, except that
	// a named instance's operator holds a length-prefixed name.
	if strings.HasPrefix(shape, "(") {
		return parseFuncShapeOperator(shape[1:])
	}

	// An atom is length-prefixed.
	text, rest, ok := cutCountedString(shape)
	if !ok {
		return nil, shape
	}
	return &funcShapeNode{op: text}, rest
}

// parseFuncShapeOperator parses an operator and its operands, after the
// opening parenthesis.
func parseFuncShapeOperator(shape string) (*funcShapeNode, string) {
	// Read the operator, whose named-instance form holds a counted name.
	var op string
	if strings.HasPrefix(shape, "n") {
		name, rest, ok := cutCountedString(shape[1:])
		if !ok {
			return nil, shape
		}
		op, shape = "n"+name, rest
	} else {
		end := strings.IndexAny(shape, " )")
		if end < 0 {
			return nil, shape
		}
		op, shape = shape[:end], shape[end:]
	}

	// Read the operands up to the closing parenthesis.
	node := &funcShapeNode{op: op}
	for strings.HasPrefix(shape, " ") {
		operand, rest := parseFuncShapeNode(shape[1:])
		if operand == nil {
			return nil, shape
		}
		node.operands = append(node.operands, operand)
		node.wild = node.wild || operand.wild
		shape = rest
	}
	if !strings.HasPrefix(shape, ")") {
		return nil, shape
	}
	return node, shape[1:]
}

// cutCountedString splits a length-prefixed string from the start of s.
func cutCountedString(s string) (string, string, bool) {
	// The length must name a prefix of the rest.
	count, rest, ok := strings.Cut(s, ":")
	if !ok {
		return "", s, false
	}
	n, err := strconv.Atoi(count)
	if err != nil || n < 0 || n > len(rest) {
		return "", s, false
	}
	return rest[:n], rest[n:], true
}

// funcShapesMatch reports whether a value of shape a may be called through a
// value of shape b: the shapes are equal except where either is a wildcard.
func funcShapesMatch(a, b *funcShapeNode) bool {
	if a.op == funcShapeWildcard || b.op == funcShapeWildcard {
		return true
	}
	if a.op != b.op || len(a.operands) != len(b.operands) {
		return false
	}
	for idx, operand := range a.operands {
		if !funcShapesMatch(operand, b.operands[idx]) {
			return false
		}
	}
	return true
}

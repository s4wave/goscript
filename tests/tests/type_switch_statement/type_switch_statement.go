package main

func main() {
	// Basic type switch with variable and default case
	var i any = "hello"
	switch v := i.(type) {
	case int:
		println("int", v)
	case string:
		println("string", v)
	default:
		println("unknown")
	}

	// Type switch without variable
	var x any = 123
	switch x.(type) {
	case bool:
		println("bool")
	case int:
		println("int")
	}

	// Type switch with multiple types in a case
	var y any = true
	switch v := y.(type) {
	case int, float64:
		println("number", v)
	case string, bool:
		println("string or bool", v)
	}

	// Type switch with initialization statement
	switch z := getInterface(); v := z.(type) {
	case int:
		println("z is int", v)
	}

	// Default-only type switch
	var w any = "test"
	switch w.(type) {
	default:
		println("default only")
	}
	switch w.(type) {
	default:
		println("default only, value is", w.(string))
	}

	for _, v := range []any{int32(7)} {
		switch v := v.(type) {
		default:
			println("shadow default", v.(int32))
		}
	}

	count := 0
	for _, v := range []any{1, "skip", 2} {
		switch v := v.(type) {
		case string:
			println("continue", v)
			continue
		case int:
			count += v
		}
		println("after switch")
	}
	println("type switch count", count)

	var oid ObjectIdentifier
	ok := false
	var oidValue any = &oid
	switch v := oidValue.(type) {
	case *ObjectIdentifier:
		*v, ok = parseObjectIdentifier()
	}
	println("oid", len(oid), oid[0], ok)

	var raw RawValue
	var rawValue any = &raw
	switch v := rawValue.(type) {
	case *RawValue:
		*v, ok = parseRawValue()
	}
	println("raw", raw.Tag, ok)

	// A case variable holds a copy of a struct or array dynamic value.
	var boxed any = RawValue{Tag: 1}
	switch v := boxed.(type) {
	case RawValue:
		v.Tag = 2
	}
	println("struct copy", boxed.(RawValue).Tag)

	var boxedArray any = [2]int{1, 2}
	switch v := boxedArray.(type) {
	case [2]int:
		v[0] = 9
	}
	println("array copy", boxedArray.([2]int)[0])

	// A nil case matches only a nil interface, not a typed nil.
	var nilPtr *RawValue
	for _, v := range []any{nil, nilPtr, 5} {
		switch v.(type) {
		case nil:
			println("nil case")
		case *RawValue:
			println("typed nil case")
		default:
			println("non-nil case")
		}
		switch v := v.(type) {
		case nil, int:
			println("nil or int", v == nil)
		}
	}

	// A case of several types that includes a map type matches only maps,
	// not the boxed values of other types in the interface.
	for _, v := range []any{1, 1.5, Ref(2), "s", true, Dict{"a": 1}, Dict{}} {
		switch v.(type) {
		case string, Dict:
			println("string or map")
		default:
			println("other")
		}
	}

	// The operand comes from a stack that a case appends to, so its type must
	// not be inferred from the case variable.
	println(leafName(&Branch{Child: &Branch{Child: &Leaf{Name: "leaf"}}}))
}

type Node interface {
	Children() []Node
}

type Branch struct {
	Child Node
}

func (b *Branch) Children() []Node { return nil }

type Leaf struct {
	Name string
}

func (l *Leaf) Children() []Node { return nil }

func leafName(root Node) string {
	stack := []Node{root}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		switch n := node.(type) {
		case *Branch:
			if n.Child != nil {
				stack = append(stack, n.Child)
				continue
			}
		case *Leaf:
			return n.Name
		}
		stack = append(stack, node.Children()...)
	}
	return ""
}

func getInterface() any {
	return 42
}

type ObjectIdentifier []int

type Ref int

type Dict map[string]any

type RawValue struct {
	Tag int
}

func parseObjectIdentifier() (ObjectIdentifier, bool) {
	return ObjectIdentifier{1, 2, 3}, true
}

func parseRawValue() (RawValue, bool) {
	return RawValue{Tag: 9}, true
}

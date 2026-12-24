package main

type Greeter struct{}

func (g Greeter) Greet() string {
	return "Hello from Greeter"
}

type Stringer interface {
	String() string
}

type MyStringer struct{}

func (ms MyStringer) String() string {
	return "MyStringer implementation"
}

func main() {
	var i any
	i = Greeter{}

	// Successful type assertion to an inline interface
	g, ok := i.(interface{ Greet() string })
	if ok {
		println("Greet assertion successful:", g.Greet())
	} else {
		println("Greet assertion failed")
	}

	// Failing type assertion to a different inline interface
	s, ok2 := i.(interface{ NonExistentMethod() int })
	if ok2 {
		println("NonExistentMethod assertion successful (unexpected):", s.NonExistentMethod())
	} else {
		println("NonExistentMethod assertion failed as expected")
	}

	// Successful type assertion to a named interface, where the asserted value also implements an inline interface method
	var j any
	j = MyStringer{}

	// Assert 'j' (which holds MyStringer) to an inline interface that MyStringer satisfies.
	inlineMs, ok4 := j.(interface{ String() string })
	if ok4 {
		println("Inline String assertion successful:", inlineMs.String())
	} else {
		println("Inline String assertion failed")
	}

	// Test case: variable of named interface type, asserted to inline interface
	var k Stringer
	k = MyStringer{}

	inlineK, ok5 := k.(interface{ String() string })
	if ok5 {
		println("k.(interface{ String() string }) successful:", inlineK.String())
	} else {
		println("k.(interface{ String() string }) failed")
	}

	// Test case: nil value of an inline interface type assigned to interface{}
	var l any = (*struct {
		Name string
	})(nil)

	ptr, ok6 := l.(*struct{ Name string })
	if ok6 {
		if ptr == nil {
			println("l.(*struct{ Name string }) successful, ptr is nil as expected")
		} else {
			println("l.(*struct{ Name string }) successful, but ptr is not nil (unexpected)")
		}
	} else {
		println("l.(*struct{ Name string }) failed (unexpected)")
	}

	assertSignatures()
}

type Named string

type Counter struct{}

func (Counter) Get() int                 { return 7 }
func (Counter) Pair() (int, error)       { return 1, nil }
func (Counter) Bytes() []byte            { return nil }
func (Counter) Rune() rune               { return 'r' }
func (Counter) Fn() func(int) string     { return nil }
func (Counter) Table() map[string]*Named { return nil }
func (Counter) Array() [2]int            { return [2]int{} }
func (Counter) Named() Named             { return "" }

type Box[T Stringer] struct{ v T }

func (b *Box[T]) Get() T { return b.v }

func (b *Box[T]) All() []T { return []T{b.v} }

// checkSelf asserts the box where its type argument is a type parameter.
func (b *Box[T]) checkSelf() {
	var self any = b
	_, get := self.(interface{ Get() T })
	_, getInt := self.(interface{ Get() int })
	_, all := self.(interface{ All() []T })
	println("generic receiver:", get, getInt, all)
}

func newBox[T Stringer](v T) any { return &Box[T]{v} }

type Wrapper struct{ *Box[MyStringer] }

type Getter[T any] interface{ Get() T }

func inlineGetter[T any](v any) bool {
	_, ok := v.(interface{ Get() T })
	return ok
}

func namedGetter[T any](v any) bool {
	_, ok := v.(Getter[T])
	return ok
}

func localGetter[T any](v any) bool {
	type getter interface{ Get() T }
	_, ok := v.(getter)
	return ok
}

// assertSignatures asserts values to interfaces whose methods have the name
// but not always the signature of a method of the value.
func assertSignatures() {
	var c any = Counter{}
	_, get := c.(interface{ Get() int })
	_, getString := c.(interface{ Get() string })
	_, getArg := c.(interface{ Get(int) int })
	_, pair := c.(interface{ Pair() (int, error) })
	_, pairOne := c.(interface{ Pair() int })
	println("results:", get, getString, getArg, pair, pairOne)
	_, bytes := c.(interface{ Bytes() []uint8 })
	_, bytesString := c.(interface{ Bytes() string })
	_, runeOK := c.(interface{ Rune() int32 })
	_, runeInt := c.(interface{ Rune() int })
	println("aliases:", bytes, bytesString, runeOK, runeInt)
	_, fn := c.(interface{ Fn() func(int) string })
	_, fnInt := c.(interface{ Fn() func(int) int })
	_, table := c.(interface{ Table() map[string]*Named })
	_, tableValue := c.(interface{ Table() map[string]Named })
	_, array := c.(interface{ Array() [2]int })
	_, array3 := c.(interface{ Array() [3]int })
	_, named := c.(interface{ Named() Named })
	_, namedString := c.(interface{ Named() string })
	println("composites:", fn, fnInt, table, tableValue, array, array3, named, namedString)

	// The type arguments of a generic interface and of a generic value count.
	println("inline generic:", inlineGetter[int](c), inlineGetter[string](c), inlineGetter[int](&Counter{}), inlineGetter[string](&Counter{}))
	println("named generic:", namedGetter[int](c), namedGetter[string](c))
	println("local generic:", localGetter[int](c), localGetter[string](c))
	box := &Box[MyStringer]{}
	println("generic value:", inlineGetter[MyStringer](box), inlineGetter[int](box), namedGetter[MyStringer](box), namedGetter[Stringer](box))
	println("promoted:", inlineGetter[MyStringer](Wrapper{box}), inlineGetter[int](Wrapper{box}))
	box.checkSelf()
	made := newBox(MyStringer{})
	println("made in generic code:", inlineGetter[MyStringer](made), inlineGetter[Stringer](made))
	switch c.(type) {
	case Getter[string]:
		println("switch: string getter")
	case Getter[int]:
		println("switch: int getter")
	}
}

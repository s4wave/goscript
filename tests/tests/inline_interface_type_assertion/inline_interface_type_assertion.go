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

type IntGetter struct{}

func (IntGetter) Get() int { return 1 }

type StrGetter struct{}

func (StrGetter) Get() string { return "a" }

// assertSharedMethods asserts two types whose methods are called alike.
func assertSharedMethods() {
	for range 2 {
		var g1 Getter[int] = IntGetter{}
		var g2 Getter[string] = StrGetter{}
		var a1, a2 any = g1, g2
		_, int1 := a1.(interface{ Get() int })
		_, string1 := a1.(interface{ Get() string })
		_, int2 := a2.(interface{ Get() int })
		_, string2 := a2.(interface{ Get() string })
		println("shared methods:", int1, string1, int2, string2)
	}
}

type StateA func() StateA

type StateB func() StateB

// Visit is recursive through the methods of an interface.
type Visit func() interface{ Next() Visit }

type Machine struct{}

func (Machine) Start() StateA                  { return nil }
func (Machine) Visit() Visit                   { return nil }
func (Machine) Log(args ...int)                {}
func (Machine) Logger() func(args ...int)      { return nil }
func (Machine) Source() interface{ Get() int } { return nil }
func (Machine) Visits() Getter[Visit]          { return nil }
func (Machine) Self() Getter[Getter[int]]      { return nil }

// assertRecursive asserts methods with recursive, variadic and interface
// types.
func assertRecursive() {
	var m any = Machine{}
	_, stateA := m.(interface{ Start() StateA })
	_, stateB := m.(interface{ Start() StateB })
	_, stateFunc := m.(interface{ Start() func() StateA })
	_, visit := m.(interface{ Visit() Visit })
	_, visitState := m.(interface{ Visit() StateA })
	println("recursive:", stateA, stateB, stateFunc, visit, visitState)
	_, log := m.(interface{ Log(...int) })
	_, logSlice := m.(interface{ Log([]int) })
	_, logger := m.(interface{ Logger() func(...int) })
	_, loggerSlice := m.(interface{ Logger() func([]int) })
	println("variadic:", log, logSlice, logger, loggerSlice)
	_, source := m.(interface{ Source() interface{ Get() int } })
	_, sourceString := m.(interface {
		Source() interface{ Get() string }
	})
	_, visits := m.(interface{ Visits() Getter[Visit] })
	_, self := m.(interface{ Self() Getter[Getter[int]] })
	println("interfaces:", source, sourceString, visits, self)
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
	assertSharedMethods()
	assertRecursive()
}

package main

import (
	"math"
	"reflect"
	"sync"
)

type ref interface {
	Key() any
}

type valueHash [4]byte

type count int

// box is a named array with a method, which an interface holds in a box.
type box [1]any

func (box) M() {}

type holder struct{ v any }

type vector [2]float64

func (vector) M() {}

type celsius float64

func (celsius) M() {}

type wave complex128

type loop struct {
	next *loop
	v    any
}

type ratio float64

func (h valueHash) Key() any {
	return h
}

func sameKey(a, b ref) bool {
	return a.Key() == b.Key()
}

func differentKey(a, b ref) bool {
	return a.Key() != b.Key()
}

// catch runs fn and returns the message of the runtime error it panics
// with, or "none".
func catch(fn func()) (msg string) {
	msg = "none"
	defer func() {
		if r := recover(); r != nil {
			msg = r.(error).Error()
		}
	}()
	fn()
	return
}

func main() {
	a := valueHash{1: 7}
	b := valueHash{1: 7}
	c := valueHash{2: 7}

	println("same:", sameKey(a, b))
	println("different:", differentKey(a, c))

	// Interfaces holding the same uncomparable dynamic type panic when
	// compared, even with themselves, and cannot be map keys.
	var x any = []int{1}
	var s any = "s"
	println("self:", catch(func() { println(x == x) }))
	println("mixed:", catch(func() { println(x == s) }))
	var e1, e2 any = [1]any{[]int{1}}, [1]any{[]int{1}}
	println("array:", catch(func() { println(e1 == e2) }))
	m := map[any]int{}
	println("map set:", catch(func() { m[x] = 1 }))
	println("map get:", catch(func() { _ = m[x] }))
	println("map delete:", catch(func() { delete(m, x) }))
	var nilMap map[any]int
	println("nil map get:", catch(func() { _ = nilMap[x] }))
	println("map len:", len(m))
	valueKeys()
	unhashableKeys()
	nanKeys()
	nanPointers()
	nilFunctions()
	reflectedFunctions()
	reflectedNils()
	unhashableNils()
}

// unhashableKeys uses keys that hold values that cannot be hashed.
func unhashableKeys() {
	keys := []any{
		func() {},
		box{[]int{1}},
		box{map[string]int{}},
		box{func() {}},
		box{box{[]int{1}}},
		holder{box{[]string{"a"}}},
		[2]any{1, box{[]int{1}}},
	}
	for i, k := range keys {
		m := map[any]int{}
		var s sync.Map
		println(i, "set:", catch(func() { m[k] = 1 }))
		println(i, "get:", catch(func() { _ = m[k] }))
		println(i, "delete:", catch(func() { delete(m, k) }))
		println(i, "store:", catch(func() { s.Store(k, 1) }))
		println(i, "load:", catch(func() { s.Load(k) }))
		println(i, "equal:", catch(func() { println(k == k) }), len(m))
	}

	// A pointer to such a value is hashed by its address.
	p := &box{[]int{1}}
	m := map[any]int{p: 1, box{1}: 2}
	println("hashable:", m[p], m[box{1}], len(m))
}

// nanKeys uses the same interface value, holding a NaN, as a key twice.
func nanKeys() {
	nan := math.NaN()
	keys := []any{
		nan,
		float32(nan),
		celsius(nan),
		complex(nan, 1),
		wave(complex(1, nan)),
		vector{1, nan},
		[1]float64{nan},
		box{nan},
		holder{nan},
		holder{box{celsius(nan)}},
	}
	for i, k := range keys {
		m := map[any]int{}
		m[k] = 1
		m[k] = 2
		delete(m, k)
		_, found := m[k]
		var s sync.Map
		s.Store(k, 1)
		_, loaded := s.LoadOrStore(k, 2)
		sum, same, stored := 0, 0, 0
		for key, v := range m {
			sum += v
			if key == k {
				same++
			}
		}
		s.Range(func(_, _ any) bool {
			stored++
			return true
		})
		clear(m)
		println("nan", i, k == k, k != k, sum, same, found, loaded, stored, len(m))
	}

	// Values that are not in an interface compare as they do.
	h := holder{nan}
	v := vector{nan, 1}
	hm := map[holder]int{}
	hm[h] = 1
	hm[h] = 2
	println("nan values:", h == h, v == v, len(hm))
}

// nanPointers compares pointers to values that do not equal themselves,
// which are never followed.
func nanPointers() {
	nan := math.NaN()
	l := loop{v: []int{1}}
	l.next = &l
	var p any = &l
	var q any = &nan
	m := map[any]int{}
	m[p], m[q] = 1, 1
	m[p], m[q] = 2, 3
	println("pointers:", p == p, q == q, len(m), m[p], m[q])
	n := loop{next: &l}
	n.v = n.next
	var a, b any = n, n
	println("fields:", n == n, a == b, a == a)
}

// valueKeys stores the same numbers as keys of several dynamic types, which
// are all different keys.
func valueKeys() {
	negativeZero := 0.0
	negativeZero = -negativeZero
	m := map[any]int{}
	for i := range 100 {
		m[i] = i
		m[int64(i)] = i + 1000
		m[uint8(i)] = i + 2000
		m[count(i)] = i + 3000
		m[float64(i)] = i + 4000
		m[ratio(i)] = i + 5000
	}
	println("value keys:", len(m), m[7], m[int64(7)], m[uint8(7)], m[count(7)], m[float64(7)], m[ratio(7)])
	_, other := m[int32(7)]
	_, text := m["7"]
	println("missing:", other, text, m[negativeZero], m[complex(7, 0)])

	// A store replaces the value of an equal key, and a delete removes only
	// the key of its own type.
	m[count(7)]++
	delete(m, 7)
	delete(m, int32(8))
	_, found := m[7]
	println("after delete:", len(m), found, m[count(7)], m[int64(7)], m[8])

	// The keys keep their types when the map is read back.
	counts := 0
	for key := range m {
		if _, ok := key.(count); ok {
			counts++
		}
	}
	println("counts:", counts)

	// A deleted key can be stored again, also as another type.
	m[7] = 1
	delete(m, count(7))
	m[count(7)] = 2
	m[label("7")], m["7"], m[true], m[flag(true)] = 3, 4, 5, 6
	delete(m, flag(true))
	_, found = m[flag(true)]
	println("stored again:", len(m), m[7], m[count(7)], m[label("7")], m["7"], m[true], found)
	clear(m)
	m[7]++
	println("after clear:", len(m), m[7], m[count(7)])
}

type (
	label string
	flag  bool
)

type action func()

type (
	table  map[string]int
	sheet  map[string]int
	pair   [2]int
	couple [2]int
)

// nilFunctions compares functions with nil functions held in interfaces, which
// panics if their types are the same.
func nilFunctions() {
	var fn, null any = func() {}, (func())(nil)
	var act, nullAct any = action(func() {}), action(nil)
	compare := func(name string, a, b any) {
		var equal bool
		println(name, catch(func() { equal = a == b }), catch(func() { equal = b == a }), equal)
	}
	compare("function and nil:", fn, null)
	compare("named function and nil:", act, nullAct)
	compare("nil functions:", null, null)
	compare("function and named nil:", fn, nullAct)
	compare("named function and nil function:", act, null)
	compare("function of another type:", func(int) {}, null)
	compare("function and nil pointer:", fn, (*int)(nil))
	compare("function and int:", null, 1)
	compare("in structs:", holder{fn}, holder{null})
	compare("in arrays:", [1]any{act}, [1]any{nullAct})
}

// reflectedFunctions compares values whose types the compiler and reflect
// describe, which may spell them in two ways.
func reflectedFunctions() {
	zero := func(v any) any { return reflect.Zero(reflect.TypeOf(v)).Interface() }
	compare := func(name string, a, b any) {
		var equal, reversed bool
		println(name, catch(func() { equal = a == b }), equal)
		println(name, catch(func() { reversed = b == a }), reversed)
	}
	var fn, null any = func(any) {}, (func(interface{}))(nil)
	compare("function of any and nil:", fn, null)
	compare("function of any and zero:", fn, zero(fn))
	compare("nil and zero:", null, zero(fn))
	act := action(func() {})
	compare("named function and zero:", act, zero(act))
	failing := func(error, ...any) (map[string]any, error) { return nil, nil }
	compare("function of error and zero:", failing, zero(failing))
	compare("other function and zero:", func(int) {}, zero(fn))
	made := reflect.MakeSlice(reflect.TypeOf([]any{}), 0, 0).Interface()
	compare("slices of any:", []any{}, made)
	compare("nil pointers to any:", (*any)(nil), zero((*any)(nil)))
	compare("maps of two names:", table{}, zero(sheet(nil)))
	compare("map and its named type:", map[string]int{}, zero(table(nil)))
	compare("slices of two named maps:", []table{}, zero([]sheet(nil)))
	compare("functions of two named arrays:", func(pair) {}, zero(func(couple) {}))
	compare("arrays of two names:", pair{1, 2}, reflect.ValueOf(couple{1, 2}).Interface())
	compare("array and its named type:", [2]int{}, zero(pair{}))
	println("zero function key:", catch(func() { _ = map[any]int{zero(fn): 1} }))
}

type (
	tally   int
	counter int
	getter  interface{ Get() int }
	handle  *int
	pipe    chan int
)

func (c *counter) Get() int { return 1 }

// reflectedNils compares the nils that the compiler and reflect box, whether
// or not their types have a name or methods.
func reflectedNils() {
	for _, v := range []any{(*tally)(nil), (*counter)(nil), (*int)(nil), (*[]int)(nil), (*box)(nil), handle(nil), pipe(nil), (<-chan int)(nil)} {
		zero := reflect.Zero(reflect.TypeOf(v)).Interface()
		keys := map[any]int{v: 1}
		keys[zero]++
		arrays := map[[1]any]int{{v}: 1}
		arrays[[1]any{zero}]++
		println("nil and zero:", reflect.TypeOf(v).String(), v == zero, zero == v, v == nil, len(keys), keys[v], len(arrays), [1]any{v} == [1]any{zero})
		delete(keys, zero)
		println("deleted:", len(keys))
	}
	var g getter = (*counter)(nil)
	println("nils with methods:", any(g) == any((*counter)(nil)), g == getter((*counter)(nil)))
	println("nils of two types:", any((*tally)(nil)) == any((*counter)(nil)), any(handle(nil)) == any((*int)(nil)))
	n := new(tally)
	println("nil and pointer:", any(n) == any((*tally)(nil)), any(new(counter)) == any((*counter)(nil)), any(n) == reflect.ValueOf(n).Interface())
}

// unhashableNils uses nils of types that cannot be compared inside of arrays
// and structs, which panic as other values of those types do.
func unhashableNils() {
	zero := func(v any) any { return reflect.Zero(reflect.TypeOf(v)).Interface() }
	fn := func() {}
	println("array of zero function:", catch(func() { _ = map[[1]any]int{{zero(fn)}: 1} }))
	println("array of nil slice:", catch(func() { _ = map[[1]any]int{{([]int)(nil)}: 1} }))
	a := [1]any{([]int)(nil)}
	println("array and itself:", catch(func() { println(a == a) }))
	for i, v := range []any{(func())(nil), zero(fn), []int(nil), zero([]int{}), map[string]int(nil), action(nil), zero(action(fn)), table(nil), zero(table{})} {
		a, h := [1]any{v}, holder{v}
		arrays, structs, keys := map[[1]any]int{}, map[holder]int{}, map[any]int{}
		println(i, "array set:", catch(func() { arrays[a] = 1 }))
		println(i, "array get:", catch(func() { _ = arrays[a] }))
		println(i, "array delete:", catch(func() { delete(arrays, a) }))
		println(i, "struct set:", catch(func() { structs[h] = 1 }))
		println(i, "struct get:", catch(func() { _ = structs[h] }))
		println(i, "nested set:", catch(func() { keys[[1]any{box{h}}] = 1 }))
		println(i, "set:", catch(func() { keys[v] = 1 }), len(arrays), len(structs), len(keys))
		println(i, "array equal:", catch(func() { println(a == a) }))
		println(i, "struct equal:", catch(func() { println(h == h) }))
		var x any = a
		println(i, "interface equal:", catch(func() { println(x == x) }))
	}

	// A pointer to a value of such a type is comparable, and so is its nil.
	s := []int(nil)
	b := box{s}
	for i, v := range []any{&s, (*[]int)(nil), &b, (*box)(nil), (*func())(nil), (chan []int)(nil)} {
		a := [1]any{v}
		m := map[[1]any]int{a: 1}
		m[a]++
		println(i, "pointer:", m[a], len(m), a == a, holder{v} == holder{v})
	}
}

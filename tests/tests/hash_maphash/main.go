package main

import (
	"fmt"
	"hash"
	"hash/maphash"
	"math"
	"reflect"
)

var stripeSeed = maphash.MakeSeed()

func stripe(key string) uint64 {
	return maphash.String(stripeSeed, key) % 4096
}

type S struct{ N int }

type Slice []int

type Celsius float64

type key struct {
	A any
	P *S
}
type fkey struct {
	F   float64
	S   string
	arr [2]any
}
type blank struct {
	_ int
	A int
}

func panics(f func()) (s string) {
	defer func() {
		if r := recover(); r != nil {
			s = fmt.Sprint(r)
		}
	}()
	f()
	return "no panic"
}

// hashed returns the hash of v that the ComparableHasher of its type writes.
func hashed[T comparable](seed maphash.Seed, v T) uint64 {
	var h maphash.Hash
	h.SetSeed(seed)
	var hasher maphash.ComparableHasher[T]
	hasher.Hash(&h, v)
	return h.Sum64()
}

// boxed checks that holding v in an interface does not change its hashes.
func boxed[T comparable](name string, seed maphash.Seed, v T) {
	h1, h2 := hashed(seed, v), maphash.Comparable(seed, v)
	_ = any(v)
	println("boxed", name, h1 == hashed(seed, v), h2 == maphash.Comparable(seed, v))
}

// boxedValues checks values that the program also holds in interfaces.
func boxedValues(seed maphash.Seed) {
	s := &S{1}
	h1, h2 := hashed(seed, s), maphash.Comparable(seed, any([1]*S{s}))
	_ = any(s)
	println("boxed *S", h1 == hashed(seed, s), h2 == maphash.Comparable(seed, any([1]*S{s})))
	println("other *S", h1 == hashed(seed, &S{1}), h2 == maphash.Comparable(seed, any([1]*S{{1}})))
	elems := []S{{1}, {2}}
	x := 5
	boxed("ptr", seed, &S{1})
	boxed("elem ptr", seed, &elems[1])
	boxed("int ptr", seed, &x)
	boxed("array ptr", seed, &[1]int{4})
	boxed("chan", seed, make(chan int))
	boxed("struct", seed, S{1})
	boxed("nested struct", seed, key{A: S{1}, P: s})
	boxed("ptr array", seed, [1]*S{s})
	boxed("struct array", seed, [1]S{{1}})
	boxed("any array", seed, [2]any{S{1}, 2})
	boxed("any", seed, any(S{1}))
}

// comparableValues checks that equal values have equal hashes, whether they
// are held in interfaces or not.
func comparableValues(seed maphash.Seed) {
	st := &S{7}
	x := 5
	hashAny := func(v any) uint64 { return maphash.Comparable(seed, v) }
	println("int", hashAny(1) == hashAny(1), hashAny(1) == hashAny(2))
	println("Celsius", hashAny(Celsius(1)) == hashAny(Celsius(1)), hashAny(Celsius(1)) == hashAny(Celsius(2)))
	println("zero", hashAny(0.0) == hashAny(math.Copysign(0, -1)), hashAny(float32(0)) == hashAny(float32(math.Copysign(0, -1))))
	println("nan", hashAny(math.NaN()) == hashAny(math.NaN()), maphash.Comparable(seed, math.NaN()) == maphash.Comparable(seed, math.NaN()))
	println("nested nan", hashAny(fkey{F: math.NaN()}) == hashAny(fkey{F: math.NaN()}), hashAny([1]float64{math.NaN()}) == hashAny([1]float64{math.NaN()}))
	println("int64", hashAny(int64(1)) == hashAny(int64(1)), hashAny(uint64(1)<<63) == hashAny(uint64(1)<<63))
	println("struct", hashAny(S{1}) == hashAny(S{1}), hashAny(S{1}) == hashAny(S{2}))
	println("ptr", hashAny(st) == hashAny(st), hashAny(st) == hashAny(&S{7}), hashAny(&S{7}) == hashAny(&S{7}))
	println("ptr int", hashAny(&x) == hashAny(&x))
	st2 := &S{7}
	h1, h2 := hashAny(st2), maphash.Comparable(seed, st2)
	st2.N = 8
	println("ptr mutate", h1 == hashAny(st2), h2 == maphash.Comparable(seed, st2))
	var sv S
	pv := &sv
	h3, h4 := hashAny(pv), maphash.Comparable(seed, pv)
	pv.N = 9
	println("ptr var mutate", h3 == hashAny(pv), h4 == maphash.Comparable(seed, pv), h3 == hashAny(&sv))
	println("nil", hashAny(nil) == hashAny(nil), hashAny((*S)(nil)) == hashAny((*S)(nil)))
	println("arr", hashAny([2]int{1, 2}) == hashAny([2]int{1, 2}), hashAny([2]int{1, 2}) == hashAny([2]int{2, 1}), hashAny([2]any{1, "a"}) == hashAny([2]any{1, "a"}))
	println("bytes", hashAny([3]byte{1, 2}) == hashAny([3]byte{1, 2}))
	println("key", hashAny(key{1, st}) == hashAny(key{1, st}), hashAny(key{1, st}) == hashAny(key{1, st2}), hashAny(key{Celsius(1), nil}) == hashAny(key{Celsius(1), nil}))
	println("key typed", maphash.Comparable(seed, key{1, st}) == maphash.Comparable(seed, key{1, st}), maphash.Comparable(seed, key{S{1}, st}) == maphash.Comparable(seed, key{S{2}, st}))
	println("fkey", hashAny(fkey{1, "a", [2]any{1, S{2}}}) == hashAny(fkey{1, "a", [2]any{1, S{2}}}))
	println("complex", hashAny(complex(1, 2)) == hashAny(complex(1, 2)), hashAny(complex(1, 2)) == hashAny(complex(2, 1)))
	println("anon", hashAny(struct{ A int }{1}) == hashAny(struct{ A int }{1}), hashAny(struct{ A int }{1}) == hashAny(struct{ A int }{2}))
	println("blank", hashAny(blank{A: 1}) == hashAny(blank{A: 1}))
	ch := make(chan int)
	println("chan", hashAny(ch) == hashAny(ch), hashAny(ch) == hashAny(make(chan int)))
	println("bool", hashAny(true) == hashAny(true), hashAny(true) == hashAny(false))
	println("reflect.Type", hashAny(reflect.TypeOf(1)) == hashAny(reflect.TypeOf(1)))
	println(panics(func() { hashAny([]int{1}) }))
	println(panics(func() { hashAny([]int(nil)) }))
	println(panics(func() { hashAny(map[string]int{}) }))
	println(panics(func() { hashAny(func() {}) }))
	println(panics(func() { hashAny(key{A: []int{1}}) }))
	println(panics(func() { hashAny([1]any{[]string{}}) }))
	println(panics(func() { hashAny(struct{ F func() }{}) }))
	println(panics(func() { maphash.Comparable(seed, key{A: Slice{}}) }))
	var w1, w2 maphash.Hash
	w1.SetSeed(seed)
	w2.SetSeed(seed)
	maphash.WriteComparable[any](&w1, Celsius(3))
	maphash.WriteComparable[any](&w2, Celsius(3))
	println(w1.Sum64() == w2.Sum64())
	w1.Reset()
	w2.Reset()
	var ch1 maphash.ComparableHasher[any]
	ch1.Hash(&w1, 5)
	ch1.Hash(&w2, 5)
	println(w1.Sum64() == w2.Sum64(), ch1.Equal(5, 5))
}

func main() {
	seed := maphash.MakeSeed()
	whole := maphash.String(seed, "hello world")
	println(maphash.Bytes(seed, []byte("hello world")) == whole)

	var h maphash.Hash
	h.SetSeed(seed)
	h.WriteString("hello")
	h.WriteByte(' ')
	h.Write([]byte("world"))
	println(h.Sum64() == whole)

	var hh hash.Hash64 = &h
	println(hh.Size(), hh.BlockSize(), len(hh.Sum(nil)))

	h.Reset()
	println(h.Sum64() == maphash.String(seed, ""))
	println(maphash.String(seed, "a") != maphash.String(seed, "b"))
	println(maphash.Comparable(seed, 42) == maphash.Comparable(seed, 42))

	var zero maphash.Hash
	zero.WriteString("abc")
	println(zero.Sum64() == maphash.String(zero.Seed(), "abc"))

	println(stripe("block") == stripe("block"), stripe("block") < 4096)

	comparableValues(seed)
	boxedValues(seed)
}

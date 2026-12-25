package main

type ref interface {
	Key() any
}

type valueHash [4]byte

type count int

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
}

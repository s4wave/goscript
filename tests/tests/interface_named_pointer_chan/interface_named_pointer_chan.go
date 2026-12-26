package main

import (
	"fmt"
	"reflect"
)

type point struct{ X int }

type intPtr *int

type pointPtr *point

type holder struct{ v any }

type holderPtr *holder

type pipe chan int

type source <-chan int

type phase complex128

func dynamicType(v any) string {
	switch t := v.(type) {
	case *int:
		return "*int"
	case intPtr:
		if t == nil {
			return "nil intPtr"
		}
		return "intPtr"
	case *point:
		return "*point"
	case pointPtr:
		return "pointPtr"
	case chan int:
		return "chan int"
	case <-chan int:
		return "<-chan int"
	case pipe:
		return "pipe"
	case source:
		return "source"
	case phase:
		return "phase"
	}
	return "other"
}

func toAny[T any](v T) any {
	return v
}

func main() {
	// Interfaces that hold the same pointer or channel as different types
	// keep their types and are not equal.
	x := 1
	s := &point{3}
	ch := make(chan int, 2)
	values := []any{
		intPtr(&x), &x, pointPtr(s), s,
		pipe(ch), ch, source(ch), (<-chan int)(ch),
		intPtr(nil), phase(complex(1, 2)),
	}
	m := map[any]int{}
	for i, v := range values {
		m[v] = i
		equal := 0
		for _, w := range values {
			if v == w {
				equal++
			}
		}
		t := reflect.TypeOf(v)
		println(dynamicType(v), v == nil, equal, t.String(), t.Name(), t.Kind().String())
	}
	println("keys:", len(m), m[intPtr(&x)], m[&x], m[pipe(ch)], m[ch], m[source(ch)])
	println("generic:", toAny(intPtr(&x)) == values[0], toAny(pipe(ch)) == values[4], toAny((<-chan int)(ch)) == values[7])

	// A pointer is a key by its address, whatever it points to.
	p, q := point{1}, point{1}
	h, k := holder{[]int{1}}, holder{[]int{1}}
	pointers := map[any]int{pointPtr(&p): 1, pointPtr(&q): 2, holderPtr(&h): 3, holderPtr(&k): 4}
	p.X = 2
	h.v = 2
	var pp, qq any = pointPtr(&p), pointPtr(&q)
	println("pointers:", len(pointers), pointers[pp], pointers[qq], pointers[holderPtr(&h)], pp == qq, pp == pp)

	// The values in the interfaces share their storage.
	*values[0].(intPtr) = 5
	values[2].(pointPtr).X = 9
	values[4].(pipe) <- 7
	println("shared:", x, s.X, <-values[6].(source))

	// Package reflect and fmt see the pointer and the channel.
	v := reflect.ValueOf(values[0])
	v.Elem().SetInt(8)
	reflect.ValueOf(values[4]).Send(reflect.ValueOf(4))
	received, _ := reflect.ValueOf(values[6]).Recv()
	println("reflect:", x, received.Int(), reflect.ValueOf(values[2]).Elem().Field(0).Int())
	println("deep:", reflect.DeepEqual(values[2], pointPtr(&point{9})), reflect.DeepEqual(values[2], s))
	println(fmt.Sprintf("%v %+v %v %T", values[2], values[2], values[8], values[6]))
	reflectedFields()
}

type getter struct{ X int }

func (g *getter) Get() int { return g.X }

type getterPtr *getter

type cell[T any] struct{ V T }

func (c *cell[T]) Get() T { return c.V }

type cellPtr *cell[int]

type shared struct {
	P getterPtr
	R <-chan int
	S chan<- int
	C chan int
	Q *getter
	G cellPtr
}

// reflectedFields reads one pointer and one channel as fields of several types
// with reflect, which must leave the types of other interfaces to them.
func reflectedFields() {
	g, ch, c := &getter{3}, make(chan int, 1), &cell[int]{4}
	var ptr, pipe any = g, ch
	fields := reflect.ValueOf(shared{g, ch, ch, ch, g, c})
	for i := range fields.NumField() {
		v := fields.Field(i).Interface()
		_, get := v.(interface{ Get() int })
		again := fields.Field(i).Interface()
		fmt.Printf("field: %T %v %v %v %v\n", v, get, v == ptr, v == pipe, v == again)
		fmt.Println(reflect.TypeOf(v) == fields.Field(i).Type(), reflect.ValueOf(v).Pointer() == fields.Field(i).Pointer())

		_, get = ptr.(interface{ Get() int })
		_, both := pipe.(chan int)
		fmt.Printf("others: %T %T %v %v %v %v\n", ptr, pipe, get, both, ptr == any(g), pipe == any(ch))
	}

	// The boxed channels send and receive.
	fields.Field(2).Interface().(chan<- int) <- 5
	fmt.Println("received:", <-fields.Field(1).Interface().(<-chan int))
	reflect.ValueOf(fields.Field(2).Interface()).Send(reflect.ValueOf(6))
	r, ok := reflect.ValueOf(fields.Field(1).Interface()).Recv()
	fmt.Println("received:", r, ok)

	// A nil pointer or channel keeps its type.
	empty := reflect.ValueOf(shared{})
	for i := range empty.NumField() {
		v := empty.Field(i).Interface()
		fmt.Printf("nil: %T %v %v\n", v, v == nil, v == empty.Field(i).Interface())
	}
}

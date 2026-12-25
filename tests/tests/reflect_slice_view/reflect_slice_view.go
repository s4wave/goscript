package main

import "reflect"

type item struct{ name string }

func names(s []*item) string {
	r := ""
	for _, it := range s {
		if it == nil {
			r += "nil "
			continue
		}
		r += it.name + " "
	}
	return r
}

type inner struct{ Items []int }

type embeddedItems []int

type holder struct {
	Items  []int
	Array  [4]int
	Name   string
	items  []int
	array  [4]int
	name   string
	counts map[string]int
	count  int
	inner
	embeddedItems
}

// access prints whether v is addressable and whether it can be set and
// returned by Interface.
func access(name string, v reflect.Value) {
	println(name, v.Type().String(), v.CanAddr(), v.CanSet(), v.CanInterface())
}

// message returns what f panics with.
func message(f func()) (text string) {
	defer func() {
		switch r := recover().(type) {
		case string:
			text = r
		case error:
			text = r.Error()
		}
	}()
	f()
	return "no panic"
}

// derived checks that a Value read from another is read only if that one is.
func derived() {
	h := &holder{
		Items:         make([]int, 2, 5),
		Name:          "hello",
		items:         []int{1, 2, 3},
		name:          "world",
		counts:        map[string]int{"a": 1},
		embeddedItems: embeddedItems{1, 2, 3},
	}
	v := reflect.ValueOf(h).Elem()
	for _, name := range []string{"Items", "Array", "items", "array", "embeddedItems"} {
		field := v.FieldByName(name)
		access(name, field)
		access(name+" Slice", field.Slice(0, 2))
		access(name+" Slice Index", field.Slice(0, 2).Index(0))
		access(name+" Slice3", field.Slice3(0, 1, 2))
		println(field.Slice3(0, 1, 2).Len(), field.Slice3(0, 1, 2).Cap())
	}
	for _, name := range []string{"Name", "name"} {
		access(name+" Slice", v.FieldByName(name).Slice(1, 3))
		access(name+" Index", v.FieldByName(name).Index(1))
	}
	counts := v.FieldByName("counts")
	access("MapIndex", counts.MapIndex(reflect.ValueOf("a")))
	access("MapKeys", counts.MapKeys()[0])
	iter := counts.MapRange()
	iter.Next()
	access("MapIter Key", iter.Key())
	access("MapIter Value", iter.Value())
	iter.Reset(counts)
	iter.Next()
	access("MapIter Reset", iter.Value())
	exported := reflect.ValueOf(map[string]int{"world": 1})
	access("MapIndex key", exported.MapIndex(v.FieldByName("name")))
	access("Convert", v.FieldByName("count").Convert(reflect.TypeOf(int64(0))))
	access("Addr", v.FieldByName("count").Addr())
	access("Addr Elem", v.FieldByName("count").Addr().Elem())
	access("Addr Elem embedded", v.FieldByName("inner").Addr().Elem().Field(0))

	// The capacity bounds a slice, and only an addressable array slices.
	items := v.FieldByName("Items")
	println(items.Slice(1, 5).Len(), items.Slice(1, 5).Cap())
	println(reflect.ValueOf([]int(nil)).Slice(0, 0).IsNil())
	println(message(func() { items.Slice(1, 6) }))
	println(message(func() { items.Slice3(1, 2, 6) }))
	println(message(func() { items.Slice(-1, 1) }))
	println(message(func() { v.FieldByName("Name").Slice(0, 9) }))
	println(message(func() { reflect.ValueOf([3]int{}).Slice(0, 1) }))
	println(message(func() { reflect.ValueOf([3]int{}).Slice3(0, 1, 1) }))
	println(message(func() { reflect.ValueOf("abc").Slice3(0, 1, 1) }))
	println(message(func() { reflect.ValueOf(1).Slice(0, 1) }))
	println(message(func() { v.FieldByName("items").Slice(0, 1).Interface() }))
	println(message(func() { v.FieldByName("items").Slice(0, 1).Index(0).SetInt(9) }))
}

func main() {
	a, b, c := &item{"a"}, &item{"b"}, &item{"c"}

	// a slice of a slice shares its elements: writes through it are seen
	s := []*item{a, b, c}
	sv := reflect.ValueOf(&s).Elem()
	sv.Slice(0, 2).Index(0).Set(reflect.ValueOf(c))
	println("set through slice:", names(s))

	// deleting with an overlapping copy, as slices.Delete does
	s = []*item{a, b, c}
	sv = reflect.ValueOf(&s).Elem()
	n := reflect.Copy(sv.Slice(0, 2), sv.Slice(1, 3))
	sv.Index(2).SetZero()
	sv.Set(sv.Slice(0, 2))
	println("delete first:", n, len(s), names(s))

	// inserting with an overlapping copy, toward the end
	s = []*item{a, b, nil}
	sv = reflect.ValueOf(&s).Elem()
	reflect.Copy(sv.Slice(1, 3), sv.Slice(0, 2))
	sv.Index(0).Set(reflect.ValueOf(c))
	println("insert first:", names(s))

	// strings and ints too
	ss := []string{"x", "y", "z"}
	ssv := reflect.ValueOf(&ss).Elem()
	reflect.Copy(ssv.Slice(0, 2), ssv.Slice(1, 3))
	println("strings:", ss[0], ss[1], ss[2])

	// a slice of an array shares the array
	arr := [3]string{"p", "q", "r"}
	av := reflect.ValueOf(&arr).Elem()
	av.Slice(1, 3).Index(0).SetString("Q")
	println("array:", arr[0], arr[1], arr[2], av.Slice(1, 3).Kind() == reflect.Slice)

	derived()
}

package main

import "reflect"

type inner struct {
	A int
	B string
}

type outer struct {
	X  float64
	In inner
	P  *inner
}

type middle struct{ inner }

// nested holds a struct in an unexported field and in an embedded one.
type nested struct {
	u middle
	middle
}

// pointed holds a pointer in an embedded field and in an unexported one.
type pointed struct {
	*inner
	p *inner
}

func access(name string, v reflect.Value) {
	println(name, v.CanSet(), v.CanInterface())
}

func main() {
	// Test creating a StructField value
	field := reflect.StructField{
		Name: "TestField",
		Type: reflect.TypeFor[string](),
	}
	println("StructField Name:", field.Name)
	println("StructField Type:", field.Type.String())

	// Type.FieldByIndex selects nested fields, following pointers to structs
	typ := reflect.TypeOf(outer{})
	f := typ.FieldByIndex([]int{0})
	println("FieldByIndex 0:", f.Name, f.Type.String())
	f = typ.FieldByIndex([]int{1, 1})
	println("FieldByIndex 1,1:", f.Name, f.Type.String())
	f = typ.FieldByIndex([]int{2, 0})
	println("FieldByIndex 2,0:", f.Name, f.Type.String())

	// A field of an unexported field is read only, however deep, but an
	// exported field of an embedded one is not.
	v := reflect.ValueOf(&nested{}).Elem()
	access("unexported, embedded:", v.Field(0).Field(0))
	access("unexported, embedded, exported:", v.Field(0).Field(0).Field(0))
	access("the same by index:", v.FieldByIndex([]int{0, 0, 0}))
	access("embedded, embedded, exported:", v.Field(1).Field(0).Field(0))

	v = reflect.ValueOf(&pointed{&inner{}, &inner{}}).Elem()
	access("embedded pointer:", v.Field(0))
	access("embedded pointer, element:", v.Field(0).Elem())
	access("embedded pointer, exported:", v.Field(0).Elem().Field(0))
	access("the same by index:", v.FieldByIndex([]int{0, 0}))
	access("unexported pointer, exported:", v.Field(1).Elem().Field(0))
	v.FieldByIndex([]int{0, 0}).SetInt(7)
	println("set through the embedded pointer:", v.Field(0).Elem().Field(0).Int())
}

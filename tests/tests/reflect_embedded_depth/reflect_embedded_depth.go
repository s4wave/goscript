// A struct type without a name has the method or field at the shallowest level
// of its embedded fields, and none that several have at that level.
package main

import (
	"fmt"
	"reflect"
)

type C struct{ Z int }

func (C) M() string { return "C.M" }
func (C) N() string { return "C.N" }

type B struct{ C }
type A struct{}

func (A) M() string { return "A.M" }

type A2 struct{ C }

func (A2) M() string { return "A2.M" }

type F struct{ M int }
type G struct{ F }
type PB struct{ *B }
type I interface{ M() string }
type IW struct{ I }

func show(name string, v any) {
	t := reflect.TypeOf(v)
	for i := 0; i < t.NumMethod(); i++ {
		m := t.Method(i)
		fmt.Println(name, i, m.Name, m.Type, reflect.ValueOf(v).Method(i).Call(nil)[0])
	}
	_, ok := t.MethodByName("M")
	_, ok2 := t.MethodByName("N")
	mi, isM := v.(interface{ M() string })
	fmt.Println(name, t.NumMethod(), ok, ok2, isM)
	if isM {
		fmt.Println(name, mi.M())
	}
	if t.Kind() == reflect.Struct {
		f, ok := t.FieldByName("M")
		fmt.Println(name, "field", ok, f.Index)
	}
}

func testA() {
	show("AB", struct {
		A
		B
	}{})
	show("BA", struct {
		B
		A
	}{})
	show("BA2", struct {
		B
		A2
	}{})
	show("BC", struct {
		B
		C
	}{})
	show("A2C", struct {
		A2
		C
	}{})
	show("A2PB", struct {
		A2
		*PB
	}{A2{}, &PB{&B{}}})
	show("AF", struct {
		A
		F
	}{})
	show("BF", struct {
		B
		F
	}{})
	show("AG", struct {
		A
		G
	}{})
	show("CG", struct {
		B
		G
	}{})
	show("IWB", struct {
		IW
		B
	}{IW{A{}}, B{}})
	show("IB", struct {
		I
		B
	}{A{}, B{}})
	show("pBA", &struct {
		B
		A
	}{})
	show("nest", struct {
		B
		X struct{ A }
	}{})
	show("deep", struct {
		PB
		B
	}{PB{&B{}}, B{}})
}

type P struct{}

func (*P) M() string { return "P.M" }

func testB() {
	show("PB", struct {
		P
		B
	}{})
	show("pPB", &struct {
		P
		B
	}{})
}

func main() {
	testA()
	testB()
}

// Unmarshal, Valid, Compact and Indent accept and refuse the same input as Go,
// with the same errors.
package main

import (
	"bytes"
	"encoding"
	"encoding/json"
	"errors"
	"fmt"
	"math/big"
	"reflect"
	"strings"
	"time"
)

type Color int

func (c Color) MarshalText() ([]byte, error) { return []byte(fmt.Sprintf("c%d", int(c))), nil }
func (c *Color) UnmarshalText(b []byte) error {
	_, e := fmt.Sscanf(string(b), "c%d", (*int)(c))
	return e
}

type PJ struct{ X int }

func (p *PJ) MarshalJSON() ([]byte, error) {
	if p == nil {
		return []byte(`"nil"`), nil
	}
	return []byte(fmt.Sprintf("[ %d ]", p.X)), nil
}
func (p *PJ) UnmarshalJSON(b []byte) error { p.X = len(b); return nil }

type VJ struct{ X int }

func (p VJ) MarshalJSON() ([]byte, error) {
	if p.X < 0 {
		return nil, errors.New("neg")
	}
	if p.X == 0 {
		return []byte("{bad"), nil
	}
	return []byte(`{"a" : "<>"}`), nil
}

type PText struct{ s string }

func (p *PText) MarshalText() ([]byte, error) {
	if p == nil {
		return []byte("NIL"), nil
	}
	return []byte(p.s), nil
}

type Emb struct {
	A int
	B string `json:"b,omitempty"`
}
type EmbP struct {
	C int
	A int
}
type All struct {
	Emb
	*EmbP
	I    int             `json:",string"`
	PI   *int            `json:"pi,string"`
	F    float64         `json:"f,string"`
	Bl   bool            `json:",string"`
	S    string          `json:",string"`
	N    json.Number     `json:"n"`
	NS   json.Number     `json:"ns,string"`
	By   []byte          `json:"by"`
	Ar   [3]byte         `json:"ar"`
	M    map[string]int  `json:"m,omitempty"`
	MI   map[int]string  `json:"mi"`
	MC   map[Color]Color `json:"mc"`
	Any  any             `json:"any"`
	Raw  json.RawMessage `json:"raw"`
	T    time.Time       `json:"t,omitzero"`
	D    time.Duration   `json:"d"`
	P    *PJ             `json:"p"`
	V    PJ              `json:"v"`
	Sl   []PJ            `json:"sl"`
	Dash int             `json:"-"`
	Dsh2 int             `json:"-,"`
	un   int
	U64  uint64   `json:"u64"`
	I64  int64    `json:"i64"`
	F32  float32  `json:"f32"`
	Z    struct{} `json:"z,omitzero"`
	Pt   PText    `json:"pt"`
	PPt  *PText   `json:"ppt"`
}

func sh(tag string, v any) {
	b, e := json.Marshal(v)
	fmt.Printf("%s: %s | %v | %T\n", tag, b, e, e)
	var me *json.MarshalerError
	if errors.As(e, &me) {
		fmt.Println("  me", me.Type, me.Err, errors.Unwrap(me))
	}
	var ut *json.UnsupportedTypeError
	if errors.As(e, &ut) {
		fmt.Println("  ut", ut.Type, ut.Type.Kind())
	}
	var uv *json.UnsupportedValueError
	if errors.As(e, &uv) {
		fmt.Println("  uv", uv.Str)
	}
}

func un(tag, s string, p any) {
	e := json.Unmarshal([]byte(s), p)
	fmt.Printf("%s: %s => %+v | %v | %T\n", tag, s, reflect.ValueOf(p).Elem().Interface(), e, e)
	var te *json.UnmarshalTypeError
	if errors.As(e, &te) {
		fmt.Printf("  te %q %v %d %q %q %v\n", te.Value, te.Type, te.Offset, te.Struct, te.Field, te.Err)
		fmt.Println("  k", te.Type.Kind())
	}
	var se *json.SyntaxError
	if errors.As(e, &se) {
		fmt.Println("  se", se.Offset)
	}
}

type ifc interface{ Foo() }
type Rec struct {
	V int
	N *Rec
	L []Rec
	M map[string]*Rec
}
type nested struct {
	In struct {
		X []struct{ Y int }
	}
	Q map[string]Emb
}
type badKey struct{ a int }
type tm struct{ A, B int }

func (t tm) MarshalText() ([]byte, error) { return []byte(fmt.Sprint(t.A, "-", t.B)), nil }
func (t *tm) UnmarshalText(b []byte) error {
	_, e := fmt.Sscanf(string(b), "%d-%d", &t.A, &t.B)
	return e
}

var _ encoding.TextMarshaler = tm{}

func testUnmarshal() {
	for _, s := range []string{"null", "true", "1", "-1.5", "300", `"a"`, `"12"`, `"c5"`, "[1,2]", "[1,\"a\",3]", "{}", `{"A":1,"b":"x"}`, `{"A":"x"}`, "", "[1,", `{"a":`, `{"a":1,}`, "trux", "1 2", "01", `"\x"`, `"\ud800"`, "[1}", `"aGV5"`, `"2020-01-02T03:04:05Z"`} {
		var i int
		un("int", s, &i)
		var i8 int8 = 3
		un("int8", s, &i8)
		var u uint
		un("uint", s, &u)
		var f float64
		un("float", s, &f)
		var f32 float32
		un("f32", s, &f32)
		str := "old"
		un("string", s, &str)
		var b bool
		un("bool", s, &b)
		var a any
		un("any", s, &a)
		sl := []int{9, 8, 7}
		un("slice", s, &sl)
		ar := [2]int{9, 8}
		un("array", s, &ar)
		m := map[string]int{"z": 1}
		un("map", s, &m)
		mi := map[int]int{}
		un("mapi", s, &mi)
		st := Emb{A: 5, B: "k"}
		un("struct", s, &st)
		var p *int
		e := json.Unmarshal([]byte(s), &p)
		fmt.Println("ptr", p == nil, e)
		by := []byte("zz")
		un("bytes", s, &by)
		var n json.Number
		un("number", s, &n)
		var r json.RawMessage
		un("raw", s, &r)
		var c Color
		un("color", s, &c)
		var pj PJ
		un("pj", s, &pj)
		var t time.Time
		un("time", s, &t)
		var x ifc
		un("ifc", s, &x)
		var z big.Int
		e = json.Unmarshal([]byte(s), &z)
		fmt.Println("big", z.String(), e)
		sts := []Emb{{A: 1, B: "q"}}
		un("structs", s, &sts)
		fmt.Println("valid", json.Valid([]byte(s)))
		var bf bytes.Buffer
		e = json.Compact(&bf, []byte(s))
		fmt.Println("compact", bf.String(), e)
		bf.Reset()
		e = json.Indent(&bf, []byte(s), ">", "  ")
		fmt.Println("indent", bf.String(), e)
	}
	un("nested", `{"In":{"X":[{"Y":1},{"Y":"a"}]},"Q":{"k":{"A":true}}}`, new(nested))
	un("nested2", `{"Q":{"k":{"A":true}}}`, new(nested))
	un("nested3", `{"In":[1]}`, new(nested))
	un("nested4", `{"in":{"x":[{"y":4}]}}`, new(nested))
	un("nocolon", `{"In" 1}`, new(nested))
	un("rec", `{"V":1,"N":{"V":2,"L":[{"V":3}]},"M":{"a":{"V":4},"b":null}}`, new(struct{ V int }))
	un("tm", `{"1-2":3,"4-5":6}`, new(map[tm]int))
	un("tmbad", `{"x":3}`, new(map[tm]int))
	un("mb", `{"true":3}`, new(map[bool]int))
	un("mi8", `{"300":3}`, new(map[int8]int))
	un("dup", `{"A":1,"A":2,"a":3}`, new(Emb))
	un("caseless", `{"a":3,"B":"up"}`, new(Emb))
	un("numstr", `{"I":"12x"}`, new(struct {
		I int `json:",string"`
	}))
	un("numstr2", `{"I":12}`, new(struct {
		I int `json:",string"`
	}))
	un("numstr3", `{"I":null,"S":"\"a\"","B":"true","F":"1.5","P":"3"}`, new(struct {
		I int     `json:",string"`
		S string  `json:",string"`
		B bool    `json:",string"`
		F float64 `json:",string"`
	}))
	un("strbad", `{"S":"a"}`, new(struct {
		S string `json:",string"`
	}))
	fmt.Println(json.Unmarshal([]byte("1"), nil), json.Unmarshal([]byte("1"), 3), json.Unmarshal([]byte("1"), (*int)(nil)), json.Unmarshal([]byte("1"), struct{}{}))
	var any1 any = &Emb{A: 1}
	fmt.Println(json.Unmarshal([]byte(`{"b":"z"}`), &any1), any1.(*Emb).B, any1.(*Emb).A)
	var any2 any = Emb{A: 1}
	fmt.Println(json.Unmarshal([]byte(`{"b":"z"}`), &any2), any2)
	mp := map[string]Emb{"a": {A: 1, B: "x"}}
	fmt.Println(json.Unmarshal([]byte(`{"a":{"A":2}}`), &mp), mp)
	mpp := map[string]*Emb{"a": {A: 1, B: "x"}}
	fmt.Println(json.Unmarshal([]byte(`{"a":{"A":2}}`), &mpp), *mpp["a"])
	deep := strings.Repeat("[", 10001) + strings.Repeat("]", 10001)
	var da any
	fmt.Println(json.Unmarshal([]byte(deep), &da))
	var h bytes.Buffer
	json.HTMLEscape(&h, []byte("{\"a\":\"<b>&\u2028\"}"))
	fmt.Println(h.String())
	bi, e := json.MarshalIndent(map[string]any{"a": []int{}, "b": []int{1, 2}, "c": map[string]int{}, "d": map[string]any{"e": nil}}, "p", "\t")
	fmt.Println(string(bi), e)
}

func main() {
	testUnmarshal()
}

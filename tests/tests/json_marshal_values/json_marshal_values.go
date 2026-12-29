// Marshal writes values of every kind, and reports the ones that it cannot
// write, as Go does.
package main

import (
	"encoding"
	"encoding/json"
	"errors"
	"fmt"
	"math"
	"math/big"
	"net/netip"
	"net/url"
	"reflect"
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

func testMarshal() {
	n := 7
	sh("zero", All{})
	sh("zerop", &All{})
	a := All{Emb: Emb{1, "x"}, EmbP: &EmbP{2, 3}, I: 5, PI: &n, F: 1.5, Bl: true, S: "q\"", N: "1e3", NS: "46", By: []byte("hey"), Ar: [3]byte{1, 2, 3}, M: map[string]int{"z": 1, "a": 2}, MI: map[int]string{10: "a", 9: "b"}, MC: map[Color]Color{3: 4}, Any: []any{1, "a", nil, 1.5, map[string]any{"x": 1}}, Raw: json.RawMessage(` {"a" : [1, 2] } `), T: time.Date(2020, 1, 2, 3, 4, 5, 600, time.UTC), D: time.Second, P: &PJ{1}, V: PJ{2}, Sl: []PJ{{1}, {2}}, Dash: 1, Dsh2: 2, U64: 1 << 63, I64: -1 << 63, F32: 3.4, Pt: PText{"pt"}, PPt: &PText{"ppt"}}
	sh("all", a)
	sh("allp", &a)
	b, _ := json.Marshal(&a)
	var c All
	e := json.Unmarshal(b, &c)
	fmt.Println(e, c.Emb, c.EmbP, c.I, c.F, c.Bl, c.S, c.N, c.NS, c.By, c.Ar, c.M, c.MI, c.MC, c.Any, string(c.Raw), c.T, c.D, *c.P, c.V, c.Sl, c.Dsh2, c.U64, c.I64, c.F32)
	for _, f := range []float64{0, math.Copysign(0, -1), 1, 1e20, 1e21, 1.5e21, 123456789012345680000, 1e-6, 1e-7, 1.234e-9, 1e100, 5e-324, math.MaxFloat64, 0.1, 100, 1e5, -1e-10, 1.0e-10} {
		sh("f", f)
		sh("f32", float32(f))
	}
	sh("nan", math.NaN())
	sh("inf", []float64{math.Inf(1)})
	sh("inf32", map[string]float32{"a": float32(math.Inf(-1))})
	for _, v := range []any{nil, true, "a<b>&c\u2028\u2029\x00\x1f\x7f\"\\/\b\f\n\r\t", "\xff\xfeabc", "é世😀", []byte(nil), []byte{}, []int(nil), []int{}, map[string]int(nil), map[string]int{}, [0]int{}, [2][]int{{1}, nil}, (*int)(nil), &n, new(any), Color(4), []Color{1}, map[Color]int{1: 1}, map[float64]int{1.5: 1}, map[bool]int{true: 1}, map[any]int{"a": 1}, map[any]int{1: 1}, map[int8]int{-1: 1, 2: 3, 10: 4}, map[uint8]int{1: 1, 200: 3, 10: 4}, make(chan int), func() {}, complex(1, 2), struct{ C chan int }{}, struct{ F func() }{}, VJ{1}, VJ{0}, VJ{-1}, &VJ{1}, []VJ{{1}}, map[string]VJ{"a": {-1}}, PJ{1}, &PJ{1}, []PJ{{1}}, []*PJ{nil, {1}}, map[string]PJ{"a": {1}}, [1]PJ{{1}}, &[1]PJ{{1}}, (*PJ)(nil), struct{ P PJ }{PJ{1}}, &struct{ P PJ }{PJ{1}}, PText{"a"}, &PText{"a"}, (*PText)(nil), []*PText{nil}, json.Number(""), json.Number("1.0"), json.Number("abc"), json.RawMessage(nil), json.RawMessage("null"), json.RawMessage("{"), json.RawMessage(""), struct{ E error }{errors.New("x")}, struct{ E error }{}, big.NewInt(123), big.NewFloat(1.5), *big.NewInt(5), time.Second, time.Date(2020, 1, 1, 0, 0, 0, 0, time.FixedZone("x", 3600)), time.Date(20200, 1, 1, 0, 0, 0, 0, time.UTC), map[badKey]int{{1}: 1}, map[tm]int{{1, 2}: 1}, map[tm]tm{}, netip.MustParseAddr("1.2.3.4"), url.URL{Host: "x", Path: "/a"}, struct {
		A    any       `json:"a,omitempty"`
		B    *int      `json:",omitempty"`
		C    []int     `json:",omitempty"`
		D    string    `json:",omitempty"`
		E    [0]int    `json:",omitempty"`
		F    struct{}  `json:",omitempty"`
		G    time.Time `json:",omitzero"`
		H    int       `json:"we ird$%"`
		I    int       `json:"bad\"q"`
		J    int       `json:"日本"`
		K, L int
	}{}, struct{ A, a int }{1, 2}, struct {
		X int `json:"x"`
		Y int `json:"x"`
	}{1, 2}, uint64(math.MaxUint64), int64(math.MinInt64), uintptr(3), 'a', byte(3), []rune("ab"), [3]byte{1, 2, 3}, []int8{1}, []uint16{1}, reflect.ValueOf(1), struct{ any }{1}, struct{ error }{}, struct{ *Emb }{}, struct{ *Emb }{&Emb{A: 1}}} {
		sh(fmt.Sprintf("%T", v), v)
	}
	r := Rec{V: 1, N: &Rec{V: 2}, L: []Rec{{V: 3}}, M: map[string]*Rec{"k": {V: 4}, "n": nil}}
	sh("rec", r)
	cy := &Rec{V: 1}
	cy.N = cy
	_, e = json.Marshal(cy)
	fmt.Println(e)
	cm := map[string]any{}
	cm["a"] = cm
	_, e = json.Marshal(cm)
	fmt.Println(e)
	cs := []any{nil}
	cs[0] = cs
	_, e = json.Marshal(cs)
	fmt.Println(e)
}

func main() {
	testMarshal()
}

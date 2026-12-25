package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"strings"
	"time"
)

type Enum int

func (e Enum) MarshalText() ([]byte, error)  { return []byte(fmt.Sprintf("e%d", int(e))), nil }
func (e *Enum) UnmarshalText(b []byte) error { *e = Enum(len(b)); return nil }

type List []int

func (l List) MarshalJSON() ([]byte, error)  { return []byte(fmt.Sprintf("{\"n\": %d}", len(l))), nil }
func (l *List) UnmarshalJSON(b []byte) error { *l = List{len(b)}; return nil }

type (
	Plain []string
	KV    map[Enum]*Enum
	Deep  struct {
		A [3]int
		B []Enum
		C KV
		D List
		E *List
		F **int
		G struct {
			X int
			Y []struct{ Z *string }
		}
		H *struct{ Q int64 }
		I map[int64]uint8
		J Plain
		K time.Time
		M *Deep
		N error
		O any
		P []any
		Q [2]Deep2
		R []Deep2
		S map[string]Deep2
		T []*Deep2
		U int32
		V []byte
		W json.Number
		X json.RawMessage
		Y [4]byte
		Z float32
	}
)
type Deep2 struct{ N uint64 }

type Text struct{ s string }

func (t Text) MarshalText() ([]byte, error) { return []byte("<" + t.s + ">"), nil }
func (t *Text) UnmarshalText(b []byte) error {
	if string(b) == "bad" {
		return errors.New("bad text")
	}
	t.s = string(b)
	return nil
}

type Opt struct {
	A int             `json:"a,omitempty"`
	B time.Time       `json:"b,omitzero"`
	C [2]int          `json:"c,omitempty"`
	D [2]int          `json:"d,omitzero"`
	E *int            `json:",omitempty"`
	F map[string]int  `json:"f,omitempty"`
	G bool            `json:"g,string"`
	H int64           `json:"h,string"`
	I string          `json:"i,string"`
	J float64         `json:"-"`
	K float64         `json:"-,"`
	L struct{ X int } `json:"l,omitzero"`
	M *int64          `json:"m,string"`
	N Text            `json:"n"`
	O *Text           `json:"o"`
	P uint            `json:"p"`
	é int
	Ö int
}

type (
	base  struct{ ID int }
	Base2 struct{ ID, Q int }
	Emb   struct {
		base
		*Base2
		Text2
		Name string
	}
)
type Text2 string

func enc(v any) {
	b, err := json.Marshal(v)
	fmt.Printf("%s %v\n", b, err)
}

const deepText = `{"A":[1,2,3,4],"B":["x","yy"],"C":{"a":"bbb"},"D":[1, 2],"E":{"q": 1},"F":7,"G":{"X":3,"Y":[{"Z":"z"},{"Z":null}]},
"H":{"Q":9007199254740993},"I":{"-9007199254740993":255},"J":["p"],"K":"2024-01-02T03:04:05Z","M":{"U":-5},"O":{"a":[1,"b",{"c":null}]},"P":[1.5,true],
"Q":[{"N":1}],"R":[{"N":2},{"N":18446744073709551615}],"S":{"k":{"n":4}},"T":[null,{"N":5}],"V":"AQI=","W":1.50,"X": [ 1 , 2 ],"Y":[1,2,3,4],"Z":0.1}`

func testDeep() {
	var d Deep
	err := json.Unmarshal([]byte(deepText), &d)
	fmt.Println(err)
	fmt.Println(d.A, d.B, len(d.C), d.D, *d.E, **d.F, d.G.X, *d.G.Y[0].Z, d.G.Y[1].Z == nil, d.H.Q, d.I, d.J, d.K, d.M.U)
	fmt.Println(d.O, d.P, d.Q, d.R, d.S, d.T[0] == nil, d.T[1].N, d.V, d.W, string(d.X), d.Y, d.Z)
	fmt.Println(d.R[1].N+1, d.H.Q+1)
	enc(d)
	enc(&d)
	b, err := json.MarshalIndent(d.G, "", " ")
	fmt.Println(string(b), err)
	var back Deep
	b, _ = json.Marshal(d)
	fmt.Println(json.Unmarshal(b, &back))
	enc(back)
}

func testEncode() {
	n := 5
	var m64 int64 = -7
	enc(Opt{})
	enc(Opt{A: 1, B: time.Unix(0, 0).UTC(), C: [2]int{1}, D: [2]int{0, 2}, E: &n, F: map[string]int{"z": 1, "a": 2}, G: true, H: 1 << 60, I: "q\"<", K: 1e21, M: &m64, N: Text{"t"}, O: &Text{"&"}, P: 3, é: 1, Ö: 2})
	enc(Emb{base: base{1}, Base2: &Base2{2, 3}, Text2: "x", Name: "n"})
	enc(Emb{})
	enc([]any{Enum(3), List{1}, &n, Text{"v"}, &Text{"p"}, map[Text]int{{"b"}: 1, {"a"}: 2}, map[int]bool{10: true, 9: false}, [2]bool{true}, []byte(nil), []byte{1}, []int(nil), map[string]int(nil), (*int)(nil), nil})
	enc([]float64{0, 1, 1e20, 1e21, 1e-6, 1e-7, 123456789.125, -0.5, 5e-324, 1.7976931348623157e308})
	enc([]float32{0.1, 1e21, 16777216, 3.4e38, 1e-7})
	enc("a\x01\t\n\r\b\f\"\\/<>&\u2028\u2029é😀\xff\x7f")
	enc([]string{"é", "\xc3"})
	enc(struct {
		A error
		B any
		C func()
	}{})
	enc(complex(1, 2))
	enc(struct{ C chan int }{})
	var np *Opt
	enc(np)
	enc(json.Number("12.50"))
	enc(json.Number("x"))
	enc(json.Number(""))
	enc(json.RawMessage("[1, 2 ,\"<\"]"))
	enc(json.RawMessage("[1"))
	enc(json.RawMessage(nil))
	enc(time.Second)
	enc([]time.Duration{1, 2})
	enc(int8(-3))
	enc(uint64(1<<64 - 1))
	enc(rune('a'))
	enc([3]byte{1, 2, 3})
	type R struct{ Next *R }
	r := &R{}
	r.Next = r
	_, err := json.Marshal(r)
	fmt.Println(err != nil)
	_, err = json.Marshal(Bad{})
	fmt.Println(err)
	var me *json.MarshalerError
	fmt.Println(errors.As(err, &me), errors.Unwrap(err))
	_, err = json.Marshal(map[string]any{"q": Bad2("")})
	fmt.Println(err)
}

type Bad struct{}

func (Bad) MarshalJSON() ([]byte, error) { return nil, errors.New("nope") }

type Bad2 string

func (Bad2) MarshalText() ([]byte, error) { return nil, errors.New("no text") }

func dec[T any](s string) {
	var v T
	err := json.Unmarshal([]byte(s), &v)
	fmt.Printf("%q %v | %v", s, v, err)
	var te *json.UnmarshalTypeError
	if errors.As(err, &te) {
		fmt.Printf(" | %s %v %d %q %q", te.Value, te.Type, te.Offset, te.Struct, te.Field)
	}
	var se *json.SyntaxError
	if errors.As(err, &se) {
		fmt.Printf(" | %d", se.Offset)
	}
	fmt.Println()
}

func testSyntax() {
	for _, s := range []string{"", " ", "{", "}", "[", "]", "[1", "[1,", "[1,]", "[1 2]", "{\"a\"", "{\"a\":", "{\"a\":1", "{\"a\":1,", "{\"a\":1,}", "{a:1}", "{\"a\" 1}", "{\"a\":1 \"b\":2}", "nul", "nulx", "tru", "trux", "falsy", "fals", "-", "-x", "01", "1.", "1.x", "1e", "1e+", "1ex", "1 x", "1,", "\"", "\"a", "\"\\", "\"\\q\"", "\"\\u12\"", "\"\\u12x4\"", "\"\n\"", "\"\\ud800\"", "\"\xff\"", "+1", ".5", "x", "'a'", "[1}", "{\"a\":[}", "\"é", "\u00a0", "nullnull", "[[[", "{\"a\":{\"b\":1}", "/**/1", "1/", "[true", "[tru]"} {
		dec[any](s)
	}
}

type Mix struct {
	A int8            `json:"a"`
	B string          `json:"b"`
	C bool            `json:"c"`
	D []int           `json:"d"`
	E map[string]int  `json:"e"`
	F Deep2           `json:"f"`
	G *Deep2          `json:"g"`
	H [2]string       `json:"h"`
	I []byte          `json:"i"`
	J Text            `json:"j"`
	K float32         `json:"k"`
	L uint16          `json:"l"`
	M int64           `json:"m,string"`
	N error           `json:"n"`
	O map[int8]string `json:"o"`
	P []Mix           `json:"p"`
	Q json.Number     `json:"q"`
	R func()          `json:"r"`
	S string          `json:"s,string"`
	T map[bool]int    `json:"t"`
	U List            `json:"u"`
	V time.Time       `json:"v"`
	W bool            `json:"w,string"`
	X *int            `json:"x,string"`
}

func testMismatch() {
	for _, s := range []string{
		`{"a":128}`, `{"a":1.0}`, `{"a":1e1}`, `{"a":"1"}`, `{"a":true}`, `{"a":[]}`, `{"a":{}}`, `{"a":null}`,
		`{"b":1}`, `{"b":[1]}`, `{"c":"true"}`, `{"c":0}`, `{"d":{}}`, `{"d":"x"}`, `{"d":[1,"x",3]}`, `{"d":[1.5]}`,
		`{"e":[]}`, `{"e":{"k":"v","l":2}}`, `{"f":[]}`, `{"f":1}`, `{"f":{"N":-1}}`, `{"g":"s"}`, `{"g":{"n":"s"}}`,
		`{"h":["a",1,"c"]}`, `{"h":{}}`, `{"i":"!!"}`, `{"i":"YQ"}`, `{"i":[1,2,256]}`, `{"i":5}`, `{"j":"bad"}`, `{"j":5}`, `{"j":{"s":1}}`, `{"j":null}`,
		`{"k":1e40}`, `{"k":0.1}`, `{"l":-1}`, `{"l":65536}`, `{"m":"12"}`, `{"m":12}`, `{"m":"x"}`, `{"m":""}`, `{"m":null}`, `{"m":"null"}`, `{"m":"9223372036854775808"}`,
		`{"n":1}`, `{"n":null}`, `{"n":{}}`, `{"o":{"1":"a","300":"b","x":"c"}}`, `{"p":[{"a":1},{"a":"q"}]}`, `{"q":"12"}`, `{"q":"x"}`, `{"q":12.0}`,
		`{"s":"\"in\""}`, `{"s":5}`, `{"t":{"true":1}}`, `{"u":{"x": 1}}`, `{"u":null}`, `{"v":"nope"}`,
		`{"w":"true"}`, `{"w":true}`, `{"w":"x"}`, `{"x":"5"}`, `{"x":null}`, `{"A":5,"a":6}`, `{"a":6,"A":5}`, `{"a":"x","b":1,"c":true}`, `[]`, `5`, `"s"`, `null`,
	} {
		var m Mix
		err := json.Unmarshal([]byte(s), &m)
		m.V = time.Time{}
		fmt.Printf("%s | %v %q %v %v %v %v %v %q %v %v %v %v %v %v %v %v %q %q %v %v %v\n   %v", s, m.A, m.B, m.C, m.D, m.E, m.F, m.G != nil, m.H, m.I, m.J, m.K, m.L, m.M, m.N, m.O, len(m.P), m.Q, m.S, m.U, m.W, m.X != nil, err)
		var te *json.UnmarshalTypeError
		if errors.As(err, &te) {
			fmt.Printf(" | %s %v %d %q %q", te.Value, te.Type, te.Offset, te.Struct, te.Field)
		}
		fmt.Println()
	}
	dec[[]int](`[1,"a",2]`)
	dec[[2]int](`[1,2,3]`)
	dec[map[string][]int](`{"a":[1,"b"]}`)
	dec[map[Enum]int](`{"abc":1}`)
	dec[map[uint8]int](`{"-1":1}`)
	dec[int](`1.5`)
	dec[Enum](`5`)
	dec[string](`"\u00e9\ud83d\ude00\n\/"`)
	dec[float64](`1e400`)
	dec[any](`1e400`)
	dec[any](`[1e2,-0,12345678901234567890]`)
	dec[any](`{"a":1,"a":2}`)
	dec[bool](` true `)
	dec[time.Duration](`5`)
	dec[[]Text](`["a","bad","c"]`)
	dec[struct {
		A int
		b int
	}](`{"A":1,"b":2}`)
}

func testTargets() {
	fmt.Println(json.Unmarshal([]byte("1"), nil))
	fmt.Println(json.Unmarshal([]byte("1"), 5))
	fmt.Println(json.Unmarshal([]byte("1"), Mix{}))
	fmt.Println(json.Unmarshal([]byte("1"), (*int)(nil)))
	fmt.Println(json.Unmarshal([]byte("x"), nil))

	// existing contents
	m := map[string]int{"a": 1}
	fmt.Println(json.Unmarshal([]byte(`{"b":2}`), &m), m)
	s := []Deep2{{1}, {2}, {3}}
	keep := s
	fmt.Println(json.Unmarshal([]byte(`[{"N":9},{}]`), &s), s, keep, len(s), cap(s))
	p := &Deep2{7}
	pp := p
	fmt.Println(json.Unmarshal([]byte(`{}`), &p), p == pp, p.N)
	fmt.Println(json.Unmarshal([]byte(`null`), &p), p == nil, pp.N)
	var a any = &Deep2{3}
	fmt.Println(json.Unmarshal([]byte(`{"N":8}`), &a), a.(*Deep2).N)
	a = Deep2{3}
	fmt.Println(json.Unmarshal([]byte(`{"N":8}`), &a), a)
	a = 5
	fmt.Println(json.Unmarshal([]byte(`null`), &a), a)
	ms := map[string]Deep2{"a": {1}}
	fmt.Println(json.Unmarshal([]byte(`{"a":{},"b":{"N":2}}`), &ms), ms)
	mp := map[string]*Deep2{"a": {1}}
	q := mp["a"]
	fmt.Println(json.Unmarshal([]byte(`{"a":{"N":5}}`), &mp), mp["a"].N, q.N)
	arr := [3]int{1, 2, 3}
	fmt.Println(json.Unmarshal([]byte(`[9]`), &arr), arr)
	var e Emb
	e.Base2 = &Base2{1, 1}
	b2 := e.Base2
	fmt.Println(json.Unmarshal([]byte(`{"Q":5}`), &e), b2.Q)
	i := 3
	pi := &i
	fmt.Println(json.Unmarshal([]byte(`4`), &pi), i)
	an := struct{ A, B int }{1, 2}
	fmt.Println(json.Unmarshal([]byte(`{"A":5}`), &an), an)
	ns := []string{}
	fmt.Println(json.Unmarshal([]byte(`null`), &ns), ns == nil)
	fmt.Println(json.Unmarshal([]byte(`[]`), &ns), ns == nil, len(ns))
	type T struct{ A []int }
	tt := T{}
	fmt.Println(json.Unmarshal([]byte(`{"A":[]}`), &tt), tt.A == nil)
}

func testStream() {
	d := json.NewDecoder(strings.NewReader(`{"a":1} [2,3] "x" 4 tru`))
	for {
		var v any
		err := d.Decode(&v)
		if err != nil {
			fmt.Println(v, err)
			break
		}
		fmt.Printf("%v %d\n", v, d.InputOffset())
	}
	d = json.NewDecoder(strings.NewReader(`{"a": 1`))
	var v any
	err := d.Decode(&v)
	fmt.Println(err, err == io.ErrUnexpectedEOF)
	d = json.NewDecoder(strings.NewReader(`[{"a":1,"b":[true,null]}, 2.5, "s"]`))
	for {
		tok, err := d.Token()
		if err != nil {
			fmt.Println(err)
			break
		}
		fmt.Printf("%T %v %d %v\n", tok, tok, d.InputOffset(), d.More())
	}
	for _, s := range []string{"[1 2]", "{\"a\",1}", "}", "[}", ",1"} {
		d = json.NewDecoder(strings.NewReader(s))
		for {
			tok, err := d.Token()
			if err != nil {
				fmt.Printf("%q %v\n", s, err)
				break
			}
			_ = tok
		}
	}
	d = json.NewDecoder(strings.NewReader(`{"x":[1,{"y":2.50}],"M":{"zz":1}}`))
	d.UseNumber()
	fmt.Println(d.Decode(&v), v)
	n := v.(map[string]any)["x"].([]any)[0].(json.Number)
	i, err := n.Int64()
	fmt.Println(i, err)
	d = json.NewDecoder(strings.NewReader(`{"M":{"zz":1}}`))
	d.DisallowUnknownFields()
	var dd Deep
	fmt.Println(d.Decode(&dd))
	d = json.NewDecoder(strings.NewReader(`[1,"a",3] 7`))
	var is []int
	fmt.Println(d.Decode(&is), is)
	var x int
	fmt.Println(d.Decode(&x), x)
	var sb strings.Builder
	e := json.NewEncoder(&sb)
	e.SetEscapeHTML(false)
	e.SetIndent(">", "\t")
	fmt.Println(e.Encode(map[string]any{"a": []int{1}, "b": "<&>", "c": struct{}{}, "d": []int{}, "e": json.RawMessage("{\"x\": \"<\"}")}))
	fmt.Print(sb.String())
	fmt.Println(e.Encode(func() {}))
}

func main() {
	testDeep()
	testEncode()
	testSyntax()
	testMismatch()
	testTargets()
	testStream()
}

// A json Decoder reads values and tokens from a stream, and an Encoder writes
// them, as in Go.
package main

import (
	"bytes"
	"encoding"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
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

func testStream() {
	for _, s := range []string{`{"a":[1,"x",null,true,{"b":1.5}]} 5 "z"`, `[1 2]`, `{"a" 1}`, `[1,`, `{"a":1]`, "", `{1:2}`, `]`, `[,1]`, `nulx`, `{"a":,}`, `1,2`, `"abc`, `[tru]`} {
		d := json.NewDecoder(strings.NewReader(s))
		for i := 0; i < 30; i++ {
			m := d.More()
			t, e := d.Token()
			fmt.Printf("%T %v %v %d %v %T\n", t, t, e, d.InputOffset(), m, e)
			if e != nil {
				break
			}
		}
		d = json.NewDecoder(strings.NewReader(s))
		d.UseNumber()
		for i := 0; i < 10; i++ {
			var v any
			e := d.Decode(&v)
			rest, _ := io.ReadAll(d.Buffered())
			fmt.Printf("%T %v %v %q %d\n", v, v, e, rest, d.InputOffset())
			if e != nil {
				break
			}
		}
	}
	d := json.NewDecoder(strings.NewReader(`{"A":1,"Zed":2} {"A":3} [1,2`))
	d.DisallowUnknownFields()
	for i := 0; i < 4; i++ {
		var v Emb
		fmt.Println(d.Decode(&v), v)
	}
	d = json.NewDecoder(strings.NewReader(`[{"A":1},{"A":"x"},{"A":3}]`))
	fmt.Println(d.Token())
	for d.More() {
		var v Emb
		e := d.Decode(&v)
		fmt.Println(e, v, d.InputOffset())
		var te *json.UnmarshalTypeError
		if errors.As(e, &te) {
			fmt.Println(te.Offset, te.Field, te.Struct)
		}
	}
	fmt.Println(d.Token())
	fmt.Println(d.Token())
	var b bytes.Buffer
	en := json.NewEncoder(&b)
	en.SetEscapeHTML(false)
	fmt.Println(en.Encode("<a>"), en.Encode(map[string]string{"<": "&"}), en.Encode(VJ{1}), en.Encode(math.NaN()))
	en.SetIndent("", " ")
	fmt.Println(en.Encode([]int{1}), en.Encode(struct{}{}))
	en.SetIndent("", "")
	fmt.Println(en.Encode([]int{1}))
	fmt.Print(b.String())
	n := json.Number("12")
	i, e := n.Int64()
	f, e2 := n.Float64()
	fmt.Println(i, e, f, e2, n.String())
	_, e = json.Number("1.5").Int64()
	fmt.Println(e)
	fmt.Println((&json.InvalidUnmarshalError{}).Error(), (&json.UnmarshalTypeError{Value: "x", Type: reflect.TypeOf(1)}).Error(), (&json.UnmarshalTypeError{Value: "x", Type: reflect.TypeOf(""), Struct: "S", Field: "f"}).Error(), (&json.UnsupportedTypeError{Type: reflect.TypeOf(1)}).Error(), (&json.SyntaxError{Offset: 3}).Offset)
}

func main() {
	testStream()
}

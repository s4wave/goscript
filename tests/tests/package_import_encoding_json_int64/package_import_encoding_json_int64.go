package main

import (
	"encoding/json"
	"strings"
)

type Version int64

type Data struct {
	Version int64
	Named   Version
	Count   uint64
	List    []int64
	ByName  map[string]int64
	Any     any
	Raw     json.RawMessage
	Small   int
}

const big = `{"Version":1797774800836036636,"Named":9007199254740993,` +
	`"Count":17977748008360366361,"List":[9007199254740993,5],` +
	`"ByName":{"a":-9007199254740993},"Any":9007199254740993,` +
	`"Raw":{"n":9007199254740993},"Small":7}`

func main() {
	// Fields of 64-bit integer types keep all of their digits.
	var d Data
	err := json.Unmarshal([]byte(big), &d)
	println("err:", err == nil)
	println("Version:", d.Version, "Named:", int64(d.Named), "Count:", d.Count)
	println("List:", d.List[0], d.List[1], "ByName:", d.ByName["a"])
	f, ok := d.Any.(float64)
	println("Any float64:", ok, f == 9007199254740992)
	println("Raw:", string(d.Raw), "Small:", d.Small)

	// A decoded int64 is an int64 like any other: a map key finds it.
	var s Data
	json.Unmarshal([]byte(`{"Version":5}`), &s)
	m := map[int64]bool{5: true}
	println("small map key:", m[s.Version], s.Version == 5)

	// A Decoder decodes the same values.
	var dd Data
	json.NewDecoder(strings.NewReader(big)).Decode(&dd)
	println("Decoder:", dd.Version, dd.Count)

	// UseNumber decodes the literal of the number into a typed field.
	var un Data
	dec := json.NewDecoder(strings.NewReader(big))
	dec.UseNumber()
	dec.Decode(&un)
	n, _ := un.Any.(json.Number)
	println("UseNumber:", un.Version, string(n))

	// Bare values.
	var x int64
	json.Unmarshal([]byte(`-1797774800836036636`), &x)
	var u uint64
	json.Unmarshal([]byte(`17977748008360366361`), &u)
	var a any
	json.Unmarshal([]byte(`9007199254740993`), &a)
	af, _ := a.(float64)
	println("bare:", x, u, af == 9007199254740992)

	// A Token of a big number is a float64.
	tok, _ := json.NewDecoder(strings.NewReader(`9007199254740993`)).Token()
	tf, ok := tok.(float64)
	println("Token float64:", ok, tf == 9007199254740992)
}

package gsbench

import (
	"bytes"
	"encoding/json"
	"strings"
	"testing"
)

type jsonUser struct {
	ID     int               `json:"id"`
	Name   string            `json:"name"`
	Email  string            `json:"email,omitempty"`
	Active bool              `json:"active"`
	Score  float64           `json:"score"`
	Tags   []string          `json:"tags"`
	Attrs  map[string]string `json:"attrs"`
	Next   *jsonUser         `json:"next,omitempty"`
}

var jsonUsers = func() []jsonUser {
	users := make([]jsonUser, 50)
	for i := range users {
		users[i] = jsonUser{
			ID: i, Name: "user <name>", Email: "user@example.com", Active: i%2 == 0, Score: float64(i) / 7,
			Tags: []string{"a", "bc", "déf"}, Attrs: map[string]string{"k": "v", "color": "red"},
			Next: &jsonUser{ID: -i, Name: "next"},
		}
	}
	return users
}()

func BenchmarkJSONMarshal(b *testing.B) {
	b.ReportAllocs()
	for b.Loop() {
		if _, err := json.Marshal(jsonUsers); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONUnmarshal(b *testing.B) {
	data, err := json.Marshal(jsonUsers)
	if err != nil {
		b.Fatal(err)
	}
	b.ReportAllocs()
	for b.Loop() {
		var users []jsonUser
		if err := json.Unmarshal(data, &users); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONUnmarshalAny(b *testing.B) {
	data, err := json.Marshal(jsonUsers)
	if err != nil {
		b.Fatal(err)
	}
	b.ReportAllocs()
	for b.Loop() {
		var v any
		if err := json.Unmarshal(data, &v); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONMarshalAny(b *testing.B) {
	data, err := json.Marshal(jsonUsers)
	if err != nil {
		b.Fatal(err)
	}
	var v any
	if err := json.Unmarshal(data, &v); err != nil {
		b.Fatal(err)
	}
	for b.Loop() {
		if _, err := json.Marshal(v); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONUnmarshalInts(b *testing.B) {
	data, err := json.Marshal(stdInts)
	if err != nil {
		b.Fatal(err)
	}
	for b.Loop() {
		var ints []int
		if err := json.Unmarshal(data, &ints); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONMarshalInts(b *testing.B) {
	for b.Loop() {
		if _, err := json.Marshal(stdInts); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONValid(b *testing.B) {
	data, err := json.Marshal(jsonUsers)
	if err != nil {
		b.Fatal(err)
	}
	for b.Loop() {
		if !json.Valid(data) {
			b.Fatal("invalid")
		}
	}
}

func BenchmarkJSONIndent(b *testing.B) {
	data, err := json.Marshal(jsonUsers)
	if err != nil {
		b.Fatal(err)
	}
	for b.Loop() {
		var out bytes.Buffer
		if err := json.Indent(&out, data, "", "  "); err != nil {
			b.Fatal(err)
		}
	}
}

func BenchmarkJSONDecoderLines(b *testing.B) {
	text := strings.Repeat("{\"id\":7,\"name\":\"user\",\"score\":1.5}\n", 100)
	for b.Loop() {
		dec := json.NewDecoder(strings.NewReader(text))
		for dec.More() {
			var user jsonUser
			if err := dec.Decode(&user); err != nil {
				b.Fatal(err)
			}
		}
	}
}

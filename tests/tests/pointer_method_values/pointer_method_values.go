// Libraries find the methods that only a pointer to a standard type has, such as
// UnmarshalText of time.Time, and generic pointers compare in depth.
package main

import (
	"encoding"
	"encoding/xml"
	"fmt"
	"math/big"
	"reflect"
	"time"
)

type Item struct {
	XMLName xml.Name    `xml:"item"`
	At      time.Time   `xml:"at,attr"`
	When    time.Time   `xml:"when"`
	Next    *time.Time  `xml:"next"`
	N       big.Int     `xml:"n"`
	List    []time.Time `xml:"list>t"`
}

type Node[T any] struct {
	V    T
	Next *Node[T]
}

func testXML() {
	at := time.Date(2024, 2, 29, 1, 2, 3, 0, time.UTC)
	in := Item{At: at, When: at.Add(time.Hour), Next: &at, N: *big.NewInt(42), List: []time.Time{at, at.AddDate(1, 0, 0)}}
	b, err := xml.MarshalIndent(&in, "", " ")
	fmt.Println(string(b), err)
	var out Item
	err = xml.Unmarshal(b, &out)
	fmt.Println(out.At, out.When, out.Next, &out.N, out.List, err)
	fmt.Println(xml.Unmarshal([]byte("<item><when>soon</when></item>"), &out))
}

func testMethods() {
	var tm time.Time
	var bi big.Int
	for _, v := range []any{tm, &tm, bi, &bi} {
		_, m := v.(encoding.TextMarshaler)
		_, u := v.(encoding.TextUnmarshaler)
		_, s := v.(fmt.Stringer)
		fmt.Println(reflect.TypeOf(v), m, u, s)
	}
}

func testGeneric() {
	a := &Node[int]{1, &Node[int]{2, nil}}
	b := &Node[int]{1, &Node[int]{2, nil}}
	c := &Node[int]{1, &Node[int]{3, nil}}
	fmt.Println(reflect.DeepEqual(a, b), reflect.DeepEqual(a, c), reflect.DeepEqual([]any{a}, []any{b}))
	fmt.Println(reflect.DeepEqual(any(a), any(&Node[int8]{V: 1})))
}

func main() {
	testXML()
	testMethods()
	testGeneric()
}

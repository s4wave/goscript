package main

import (
	"encoding/json"
	"fmt"
)

type Named interface{ GetName() string }

type Node struct{ Name string }

func (n *Node) GetName() string { return n.Name }

type Custom struct{ Text string }

func (c *Custom) GetName() string { return c.Text }

func (c *Custom) UnmarshalJSON(b []byte) error {
	c.Text = "custom:" + string(b)
	return nil
}

type Holder struct {
	Items []Named
}

func main() {
	a, b := &Node{}, &Custom{}
	h := Holder{Items: []Named{a, b}}
	err := json.Unmarshal([]byte(`{"Items":[{"Name":"x"},"y"]}`), &h)
	fmt.Println(err, len(h.Items), h.Items[0] == Named(a), a.Name, h.Items[1] == Named(b), b.Text)

	// An empty array decodes to a new slice, which does not share the elements
	// of the old one, though its capacity would do.
	old := make([]string, 2, 4)
	old[0] = "kept"
	decoded := old
	err = json.Unmarshal([]byte("[]"), &decoded)
	fmt.Println(err, decoded != nil, len(decoded), cap(decoded))
	decoded = append(decoded, "new")
	fmt.Println(old[0], decoded[0])

	// Control characters have the short escapes that JSON gives them.
	escaped, err := json.Marshal("\b\f\n\r\t\x01")
	fmt.Println(string(escaped), err)
}

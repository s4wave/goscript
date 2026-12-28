// The String method of a nil *bytes.Buffer returns "<nil>", as in Go, also
// where fmt calls it, and other methods panic.
package main

import (
	"bytes"
	"fmt"
)

func main() {
	var b *bytes.Buffer
	fmt.Println(b.String(), b)
	fmt.Printf("%v %s %+v\n", b, b, b)
	get := func() *bytes.Buffer { return b }
	fmt.Println(get().String())
	b = bytes.NewBufferString("set")
	fmt.Println(b.String(), get().String())

	defer func() {
		fmt.Println(recover())
	}()
	b = nil
	b.WriteString("x")
}

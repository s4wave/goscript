// An error whose type is a named int or string keeps all its methods in the
// error interface, not only Error.
package main

import (
	"errors"
	"fmt"
	"io"
)

type code int

func (c code) Error() string   { return fmt.Sprintf("code %d", int(c)) }
func (c code) Is(t error) bool { return c == 1 && t == io.EOF }
func (c code) Timeout() bool   { return c == 2 }
func (c code) As(t any) bool {
	p, ok := t.(*string)
	if ok {
		*p = "as"
	}
	return ok
}

type msg string

func (m msg) Error() string { return string(m) }
func (m msg) Unwrap() error { return code(1) }

func get(i int) error {
	if i == 0 {
		return code(1)
	}
	return msg("m")
}

func two() (int, error) { return 1, code(2) }

func testX() {
	var e error = code(1)
	fmt.Println(errors.Is(e, io.EOF), errors.Is(get(0), io.EOF), errors.Is(get(1), io.EOF), errors.Unwrap(get(1)))
	_, e2 := two()
	to, ok := e2.(interface{ Timeout() bool })
	fmt.Println(ok, ok && to.Timeout())
	var a any = e2
	_, ok = a.(interface{ Timeout() bool })
	fmt.Println(ok, a == e2, e2 == error(code(2)), e2.(code) == 2)
	es := []error{code(1), msg("x"), nil}
	for _, x := range es {
		fmt.Printf("%T %v %t\n", x, x, errors.Is(x, io.EOF))
	}
	w := fmt.Errorf("w %w", code(2))
	var c code
	fmt.Println(errors.As(w, &c), int(c))
	s := struct{ err error }{code(1)}
	fmt.Println(errors.Is(s.err, io.EOF))
	ch := make(chan error, 1)
	ch <- code(1)
	fmt.Println(errors.Is(<-ch, io.EOF))
	fmt.Println(errors.Is(errors.Join(msg("a"), code(3)), io.EOF))
	m := map[string]error{"a": code(1)}
	fmt.Println(errors.Is(m["a"], io.EOF), errors.Is(code(1), io.EOF))
}

func main() {
	testX()
}

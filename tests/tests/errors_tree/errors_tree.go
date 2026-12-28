// Errors are joined, unwrapped and matched as in Go, and As panics for a target
// that is no pointer to an error or interface.
package main

import (
	"errors"
	"fmt"
	"io"
	"io/fs"
	"runtime"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		_, ok := r.(runtime.Error)
		fmt.Println(name, "PANIC", ok, r)
	}()
	f()
}

type myE struct{ s string }

func (e *myE) Error() string   { return e.s }
func (e *myE) Is(t error) bool { return t == io.EOF }
func (e *myE) As(t any) bool {
	p, ok := t.(**fs.PathError)
	if ok {
		*p = &fs.PathError{Op: "x"}
	}
	return ok
}

type valE struct{ c int }

func (v valE) Error() string { return fmt.Sprint("v", v.c) }

type slE []int

func (slE) Error() string { return "sl" }

func testErrors() {
	a, b := errors.New("a"), errors.New("a")
	fmt.Println(a == b, errors.Is(a, b), errors.Is(nil, nil), errors.Is(a, nil), errors.Is(nil, a))
	j := errors.Join(a, nil, fmt.Errorf("w %w", io.EOF))
	fmt.Printf("%q %t %t\n", j.Error(), errors.Is(j, io.EOF), errors.Is(j, a))
	fmt.Println(errors.Join() == nil, errors.Join(nil, nil) == nil, errors.Unwrap(j))
	u, ok := j.(interface{ Unwrap() []error })
	fmt.Println(ok)
	if ok {
		fmt.Println(len(u.Unwrap()), u.Unwrap()[0] == a)
	}
	w := fmt.Errorf("x: %w", &myE{"m"})
	var me *myE
	fmt.Println(errors.As(w, &me), me, errors.Is(w, io.EOF), errors.Unwrap(errors.Unwrap(w)))
	var pe *fs.PathError
	fmt.Println(errors.As(w, &pe), pe.Op)
	var v valE
	fmt.Println(errors.As(fmt.Errorf("%w", valE{3}), &v), v.c, errors.Is(fmt.Errorf("%w", valE{3}), valE{3}), errors.Is(valE{3}, valE{4}))
	var ie interface{ Is(error) bool }
	fmt.Println(errors.As(w, &ie), ie != nil)
	fmt.Println(errors.Is(slE{1}, slE{1}))
	try("asnil", func() { errors.As(a, nil) })
	try("asnonptr", func() { errors.As(a, 5) })
	try("asnilptr", func() { var p **myE; errors.As(a, p) })
	try("asbad", func() { var s string; errors.As(a, &s) })
	fmt.Println(errors.As(nil, 5))
	q, ok := errors.AsType[*myE](w)
	fmt.Println(q, ok)
	fmt.Printf("%T %v\n", errors.ErrUnsupported, errors.ErrUnsupported)
	fmt.Println(errors.Is(fmt.Errorf("%w + %w", a, io.EOF), io.EOF), errors.Unwrap(fmt.Errorf("%w + %w", a, io.EOF)))
}

type wrapped struct {
	msg string
	err error
}

func (e wrapped) Error() string { return e.msg }

func (e wrapped) Unwrap() error { return e.err }

// testTable compares error values that a copy of an unnamed struct holds.
func testTable() {
	one := errors.New("1")
	two := wrapped{"2", one}
	for _, c := range []struct{ err, want error }{{two, one}, {wrapped{"3", two}, two}} {
		c := c
		fmt.Println(errors.Unwrap(c.err) == c.want)
	}
	j := errors.Join(io.EOF)
	fmt.Printf("%T %v %t %q\n", j, j, j == io.EOF, j)
	fmt.Printf("%T %#v\n", io.EOF, errors.Is(j, io.EOF))
}

func main() {
	testErrors()
	testTable()
}

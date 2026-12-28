// The scan functions of fmt that take a reader read no more than one rune past
// what they scan, also where the reader is asynchronous.
package main

import (
	"bufio"
	"bytes"
	"errors"
	"fmt"
	"io"
	"runtime"
	"strings"
	"testing/iotest"
)

type slowR struct {
	s string
	i int
	c chan int
}

func (r *slowR) Read(p []byte) (int, error) {
	runtime.Gosched()
	if r.i >= len(r.s) {
		return 0, io.EOF
	}
	p[0] = r.s[r.i]
	r.i++
	return 1, nil
}

type errR struct{ n int }

func (r *errR) Read(p []byte) (int, error) {
	r.n++
	if r.n < 3 {
		p[0] = '1'
		return 1, nil
	}
	return 0, errors.New("rerr")
}

type pt struct{ x, y int }

func (p *pt) Scan(st fmt.ScanState, verb rune) error {
	st.SkipSpace()
	r, _, err := st.ReadRune()
	if err != nil {
		return err
	}
	if r != '<' {
		return errors.New("no <")
	}
	_, err = fmt.Fscanf(st, "%d,%d>", &p.x, &p.y)
	return err
}

func testReaders() {
	for k, mk := range []func(string) io.Reader{
		func(s string) io.Reader { return strings.NewReader(s) },
		func(s string) io.Reader { return bytes.NewBufferString(s) },
		func(s string) io.Reader { return bufio.NewReader(strings.NewReader(s)) },
		func(s string) io.Reader { return bufio.NewReader(&slowR{s: s}) },
		func(s string) io.Reader { return &slowR{s: s} },
		func(s string) io.Reader { return iotest.OneByteReader(strings.NewReader(s)) },
	} {
		r := mk("3 12 -7\nhéllo 2.5e3 true (1+2i)\n0x1F 'q'\nlast \xffz")
		var n, a, b int
		var s, s2 string
		var f float64
		var bo bool
		var c complex128
		fmt.Println(fmt.Fscan(r, &n))
		fmt.Println(fmt.Fscan(r, &a, &b))
		fmt.Println(fmt.Fscan(r, &s, &f, &bo, &c))
		fmt.Println(n, a, b, s, f, bo, c)
		fmt.Println(fmt.Fscan(r, &a, &s2))
		fmt.Println(fmt.Fscan(r, &s, &s2))
		fmt.Printf("%d %q %q\n", a, s, s2)
		fmt.Println(fmt.Fscan(r, &s))
		r = mk("1 2\n3\n\n4 5 6\n7 8")
		for i := 0; i < 6; i++ {
			x, err := fmt.Fscanln(r, &a, &b)
			fmt.Println(k, x, err, a, b)
		}
		r = mk("a=1;b=22\na=3;b=4\nzz")
		for i := 0; i < 4; i++ {
			x, err := fmt.Fscanf(r, "a=%d;b=%d\n", &a, &b)
			fmt.Println(k, x, err, a, b)
		}
		r = mk("12345678 abc%")
		x, err := fmt.Fscanf(r, "%3d%2d%s %2s%c%%", &a, &b, &s, &s2, new(rune))
		fmt.Println(x, err, a, b, s, s2)
		rest, err := io.ReadAll(r)
		fmt.Printf("%q %v\n", rest, err)
		var p, q pt
		r = mk(" <1,22> <333,4>")
		x, err = fmt.Fscan(r, &p, &q)
		fmt.Println(x, err, p, q)
		r = mk("5x")
		fmt.Println(fmt.Fscan(r, &a))
		fmt.Println(fmt.Fscan(r, &a))
		rest, _ = io.ReadAll(r)
		fmt.Printf("%q\n", rest)
	}
	var a int
	fmt.Println(fmt.Fscan(&errR{}, &a))
	fmt.Println(fmt.Fscan(bufio.NewReader(&errR{}), &a))
	fmt.Println(a)
}

func main() {
	testReaders()
}

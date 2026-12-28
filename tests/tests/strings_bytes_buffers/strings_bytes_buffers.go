// Builders, buffers and readers read and write as Go does, with its errors and
// panics.
package main

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"math"
	"runtime"
	"strings"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		k := "other"
		if _, ok := r.(runtime.Error); ok {
			k = "runtime"
		} else if _, ok := r.(error); ok {
			k = "error"
		} else if _, ok := r.(string); ok {
			k = "string"
		}
		fmt.Println(name, "PANIC", k, r)
	}()
	f()
}

func testBuilder() {
	var b strings.Builder
	fmt.Println(b.Len(), b.Cap(), b.String() == "")
	b.Grow(10)
	fmt.Println(b.Len(), b.Cap() >= 10)
	fmt.Println(b.Write([]byte("ab")))
	fmt.Println(b.WriteRune('é'))
	fmt.Println(b.WriteRune(-1))
	fmt.Println(b.WriteRune(0x110000))
	fmt.Println(b.WriteRune(0xD800))
	b.WriteString("x")
	fmt.Println(b.WriteByte(0xff))
	fmt.Printf("%q %d %t\n", b.String(), b.Len(), b.Cap() >= b.Len())
	fmt.Println(b.Write(nil))
	fmt.Fprintf(&b, "%d", 5)
	io.WriteString(&b, "z")
	io.Copy(&b, strings.NewReader("copied"))
	fmt.Printf("%q\n", b.String())
	b.Reset()
	fmt.Println(b.Len(), b.Cap(), b.String())
}

type badR struct{ n int }

func (r *badR) Read(p []byte) (int, error) {
	r.n++
	if r.n == 1 {
		return copy(p, "xy"), nil
	}
	return 0, errors.New("bad")
}

type negR struct{}

func (negR) Read(p []byte) (int, error) { return -1, nil }

type shortW struct{}

func (shortW) Write(p []byte) (int, error) { return len(p) / 2, nil }

type longW struct{}

func (longW) Write(p []byte) (int, error) { return len(p) + 1, nil }

type errW struct{}

func (errW) Write(p []byte) (int, error) { return 1, errors.New("werr") }

func testBuffer() {
	var b bytes.Buffer
	fmt.Println(b.Len(), b.Cap(), b.Available(), b.Bytes() == nil, b.String() == "")
	p := make([]byte, 3)
	fmt.Println(b.Read(p))
	fmt.Println(b.Read(nil))
	fmt.Println(b.ReadByte())
	fmt.Println(b.ReadRune())
	fmt.Println(b.UnreadByte(), b.UnreadRune())
	fmt.Println(b.ReadBytes('a'))
	fmt.Println(b.ReadString('a'))
	b.WriteString("héllo\nworld\n\xff")
	fmt.Println(b.Peek(3))
	fmt.Println(b.Peek(100))
	try("peekneg", func() { fmt.Println(b.Peek(-1)) })
	fmt.Println(b.ReadByte())
	fmt.Println(b.UnreadRune())
	fmt.Println(b.UnreadByte())
	fmt.Println(b.UnreadByte())
	b.ReadByte()
	fmt.Println(b.ReadRune())
	fmt.Println(b.UnreadRune(), b.UnreadRune())
	b.ReadRune()
	fmt.Println(b.UnreadByte())
	fmt.Printf("%q\n", b.String())
	fmt.Println(b.ReadString('\n'))
	x, err := b.ReadBytes('\n')
	fmt.Printf("%q %v\n", x, err)
	fmt.Println(b.ReadRune())
	fmt.Println(b.ReadRune())
	fmt.Println(b.Len(), b.Bytes() == nil, len(b.Bytes()))
	fmt.Println(b.WriteRune(-1))
	fmt.Println(b.WriteRune(0x110000))
	fmt.Println(b.WriteRune('é'))
	fmt.Printf("%q\n", b.Bytes())
	b.Truncate(2)
	fmt.Printf("%q %d\n", b.Bytes(), b.Len())
	b.Truncate(0)
	fmt.Println(b.Len())
	b.WriteString("abcdef")
	fmt.Printf("%q\n", b.Next(2))
	fmt.Printf("%q %d\n", b.Next(100), b.Len())
	fmt.Printf("%q %t\n", b.Next(1), b.Next(1) == nil)
	try("nextneg", func() { b.Next(-1) })
	n, err := b.ReadFrom(&badR{})
	fmt.Println(n, err, b.String())
	try("neg", func() { b.ReadFrom(negR{}) })
	for _, w := range []io.Writer{shortW{}, errW{}} {
		var c bytes.Buffer
		c.WriteString("123456")
		n, err := c.WriteTo(w)
		fmt.Println(n, err, c.String())
	}
	try("long", func() { c := bytes.NewBufferString("12"); fmt.Println(c.WriteTo(longW{})) })
	nb := bytes.NewBuffer([]byte("abc"))
	nb.WriteString("def")
	fmt.Println(nb.String())
	raw := make([]byte, 0, 10)
	nb = bytes.NewBuffer(raw)
	nb.WriteString("hey")
	fmt.Println(string(raw[:3]), nb.Cap(), nb.Available())
	ab := nb.AvailableBuffer()
	ab = append(ab, "zz"...)
	fmt.Println(len(ab), cap(ab))
	nb.Write(ab)
	fmt.Println(nb.String(), string(raw[:5]))
	by := nb.Bytes()
	by[0] = 'H'
	fmt.Println(nb.String())
	nb.Reset()
	fmt.Println(nb.Len(), nb.Cap())
	nb.Grow(100)
	fmt.Println(nb.Cap() >= 100, nb.Available() >= 100)
	nb = bytes.NewBuffer(nil)
	fmt.Println(nb.Bytes() == nil, nb.Cap())
	io.Copy(nb, strings.NewReader("abc"))
	fmt.Println(nb)
	fmt.Printf("%v %s\n", nb, nb)
	try("toolarge", func() { nb.Grow(math.MaxInt64) })
}

type rdr interface {
	io.Reader
	io.ReaderAt
	io.Seeker
	io.ByteScanner
	io.RuneScanner
	io.WriterTo
	Len() int
	Size() int64
}

func testReader() {
	sr := strings.NewReader("héllo\xffz")
	br := bytes.NewReader([]byte("héllo\xffz"))
	for i, r := range []rdr{sr, br, &strings.Reader{}, &bytes.Reader{}, bytes.NewReader(nil)} {
		p := make([]byte, 3)
		fmt.Println(i, r.Len(), r.Size())
		fmt.Println(r.UnreadByte(), r.UnreadRune())
		fmt.Println(r.Read(p))
		fmt.Println(p, r.Len(), r.Size())
		fmt.Println(r.Read(nil))
		fmt.Println(r.UnreadByte())
		fmt.Println(r.ReadByte())
		fmt.Println(r.ReadRune())
		fmt.Println(r.UnreadRune())
		fmt.Println(r.UnreadRune())
		fmt.Println(r.ReadAt(p, 0))
		fmt.Println(r.ReadAt(p, 7))
		fmt.Println(r.ReadAt(p, 100))
		fmt.Println(r.ReadAt(p, -1))
		fmt.Println(r.ReadAt(nil, 0))
		fmt.Println(r.Seek(2, io.SeekStart))
		fmt.Println(r.Seek(-1, io.SeekCurrent))
		fmt.Println(r.ReadRune())
		fmt.Println(r.Seek(-2, io.SeekEnd))
		fmt.Println(r.ReadRune())
		fmt.Println(r.Seek(-200, io.SeekEnd))
		fmt.Println(r.Seek(0, 9))
		fmt.Println(r.Seek(1<<40, io.SeekStart))
		fmt.Println(r.Len(), r.Size())
		fmt.Println(r.Read(p))
		fmt.Println(r.ReadByte())
		fmt.Println(r.ReadRune())
		r.Seek(0, 0)
		var w bytes.Buffer
		fmt.Println(r.WriteTo(&w))
		fmt.Printf("%q %d\n", w.String(), r.Len())
		fmt.Println(r.WriteTo(&w))
		r.Seek(1, 0)
		fmt.Println(r.WriteTo(shortW{}))
		r.Seek(1, 0)
		fmt.Println(r.WriteTo(errW{}))
		try("longw", func() { r.Seek(1, 0); fmt.Println(r.WriteTo(longW{})) })
		all, err := io.ReadAll(r)
		fmt.Println(all, err)
	}
	sr.Reset("new")
	br.Reset([]byte("new"))
	a, _ := io.ReadAll(sr)
	b, _ := io.ReadAll(br)
	fmt.Println(string(a), string(b))
}

func main() {
	testBuilder()
	testBuffer()
	testReader()
}

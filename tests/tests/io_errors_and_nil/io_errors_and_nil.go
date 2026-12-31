// The readers, writers and copies of package io return the errors of Go, and
// panic for a nil reader or writer.
package main

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"runtime"
	"strings"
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

type errW struct{ n int }

func (w errW) Write(p []byte) (int, error) {
	if len(p) > w.n {
		return w.n, errors.New("werr")
	}
	return len(p), nil
}

type badR struct{ n int }

func (r *badR) Read(p []byte) (int, error) { return r.n, nil }

type dataErr struct{ s string }

func (r *dataErr) Read(p []byte) (int, error) { n := copy(p, r.s); r.s = r.s[n:]; return n, io.EOF }

func testIO() {
	b := make([]byte, 5)
	fmt.Println(io.ReadFull(strings.NewReader("abc"), b))
	fmt.Println(io.ReadFull(strings.NewReader(""), b))
	fmt.Println(io.ReadFull(strings.NewReader("abcdef"), b))
	fmt.Println(io.ReadFull(strings.NewReader("abcdef"), nil))
	fmt.Println(io.ReadAtLeast(strings.NewReader("abcdef"), b, 9))
	fmt.Println(io.ReadAtLeast(strings.NewReader("ab"), b, 3))
	fmt.Println(io.ReadAtLeast(strings.NewReader("abc"), b, 2))
	var w bytes.Buffer
	fmt.Println(io.Copy(&w, strings.NewReader("hello")))
	fmt.Println(io.CopyN(&w, strings.NewReader("hello"), 3))
	fmt.Println(io.CopyN(&w, strings.NewReader("hi"), 3))
	fmt.Println(io.CopyN(&w, strings.NewReader("hi"), 0))
	fmt.Println(io.CopyBuffer(&w, strings.NewReader("hey"), make([]byte, 2)))
	try("cb", func() { io.CopyBuffer(errW{9}, &dataErr{"q"}, []byte{}) })
	fmt.Println(io.Copy(errW{2}, strings.NewReader("hello")))
	fmt.Println(io.Copy(errW{2}, &dataErr{"hello"}))
	fmt.Println(w.String())
	l := &io.LimitedReader{R: strings.NewReader("hello"), N: 3}
	fmt.Println(io.ReadAll(l))
	fmt.Println(l.N, l.R != nil)
	x, err := io.ReadAll(io.LimitReader(strings.NewReader("hello"), -1))
	fmt.Println(x, x == nil, err)
	s := io.NewSectionReader(strings.NewReader("0123456789"), 2, 5)
	fmt.Println(s.Size())
	fmt.Println(s.Read(b))
	fmt.Println(string(b))
	fmt.Println(s.Read(b))
	fmt.Println(s.Seek(-2, io.SeekEnd))
	fmt.Println(s.Seek(-20, io.SeekEnd))
	fmt.Println(s.Seek(0, 7))
	fmt.Println(s.ReadAt(b, 1))
	fmt.Println(s.ReadAt(b, 9))
	fmt.Println(s.ReadAt(b[:2], 0))
	o, off, n := s.Outer()
	fmt.Println(o != nil, off, n)
	mr := io.MultiReader(strings.NewReader("ab"), strings.NewReader(""), strings.NewReader("cd"))
	fmt.Println(mr.Read(b))
	all, err := io.ReadAll(mr)
	fmt.Println(string(all), err)
	fmt.Println(mr.Read(b))
	var w2 bytes.Buffer
	mw := io.MultiWriter(&w, &w2, errW{3})
	fmt.Println(mw.Write([]byte("xyz")))
	fmt.Println(mw.Write([]byte("xyzz")))
	fmt.Println(io.WriteString(mw, "q"))
	fmt.Println(w2.String())
	tr := io.TeeReader(strings.NewReader("tee"), &w2)
	fmt.Println(tr.Read(b))
	fmt.Println(w2.String())
	fmt.Println(io.TeeReader(strings.NewReader("tee"), errW{1}).Read(b))
	fmt.Println(io.WriteString(errW{1}, "abc"))
	fmt.Println(io.Discard.Write([]byte("abc")))
	fmt.Println(io.NopCloser(strings.NewReader("a")).Close())
	_, ok := io.NopCloser(strings.NewReader("a")).(io.WriterTo)
	fmt.Println(ok)
	pr, pw := io.Pipe()
	go func() {
		n, err := pw.Write([]byte("pipe data"))
		fmt.Println("w", n, err)
		pw.CloseWithError(errors.New("done"))
	}()
	all, err = io.ReadAll(pr)
	fmt.Println(string(all), err)
	pr.Close()
	fmt.Println(pw.Write([]byte("x")))
	pr, pw = io.Pipe()
	pr.CloseWithError(errors.New("rc"))
	fmt.Println(pw.Write([]byte("x")))
	fmt.Println(pr.Read(b))
	ow := io.NewOffsetWriter(nil, 5)
	fmt.Println(ow.Seek(3, io.SeekStart))
	fmt.Println(ow.Seek(-9, io.SeekStart))
	fmt.Println(io.EOF, io.ErrUnexpectedEOF, io.ErrShortBuffer, io.ErrShortWrite, io.ErrNoProgress, io.ErrClosedPipe)
	fmt.Printf("%v %+v %T %#v\n", io.EOF, io.EOF, io.EOF, io.EOF == errors.New("EOF"))
}

func testNil() {
	try("copynilr", func() { io.Copy(io.Discard, nil) })
	try("copynilr2", func() { io.Copy(&bytes.Buffer{}, nil) })
	try("copynilw", func() { io.Copy(nil, strings.NewReader("x")) })
	try("copynilw2", func() { io.Copy(nil, io.LimitReader(strings.NewReader("x"), 1)) })
	try("nopnil", func() { io.NopCloser(nil).Read(nil) })
	try("nopnilc", func() { fmt.Println(io.NopCloser(nil).Close()) })
	try("limnil", func() { io.LimitReader(nil, 1).Read(make([]byte, 1)) })
	try("mrnil", func() { io.MultiReader(nil).Read(make([]byte, 1)) })
	try("mwnil", func() { io.MultiWriter(nil).Write(make([]byte, 1)) })
	try("teenil", func() { io.TeeReader(nil, nil).Read(make([]byte, 1)) })
	try("teenil2", func() { io.TeeReader(strings.NewReader("a"), nil).Read(make([]byte, 1)) })
	try("readall", func() { io.ReadAll(nil) })
	try("readfull", func() { io.ReadFull(nil, make([]byte, 1)) })
	try("ws", func() { io.WriteString(nil, "a") })
	n := io.NopCloser(strings.NewReader("a"))
	fmt.Println(io.Copy(io.Discard, n))
}

func main() {
	var rf io.ReaderFrom = &bytes.Buffer{}
	readFrom := rf.ReadFrom
	n, err := readFrom(strings.NewReader("abc"))
	fmt.Println("ReadFrom method value", n, err)

	testIO()
	testNil()
}

package main

import (
	"errors"
	"io"
	"strings"
)

// closer records Close calls.
type closer struct {
	name string
}

// Close prints and returns nil.
func (c *closer) Close() error {
	println("close:", c.name)
	return nil
}

// labeler is a local interface with one method.
type labeler interface {
	Label() string
}

// label implements labeler.
type label string

// Label returns l.
func (l label) Label() string {
	return string(l)
}

// counter has a value receiver method promoted through an embedded struct.
type counter struct {
	n int
}

// Count returns n.
func (c counter) Count() int {
	return c.n
}

// Bump increments n.
func (c *counter) Bump() {
	c.n++
}

// consume reads all data and closes rc.
func consume(rc io.ReadCloser) {
	defer rc.Close()
	b, err := io.ReadAll(rc)
	println("read:", string(b), err == nil)
}

// newWriteCloser returns a pointer to an anonymous struct.
func newWriteCloser(w io.Writer, c io.Closer) io.WriteCloser {
	return &struct {
		io.Writer
		io.Closer
	}{w, c}
}

// closerBox is a named struct embedding an interface.
type closerBox struct {
	io.Closer
}

// holder has a field of anonymous struct type.
type holder struct {
	rc struct {
		io.Reader
		io.Closer
	}
}

// useDeferred closes v in a defer.
func useDeferred(v struct {
	io.Reader
	io.Closer
}) {
	defer v.Close()
	println("deferred body")
}

// main exercises anonymous structs embedding interfaces and structs.
func main() {
	v := struct {
		io.Reader
		io.Closer
	}{Reader: strings.NewReader("hi"), Closer: &closer{"v"}}
	println("direct:", v.Close() == nil)
	consume(v)
	useDeferred(v)

	p := &struct {
		io.Reader
		io.Closer
	}{strings.NewReader("ptr"), &closer{"p"}}
	consume(p)
	p.Close()

	var sb strings.Builder
	wc := newWriteCloser(&sb, &closer{"wc"})
	io.WriteString(wc, "written")
	wc.Close()
	println("builder:", sb.String())

	var x any = v
	if c, ok := x.(io.Closer); ok {
		println("assert closer:", c.Close() == nil)
	}
	_, isWriter := x.(io.Writer)
	println("is writer:", isWriter)
	if rc, ok := x.(io.ReadCloser); ok {
		rc.Close()
	}
	var y any = p
	_, ok := y.(io.ReadCloser)
	println("ptr readcloser:", ok)

	l := struct{ labeler }{label("lv")}
	fn := l.Label
	println("method value:", fn())
	var lab labeler = l
	println("labeler:", lab.Label())

	var h holder
	h.rc.Closer = &closer{"field"}
	h.rc.Close()

	n := struct{ In struct{ io.Closer } }{}
	n.In.Closer = &closer{"nested"}
	n.In.Close()
	var z any = n.In
	_, ok = z.(io.Closer)
	println("nested closer:", ok)

	w := struct{ closerBox }{}
	w.Closer = &closer{"wrapped"}
	w.Close()
	_, ok = any(w).(io.Closer)
	println("wrapped closer:", ok)

	cp := v
	cp.Closer = &closer{"copy"}
	cp.Close()
	v.Close()

	s := struct {
		counter
		io.Closer
	}{counter{1}, &closer{"mixed"}}
	s.Bump()
	println("count:", s.Count())
	count := s.Count
	println("count value:", count())
	s.Close()
	var cnt interface{ Count() int } = s
	println("iface count:", cnt.Count())
	_, ok = any(s).(interface{ Bump() })
	println("value has Bump:", ok)
	_, ok = any(&s).(interface{ Bump() })
	println("pointer has Bump:", ok)

	sh := struct {
		io.Closer
		name string
	}{&closer{"shadow"}, "x"}
	sh.Close()

	var nilv struct {
		io.Reader
		io.Closer
	}
	func() {
		defer func() {
			r := recover()
			println("nil panicked:", r != nil)
		}()
		nilv.Close()
		println("unreachable")
	}()
	func() {
		defer func() {
			r := recover()
			println("nil iface panicked:", r != nil)
		}()
		var nc io.Closer = nilv
		nc.Close()
		println("unreachable")
	}()

	e := struct{ error }{errors.New("boom")}
	var err error = e
	println("error:", err.Error())
}

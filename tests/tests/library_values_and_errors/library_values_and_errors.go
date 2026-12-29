// Functions, variables and named maps of the standard library are values that a
// program can pass around, replace and print, as in Go.
package main

import (
	"bytes"
	"crypto/rand"
	"crypto/sha256"
	"errors"
	"fmt"
	"hash"
	"hash/crc32"
	"hash/fnv"
	"io"
	"net/http"
	"net/mail"
	"net/url"
	"os"
	"reflect"
	"strconv"
)

type rdr struct{ n byte }

func (r *rdr) Read(b []byte) (int, error) {
	for i := range b {
		b[i] = r.n
		r.n++
	}
	return len(b), nil
}

func use(name string, f func([]byte) (int, error)) {
	b := make([]byte, 4)
	n, e := f(b)
	fmt.Println(name, n, e)
}

func testValues() {
	old := rand.Reader
	rand.Reader = &rdr{}
	x := make([]byte, 3)
	rand.Read(x)
	fmt.Println(x)
	t := rand.Text()
	fmt.Println(len(t))
	fs := []func([]byte) (int, error){rand.Read, rand.Reader.Read, func(b []byte) (int, error) { return io.ReadFull(rand.Reader, b) }}
	for _, f := range fs {
		use("read", f)
	}
	rand.Reader = old
	var h hash.Hash32 = crc32.NewIEEE()
	io.WriteString(h, "abc")
	fmt.Println(h.Sum32(), h.Size(), h.BlockSize())
	hs := []hash.Hash{sha256.New(), fnv.New64a(), crc32.NewIEEE()}
	w := io.MultiWriter(hs[0], hs[1], hs[2])
	w.Write([]byte("hi"))
	for _, h := range hs {
		fmt.Printf("%x\n", h.Sum([]byte{1}))
	}
	hh := http.Header{"A": {"b"}, "C": nil}
	fmt.Println(hh, len(hh), hh.Get("a"))
	fmt.Printf("%v %+v %T %#v\n", hh, hh, hh, hh)
	for k, v := range hh {
		_ = k
		_ = v
	}
	m := map[string][]string(hh)
	fmt.Println(m, reflect.TypeOf(hh))
	var i any = hh
	_, ok := i.(http.Header)
	_, ok2 := i.(map[string][]string)
	fmt.Println(ok, ok2)
	v := url.Values{"a": {"1", "2"}}
	fmt.Println(v, v.Encode())
	fmt.Printf("%T %#v\n", v, v)
	mh := mail.Header{"A": {"b"}}
	fmt.Println(mh)
	_, e1 := strconv.Atoi("x")
	_, e2 := url.Parse("http://a b/")
	_, e3 := url.Parse("%zz")
	_, e4 := os.Open("/nope")
	_, e5 := http.NewRequest("BAD M", "x", nil)
	_, e6 := http.Get("nope://x")
	for _, e := range []error{e1, e2, e3, e4, e5, e6, http.ErrNotSupported, http.ErrAbortHandler, http.ErrServerClosed, &http.MaxBytesError{Limit: 5}, &http.ProtocolError{ErrorString: "q"}, io.EOF, errors.ErrUnsupported} {
		fmt.Printf("%T %v\n", e, e)
	}
	var bf bytes.Buffer
	hh2 := http.Header{"B": {"x", "y"}, "A": {"z"}}
	fmt.Println(hh2.Write(&bf), bf.String() == "A: z\r\nB: x\r\nB: y\r\n")
}

func main() {
	testValues()
}

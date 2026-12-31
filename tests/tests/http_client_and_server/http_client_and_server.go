// A Client follows redirects with cookies and policies, and requests and
// responses are written and read, as in Go.
package main

import (
	"bufio"
	"bytes"
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"net/url"
	"reflect"
	"strings"
	"time"
)

// direct serves the requests of a Client with a handler.
type direct struct{ h http.Handler }

func (d direct) RoundTrip(r *http.Request) (*http.Response, error) {
	w := httptest.NewRecorder()
	in := r.Clone(r.Context())
	if in.Body == nil {
		in.Body = http.NoBody
	}
	d.h.ServeHTTP(w, in)
	res := w.Result()
	res.Request = r
	res.Header.Del("Date")
	if err := r.Context().Err(); err != nil {
		return nil, err
	}
	return res, nil
}

func mux() *http.ServeMux {
	m := http.NewServeMux()
	m.HandleFunc("GET /login", func(w http.ResponseWriter, r *http.Request) {
		http.SetCookie(w, &http.Cookie{Name: "id", Value: "a b", Path: "/", HttpOnly: true, Expires: time.Date(2100, 1, 2, 3, 4, 5, 0, time.UTC)})
		http.SetCookie(w, &http.Cookie{Name: "no", Value: "1", Path: "/other", SameSite: http.SameSiteLaxMode})
		http.Redirect(w, r, "/home?x=1", http.StatusSeeOther)
	})
	m.HandleFunc("/home", func(w http.ResponseWriter, r *http.Request) {
		c, err := r.Cookie("id")
		fmt.Fprintf(w, "%s %s %v %v %q", r.Method, r.URL, c, err, r.Referer())
		_, err = r.Cookie("no")
		fmt.Fprint(w, " ", err)
	})
	m.HandleFunc("/loop", func(w http.ResponseWriter, r *http.Request) { http.Redirect(w, r, "/loop", http.StatusFound) })
	m.HandleFunc("/again", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/echo", http.StatusTemporaryRedirect)
	})
	m.HandleFunc("/away", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "http://other.test/echo", http.StatusFound)
	})
	m.HandleFunc("/echo", func(w http.ResponseWriter, r *http.Request) {
		b, err := io.ReadAll(r.Body)
		w.Header().Set("X-Auth", r.Header.Get("Authorization"))
		w.WriteHeader(http.StatusCreated)
		fmt.Fprintf(w, "%s %q %d %v %s", r.Method, b, r.ContentLength, err, r.Header.Get("Content-Type"))
	})
	m.HandleFunc("POST /form/{id...}", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprint(w, r.PathValue("id"), r.FormValue("a"), r.PostFormValue("a"), r.Form, r.PostForm)
	})
	return m
}

func testClient() {
	jar, _ := cookiejar.New(nil)
	c := &http.Client{Transport: direct{mux()}, Jar: jar}
	print := func(res *http.Response, err error) {
		if res == nil {
			fmt.Println("nil", err)
			return
		}
		b, readErr := io.ReadAll(res.Body)
		res.Body.Close()
		fmt.Printf("%s %s %q %v %v %v %s\n", res.Status, res.Proto, b, res.Header, err, readErr, res.Request.URL)
	}
	print(c.Get("http://site.test/login"))
	u, _ := url.Parse("http://site.test/")
	fmt.Println(jar.Cookies(u))
	print(c.Get("http://site.test/loop"))
	print(c.Post("http://site.test/again", "text/x", strings.NewReader("body")))
	print(c.Post("http://site.test/again", "text/x", io.MultiReader(strings.NewReader("body"))))
	print(c.PostForm("http://site.test/form/7/8?a=0&b=2", url.Values{"a": {"1", "é"}}))
	print(c.Head("http://site.test/echo"))
	print(c.Get("http://site.test/nothing"))
	req, _ := http.NewRequest("GET", "http://user:pw@site.test/away", nil)
	print(c.Do(req))
	c.CheckRedirect = func(req *http.Request, via []*http.Request) error {
		if len(via) == 2 {
			return http.ErrUseLastResponse
		}
		return nil
	}
	print(c.Get("http://site.test/loop"))
	c.CheckRedirect = func(*http.Request, []*http.Request) error { return errors.New("stay") }
	print(c.Get("http://site.test/loop"))
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	req, _ = http.NewRequestWithContext(ctx, "GET", "http://site.test/echo", nil)
	_, err := c.Do(req)
	var ue *url.Error
	fmt.Println(err, errors.Is(err, context.Canceled), errors.As(err, &ue))
	_, err = c.Get("http://bad host/")
	fmt.Println(err)
}

func testWire() {
	req, _ := http.NewRequest("POST", "http://h.test/p?q=1", strings.NewReader("hello"))
	req.Header.Set("B", "2")
	req.Header.Set("A", "1")
	req.AddCookie(&http.Cookie{Name: "c", Value: "v w"})
	req.SetBasicAuth("u", "p")
	var b bytes.Buffer
	fmt.Println(req.Write(&b))
	fmt.Printf("%q\n", b.String())
	in, err := http.ReadRequest(bufio.NewReader(&b))
	body, _ := io.ReadAll(in.Body)
	fmt.Println(in.Method, in.URL, in.Host, in.RequestURI, in.ContentLength, string(body), in.Cookies(), err)
	req, _ = http.NewRequest("PUT", "http://h.test/", io.MultiReader(strings.NewReader("chunk"), strings.NewReader("ed")))
	req.Trailer = http.Header{"Sum": {"9"}}
	fmt.Println(req.Write(&b))
	fmt.Printf("%q\n", b.String())
	in, _ = http.ReadRequest(bufio.NewReader(&b))
	body, err = io.ReadAll(in.Body)
	fmt.Println(in.TransferEncoding, string(body), in.Trailer, err)
	for _, s := range []string{
		"HTTP/1.1 200 OK\r\nContent-Length: 3\r\n\r\nabcdef",
		"HTTP/1.1 200 OK\r\nContent-Length: 9\r\n\r\nabc",
		"HTTP/1.0 404 Not Found\r\n\r\nall of it",
		"HTTP/1.1 204 No Content\r\n\r\nx",
		"HTTP/1.1 200\r\nTransfer-Encoding: chunked\r\n\r\n3\r\nabc\r\n0\r\nT: 1\r\n\r\n",
		"HTTP/1.1 200 OK\r\nContent-Length: 3\r\nContent-Length: 4\r\n\r\nabcd",
		"HTTP/1.1 20 OK\r\n\r\n", "nothing", "",
	} {
		res, err := http.ReadResponse(bufio.NewReader(strings.NewReader(s)), nil)
		if err != nil {
			fmt.Println(err)
			continue
		}
		body, err := io.ReadAll(res.Body)
		fmt.Printf("%q %d %d %v %v %q %v\n", res.Status, res.StatusCode, res.ContentLength, res.Close, res.Trailer, body, err)
	}
	for _, s := range []string{"GET / HTTP/1.1\r\nHost: a\r\nHost: b\r\n\r\n", "GET /\r\n\r\n", "G@T / HTTP/1.1\r\n\r\n", "GET / HTTP/1.1\r\nbad header\r\n\r\n", "GET % HTTP/1.1\r\n\r\n", "GET / HTTP/9\r\n\r\n"} {
		_, err := http.ReadRequest(bufio.NewReader(strings.NewReader(s)))
		fmt.Println(err)
	}
}

func testCookies() {
	for _, c := range []*http.Cookie{
		{Name: "a", Value: "b"}, {Name: "a b", Value: "c"}, {Name: "q", Value: "x,y z", Quoted: true},
		{Name: "all", Value: "1", Path: "/p", Domain: ".d.test", MaxAge: 5, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode, Partitioned: true},
		{Name: "gone", MaxAge: -1, Expires: time.Unix(1, 0)},
	} {
		fmt.Println(c, c.Valid())
	}
	for _, s := range []string{"a=b; Path=/x; Max-Age=0; secure; HttpOnly; SameSite=Lax; Other=1", "a=\"b c\"; Expires=Mon, 02 Jan 2006 15:04:05 GMT", "=b", "a", "a=b; expires=bad"} {
		c, err := http.ParseSetCookie(s)
		if err != nil {
			fmt.Println(err)
			continue
		}
		fmt.Printf("%q %q %q %v %d %v %v %v %q %v\n", c.Name, c.Value, c.Path, c.Expires, c.MaxAge, c.Secure, c.HttpOnly, c.SameSite, c.Unparsed, c.Quoted)
	}
	fmt.Println(http.ParseCookie("a=1; b=2;c=\"3\""))
	fmt.Println(http.ParseCookie("a=1; b;c"))
}

// Embedding Request promotes the parsed and streaming multipart methods.
type submission struct{ *http.Request }

func formRequest(contentType string) submission {
	const body = "--xB\r\nContent-Disposition: form-data; name=\"a\"\r\n\r\nbody\r\n" +
		"--xB\r\nContent-Disposition: form-data; name=\"upload\"; filename=\"abc.txt\"\r\n\r\none\x00two\r\n--xB--\r\n"
	r, _ := http.NewRequest(http.MethodPost, "/?a=query", strings.NewReader(body))
	r.Header.Set("Content-Type", contentType)
	return submission{r}
}

func testMultipart() {
	const form = "multipart/form-data; boundary=xB"
	r := formRequest(form)
	fmt.Println("values", r.FormValue("a"), r.PostFormValue("a"))
	f, h, err := r.FormFile("upload")
	if err != nil {
		panic(err)
	}
	data, err := io.ReadAll(f)
	fmt.Printf("file %s %d %q %v\n", h.Filename, h.Size, data, err)
	f.Close()
	_, _, err = r.FormFile("none")
	fmt.Println("missing", err == http.ErrMissingFile, r.ParseMultipartForm(1), len(r.PostForm["a"]))
	_, err = r.MultipartReader()
	fmt.Println(err)
	r = formRequest("multipart/mixed; boundary=xB")
	stream, err := r.MultipartReader()
	if err != nil {
		panic(err)
	}
	part, err := stream.NextPart()
	if err != nil {
		panic(err)
	}
	data, err = io.ReadAll(part)
	fmt.Println("part", part.FormName(), string(data), err)
	_, err = r.MultipartReader()
	fmt.Println(err, r.ParseMultipartForm(1))
	_, _, err = r.FormFile("upload")
	fmt.Println(err)
	_, err = formRequest("multipart/form-data").MultipartReader()
	fmt.Println("boundary", err == http.ErrMissingBoundary)
}

func main() {
	var clone http.RoundTripper = http.DefaultTransport.(*http.Transport).Clone()
	fmt.Println("transport", reflect.ValueOf(http.DefaultTransport).Kind() == reflect.Pointer, reflect.ValueOf(clone).Kind() == reflect.Pointer, clone != http.DefaultTransport)
	testMultipart()
	testClient()
	testWire()
	testCookies()
}

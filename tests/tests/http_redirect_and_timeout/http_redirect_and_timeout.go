// Redirect resolves and escapes its target, TimeoutHandler ends a slow handler,
// and MaxBytesReader stops at its limit, as in Go.
package main

import (
	"context"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"time"
)

func show(name string, h http.Handler, r *http.Request) {
	w := httptest.NewRecorder()
	h.ServeHTTP(w, r)
	res := w.Result()
	b, _ := io.ReadAll(res.Body)
	body := string(b)
	ct := res.Header.Get("Content-Type")
	if i := strings.Index(ct, "boundary="); i >= 0 {
		bd := ct[i+9:]
		body = strings.ReplaceAll(body, bd, "BOUNDARY")
		res.Header.Set("Content-Type", strings.ReplaceAll(ct, bd, fmt.Sprint("B", len(bd))))
	}
	res.Header.Del("Date")
	fmt.Printf("%s: %d %v %q\n", name, res.StatusCode, res.Header, body)
}

func testRedirect() {
	for _, u := range []string{"/x", "x", "../x?y=/../z", "", "//host/x", "http://h/a/../b", "/a/../b/", "?q", "#f", "x#f?", "/ü", "/<a>&\"'", "%zz", "./", "/x?u=ü"} {
		for _, m := range []string{"GET", "HEAD", "POST"} {
			show(m+" "+u, http.RedirectHandler(u, 302), httptest.NewRequest(m, "/d/e%2Ff/g", nil))
		}
	}
}

func testTimeout() {
	h := func(d time.Duration, then func(w http.ResponseWriter)) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("X-A", "1")
			w.WriteHeader(201)
			time.Sleep(d)
			_, err := io.WriteString(w, "late")
			fmt.Println("write", err, r.Context().Err(), errors.Is(err, http.ErrHandlerTimeout))
			if _, ok := r.Context().Deadline(); !ok {
				fmt.Println("no deadline")
			}
		})
	}
	show("fast", http.TimeoutHandler(h(0, nil), time.Second, "msg"), httptest.NewRequest("GET", "/", nil))
	show("slow", http.TimeoutHandler(h(60*time.Millisecond, nil), 10*time.Millisecond, "msg"), httptest.NewRequest("GET", "/", nil))
	time.Sleep(100 * time.Millisecond)
	show("slow default", http.TimeoutHandler(h(60*time.Millisecond, nil), 10*time.Millisecond, ""), httptest.NewRequest("GET", "/", nil))
	time.Sleep(100 * time.Millisecond)
	ctx, cancel := context.WithCancel(context.Background())
	go func() { time.Sleep(10 * time.Millisecond); cancel() }()
	show("canceled", http.TimeoutHandler(h(60*time.Millisecond, nil), time.Second, ""), httptest.NewRequest("GET", "/", nil).WithContext(ctx))
	time.Sleep(100 * time.Millisecond)
	func() {
		defer func() { fmt.Println(recover()) }()
		http.TimeoutHandler(http.HandlerFunc(func(http.ResponseWriter, *http.Request) { panic("boom") }), time.Second, "").ServeHTTP(httptest.NewRecorder(), httptest.NewRequest("GET", "/", nil))
	}()
}

func testMax() {
	r := http.MaxBytesReader(nil, io.NopCloser(strings.NewReader("hello")), 3)
	b, err := io.ReadAll(r)
	var me *http.MaxBytesError
	fmt.Printf("%q %v %v\n", b, err, errors.As(err, &me))
	fmt.Println(me.Limit)
	tr := &http.Transport{Proxy: http.ProxyFromEnvironment}
	cl := &http.Client{CheckRedirect: func(req *http.Request, via []*http.Request) error { return http.ErrUseLastResponse }, Transport: tr}
	fmt.Println(cl.CheckRedirect(nil, nil), tr.Proxy != nil)
	var p http.Protocols
	p.SetHTTP1(true)
	q := p
	q.SetHTTP2(true)
	fmt.Println(p, q, q.HTTP2(), p.HTTP2())
	s := &http.Server{Addr: ":0", Protocols: &p, ReadTimeout: time.Second, MaxHeaderBytes: 5}
	fmt.Println(s.Shutdown(context.Background()), s.ListenAndServe())
}

func main() {
	testRedirect()
	testTimeout()
	testMax()
}

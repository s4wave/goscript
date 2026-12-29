// A Client applies its redirect policy, its cookies and its time limit with a
// Transport that connects by a function of the program, as in Go.
package main

import (
	"bufio"
	"context"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type jar struct{ m map[string][]*http.Cookie }

func (j *jar) SetCookies(u *url.URL, c []*http.Cookie) { j.m[u.Host] = append(j.m[u.Host], c...) }
func (j *jar) Cookies(u *url.URL) []*http.Cookie       { return j.m[u.Host] }

// serve answers one request on a connection.
func serve(c net.Conn, addr string) {
	defer c.Close()
	r, err := http.ReadRequest(bufio.NewReader(c))
	if err != nil {
		return
	}
	body, _ := io.ReadAll(r.Body)
	res := &http.Response{StatusCode: 200, ProtoMajor: 1, ProtoMinor: 1, Header: http.Header{}, Request: r}
	text := fmt.Sprintf("%s %s %s cookies=%v body=%q referer=%q", r.Method, addr, r.URL, r.Cookies(), body, r.Referer())
	switch r.URL.Path {
	case "/login":
		res.StatusCode = 303
		res.Header.Set("Location", "/home")
		res.Header.Add("Set-Cookie", "id=1; Path=/")
	case "/away":
		res.StatusCode = 307
		res.Header.Set("Location", "http://b.test:81/end")
	case "/loop":
		res.StatusCode = 302
		res.Header.Set("Location", "/loop")
	case "/slow":
		time.Sleep(300 * time.Millisecond)
	case "/slowbody":
		io.WriteString(c, "HTTP/1.1 200 OK\r\nContent-Length: 10\r\n\r\nabc")
		time.Sleep(300 * time.Millisecond)
		return
	}
	res.Body = io.NopCloser(strings.NewReader(text))
	res.ContentLength = int64(len(text))
	res.Write(c)
}

func dial(network, addr string) (net.Conn, error) {
	if strings.HasPrefix(addr, "refuse") {
		return nil, errors.New("refused")
	}
	a, b := net.Pipe()
	go serve(b, addr)
	return a, nil
}

type wrap struct {
	rt http.RoundTripper
	n  *int
}

func (w wrap) RoundTrip(r *http.Request) (*http.Response, error) { *w.n++; return w.rt.RoundTrip(r) }

func testDial() {
	dc := func(ctx context.Context, network, addr string) (net.Conn, error) { return dial(network, addr) }
	n := 0
	rts := []http.RoundTripper{&http.Transport{DialContext: dc}, &http.Transport{Dial: dial}, wrap{&http.Transport{DialContext: dc}, &n}, &http.Transport{DialTLSContext: dc}, &http.Transport{DialTLS: dial}}
	for i, rt := range rts {
		base := "http"
		if i >= 3 {
			base = "https"
		}
		j := &jar{map[string][]*http.Cookie{}}
		var seen []string
		c := &http.Client{Transport: rt, Jar: j, Timeout: 5 * time.Second, CheckRedirect: func(r *http.Request, via []*http.Request) error {
			seen = append(seen, fmt.Sprint(r.Method, r.URL, len(via)))
			if len(via) == 3 {
				return http.ErrUseLastResponse
			}
			return nil
		}}
		show := func(res *http.Response, err error) {
			if res == nil {
				fmt.Println(i, "nil", err)
				return
			}
			b, e := io.ReadAll(res.Body)
			fmt.Printf("%d %d %q %v %v %v %v\n", i, res.StatusCode, b, e, err, seen, res.Request.URL)
			res.Body.Close()
			seen = nil
		}
		show(c.Get(base + "://a.test/login"))
		show(c.Get(base + "://a.test:82/loop"))
		if i < 3 {
			show(c.Post("http://a.test/away", "text/plain", strings.NewReader("hi")))
		}
		fmt.Println(len(j.m))
		show(c.Get(base + "://refuse.test/"))
	}
	fmt.Println(n)
}

func testTimeouts() {
	hang := make(chan struct{})
	for i, d := range []func(ctx context.Context, network, addr string) (net.Conn, error){
		func(ctx context.Context, network, addr string) (net.Conn, error) { return dial(network, addr) },
		func(ctx context.Context, network, addr string) (net.Conn, error) { <-ctx.Done(); return nil, ctx.Err() },
		func(ctx context.Context, network, addr string) (net.Conn, error) {
			<-hang
			return nil, errors.New("late")
		},
	} {
		for _, p := range []string{"/slow", "/slowbody"} {
			n := 0
			for _, rt := range []http.RoundTripper{&http.Transport{DialContext: d}, wrap{&http.Transport{DialContext: d}, &n}} {
				start := time.Now()
				c := &http.Client{Transport: rt, Timeout: 50 * time.Millisecond, Jar: &jar{map[string][]*http.Cookie{}}}
				res, err := c.Get("http://a.test" + p)
				var b []byte
				if res != nil {
					b, err = io.ReadAll(res.Body)
				}
				var ne net.Error
				reading := strings.HasSuffix(fmt.Sprint(err), "while reading body)")
				fmt.Printf("%d %s %q %v %v %v\n", i, p, b, errors.As(err, &ne) && ne.Timeout(), errors.Is(err, context.DeadlineExceeded), reading)
				if e := time.Since(start); e > 250*time.Millisecond {
					fmt.Println("too slow")
				}
			}
		}
	}
	ctx, cancel := context.WithCancel(context.Background())
	time.AfterFunc(20*time.Millisecond, cancel)
	r, _ := http.NewRequestWithContext(ctx, "GET", "http://a.test/slow", nil)
	_, err := (&http.Client{Transport: &http.Transport{DialContext: func(context.Context, string, string) (net.Conn, error) { <-hang; return nil, nil }}}).Do(r)
	fmt.Println(err)
	close(hang)
}

func main() {
	testDial()
	testTimeouts()
}

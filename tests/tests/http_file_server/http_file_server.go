// FileServerFS, ServeFileFS and ServeContent answer with files, directories,
// redirects, byte ranges and conditional requests as Go does.
package main

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing/fstest"
	"time"
)

var mod = time.Date(2024, 5, 6, 7, 8, 9, 500, time.UTC)

func fsys() fstest.MapFS {
	f := func(s string) *fstest.MapFile { return &fstest.MapFile{Data: []byte(s), ModTime: mod, Mode: 0o644} }
	return fstest.MapFS{
		"a.txt": f("hello world 0123456789"), "dir/index.html": f("<p>index</p>"), "list/b<&>.txt": f("b"), "list/q?x#y.txt": f("q"),
		"list/a:b": f("c"), "list/sub/z": f("z"), "empty": f(""), "noext": f("<html>hi"), "sp ace/f.css": f("p{}"), "list/ü.txt": f("u"),
	}
}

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

func testFS() {
	h := http.FileServerFS(fsys())
	for _, p := range []string{"/", "/a.txt", "/a.txt/", "/a.txt/x", "/dir", "/dir?x=1", "/dir/", "/dir/index.html", "/list/", "/list", "/list/b%3C&%3E.txt", "/list/%C3%BC.txt", "/missing", "/empty", "/noext", "/sp%20ace/f.css", "/../a.txt", "/dir/../a.txt", "/sp%20ace", "//a.txt"} {
		show(p, h, httptest.NewRequest("GET", p, nil))
		show("strip "+p, http.StripPrefix("/s", h), httptest.NewRequest("HEAD", "/s"+p, nil))
	}
	show("post", h, httptest.NewRequest("POST", "/a.txt", nil))
}

func testCond() {
	h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if e := r.Header.Get("X-Etag"); e != "" {
			w.Header().Set("Etag", e)
		}
		http.ServeFileFS(w, r, fsys(), strings.TrimPrefix(r.URL.Path, "/"))
	})
	dates := []string{mod.Format(http.TimeFormat), mod.Add(-time.Hour).Format(http.TimeFormat), mod.Add(time.Hour).Format(http.TimeFormat), "bad", mod.Format(time.RFC850), mod.Format(time.ANSIC)}
	tags := []string{`"a"`, `W/"a"`, `"b"`, `*`, `"b", "a"`, `"b",W/"a"`, `bad`, `"unterminated`, `,,"a"`, `"b" "a"`}
	for _, m := range []string{"GET", "PUT"} {
		for _, k := range []string{"If-Modified-Since", "If-Unmodified-Since", "If-Range"} {
			for _, d := range dates {
				r := httptest.NewRequest(m, "/a.txt", nil)
				r.Header.Set(k, d)
				r.Header.Set("Range", "bytes=0-4")
				show(m+" "+k+" "+d, h, r)
			}
		}
		for _, k := range []string{"If-Match", "If-None-Match", "If-Range"} {
			for _, d := range tags {
				for _, e := range []string{`"a"`, `W/"a"`} {
					r := httptest.NewRequest(m, "/a.txt", nil)
					r.Header.Set(k, d)
					r.Header.Set("X-Etag", e)
					r.Header.Set("Range", "bytes=0-4")
					show(m+" "+k+" "+d+" "+e, h, r)
				}
			}
		}
	}
	r := httptest.NewRequest("GET", "/list/", nil)
	r.Header.Set("If-Modified-Since", dates[2])
	show("dir", h, r)
}

func testRange() {
	h := http.FileServerFS(fsys())
	for _, rg := range []string{"bytes=0-0", "bytes=5-", "bytes=-5", "bytes=-100", "bytes=100-", "bytes=5-2", "bytes=0-4,6-10", "bytes=0-4, 6-10 ,", "bytes=100-,0-1", "bytes=0-,0-,0-", "bytes=", "bytes=-", "bytes=a-b", "items=0-1", "bytes=--1", "bytes=0-4,x", "bytes= 1 - 3 ", "bytes=-0", "bytes=0-1000000", "bytes=1-1,2-2,3-3"} {
		for _, p := range []string{"/a.txt", "/empty"} {
			r := httptest.NewRequest("GET", p, nil)
			r.Header.Set("Range", rg)
			show(rg+" "+p, h, r)
		}
	}
	r := httptest.NewRequest("HEAD", "/a.txt", nil)
	r.Header.Set("Range", "bytes=1-3,5-6")
	show("head", h, r)
}

func testServeContent() {
	for _, tm := range []time.Time{{}, time.Unix(0, 0), mod} {
		for _, ce := range []string{"", "gzip"} {
			show("content "+ce, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if ce != "" {
					w.Header().Set("Content-Encoding", ce)
				}
				http.ServeContent(w, r, "x.json", tm, strings.NewReader("{}"))
			}), httptest.NewRequest("GET", "/", nil))
		}
	}
	show("dotdot", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		http.ServeFileFS(w, r, fsys(), "a.txt")
	}), httptest.NewRequest("GET", "/../x", nil))
}

func main() {
	testFS()
	testCond()
	testRange()
	testServeContent()
}

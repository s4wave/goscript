// Package mime parses and formats media types and encoded words as Go does.
package main

import (
	"fmt"
	"mime"
)

func testMedia() {
	for _, s := range []string{
		"text/html; charset=utf-8", "TEXT/HTML ; Charset=\"UTF-8\"; a=b", "text/plain; x=1; x=2", "text/plain; x=1; x=1", "form-data; name=\"a b\"; filename=\"q\\\"x\"",
		"attachment; filename*=UTF-8''%e2%82%ac%20rates", "attachment; filename*0=\"a\"; filename*1=\"b\"", "attachment; filename*0*=us-ascii'en'%41; filename*1=B", "attachment; filename=\"C:\\dir\\f.txt\"",
		"", " ", "text", "text/", "/html", "a/b/c", "text/html;", "text/html; =x", "text/html; a", "text/html; a=", "te xt/html", "text/plain; a=\"unfinished", "text/plain; a=b c",
	} {
		m, p, err := mime.ParseMediaType(s)
		fmt.Printf("%q %q %v %v\n", s, m, p, err)
	}
	for _, p := range []map[string]string{nil, {"b": "1", "a": "x y"}, {"q": "a\"b\\c"}, {"n": "é"}, {"bad key": "1"}, {"e": ""}} {
		fmt.Printf("%q\n", mime.FormatMediaType("Text/Plain", p))
	}
	fmt.Printf("%q %q\n", mime.FormatMediaType("bad type/x", nil), mime.FormatMediaType("attachment", map[string]string{"filename": "a.txt"}))
}

func testWords() {
	for _, s := range []string{"plain", "é", "a_b=c?é", "\x00", "long word with é repeated many times over, é é é é é é é é é é é é é é"} {
		q, b := mime.QEncoding.Encode("utf-8", s), mime.BEncoding.Encode("UTF-8", s)
		fmt.Printf("%q %q\n", q, b)
		d := new(mime.WordDecoder)
		x, err1 := d.DecodeHeader(q)
		y, err2 := d.DecodeHeader(b)
		fmt.Println(x == s, y == s, err1, err2)
	}
	d := new(mime.WordDecoder)
	for _, s := range []string{"=?iso-8859-1?q?=E9?= x =?utf-8?b?w6k=?= =?utf-8?q?a?=", "=?utf-8?x?a?=", "=?utf-8?q?=ZZ?=", "=?koi8-r?q?a?=", "=?=", "=?utf-8?q?a b?="} {
		x, err := d.DecodeHeader(s)
		w, werr := d.Decode(s)
		fmt.Printf("%q %v %q %v\n", x, err, w, werr)
	}
}

func testExtensions() {
	for _, e := range []string{".html", ".HTML", ".js", ".json", ".png", ".nothing", ""} {
		fmt.Println(e, mime.TypeByExtension(e))
	}
	fmt.Println(mime.AddExtensionType(".goscript", "text/x-goscript; charset=x"), mime.TypeByExtension(".goscript"))
	fmt.Println(mime.ExtensionsByType("text/x-goscript"))
	fmt.Println(mime.AddExtensionType("nodot", "a/b"), mime.AddExtensionType(".x", "bad type"))
}

func main() {
	testMedia()
	testWords()
	testExtensions()
}

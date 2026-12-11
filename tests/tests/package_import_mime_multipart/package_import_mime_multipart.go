package main

import (
	"bytes"
	"io"
	"mime/multipart"
	"net/textproto"
	"strings"
)

// main writes a multipart/related body the way the Google Drive client does,
// then reads its parts back, so the writer's header block and the reader's
// header parsing are both checked.
func main() {
	var body bytes.Buffer
	mw := multipart.NewWriter(&body)
	if err := mw.SetBoundary("b0undary"); err != nil {
		println("error:", err.Error())
		return
	}
	for _, part := range []struct {
		ctype string
		data  string
	}{{"application/json; charset=UTF-8", `{"name":"x"}`}, {"application/octet-stream", "media"}} {
		w, err := mw.CreatePart(textproto.MIMEHeader{"Content-Type": {part.ctype}})
		if err == nil {
			_, err = w.Write([]byte(part.data))
		}
		if err != nil {
			println("error:", err.Error())
			return
		}
	}
	if err := mw.Close(); err != nil {
		println("error:", err.Error())
		return
	}
	println("raw:", strings.ReplaceAll(body.String(), "\r\n", "|"))

	mr := multipart.NewReader(bytes.NewReader(body.Bytes()), mw.Boundary())
	for {
		p, err := mr.NextPart()
		if err == io.EOF {
			break
		}
		if err != nil {
			println("error:", err.Error())
			return
		}
		data, err := io.ReadAll(p)
		if err != nil {
			println("error:", err.Error())
			return
		}
		println("part:", p.Header.Get("Content-Type"), string(data))
	}
}

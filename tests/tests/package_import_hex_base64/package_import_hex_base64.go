package main

import (
	"encoding/base64"
	"encoding/hex"
	"errors"
	"fmt"
	"io"
	"os"
	"strings"
)

func main() {
	data := []byte("Hello, \x00\xff\xfe gopher?>")

	// Encode and decode whole values.
	fmt.Println(hex.EncodeToString(data))
	for _, enc := range []*base64.Encoding{
		base64.StdEncoding, base64.URLEncoding, base64.RawStdEncoding,
		base64.RawURLEncoding, base64.StdEncoding.WithPadding('*'),
	} {
		text := enc.EncodeToString(data)
		back, err := enc.DecodeString(text)
		fmt.Println(text, string(back) == string(data), err, enc.EncodedLen(7), enc.DecodedLen(11))
	}
	fmt.Println(string(hex.AppendEncode([]byte("x"), data[:2])))
	fmt.Print(hex.Dump(data))

	// Report errors as values of their types.
	_, err := hex.DecodeString("12g4")
	var invalid hex.InvalidByteError
	fmt.Println(err, errors.As(err, &invalid), byte(invalid))
	_, err = hex.DecodeString("123")
	fmt.Println(err, err == hex.ErrLength)
	partial, err := base64.StdEncoding.DecodeString("aGk=aGk=")
	corrupt, ok := err.(base64.CorruptInputError)
	fmt.Println(string(partial), err, ok, int64(corrupt))
	_, err = base64.StdEncoding.Strict().DecodeString("aGl=")
	fmt.Println(err)

	// Encode and decode streams, through readers and writers that wait.
	pr, pw := io.Pipe()
	go func() {
		w := base64.NewEncoder(base64.StdEncoding, pw)
		for i := range data {
			w.Write(data[i : i+1])
		}
		w.Close()
		pw.Close()
	}()
	back, err := io.ReadAll(base64.NewDecoder(base64.StdEncoding, pr))
	fmt.Printf("%q %v\n", back, err)

	w := hex.NewEncoder(os.Stdout)
	n, err := w.Write(data)
	fmt.Println("", n, err)
	r := hex.NewDecoder(strings.NewReader("676f7068657"))
	back, err = io.ReadAll(r)
	fmt.Printf("%s %v\n", back, err)
	fmt.Printf("%T %T\n", w, r)

	// A copy of an encoding is a value of its own.
	std := *base64.StdEncoding
	fmt.Println(std == *base64.StdEncoding, std == *base64.URLEncoding)
	encode := base64.RawURLEncoding.EncodeToString
	fmt.Println(encode([]byte{0xfb, 0xff}))
}

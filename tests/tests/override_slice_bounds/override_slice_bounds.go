package main

import (
	"bytes"
	"encoding/binary"
	"strings"
	"unicode/utf8"
)

type named []byte

type cursor struct {
	data []byte
	text string
	pos  int
}

// catch runs fn and returns the message of the runtime error it panics
// with, or "none".
func catch(fn func()) (msg string) {
	msg = "none"
	defer func() {
		if r := recover(); r != nil {
			msg = r.(error).Error()
		}
	}()
	fn()
	return
}

func decode(c *cursor) {
	// Every offset, valid or in the middle of a rune, decodes as its slice.
	for i := range len(c.text) + 1 {
		r, size := utf8.DecodeRuneInString(c.text[i:])
		last, lastSize := utf8.DecodeLastRuneInString(c.text[:i])
		b, bSize := utf8.DecodeRune(c.data[i:])
		l, lSize := utf8.DecodeLastRune(c.data[:i])
		println(i, r, size, last, lastSize, b == r, bSize == size, l == last, lSize == lastSize)
	}
	r, size := utf8.DecodeRuneInString(c.text[1:2])
	last, lastSize := utf8.DecodeLastRuneInString(c.text[2:3])
	println("window:", r, size, last, lastSize, utf8.FullRune(c.data[1:2]), utf8.Valid(c.data[1:3]), utf8.RuneCount(c.data[1:]))

	n := 0
	for c.pos < len(c.text) {
		_, size := utf8.DecodeRuneInString(c.text[c.pos:])
		c.pos += size
		n++
	}
	println("runes:", n)
}

func search() {
	s := "one two one"
	println(strings.Index(s[1:], "one"), strings.Index(s[:5], "one"), strings.Index(s[9:], "one"), strings.Index(s[3:], ""), strings.Index(s[1:6], "two"))
	println(strings.IndexByte(s[4:], 'o'), strings.IndexByte(s[:2], 'e'), strings.IndexByte(s[11:], 'o'))
	println(strings.HasPrefix(s[4:], "two"), strings.HasPrefix(s[4:6], "two"), strings.HasPrefix(s[11:], ""), strings.HasPrefix(s[8:], "one two"))
	b := []byte(s)
	println(bytes.IndexByte(b[4:], 'o'), bytes.IndexByte(b[:2], 'e'), bytes.IndexByte(b[11:], 'o'))
}

func order() {
	buf := make([]byte, 12, 20)
	for i := range buf {
		buf[i] = byte(i + 240)
	}
	println(binary.LittleEndian.Uint16(buf[1:]), binary.LittleEndian.Uint32(buf[2:]), binary.LittleEndian.Uint64(buf[3:]))
	println(binary.BigEndian.Uint16(buf[1:3]), binary.BigEndian.Uint32(buf[2:9]), binary.BigEndian.Uint64(buf[4:]))
	binary.LittleEndian.PutUint16(buf[1:], 0x1234)
	binary.LittleEndian.PutUint32(buf[3:], 0x12345678)
	binary.BigEndian.PutUint16(buf[7:9], 0x1234)
	binary.BigEndian.PutUint32(named(buf)[8:], 0x12345678)
	for _, c := range buf {
		print(c, " ")
	}
	println()

	// A slice may reach into the spare capacity, and part of another slice
	// has an offset of its own.
	binary.BigEndian.PutUint64(buf[12:20], 0x0102030405060708)
	println(binary.LittleEndian.Uint64(buf[12:20]), len(buf))
	part := buf[2:6]
	println(binary.LittleEndian.Uint16(part[1:]), binary.LittleEndian.Uint32(part[2:6]))

	// An array is sliced as its storage.
	var array [8]byte
	binary.LittleEndian.PutUint32(array[4:], 7)
	println(array[4], binary.LittleEndian.Uint32((&array)[4:]))
}

func bounds() {
	buf := make([]byte, 4, 6)
	text := "text"
	five, seven, minus := 5, 7, -1
	println(catch(func() { utf8.DecodeRune(buf[five:]) }))
	println(catch(func() { utf8.DecodeRune(buf[minus:]) }))
	println(catch(func() { utf8.DecodeRuneInString(text[five:]) }))
	println(catch(func() { utf8.DecodeLastRuneInString(text[:five]) }))
	println(catch(func() { utf8.DecodeLastRuneInString(text[minus:]) }))
	println(catch(func() { strings.Index(text[five:], "") }))
	println(catch(func() { strings.HasPrefix(text[3:2+minus], "") }))
	println(catch(func() { strings.IndexByte(text[minus:], 1) }))
	println(catch(func() { binary.LittleEndian.Uint32(buf[1:]) }))
	println(catch(func() { binary.LittleEndian.Uint32(buf[2:6]) }))
	println(catch(func() { binary.LittleEndian.Uint32(buf[2:seven]) }))
	println(catch(func() { binary.BigEndian.PutUint32(buf[five:], 1) }))
	println(catch(func() { binary.BigEndian.PutUint64(buf[1:], 1) }))
	println(buf[0], buf[1], buf[2], buf[3])
	var none []byte
	r, size := utf8.DecodeRune(none[0:])
	println(r, size, bytes.IndexByte(none[:0], 1), catch(func() { binary.BigEndian.Uint16(none[0:]) }))
}

func effects() {
	// The other arguments of these calls may change the bounds.
	buf := make([]byte, 8)
	at := 0
	next := func() uint16 {
		at += 2
		return uint16(at)
	}
	take := func(n int) int {
		at -= n
		return at
	}
	binary.LittleEndian.PutUint16(buf[at+2-at:], next())
	binary.LittleEndian.PutUint16(buf[take(1):], uint16(at))
	println(at, buf[1], buf[2], buf[3])
}

func main() {
	text := "aé\xff世\U0001F600\xe4\xb8"
	decode(&cursor{data: []byte(text), text: text})
	search()
	order()
	bounds()
	effects()
}

// Varints and byte orders read, write and panic as in Go.
package main

import (
	"bytes"
	"encoding/binary"
	"fmt"
	"io"
	"runtime"
	"strings"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		_, ok := r.(runtime.Error)
		fmt.Println(name, "PANIC", ok, r)
	}()
	f()
}

func testVarint() {
	us := []uint64{0, 1, 127, 128, 300, 1<<53 + 1, 1 << 63, 1<<64 - 1}
	for _, u := range us {
		b := make([]byte, binary.MaxVarintLen64)
		n := binary.PutUvarint(b, u)
		v, m := binary.Uvarint(b)
		fmt.Println(u, b[:n], v, m, binary.AppendUvarint([]byte{9}, u), binary.AppendUvarint(nil, u))
		i := int64(u)
		n = binary.PutVarint(b, i)
		w, m := binary.Varint(b[:n])
		w2, m2 := binary.Varint(b[:n-1])
		fmt.Println(i, b[:n], w, m, w2, m2, binary.AppendVarint(nil, i))
		x, err := binary.ReadUvarint(bytes.NewReader(b[:n]))
		fmt.Println(x, err)
		y, err := binary.ReadVarint(bytes.NewReader(b[:n]))
		fmt.Println(y, err)
		if n > 1 {
			x, err := binary.ReadUvarint(bytes.NewReader(b[:n-1]))
			fmt.Println(x, err, err == io.ErrUnexpectedEOF)
		}
		try("put", func() { binary.PutUvarint(make([]byte, 0), u) })
		try("put1", func() { binary.PutUvarint(make([]byte, 1), u) })
	}
	over := bytes.Repeat([]byte{0xff}, 12)
	fmt.Println(binary.Uvarint(over))
	fmt.Println(binary.Varint(over))
	fmt.Println(binary.Uvarint(nil))
	fmt.Println(binary.Varint(nil))
	fmt.Println(binary.ReadUvarint(bytes.NewReader(over)))
	fmt.Println(binary.ReadUvarint(bytes.NewReader(nil)))
	fmt.Println(binary.ReadVarint(strings.NewReader("")))
	fmt.Println(binary.Uvarint([]byte{0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 2}))
	fmt.Println(binary.Uvarint([]byte{0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 1}))
	fmt.Println(binary.Uvarint([]byte{0x80, 0}))
	fmt.Println(binary.MaxVarintLen16, binary.MaxVarintLen32, binary.MaxVarintLen64)
}

func testOrder() {
	b := []byte{0xf1, 2, 0xf3, 4, 5, 6, 7, 0xf8, 9}
	for _, o := range []binary.ByteOrder{binary.LittleEndian, binary.BigEndian, binary.NativeEndian} {
		fmt.Println(o, o.Uint16(b), o.Uint32(b), o.Uint64(b), o.String())
		c := make([]byte, 8)
		o.PutUint16(c, 0xfffe)
		fmt.Println(c)
		o.PutUint32(c, 0xfffefdfc)
		fmt.Println(c)
		o.PutUint64(c, 0xf102030405060708)
		fmt.Println(c)
		try("u16", func() { o.Uint16(b[:1]) })
		try("u32", func() { o.Uint32(b[:3]) })
		try("u64", func() { o.Uint64(b[:7]) })
		try("n16", func() { o.Uint16(nil) })
		try("p16", func() { o.PutUint16(c[:1], 1) })
		try("p32", func() { o.PutUint32(c[:3], 1) })
		try("p64", func() { o.PutUint64(c[:0], 1) })
		fmt.Println(c)
	}
	for _, o := range []binary.AppendByteOrder{binary.LittleEndian, binary.BigEndian} {
		fmt.Println(o.AppendUint16(nil, 1), o.AppendUint32([]byte{1}, 1<<31), o.AppendUint64(nil, 1<<63+5))
	}
	x := append(make([]byte, 0, 20), 1)
	y := binary.LittleEndian.AppendUint16(x, 0x0203)
	fmt.Println(x[:3], y, &x[0] == &y[0])
	fmt.Printf("%#v %#v %T\n", binary.LittleEndian, binary.BigEndian, binary.BigEndian)
	fmt.Println(binary.LittleEndian == any(binary.LittleEndian), binary.ByteOrder(binary.LittleEndian) == binary.ByteOrder(binary.BigEndian))
}

func main() {
	testVarint()
	testOrder()
}

package main

import (
	"bytes"
	"encoding/binary"
)

func main() {
	var buf bytes.Buffer
	var signed int32 = 2
	if err := binary.Write(&buf, binary.BigEndian, signed); err != nil {
		println("write signed error:", err.Error())
		return
	}
	if err := binary.Write(&buf, binary.BigEndian, uint32(3)); err != nil {
		println("write unsigned error:", err.Error())
		return
	}
	out := buf.Bytes()
	println("len:", len(out))
	for _, b := range out {
		println(int(b))
	}
	fixedWidth()
	varints()
}

// varints encodes and decodes integers of each length, and reads encodings
// that are cut short or too long.
func varints() {
	for _, x := range []uint64{0, 127, 128, 1<<49 - 1, 1 << 49, 1<<53 + 1, 1 << 63, 1<<64 - 1} {
		window := append(make([]byte, 0, 16), 9)
		enc := binary.AppendUvarint(window, x)[1:]
		var arr [binary.MaxVarintLen64]byte
		n := binary.PutUvarint(arr[:], x)
		got, size := binary.Uvarint(enc)
		_, short := binary.Uvarint(enc[:len(enc)-1])
		println("uvarint:", got, size, n, short, bytes.Equal(enc, arr[:n]), enc[0], enc[len(enc)-1])
		signed := binary.AppendVarint(nil, int64(x))
		back, size := binary.Varint(signed)
		println("varint:", back, size)
	}
	long := bytes.Repeat([]byte{0xff}, 12)
	v, n := binary.Uvarint(long)
	println("too long:", v, n)
	long[9] = 2
	v, n = binary.Uvarint(long)
	println("overflow:", v, n)
}

// fixedWidth stores, reads and appends integers of each size in windows of a
// larger slice.
func fixedWidth() {
	for _, order := range []interface {
		binary.ByteOrder
		binary.AppendByteOrder
	}{binary.LittleEndian, binary.BigEndian} {
		// A store changes only its own bytes.
		buf := bytes.Repeat([]byte{0xee}, 10)
		order.PutUint16(buf[1:], 0xf1f2)
		order.PutUint32(buf[4:], 0xf1f2f3f4)
		println(order.String(), order.Uint16(buf[1:]), order.Uint32(buf[4:]), order.Uint16(buf[3:]), buf[0], buf[1], buf[8])
		order.PutUint64(buf[1:9], 0xf1f2f3f4f5f6f7f8)
		println(order.Uint64(buf[1:]), order.Uint64(buf[2:]), buf[0], buf[1], buf[9])

		// An append fills the spare capacity.
		spare := make([]byte, 1, 16)
		extended := order.AppendUint64(order.AppendUint32(order.AppendUint16(spare, 0x0102), 0x03040506), 1<<63|7)
		println(len(extended), cap(extended), spare[:16][1], spare[:16][3], spare[:16][7], spare[:16][14])

		// A store in a slice that is too short changes nothing.
		func() {
			short := make([]byte, 7)
			defer func() { println(recover().(error).Error(), short[0], short[6]) }()
			order.PutUint64(short, 1<<64-1)
		}()
		func() {
			defer func() { println(recover().(error).Error()) }()
			println(order.Uint32(buf[8:]))
		}()
	}

	// The byte orders are values of a struct without fields.
	little := binary.LittleEndian
	bound := little.Uint16
	println(bound([]byte{1, 2}), (&little).Uint16([]byte{3, 4}))
}

// byteOrderName compares a byte order held in an interface by value, as
// code that picks a decoder from a TIFF header does.
func byteOrderName(bo binary.ByteOrder) string {
	switch bo {
	case binary.LittleEndian:
		return "little"
	case binary.BigEndian:
		return "big"
	case binary.NativeEndian:
		return "native"
	}
	return "other"
}

func init() {
	println(byteOrderName(binary.LittleEndian))
	println(byteOrderName(binary.BigEndian))
	println(byteOrderName(binary.NativeEndian))
	var bo binary.ByteOrder = binary.LittleEndian
	println(bo == binary.LittleEndian, bo == binary.BigEndian)
	_, ok := bo.(binary.AppendByteOrder)
	println("append:", ok)
}

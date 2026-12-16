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

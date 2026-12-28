package main

import "unsafe"

type celsius float32

type sample struct {
	id   uint16
	temp celsius
}

var calls int

func singlePtr(f *float32) *float32 {
	calls++
	return f
}

func printBytes(name string, b []byte) {
	print(name)
	for _, x := range b {
		print(" ", x)
	}
	println()
}

func main() {
	// The bytes of a value are little endian.
	f := float32(1.5)
	array := *(*[4]byte)(unsafe.Pointer(&f))
	printBytes("float32", array[:])
	returned := *(*[4]byte)(unsafe.Pointer(singlePtr(&f)))
	printBytes("call", returned[:])
	println("calls", calls)
	d := -2.5
	printBytes("float64", (*[8]byte)(unsafe.Pointer(&d))[:])
	n := -2
	printBytes("int", (*[8]byte)(unsafe.Pointer(&n))[:])
	u := uint64(0x0102030405060708)
	printBytes("uint64", (*[8]byte)(unsafe.Pointer(&u))[:])
	printBytes("prefix", (*[2]byte)(unsafe.Pointer(&u))[:])
	ok := true
	println("bool", *(*byte)(unsafe.Pointer(&ok)))

	// Writes go to the value, and writes of the value to its bytes.
	view := (*[4]byte)(unsafe.Pointer(&f))
	view[3] = 0x40
	println("write", f == 6)
	copy(view[:], []byte{0, 0, 0, 0xbf})
	println("copy", f == -0.5)
	*view = [4]byte{0, 0, 0x80, 0x3f}
	println("assign", f == 1)
	f = 2
	printBytes("live", view[:])
	view[3]++
	println("increment", f == 8)

	// Other elements than bytes share the value too.
	word := uint32(0x01020304)
	halves := (*[2]uint16)(unsafe.Pointer(&word))
	println("halves", halves[0], halves[1])
	halves[1] = 0xffff
	println("word", word)
	bytes := unsafe.Slice((*byte)(unsafe.Pointer(&word)), 4)
	bytes[0] = 9
	println("slice", len(bytes), cap(bytes), word)

	// So do fields, arrays and structs.
	s := sample{id: 7, temp: 2.5}
	(*[4]byte)(unsafe.Pointer(&s.temp))[3] = 0xc0
	println("field", s.temp == -2.5)
	pair := [2]float32{1, 2}
	printBytes("array", (*[8]byte)(unsafe.Pointer(&pair))[:])
	(*[2]uint16)(unsafe.Pointer(&s))[0] = 8
	println("struct", s.id)
	raw := [4]byte{0, 0, 0x80, 0x3f}
	println("from bytes", *(*float32)(unsafe.Pointer(&raw)) == 1)
	rows := [2][3]uint16{{1, 2, 3}, {4, 5, 6}}
	(*[6]uint16)(unsafe.Pointer(&rows))[4] = 50
	println("rows", rows[1][0], rows[1][1], rows[1][2])
}

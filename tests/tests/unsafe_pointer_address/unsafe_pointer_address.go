package main

import "unsafe"

func anyOverlap(x, y []byte) bool {
	return len(x) > 0 && len(y) > 0 &&
		uintptr(unsafe.Pointer(&x[0])) <= uintptr(unsafe.Pointer(&y[len(y)-1])) &&
		uintptr(unsafe.Pointer(&y[0])) <= uintptr(unsafe.Pointer(&x[len(x)-1]))
}

func sameStart(x, y []byte) bool {
	return len(x) > 0 && len(y) > 0 && &x[0] == &y[0]
}

func parenIndexValue(x []byte, i int) byte {
	return *(&(x[i]))
}

// words is a row-major matrix of two rows of four words, which column reads and
// writes address through uintptr arithmetic, as zeebo/blake3 does with its
// transposed chain vectors.
type words = [8]uint32

func readColumn(in *words, col int, out *[2]uint32) {
	i := unsafe.Pointer(uintptr(unsafe.Pointer(in)) + uintptr(col*4))
	out[0] = *(*uint32)(unsafe.Pointer(uintptr(i) + 0*16))
	out[1] = *(*uint32)(unsafe.Pointer(uintptr(i) + 1*16))
}

func copyColumn(in *words, icol int, out *words, ocol int) {
	i := unsafe.Pointer(uintptr(unsafe.Pointer(in)) + uintptr(icol*4))
	o := unsafe.Pointer(uintptr(unsafe.Pointer(out)) + uintptr(ocol*4))
	*(*uint32)(unsafe.Pointer(uintptr(o) + 0*16)) = *(*uint32)(unsafe.Pointer(uintptr(i) + 0*16))
	*(*uint32)(unsafe.Pointer(uintptr(o) + 1*16)) = *(*uint32)(unsafe.Pointer(uintptr(i) + 1*16))
}

func main() {
	buf := []byte{1, 2, 3, 4}
	left := buf[1:3]
	right := buf[2:4]
	other := []byte{8, 9}

	println("overlap:", anyOverlap(left, right))
	println("separate:", anyOverlap(left, other))
	println("same:", sameStart(left, buf[1:]))
	println("different:", sameStart(left, right))
	println("paren:", parenIndexValue(buf, 2))

	m := words{0, 1, 2, 0xfffffffe, 4, 5, 6, 0x80000007}
	var col [2]uint32
	readColumn(&m, 3, &col)
	println("column:", col[0], col[1])
	var dst words
	copyColumn(&m, 3, &dst, 1)
	println("copied:", dst[0], dst[1], dst[4], dst[5])
	var nilWords *words
	println("nil address:", uintptr(unsafe.Pointer(nilWords)))
}

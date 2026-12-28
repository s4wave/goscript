package main

import "unsafe"

// The address of one element of an array reaches the others, whichever way
// each address is taken, and keeps the bits of floats and signed integers.
func main() {
	doubles := [3]float64{0.5, 1.5, 2.5}
	first := &doubles[0]
	a := uintptr(unsafe.Pointer(first))
	b := uintptr(unsafe.Pointer(&doubles[1]))
	println("distance", b-a)
	println("double", *(*float64)(unsafe.Pointer(b)) == 1.5, *(*float64)(unsafe.Pointer(a + 16)) == 2.5)
	*(*float64)(unsafe.Pointer(a + 8)) = 9.25
	println("written", doubles[1] == 9.25)
	println("bits", *(*uint64)(unsafe.Pointer(b)))

	// The address of the array is that of its first element.
	other := [2]float32{1.5, -2}
	whole := uintptr(unsafe.Pointer(&other))
	println("array", whole == uintptr(unsafe.Pointer(&other[0])))
	println("single", *(*float32)(unsafe.Pointer(whole + 4)) == -2)

	// Signed and 64-bit integers keep their sign and type.
	words := [3]int32{1, 2, 3}
	*(*int32)(unsafe.Pointer(uintptr(unsafe.Pointer(&words[0])) + 4)) = -9
	println("int32", words[1], words[1] < 0)
	longs := []int64{1, -2, 3}
	at := uintptr(unsafe.Pointer(&longs[0]))
	println("int64", *(*int64)(unsafe.Pointer(at + 8)))
	*(*int64)(unsafe.Pointer(at + 16)) = -4
	println("sum", longs[0]+longs[1]+longs[2])
}

package main

import (
	"syscall"
	"unsafe"
)

func check(s string) {
	b, sliceErr := syscall.ByteSliceFromString(s)
	p, ptrErr := syscall.BytePtrFromString(s)
	if sliceErr != nil || ptrErr != nil {
		println("NUL", b == nil, p == nil, sliceErr == syscall.EINVAL, ptrErr == syscall.EINVAL)
		return
	}
	n := len(s)
	view := unsafe.Slice(p, n+1)
	println("bytes", len(b), cap(b), string(b[:n]) == s, string(view[:n]) == s, b[n], view[n])

	// The pointer must alias the first byte, in its own fresh allocation.
	*p = 65
	println("through pointer", view[0], b[0])
	view[0] = 66
	println("through slice", *p)
}

func main() {
	check("")
	check("abc")
	check("café")
	check("\xff\x80")
	check("\x00leading")
	check("mid\x00dle")
	check("end\x00")
}

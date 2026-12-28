package main

import (
	"unsafe"

	"github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/file"
)

// names takes the address of a field of a struct that holds a struct of a
// package that this one does not import.
func names(f *file.File) *[]string {
	return &f.Names
}

func main() {
	f := &file.File{Names: []string{"a", "b"}}
	*names(f) = append(*names(f), "c")
	println(len(f.Names), f.Names[2])

	word := uint32(7)
	println(*(*uint32)(unsafe.Pointer(&word)))
}

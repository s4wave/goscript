package main

import (
	"reflect"
	"unsafe"
)

type localSliceHeader struct {
	s   string
	cap int
}

type header struct {
	ptr         unsafe.Pointer
	n, capacity int
}

func sliceWords(s []byte) {
	h := (*header)(unsafe.Pointer(&s))
	saved := *h
	println("header", saved.ptr == nil, saved.n, saved.capacity)
	if saved.n > 1 {
		h.n = 1
		println("shortened", len(s), saved.n, h.n)
		s = s[:2]
		println("resliced", h.n, saved.n)
	}
}

// stringBytes views a standard string header through the slice header contract.
func stringBytes(s string) (b []byte) {
	// Copy the string's data and length into the empty slice header.
	strh := (*reflect.StringHeader)(unsafe.Pointer(&s))
	sh := (*reflect.SliceHeader)(unsafe.Pointer(&b))
	sh.Data = strh.Data
	sh.Len = strh.Len
	sh.Cap = strh.Len
	return b
}

func localStringBytes(s string) []byte {
	return *(*[]byte)(unsafe.Pointer(&localSliceHeader{s, len(s)}))
}

// arrayStringBytes slices an intentionally oversized array pointer to real data.
func arrayStringBytes(s string) []byte {
	return (*[0x7fff0000]byte)(unsafe.Pointer((*reflect.StringHeader)(unsafe.Pointer(&s)).Data))[:len(s):len(s)]
}

// arrayStringBounds preserves the declared array bound when it is smaller.
func arrayStringBounds(s string) {
	defer func() { println("array bounds:", recover() != nil) }()
	_ = (*[2]byte)(unsafe.Pointer((*reflect.StringHeader)(unsafe.Pointer(&s)).Data))[:len(s):len(s)]
}

// dataBlock reads the first four bytes of s through the data pointer that
// opens its header, as zeebo/blake3 reads whole blocks of a long input.
func dataBlock(s string) *[4]byte {
	return (*[4]byte)(*(*unsafe.Pointer)(unsafe.Pointer(&s)))
}

func samePointers(s *string, b *[]byte) (*string, *[]byte) {
	return (*string)(s), (*[]byte)(b)
}

type dataPrefix struct {
	data unsafe.Pointer
	size uint
}

func dataPrefixes() {
	text := "π\x00\xff"
	str := (*dataPrefix)(unsafe.Pointer(&text))
	saved := *str
	println("string prefix", str.size, *(*byte)(str.data), *(*byte)(unsafe.Add(saved.data, 3)))
	text = "changed"
	println("string copy", str.size, saved.size, *(*byte)(saved.data))
	text = ""
	println("empty string", str.size)

	b := make([]byte, 6, 10)
	copy(b, "offset")
	part := b[1:5]
	prefix := (*dataPrefix)(unsafe.Pointer(&part))
	snapshot := *prefix
	*(*byte)(prefix.data) = 'F'
	prefix.size = 2
	println("slice prefix", len(part), cap(part), snapshot.size, b[1])
	part = b[3:]
	println("slice copy", prefix.size, *(*byte)(prefix.data), *(*byte)(snapshot.data))
	part = nil
	println("nil prefix", prefix.size, prefix.data == nil)
}

func main() {
	dataPrefixes()
	sliceWords(nil)
	sliceWords([]byte{})
	sliceWords(make([]byte, 3, 6))
	// Read byte views produced from both standard and local string headers.
	b := stringBytes("abc")
	println(len(b), cap(b), b[0], b[1], b[2])
	local := localStringBytes("wxyz")
	println(len(local), cap(local), local[0], local[3])

	// Identity casts retain the original string and slice pointer storage.
	str, bytes := "pointer", []byte("go")
	sp, bp := samePointers(&str, &bytes)
	println(*sp, len(*bp))

	// The large array declaration does not enlarge the actual string slice.
	array := arrayStringBytes("array")
	println("array:", len(array), cap(array), array[0], array[4])
	arrayStringBounds("array")

	// A data pointer read through the header views the string's bytes.
	data := "header data"
	block := dataBlock(data[7:])
	println("data:", block[0], block[3])
}

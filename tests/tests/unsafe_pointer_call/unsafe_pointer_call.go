package main

import "unsafe"

// Pins a pointer that a call returns, converted through unsafe.Pointer: it
// reads and writes the bits of its value as another numeric type, and uintptr
// arithmetic on it reaches the elements around it, as with a pointer held in
// a variable. The call runs once.
var calls int

var (
	single   float32 = 1.5
	double   float64 = -2.5
	word     uint32  = 0x40490fdb
	wide     int64   = -2
	letter   byte    = 0xff
	words            = [4]uint32{1, 2, 3, 4}
	bytes            = [8]byte{1, 2, 3, 4, 5, 6, 7, 8}
	singles          = [3]float32{1, 2, 3}
	doubles          = []float64{0.5, 1.5, 2.5}
	halves           = []uint16{10, 20, 30, 40}
	letters  []rune  = []rune("go")
	readings         = record{count: 7, level: 0.25}
)

type record struct {
	count uint32
	level float32
}

func ptr[T any](p *T) *T {
	calls++
	return p
}

func singlePtr() *float32 {
	calls++
	return &single
}

func wordPtr() *uint32 {
	calls++
	return &words[0]
}

func (r *record) levelPtr() *float32 {
	calls++
	return &r.level
}

type leveler interface {
	levelPtr() *float32
}

func received(ch chan *float32) *float32 {
	calls++
	return <-ch
}

func reads() {
	calls = 0
	println("float32 as uint32", *(*uint32)(unsafe.Pointer(singlePtr())))
	println("float32 as int32", *(*int32)(unsafe.Pointer(singlePtr())))
	println("float64 as uint64", *(*uint64)(unsafe.Pointer(ptr(&double))))
	println("uint32 as float32", *(*float32)(unsafe.Pointer(ptr(&word))))
	println("int64 as uint64", *(*uint64)(unsafe.Pointer(ptr(&wide))))
	println("int64 as float64", *(*float64)(unsafe.Pointer(ptr(&wide))))
	println("byte as int8", *(*int8)(unsafe.Pointer(ptr(&letter))))
	println("uint32 as uint16", *(*uint16)(unsafe.Pointer(ptr(&word))))
	println("uint32 as byte", *(*byte)(unsafe.Pointer(ptr(&word))))
	println("uint32 as uint32", *(*uint32)(unsafe.Pointer(ptr(&word))))
	println("bytes as uint32", *(*uint32)(unsafe.Pointer(ptr(&bytes[4]))))
	println("rune as uint32", *(*uint32)(unsafe.Pointer(ptr(&letters[1]))))
	var l leveler = &readings
	println("method", *(*uint32)(unsafe.Pointer(readings.levelPtr())), *(*uint32)(unsafe.Pointer(l.levelPtr())))
	ch := make(chan *float32, 1)
	ch <- &single
	println("channel", *(*uint32)(unsafe.Pointer(received(ch))))
	println("calls", calls)
}

func writes() {
	calls = 0
	*(*uint32)(unsafe.Pointer(singlePtr())) = 0x40000000
	println("write", single)
	*(*uint32)(unsafe.Pointer(singlePtr())) ^= 1 << 31
	println("sign", single)
	*(*uint32)(unsafe.Pointer(singlePtr()))++
	println("next", single)
	*(*uint64)(unsafe.Pointer(ptr(&double))) &^= 1 << 63
	println("float64", double)
	*(*float32)(unsafe.Pointer(ptr(&word))) = 1
	println("uint32", word)
	*(*uint16)(unsafe.Pointer(ptr(&word))) = 0xffff
	println("low half", word)
	*(*byte)(unsafe.Pointer(readings.levelPtr())) = 1
	println("field", readings.level)
	stored := (*uint32)(unsafe.Pointer(singlePtr()))
	*stored = 0x3f800000
	println("stored", *stored, single)
	println("calls", calls)
}

func arithmetic() {
	calls = 0
	println("next word", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(wordPtr())) + 4)))
	println("last word", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(wordPtr())) + 3*unsafe.Sizeof(words[0]))))
	println("before", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&words[2]))) - 4)))
	println("byte", *(*byte)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&bytes[0]))) + 3)))
	println("bytes", *(*uint16)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&bytes[0]))) + 1)))
	println("float32", *(*float32)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&singles[0]))) + 8)))
	println("float32 bits", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&singles[0]))) + 4)))
	println("float64", *(*float64)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&doubles[0]))) + 16)))
	println("uint16", *(*uint16)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&halves[1]))) + 2)))
	println("own bytes", *(*byte)(unsafe.Pointer(uintptr(unsafe.Pointer(singlePtr())) + 3)))
	*(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(wordPtr())) + 4)) = 77
	*(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(wordPtr())) + 8)) += 9
	*(*float32)(unsafe.Pointer(uintptr(unsafe.Pointer(ptr(&singles[0]))) + 4)) *= 2.5
	println("written", words[0], words[1], words[2], words[3], singles[1])
	println("distance", uintptr(unsafe.Pointer(&words[3]))-uintptr(unsafe.Pointer(wordPtr())))
	println("aligned", uintptr(unsafe.Pointer(wordPtr()))%4 == 0, uintptr(unsafe.Pointer(singlePtr())) != 0)
	println("same", uintptr(unsafe.Pointer(singlePtr())) == uintptr(unsafe.Pointer(&single)))
	println("nil", uintptr(unsafe.Pointer(ptr[float32](nil))) == 0)
	address := uintptr(unsafe.Pointer(wordPtr()))
	stored := (*uint32)(unsafe.Pointer(address + 4))
	*stored++
	println("stored", *stored, words[1])
	println("calls", calls)
}

func variables() {
	p, q := &single, &words[0]
	println("variable bits", *(*uint32)(unsafe.Pointer(p)))
	*(*uint32)(unsafe.Pointer(p)) |= 1
	println("variable write", single)
	println("variable next", *(*uint32)(unsafe.Pointer(uintptr(unsafe.Pointer(q)) + 12)))
}

func main() {
	reads()
	writes()
	arithmetic()
	variables()

	// A nil pointer panics after the call.
	calls = 0
	defer func() {
		println("recovered", recover() != nil, calls)
	}()
	println(*(*uint32)(unsafe.Pointer(ptr[float32](nil))))
}

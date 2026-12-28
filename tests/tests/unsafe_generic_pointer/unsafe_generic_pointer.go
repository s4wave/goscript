package main

import "unsafe"

type point struct{ x, y int32 }

type celsius float32

type entry[T any] struct {
	key   int32
	value T
	more  [2]T
}

// box holds a pointer to any type as an unsafe.Pointer, as atomic.Pointer does.
type box[T any] struct{ pointer unsafe.Pointer }

func (b *box[T]) store(value *T) { b.pointer = unsafe.Pointer(value) }

func (b *box[T]) load() *T { return (*T)(b.pointer) }

func read[T any](p unsafe.Pointer) T { return *(*T)(p) }

func write[T any](p unsafe.Pointer, value T) { *(*T)(p) = value }

func as[T any](p unsafe.Pointer) *T { return (*T)(p) }

func cast[To, From any](from *From) To { return *(*To)(unsafe.Pointer(from)) }

func pair[T any](p unsafe.Pointer) [2]T { return *(*[2]T)(p) }

func second[T any](p unsafe.Pointer) T { return (*entry[T])(p).more[1] }

func next[T any](p *T, size int) *T { return (*T)(unsafe.Add(unsafe.Pointer(p), size)) }

func address[T any](p *T) uintptr { return uintptr(unsafe.Pointer(p)) }

func views[To, From any](values []From, length int) []To {
	return unsafe.Slice((*To)(unsafe.Pointer(&values[0])), length)
}

func bits[T ~uint32 | ~float32 | ~int32](value T) uint32 {
	copies := [2]T{value, value}
	return *(*uint32)(unsafe.Pointer(&copies[1]))
}

func double[T ~float32](p unsafe.Pointer) { *(*T)(p) *= 2 }

func main() {
	// A type argument reads and writes the bits at the pointer.
	f := float32(1.5)
	p := unsafe.Pointer(&f)
	println("read:", read[uint32](p), read[int32](p), read[float32](p) == 1.5, read[celsius](p) == 1.5)
	array := read[[4]byte](p)
	println("read array:", array[0], array[1], array[2], array[3])
	write[uint32](p, 0x40400000)
	println("write:", f == 3)
	*as[uint32](p) = 0x40800000
	println("write through the pointer:", f == 4)
	double[celsius](p)
	println("compound assignment:", f == 8)
	println("same type:", as[float32](p) == &f, as[float32](nil) == nil)

	// The type that the pointer comes from may be a type argument, too.
	wide := 2.5
	println("cast:", cast[uint32](&f), cast[uint64](&wide), bits(float32(1)), bits(int32(-1)))
	println("address:", read[uint32](unsafe.Pointer(address(&f))))

	// Structs, arrays and generic structs of type arguments are laid out.
	spot := point{1, 2}
	println("struct bits:", read[uint64](unsafe.Pointer(&spot)))
	copied := read[point](unsafe.Pointer(&spot))
	copied.x = 9
	println("struct copy:", spot.x, copied.x, as[point](unsafe.Pointer(&spot)) == &spot)
	write(unsafe.Pointer(&spot), [2]int32{5, 6})
	println("struct written as an array:", spot.x, spot.y)
	halves := pair[int32](unsafe.Pointer(&spot))
	println("array of a type argument:", halves[0], halves[1])
	words := [4]uint32{1, 2, 3, 0x3f800000}
	println("generic struct:", second[float32](unsafe.Pointer(&words)) == 1)
	item := entry[float32]{key: 1, value: 2, more: [2]float32{3, 4}}
	println("instances:", read[entry[uint32]](unsafe.Pointer(&item)).more[1])

	// Arithmetic and slices step over elements of the type argument.
	floats := []float32{1, 2, 3}
	println("next:", *next(&floats[1], 4) == 3)
	names := []string{"a", "b"}
	println("next string:", *next(&names[0], 16))
	numbers := views[uint32](floats, 3)
	numbers[0] = 0x40a00000
	println("slice:", numbers[1], floats[0] == 5)

	var held box[point]
	println("empty box:", held.load() == nil)
	held.store(&spot)
	held.load().x = 7
	println("box:", spot.x, held.load() == &spot)
}

package main

import (
	"reflect"
	"unsafe"
)

type cell struct {
	kind byte
	size [2][2]uint16
}

type sheet struct {
	id    int32
	scale float32
	cells [2]cell
	name  string
	data  [4]byte
}

type packet[T any] struct {
	id   T
	body [4]byte
}

type record struct {
	id   int32
	rows [2][3]uint16
	note struct {
		tag  byte
		keys [2]uint32
	}
	inner packet[uint16]
}

type numbers []uint16

type handle *float32

// offset returns where the pointer that get makes is in a new record, whose
// own address is taken afterwards.
func offset(get func(v reflect.Value) unsafe.Pointer) uintptr {
	r := &record{}
	p := uintptr(get(reflect.ValueOf(r).Elem()))
	return p - uintptr(reflect.ValueOf(r).UnsafePointer())
}

func nested() {
	// A slice of an array is in the struct around it.
	println("slice of an array:", offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(1).Index(1).Slice(1, 3).UnsafePointer()
	}), offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(1).Index(1).Slice3(0, 2, 3).Slice(1, 2).UnsafePointer()
	}), offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(1).Slice(1, 2).Index(0).Index(2).Addr().UnsafePointer()
	}))
	println("converted slice:", offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(1).Index(1).Slice(1, 3).Convert(reflect.TypeOf(numbers(nil))).UnsafePointer()
	}))

	// So are the parts of unnamed and generic structs.
	println("unnamed struct:", offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(2).Field(1).Index(1).Addr().UnsafePointer()
	}))
	println("generic struct:", offset(func(v reflect.Value) unsafe.Pointer {
		return v.Field(3).Field(1).Index(2).Addr().UnsafePointer()
	}))
	x := &struct {
		id   uint32
		body [4]byte
	}{id: 7}
	body := reflect.ValueOf(x).Elem().Field(1).Index(2).Addr().UnsafePointer()
	println("around it:", *(*uint32)(unsafe.Add(body, -6)), uintptr(body)-uintptr(unsafe.Pointer(x)))
	y := &packet[int64]{id: 8}
	body = reflect.ValueOf(y).Elem().Field(1).Slice(1, 3).UnsafePointer()
	println("around a generic one:", *(*int64)(unsafe.Add(body, -9)), uintptr(body)-uintptr(unsafe.Pointer(y)))
}

func main() {
	// The data behind a pointer reads as the bits of another type.
	f := float32(1.5)
	p := reflect.ValueOf(&f).UnsafePointer()
	println("bits:", *(*uint32)(p), *(*uint32)(reflect.ValueOf(handle(&f)).UnsafePointer()))
	println("same:", (*float32)(p) == &f, p == unsafe.Pointer(&f))
	*(*uint32)(p) = 0x40000000
	println("written:", f == 2)
	fresh := reflect.New(reflect.TypeOf(float64(0)))
	fresh.Elem().SetFloat(2.5)
	println("new:", *(*uint64)(fresh.UnsafePointer()))

	// unsafe.Add reaches the fields of a struct.
	s := &sheet{id: 1, scale: 0.5, name: "sheet"}
	v := reflect.ValueOf(s)
	println("field:", *(*uint32)(unsafe.Add(v.UnsafePointer(), unsafe.Offsetof(s.scale))))
	println("string field:", *(*string)(unsafe.Add(v.UnsafePointer(), unsafe.Offsetof(s.name))))
	println("back:", (*sheet)(unsafe.Add(v.Elem().Field(1).Addr().UnsafePointer(), -4)) == s)

	// The elements of slices and arrays follow each other.
	floats := reflect.ValueOf([]float32{1, 2, 3})
	println("slice:", *(*uint32)(unsafe.Add(floats.UnsafePointer(), 8)), *(*uint32)(floats.Index(1).Addr().UnsafePointer()))
	names := reflect.ValueOf([]string{"a", "b"})
	println("strings:", *(*string)(unsafe.Add(names.UnsafePointer(), 16)))
	words := unsafe.Slice((*uint16)(reflect.ValueOf([]uint32{0x10002}).UnsafePointer()), 2)
	println("slice view:", words[0], words[1])
	empty := reflect.MakeSlice(reflect.TypeOf([]uint16(nil)), 0, 2)
	*(*uint32)(empty.UnsafePointer()) = 0x30004
	println("capacity:", empty.Slice(0, 2).Index(1).Uint())
	array := reflect.New(reflect.ArrayOf(2, reflect.TypeOf(int16(0))))
	array.Elem().Index(1).SetInt(-1)
	println("array:", *(*uint32)(array.UnsafePointer()))

	// The address of a nested element is in the struct around it.
	t := &sheet{}
	w := reflect.ValueOf(t)
	inner := w.Elem().Field(2).Index(1).Field(1).Index(1).Index(1).Addr().UnsafePointer()
	tail := w.Elem().Field(4).Index(3).Addr().UnsafePointer()
	println("nested:", uintptr(inner)-uintptr(w.UnsafePointer()), uintptr(tail)-uintptr(unsafe.Pointer(t)))

	nested()

	// Strings, nil and kinds without a pointer.
	println("string:", *(*byte)(unsafe.Add(reflect.ValueOf("text").UnsafePointer(), 1)))
	println("nil:", reflect.ValueOf((*int)(nil)).UnsafePointer() == nil, reflect.ValueOf([]int(nil)).UnsafePointer() == nil)
	defer func() { println("panic:", recover().(error).Error()) }()
	reflect.ValueOf(1).UnsafePointer()
}

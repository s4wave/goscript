package main

import "unsafe"

type item struct {
	id   uint16
	size uint32
	name string
}

var calls []string

func ptr(p unsafe.Pointer) unsafe.Pointer {
	calls = append(calls, "ptr")
	return p
}

func offset(n int) int {
	calls = append(calls, "offset")
	return n
}

func value(n uint32) uint32 {
	calls = append(calls, "value")
	return n
}

func printCalls() {
	print("calls")
	for _, call := range calls {
		print(" ", call)
	}
	println()
	calls = nil
}

func main() {
	// Add reaches the elements before and after a pointer.
	words := []uint32{10, 20, 30, 40}
	first := unsafe.Pointer(&words[0])
	println("forward", *(*uint32)(unsafe.Add(first, 8)))
	println("backward", *(*uint32)(unsafe.Add(unsafe.Pointer(&words[3]), -8)))
	window := words[2:]
	println("window", *(*uint32)(unsafe.Add(unsafe.Pointer(&window[0]), -4)))
	println("unaligned", *(*uint16)(unsafe.Add(first, 2)), *(*uint32)(unsafe.Add(first, 3)))
	wide, small := int64(-4), uint8(4)
	println("lengths", *(*uint32)(unsafe.Add(unsafe.Pointer(&words[1]), wide)), *(*uint32)(unsafe.Add(first, small)))
	println("twice", *(*uint32)(unsafe.Add(unsafe.Add(first, 1), 3)))

	// Its operands are evaluated once, in order.
	*(*uint32)(unsafe.Add(ptr(first), offset(4))) = value(21)
	printCalls()
	*(*uint32)(unsafe.Add(ptr(first), offset(4))) += value(4)
	printCalls()
	println("written", words[1])

	// It walks over memory, and may point to its end.
	sum := uint32(0)
	p := first
	for range words {
		sum += *(*uint32)(p)
		p = unsafe.Add(p, unsafe.Sizeof(words[0]))
	}
	println("sum", sum)
	println("end", *(*uint32)(unsafe.Add(p, -4)), uintptr(p)-uintptr(first))

	// Pointers to the same byte are equal.
	println("equal", unsafe.Add(first, 4) == unsafe.Pointer(&words[1]), (*uint32)(unsafe.Add(first, 4)) == &words[1])
	println("not equal", unsafe.Add(first, 1) == unsafe.Pointer(&words[1]), unsafe.Add(first, 0) == first)
	set := map[unsafe.Pointer]string{unsafe.Pointer(&words[2]): "third"}
	println("key", set[unsafe.Add(first, 8)])

	// Every kind of element, a struct and a variable are memory.
	doubles := [3]float64{1.5, 2.5, 3.5}
	println("array", *(*float64)(unsafe.Add(unsafe.Pointer(&doubles), 16)) == 3.5)
	ints := []int{100, 200, 300}
	*(*int)(unsafe.Add(unsafe.Pointer(&ints[0]), 8)) = -5
	println("ints", ints[1])
	names := []string{"a", "b", "c"}
	println("strings", *(*string)(unsafe.Add(unsafe.Pointer(&names[0]), 16)))
	items := []item{{1, 2, "x"}, {3, 4, "y"}}
	second := (*item)(unsafe.Add(unsafe.Pointer(&items[0]), unsafe.Sizeof(items[0])))
	second.size = 44
	println("structs", items[1].size, second.name, second == &items[1])
	println("fields", *(*uint32)(unsafe.Add(unsafe.Pointer(second), unsafe.Offsetof(second.size))), *(*string)(unsafe.Add(unsafe.Pointer(second), unsafe.Offsetof(second.name))))
	x := uint32(0x01020304)
	println("variable", *(*byte)(unsafe.Add(unsafe.Pointer(&x), 1)))
	text := "hello"
	println("string", *(*byte)(unsafe.Add(unsafe.Pointer(unsafe.StringData(text)), 1)))
	println("slice data", *(*uint32)(unsafe.Add(unsafe.Pointer(unsafe.SliceData(words)), 12)))
	part := unsafe.Slice((*uint32)(unsafe.Add(first, 4)), 2)
	part[1] = 31
	println("slice", len(part), part[0], words[2])
	letters := []byte("abcdef")
	println("text", unsafe.String((*byte)(unsafe.Add(unsafe.Pointer(&letters[0]), 1)), 3))

	// Adding to nil gives an address without memory.
	println("nil", unsafe.Add(nil, 0) == nil, unsafe.Add(unsafe.Pointer(nil), 4) == nil, uintptr(unsafe.Add(unsafe.Pointer(nil), 4)))
	defer func() { println("panics", recover() != nil) }()
	var none *uint32
	println(*(*uint32)(unsafe.Pointer(none)))
}

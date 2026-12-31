package main

import "unsafe"

func reslice(ptr *byte, n int) {
	s := unsafe.Slice(ptr, n)
	s = s[1:]
	_ = s
}

type box struct{ p unsafe.Pointer }

func (b box) get() int {
	return *(*int)(b.p)
}

type list struct {
	n    int
	ptrs []*int
}

func boxed(p unsafe.Pointer) *[]box {
	return (*[]box)(unsafe.Add(p, unsafe.Offsetof(list{}.ptrs)))
}

func main() {
	x, y, z := 1, 2, 3
	a := []*int{nil, &x, nil}
	l := &list{ptrs: a[1:2]}
	view := boxed(unsafe.Pointer(l))
	println("window", len(*view), cap(*view), (*view)[0].get())
	(*view)[0].p = unsafe.Pointer(&y)
	*view = append(*view, box{unsafe.Pointer(&z)})
	println("shared", *a[1], *a[2], len(l.ptrs), *l.ptrs[1])
	*view = append(*view, box{unsafe.Pointer(&x)})
	l.ptrs[0] = &z
	println("grown", *l.ptrs[2], (*view)[0].get(), *a[1])
	println("ok")
}

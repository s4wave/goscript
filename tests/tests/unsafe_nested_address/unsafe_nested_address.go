package main

import "unsafe"

type leaf struct {
	tag   byte
	cells [2][2]uint16
}

type branch struct {
	id uint32
	leaf
	leaves [2]leaf
}

type tree struct {
	size     int64
	bytes    [5]byte
	branches [2]branch
	rows     [2][3]uint16
	names    [2]string
	weight   float64
}

type box[T any] struct {
	key    int8
	value  T
	values [2]T
}

func address[T any](p *T) uintptr { return uintptr(unsafe.Pointer(p)) }

func (l *leaf) cell(row int) uintptr { return address(&l.cells[row][1]) }

func (b *branch) last() uintptr { return b.leaves[1].cell(1) }

func row(r *[3]uint16, i int) uintptr { return address(&r[i]) }

func rows() {
	// The rows of an array follow each other, whichever address is first.
	var grid [2][3]uint16
	println("rows:", address(&grid[1][0])-address(&grid[0][0]), address(&grid[1][2])-address(&grid))
	println("row:", address(&grid[1])-address(&grid), row(&grid[1], 2)-address(&grid[0][0]))
	var cube [2][2][2]float64
	println("cube:", address(&cube[1][0][1])-address(&cube[0][0][0]))
	table := make([][3]uint16, 3)
	println("slice of rows:", address(&table[2][1])-address(&table[0][0]))

	// Arithmetic goes on from one row to the next.
	grid[1][0] = 7
	end := unsafe.Pointer(&grid[0][2])
	println("next row:", *(*uint16)(unsafe.Add(end, 2)), unsafe.Add(end, 2) == unsafe.Pointer(&grid[1][0]))
	*(*uint16)(unsafe.Pointer(uintptr(unsafe.Pointer(&grid[1][1])) - 4)) = 9
	println("row before:", grid[0][2])
	flat := unsafe.Slice(&grid[0][0], 6)
	flat[5] = 4
	println("all rows:", flat[2], flat[3], grid[1][2], (*[6]uint16)(unsafe.Pointer(&grid[0]))[5])
	var block [3][4]byte
	*(*uint32)(unsafe.Add(unsafe.Pointer(&block[0][0]), 2)) = 0x04030201
	println("bytes over rows:", block[0][2], block[0][3], block[1][0], block[1][1])
}

func parts() {
	// The address of a part, taken first, is in the struct that holds it.
	t := &tree{}
	byteAddress := address(&t.bytes[2])
	cell := address(&t.branches[1].leaves[0].cells[1][0])
	item := address(&t.rows[1][1])
	name := address(&t.names[1])
	base := address(t)
	println("elements:", byteAddress-base, cell-base, item-base, name-base)
	u := &tree{}
	id, tag := address(&u.branches[1].id), address(&u.branches[0].tag)
	println("fields:", id-address(u), tag-address(u), address(&u.weight)-address(u))

	// Pointers, slices, methods and functions lead there as well.
	v := &tree{}
	b := &v.branches[1]
	cells := &b.leaves[1].cells
	last := &cells[1]
	println("pointers:", address(&last[1])-address(v), address(&b.leaf)-address(v))
	w := &tree{}
	window := w.bytes[1:]
	println("slice:", address(&window[2])-address(w))
	x := &tree{}
	println("methods:", x.branches[1].last()-address(x), x.branches[1].cell(0)-address(x), row(&x.rows[1], 0)-address(x))
	forest := make([]tree, 3)
	println("slice of structs:", address(&forest[2].rows[0][1])-address(&forest[0]))
	small := &box[int16]{}
	wide := &box[string]{}
	println("generic:", address(&small.values[1])-address(small), address(&wide.values[1])-address(wide))
	var local struct {
		first byte
		pairs [2]struct{ a, b uint32 }
	}
	println("unnamed:", address(&local.pairs[1].b)-address(&local))
}

func containers() {
	// Arithmetic leads from a part to its struct and to the fields around it.
	t := &tree{size: 5}
	t.weight = 1.5
	first := unsafe.Pointer(&t.bytes[0])
	println("struct:", (*tree)(unsafe.Add(first, -8)) == t, *(*int64)(unsafe.Add(first, -8)))
	branches := []branch{{id: 1}, {id: 2}}
	inner := unsafe.Pointer(&branches[1].leaves[1])
	offset := unsafe.Offsetof(branches[0].leaves) + unsafe.Sizeof(branches[0].leaves[0])
	println("container:", (*branch)(unsafe.Add(inner, -int(offset))) == &branches[1])
	last := unsafe.Pointer(&t.names[1])
	println("after an array:", *(*float64)(unsafe.Add(last, 16)) == 1.5)

	// An address stays when values are assigned, and copies have their own.
	kept := address(&branches[1].cells[1][0])
	branches[1] = branch{id: 3, leaf: leaf{cells: [2][2]uint16{{1, 2}, {3, 4}}}}
	println("assigned:", kept == address(&branches[1].cells[1][0]), *(*uint16)(unsafe.Pointer(kept)))
	copied := *t
	println("copied:", address(&copied.bytes[1])-address(&copied), address(&copied) != address(t))
	grown := append(branches, branch{})
	println("grown:", address(&grown[1].id)-address(&grown[0]), address(&grown[0]) != address(&branches[0]))
}

func main() {
	rows()
	parts()
	containers()
}

package main

func main() {
	println("--- Testing make() with slices ---")

	// Test 1: Basic make with length only
	println("--- Basic make with length only ---")
	s1 := make([]int, 5)
	println("len(s1):", len(s1)) // 5
	println("cap(s1):", cap(s1)) // 5

	// Test 2: Make with length and capacity
	println("--- Make with length and capacity ---")
	s2 := make([]int, 3, 10)
	println("len(s2):", len(s2)) // 3
	println("cap(s2):", cap(s2)) // 10

	// Test 3: Make bytes with zero length, large capacity
	println("--- Make bytes with zero length, large capacity ---")
	b1 := make([]byte, 0, 100000)
	println("len(b1):", len(b1)) // 0
	println("cap(b1):", cap(b1)) // 100000

	// Test 4: Make bytes with length and capacity
	println("--- Make bytes with length and capacity ---")
	b2 := make([]byte, 10, 50)
	println("len(b2):", len(b2)) // 10
	println("cap(b2):", cap(b2)) // 50

	// Test 5: Make with zero capacity
	println("--- Make with zero capacity ---")
	s3 := make([]int, 0, 0)
	println("len(s3):", len(s3)) // 0
	println("cap(s3):", cap(s3)) // 0

	// Test 6: Make with equal length and capacity
	println("--- Make with equal length and capacity ---")
	s4 := make([]string, 7, 7)
	println("len(s4):", len(s4)) // 7
	println("cap(s4):", cap(s4)) // 7

	// Test 7: Append to slice with extra capacity
	println("--- Append to slice with extra capacity ---")
	s5 := make([]int, 2, 5)
	s5[0] = 10
	s5[1] = 20
	println("Before append - len:", len(s5), "cap:", cap(s5)) // len: 2, cap: 5
	s5 = append(s5, 30)
	println("After append - len:", len(s5), "cap:", cap(s5)) // len: 3, cap: 5
	println("s5[2]:", s5[2])                                 // 30

	// Test 8: Append to bytes with extra capacity
	println("--- Append to bytes with extra capacity ---")
	b3 := make([]byte, 1, 10)
	b3[0] = 65                                                // 'A'
	println("Before append - len:", len(b3), "cap:", cap(b3)) // len: 1, cap: 10
	b3 = append(b3, 66)                                       // 'B'
	println("After append - len:", len(b3), "cap:", cap(b3))  // len: 2, cap: 10
	println("b3[0]:", b3[0])                                  // 65
	println("b3[1]:", b3[1])                                  // 66

	// Test 9: Large capacity slice
	println("--- Large capacity slice ---")
	large := make([]int, 5, 1000000)
	println("len(large):", len(large)) // 5
	println("cap(large):", cap(large)) // 1000000

	// Test 10: Zero length, various capacities
	println("--- Zero length, various capacities ---")
	z1 := make([]byte, 0, 1)
	z2 := make([]byte, 0, 100)
	z3 := make([]byte, 0, 10000)
	println("z1 - len:", len(z1), "cap:", cap(z1)) // len: 0, cap: 1
	println("z2 - len:", len(z2), "cap:", cap(z2)) // len: 0, cap: 100
	println("z3 - len:", len(z3), "cap:", cap(z3)) // len: 0, cap: 10000

	// Test 11: Slice operations on made slices
	println("--- Slice operations on made slices ---")
	s6 := make([]int, 10, 20)
	for i := range 10 {
		s6[i] = i * 10
	}
	sub := s6[2:5]                                    // Should have len=3, cap=18 (20-2)
	println("sub - len:", len(sub), "cap:", cap(sub)) // len: 3, cap: 18
	println("sub[0]:", sub[0])                        // 20
	println("sub[2]:", sub[2])                        // 40

	// Test 12: String slices with capacity
	println("--- String slices with capacity ---")
	str := make([]string, 3, 8)
	str[0] = "hello"
	str[1] = "world"
	str[2] = "test"
	println("str - len:", len(str), "cap:", cap(str)) // len: 3, cap: 8
	println("str[1]:", str[1])                        // world

	// Test 13: Elements nobody wrote are zero values of their own type
	println("--- Unwritten elements ---")
	u64 := make([]uint64, 2, 4)
	i64 := make([]int64, 2)
	c128 := make([]complex128, 2)
	println("u64[1] | 4:", u64[1]|4)           // 4
	println("u64[:4][3] + 1:", u64[:4][3]+1)   // 1
	println("i64[1] - 1:", i64[1]-1)           // -1
	println("zero:", u64[0] == 0, i64[0] == 0) // true true
	c128[1] += 1 + 2i
	println("c128:", int(real(c128[1])), c128[0] == 0) // 1 true

	println("--- All tests completed ---")

	wide()
}

// wide checks that made and appended 64 bit integers equal constants, also as
// map keys, in interfaces and in a switch.
func wide() {
	a := append(make([]uint64, 2), 7)
	a = append(a, 8, 9)
	b := make([]int64, 1, 4)[:3]
	println("wide", a[0] == 0, a[2] == 7, a[4] == 9, b[0] == 0, b[2] == 0)
	m := map[uint64]string{0: "zero", 7: "seven"}
	println("wide keys", m[a[1]], m[a[2]], any(a[0]) == any(uint64(0)), any(a[2]) == any(uint64(7)))
	switch a[1] {
	case 0:
		println("wide zero")
	default:
		println("wide other")
	}
	c := append([]complex128(nil), 2)
	println("complex", c[0] == 2, real(c[0]) == 2)
	d := make([]complex128, 1, 2)
	e := make([]complex64, 1)
	d[0] += 2i
	println("complex made", imag(d[0]) == 2, d[:2][1] == 0, any(d[:2][1]) == any(complex128(0)), any(e[0]) == any(complex64(0)))
}

package main

import "errors"

func syncReturn() (value int, err string) {
	defer func() {
		err = "deferred"
	}()
	return 7, ""
}

func asyncReturn(ch chan string) (value int, err string) {
	defer func() {
		err = <-ch
	}()
	ch <- "async deferred"
	return 11, ""
}

func blankReturn() (_ int, err string) {
	defer func() {
		err = "blank deferred"
	}()
	return 13, ""
}

// The iterators of the following functions change the named results after the
// loop body returned, which the caller sees: a return sets the results before
// it stops the iterator.

func rangeBare() (n int, s string) {
	it := func(yield func(int) bool) {
		if !yield(1) {
			n += 100
			s += " after"
		}
	}
	for i := range it {
		n, s = i, "bare"
		return
	}
	return
}

func rangeExplicit() (n int, s string) {
	it := func(yield func(int) bool) {
		if !yield(1) {
			n += 100
			s += " after"
		}
	}
	for i := range it {
		return i, "explicit"
	}
	return
}

func rangeSingle() (n int) {
	it := func(yield func(int) bool) {
		defer func() { n *= 2 }()
		yield(5)
	}
	for i := range it {
		return i
	}
	return
}

func rangeBlank(bare bool) (_ int, s string) {
	it := func(yield func(int) bool) {
		if !yield(6) {
			s += " after"
		}
	}
	for i := range it {
		if bare {
			s = "bare blank"
			return
		}
		return i, "blank"
	}
	return
}

func rangeNested() (n int, s string) {
	outer := func(yield func(int) bool) {
		if !yield(1) {
			n += 100
			s += " outer"
		}
	}
	inner := func(yield func(int) bool) {
		if !yield(2) {
			n += 10
			s += " inner"
		}
	}
	for i := range outer {
		for j := range inner {
			return i + j, "nested"
		}
	}
	return
}

func rangeSwap() (a, b int) {
	it := func(yield func(int) bool) {
		if !yield(1) {
			a += 100
		}
	}
	a, b = 1, 2
	for range it {
		return b, a
	}
	return
}

func rangePointer() (n int) {
	p := &n
	it := func(yield func(int) bool) {
		if !yield(1) {
			*p += 100
		}
	}
	for range it {
		return 7
	}
	return
}

func rangeDeferred(bare bool) (n int, s string) {
	defer func() {
		n *= 2
		s += " deferred"
	}()
	it := func(yield func(int) bool) {
		if !yield(1) {
			n += 100
			s += " after"
		}
	}
	for i := range it {
		if bare {
			n, s = i, "bare"
			return
		}
		return i + 1, "explicit"
	}
	return
}

// rangeRecovered keeps the result that the return set, though the iterator
// panics after it.
func rangeRecovered() (n int) {
	defer func() {
		recover()
		n++
	}()
	it := func(yield func(int) bool) {
		if !yield(1) {
			panic("after")
		}
	}
	for range it {
		return 7
	}
	return
}

func rangeAsync(ch chan int) (n int) {
	it := func(yield func(int) bool) {
		if !yield(1) {
			n += <-ch
		}
	}
	for range it {
		ch <- 5
		return 7
	}
	return
}

// The following functions return a variable that hides the named result.

func rangeShadow() (n int, err error) {
	it := func(yield func(int) bool) {
		if !yield(1) {
			n += 100
			err = errors.New(err.Error() + " after")
		}
	}
	for n := range it {
		if err := errors.New("shadow"); err != nil {
			return n, err
		}
	}
	return
}

func shadowRange(kind int) (n int) {
	defer func() { n++ }()
	switch kind {
	case 0:
		for n := range 9 {
			if n == 5 {
				return n
			}
		}
	case 1:
		for _, n := range []int{5} {
			return n
		}
	case 2:
		for n := range map[int]bool{5: true} {
			return n
		}
	case 3:
		for n := range func(yield func(int) bool) { yield(5) } {
			return n
		}
	}
	return
}

func shadowConst() (n int) {
	defer func() { n++ }()
	{
		const n = 5
		return n
	}
}

func shadowTypeSwitch(value any) (n any) {
	defer func() { n = n.(int) + 1 }()
	switch n := value.(type) {
	case int, string:
		return n
	default:
		return n
	}
}

func shadowSelect(ch chan int) (n int) {
	defer func() { n++ }()
	select {
	case n := <-ch:
		return n
	}
}

func main() {
	v, err := syncReturn()
	println("sync", v, err)

	ch := make(chan string, 1)
	v, err = asyncReturn(ch)
	println("async", v, err)

	v, err = blankReturn()
	println("blank", v, err)

	println(rangeBare())
	println(rangeExplicit())
	println(rangeSingle())
	println(rangeNested())
	println(rangeSwap())
	println(rangePointer())
	for _, bare := range []bool{true, false} {
		println(rangeBlank(bare))
		println(rangeDeferred(bare))
	}
	println(rangeRecovered())
	ints := make(chan int, 1)
	println(rangeAsync(ints))

	n, shadowErr := rangeShadow()
	println(n, shadowErr.Error())
	for kind := range 4 {
		println("shadow range", kind, shadowRange(kind))
	}
	println("shadow const", shadowConst())
	println("shadow type switch", shadowTypeSwitch(5).(int))
	ints <- 5
	println("shadow select", shadowSelect(ints))
}

package main

import (
	"errors"
	"fmt"
	"io"
	"math"
	"time"
)

type point struct {
	X, y int
	Tags []string
	Any  any
	next *point
}

type text string

type count int

func (c count) String() string { return fmt.Sprintf("count<%d>", int(c)) }

type failure struct{ code int }

func (f *failure) Error() string { return fmt.Sprintf("failure %d", f.code) }

type syntax struct{}

func (syntax) GoString() string { return "syntax!" }

type format int

func (format) Format(f fmt.State, verb rune) {
	width, hasWidth := f.Width()
	precision, hasPrecision := f.Precision()
	fmt.Fprintf(f, "[%c %d %v %d %v %v]", verb, width, hasWidth, precision, hasPrecision, f.Flag('+'))
}

type broken struct{}

func (broken) String() string { panic("no text") }

type wrapper struct {
	Shown  count
	hidden count
	Err    error
	Time   time.Duration
}

func main() {
	p := func(format string, args ...any) { fmt.Printf("%q => "+format+"\n", append([]any{format}, args...)...) }

	// Go syntax and field names.
	value := point{1, 2, []string{"a"}, 3.5, nil}
	p("%v", value)
	p("%+v", &value)
	p("%#v", value)
	p("%#v", []any{nil, 1, "s", uint8(3), 1.0, []byte{1}, text("t"), map[string]bool{"k": true}})
	p("%#v", struct {
		A any
		B *int
	}{})
	p("%#v %#v %#v", []byte{1, 2}, []string(nil), struct{}{})
	p("%T %T %T %T", value, &value, struct{ A int }{}, func(int, ...string) (int, error) { return 0, nil })

	// Verbs, flags, widths and precisions.
	p("%O %#o %#b %x %X % x %#x %# X", 8, 8, 5, -255, "hi", "abc", []byte("ab"), "xyz")
	p("%U %#U %08U %#q %+q %c", 0x2318, 0x2318, 0x2318, "raw", "caf\u00e9", 0x1F600)
	p("%6.2f|%-8d|%+d|% d|%05d|%+.2e|%08.3f|%x|%X", 3.14159, 5, 5, 5, -42, 12345.678, -3.14159, 3.5, 1e10)
	p("%#g|%#.3x|%#f|%g|%G|%b", 1.0, 1.0, 2.0, 1e21, 1e-10, 1.5)
	p("%6v|%-4d|%q|%x|%s", []int{1, 2}, []int{3, 4}, []string{"a", "b"}, []string{"ab", "c"}, []string{"x", "y"})
	p("%.3s|%10.3s|%-10s|%.2q|%010s", "abcdef", "abcdef", "ab", "abc", "ab")
	p("%5v|%05v|%v|%+v", math.Inf(1), math.NaN(), math.Inf(-1), math.Inf(1))
	p("%.2f|%v|%+v", complex(1, -2), complex64(complex(0.1, 2)), 3i)
	p("%5t|%-7t|%t", true, false, true)

	// Explicit operands and stars.
	fmt.Printf("%[2]d %[1]d\n", 1, 2)
	fmt.Printf("%[2]*[1]d|%-*d|%.*f\n", 7, 4, 3, 2, 1.5)
	fmt.Printf("%[3]d %[x]d\n", 1)
	p("%*d|%.*d", 5, 42, -1, 7)

	// Mistakes in a format.
	p("%d %s %t", "str", 5, 1)
	p("%d %d", 1)
	p("%d", 1, "two", nil)
	p("%z %!", 1, 2)
	p("%s %d", nil, nil)
	p("%s", value)
	p("%w", errors.New("no wrap"))
	p("%")

	// Methods of operands and their parts.
	p("%v %d %s %x %q", count(3), count(3), count(3), count(3), count(3))
	p("%v %+v", wrapper{1, 2, &failure{3}, 1500 * time.Millisecond}, []any{count(4), &failure{5}, io.EOF})
	p("%v %#v %#v", syntax{}, syntax{}, []syntax{{}})
	p("%+8.3v %d", format(1), format(2))
	p("%v %s", broken{}, []any{broken{}})
	var nothing *failure
	p("%v %+v", nothing, []error{nil})
	p("%v", map[count]failure{2: {1}, 1: {2}})

	// Errors that wrap others.
	base := errors.New("base")
	one := fmt.Errorf("one: %w", base)
	two := fmt.Errorf("two: %w and %w", base, io.EOF)
	fmt.Printf("%T %T %T %T\n", base, one, two, fmt.Errorf("none %d", 1))
	fmt.Println(errors.Unwrap(one) == base, errors.Unwrap(two), errors.Is(two, io.EOF))
	fmt.Println(fmt.Errorf("%w", "text"), errors.Unwrap(fmt.Errorf("%w", nil)))

	// Errorf formats its operands when it is called.
	list := []int{1}
	err := fmt.Errorf("list %v", list)
	list[0] = 2
	fmt.Println(err)
}

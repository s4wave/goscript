// byte and uint8, and rune and int32, are the same type in an interface.
package main

type named byte

func kind(v any) string {
	switch v.(type) {
	case byte:
		return "byte"
	case rune:
		return "rune"
	case named:
		return "named"
	}
	return "other"
}

func main() {
	var a, b any = byte(1), uint8(1)
	var c, d any = 'a', int32('a')
	println(a == b, c == d, a == c, a == any(named(1)))

	m := map[any]string{a: "byte", c: "rune"}
	println(m[b], m[d], m[any(int8(1))] == "")

	_, ok := b.(byte)
	_, ok2 := c.(int32)
	println(ok, ok2, kind(b), kind(d), kind(named(1)), kind(int64(1)))
}

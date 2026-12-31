package main

func main() {
	s := "abcdef"
	name, s := s[:2], s[2:]

	println(name)
	println(s)

	in := []byte("abcd")
	in, head := in[3:], in[:3:3]
	println("split:", string(head), cap(head), string(in))
}

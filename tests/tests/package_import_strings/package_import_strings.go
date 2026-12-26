package main

import (
	"strconv"
	"strings"
)

// caseMapping maps the case of every ASCII byte and of text that is not ASCII.
func caseMapping() {
	ascii := make([]byte, 128)
	for i := range ascii {
		ascii[i] = byte(i)
	}
	texts := []string{"", string(ascii), "a\u00e9\u4e16Z", "\u01c6 stra\u00dfe \u0149", "x\xffY\xe4\xb8", "\u212a\u0130", "\ufffd\u00e9"}
	for _, text := range texts {
		println("case:", strconv.QuoteToASCII(strings.ToUpper(text)))
		println(strconv.QuoteToASCII(strings.ToLower(text)))
		println(strconv.QuoteToASCII(strings.ToTitle(text)))
		println(strconv.QuoteToASCII(strings.Map(func(r rune) rune {
			switch r {
			case 'x', 'é':
				return -1
			case 'a':
				return '世'
			case '世':
				return 0xd800
			}
			return r
		}, text)))
	}
}

func main() {
	caseMapping()
	// This should trigger the unhandled make call error
	// strings.Builder uses make internally for its buffer
	var builder strings.Builder
	builder.WriteString("Hello")
	builder.WriteString(" ")
	builder.WriteString("World")
	n, err := builder.Write([]byte("!"))
	println("Write:", n, err == nil)

	result := builder.String()
	println("Result:", result)
	printBuilderPointer(&builder)
	println("After pointer:", builder.String())

	// Also test direct make with strings.Builder
	builderPtr := &strings.Builder{}
	builderPtr.WriteString("Direct make test")
	println("Direct:", builderPtr.String())
	println("LastIndexByte:", strings.LastIndexByte("hello", 'l'))
	println("LastIndex:", strings.LastIndex("hello", "l"))

	splits()
}

// show prints the substrings of a split, each in brackets.
func show(name string, parts []string) {
	line := name
	for _, p := range parts {
		line += " [" + p + "]"
	}
	println(line, len(parts))
}

// splits keeps the rest of s, even when empty, as the last substring.
func splits() {
	for _, s := range []string{"a,b", "a,", ",", "a,b,c", "ab", ""} {
		show("SplitAfterN 2 "+s+":", strings.SplitAfterN(s, ",", 2))
		show("SplitAfter "+s+":", strings.SplitAfter(s, ","))
		show("SplitN 2 "+s+":", strings.SplitN(s, ",", 2))
		show("Split "+s+":", strings.Split(s, ","))
	}
	show("SplitN empty sep 2:", strings.SplitN("abc", "", 2))
	show("SplitAfterN empty sep 2:", strings.SplitAfterN("abc", "", 2))
	show("SplitN empty sep 5:", strings.SplitN("abc", "", 5))
	show("Split empty sep:", strings.Split("abc", ""))
}

func printBuilderPointer(builder *strings.Builder) {
	println("Pointer Len Before:", builder.Len())
	builder.WriteString(" Pointer")
	println("Pointer Len After:", builder.Len())
}

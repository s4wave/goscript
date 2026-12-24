package compiler

import "bytes"

// blankFuncBodies overwrites the body of every function declared in src with
// spaces, so that parsing the file costs only its declarations. It keeps the
// braces and newlines, so every remaining token keeps its position. Function
// literals outside of declared functions stay.
//
// It keeps a body it cannot delimit: one whose signature breaks a line outside
// of parentheses, or one the file ends in the middle of.
func blankFuncBodies(src []byte) {
	// Every declaration starts with a keyword at depth zero, so a statement
	// there that starts with func declares a function.
	depth, start := 0, true
	for i := 0; i < len(src); {
		c := src[i]
		if isGoIdentByte(c) {
			end := goIdentEnd(src, i)
			if start && depth == 0 && string(src[i:end]) == "func" {
				end = blankFuncBody(src, end)
			}
			i, start = end, false
			continue
		}
		depth += goBracketDepth(c)
		start = start || c == '\n' || c == ';'
		i = goTokenEnd(src, i)
	}
}

// blankFuncBody blanks the body of the function whose signature starts at
// src[i:]. It returns the offset after the body, or the offset at which it
// found none.
func blankFuncBody(src []byte, i int) int {
	// The body is the first block outside of the parameters and results. A
	// block after struct or interface belongs to a result type.
	depth, inType := 0, false
	for i < len(src) {
		c := src[i]
		if isGoIdentByte(c) {
			end := goIdentEnd(src, i)
			word := string(src[i:end])
			i, inType = end, word == "struct" || word == "interface"
			continue
		}
		if depth == 0 && c == '\n' {
			return i
		}
		if depth == 0 && c == '{' && !inType {
			end := goBlockEnd(src, i)
			for j := i + 1; j < end-1; j++ {
				if src[j] != '\n' {
					src[j] = ' '
				}
			}
			return max(end, i+1)
		}
		inType = inType && c != '}'
		depth += goBracketDepth(c)
		i = goTokenEnd(src, i)
	}
	return i
}

// goBlockEnd returns the offset after the brace that closes the one at src[i],
// or -1 if the file ends before it.
func goBlockEnd(src []byte, i int) int {
	for depth := 0; i < len(src); {
		switch src[i] {
		case '{':
			depth++
		case '}':
			if depth--; depth == 0 {
				return i + 1
			}
		case '/', '"', '\'', '`':
			i = goTokenEnd(src, i)
			continue
		}
		i++
	}
	return -1
}

// goTokenEnd returns the offset after the comment, string or rune literal that
// starts at src[i], or after that byte if none does. The newline that ends a
// line comment is not part of it.
func goTokenEnd(src []byte, i int) int {
	switch src[i] {
	case '/':
		if bytes.HasPrefix(src[i:], []byte("//")) {
			if n := bytes.IndexByte(src[i:], '\n'); n >= 0 {
				return i + n
			}
			return len(src)
		}
		if bytes.HasPrefix(src[i:], []byte("/*")) {
			return goSpanEnd(src, i+2, "*/")
		}
	case '`':
		return goSpanEnd(src, i+1, "`")
	case '"', '\'':
		for j := i + 1; j < len(src); j++ {
			switch src[j] {
			case '\\':
				j++
			case src[i]:
				return j + 1
			}
		}
		return len(src)
	}
	return i + 1
}

// goSpanEnd returns the offset after the next end marker in src[i:], or the
// end of the file if there is none.
func goSpanEnd(src []byte, i int, end string) int {
	if n := bytes.Index(src[i:], []byte(end)); n >= 0 {
		return i + n + len(end)
	}
	return len(src)
}

// goBracketDepth returns the change in bracket nesting that c makes.
func goBracketDepth(c byte) int {
	switch c {
	case '(', '[', '{':
		return 1
	case ')', ']', '}':
		return -1
	}
	return 0
}

// goIdentEnd returns the offset after the identifier or number at src[i].
func goIdentEnd(src []byte, i int) int {
	for i < len(src) && isGoIdentByte(src[i]) {
		i++
	}
	return i
}

// isGoIdentByte reports whether c can be part of an identifier or number,
// taking every byte of a multibyte character as part of one.
func isGoIdentByte(c byte) bool {
	return 'a' <= c && c <= 'z' || 'A' <= c && c <= 'Z' || '0' <= c && c <= '9' || c == '_' || c >= 0x80
}

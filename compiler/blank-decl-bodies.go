package compiler

import "bytes"

// blankDeclBodies overwrites the body of every function declared in src, and
// the elements of the composite literals that declared variables start with,
// with spaces, so that parsing and checking the file costs only its
// declarations: neither changes the type of what it declares. It keeps the
// braces and newlines, so every remaining token keeps its position. Function
// literals and composite literals inside of other expressions stay.
//
// It keeps a body it cannot delimit: one whose signature breaks a line outside
// of parentheses, or one the file ends in the middle of.
func blankDeclBodies(src []byte) {
	// Every declaration starts with a keyword at depth zero, so a statement
	// there that starts with func declares a function, and with var variables.
	depth, start := 0, true
	for i := 0; i < len(src); {
		c := src[i]
		if isGoIdentByte(c) {
			end := goIdentEnd(src, i)
			if start && depth == 0 {
				switch string(src[i:end]) {
				case "func":
					end = blankFuncBody(src, end)
				case "var":
					end = blankVarLiterals(src, end)
				}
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
			return blankBlock(src, i)
		}
		inType = inType && c != '}'
		depth += goBracketDepth(c)
		i = goTokenEnd(src, i)
	}
	return i
}

// blankVarLiterals blanks the literals in the values of the variable
// declaration whose var keyword ends at src[i]. It returns the offset at which
// the declaration ends, or an earlier one if a value continues on a new line.
func blankVarLiterals(src []byte, i int) int {
	// The specs of a grouped declaration are inside of its parentheses.
	for i < len(src) && (src[i] == ' ' || src[i] == '\t') {
		i++
	}
	outer := 0
	if i < len(src) && src[i] == '(' {
		outer = 1
	}

	// A block in a value, outside of any brackets, holds the elements of a
	// literal or the body of a function literal, unless it follows struct or
	// interface. The length of an array type [...]T is that of its elements.
	depth, inValue, inType, openLength := 0, false, false, false
	for i < len(src) {
		c := src[i]
		if isGoIdentByte(c) {
			end := goIdentEnd(src, i)
			word := string(src[i:end])
			i, inType = end, word == "struct" || word == "interface"
			continue
		}
		if depth == outer {
			switch c {
			case '\n', ';':
				if outer == 0 {
					return i
				}
				inValue, openLength = false, false
			case '=':
				inValue = true
			case '{':
				if inValue && !inType && !openLength {
					i = blankBlock(src, i)
					continue
				}
			}
		}
		openLength = openLength || bytes.HasPrefix(src[i:], []byte("..."))
		inType = inType && c != '}'
		depth += goBracketDepth(c)
		i = goTokenEnd(src, i)
		if depth < outer {
			return i
		}
	}
	return i
}

// blankBlock blanks what is between the brace at src[i] and the one that
// closes it. It returns the offset after the block, or after the brace if the
// file ends before the block does.
func blankBlock(src []byte, i int) int {
	end := goBlockEnd(src, i)
	for j := i + 1; j < end-1; j++ {
		if src[j] != '\n' {
			src[j] = ' '
		}
	}
	return max(end, i+1)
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

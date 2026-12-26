package compiler

import "bytes"

// blankDeclBodies removes from src the body of every function it declares, the
// elements of the composite literals that declared variables start with, and
// the comments, so that parsing and checking the file costs only its
// declarations: none of them changes the type of what it declares. It reuses
// src and returns the text left. It keeps the braces, the newlines, and the
// width of what a token follows on its line, so every remaining token keeps
// its line and column. Function literals and composite literals inside of other
// expressions stay.
//
// It keeps a body it cannot delimit: one whose signature breaks a line outside
// of parentheses, or one the file ends in the middle of.
func blankDeclBodies(src []byte) []byte {
	// The comments before the package clause can hold build constraints, which
	// give the language version of the file.
	b := declBlanker{src: src}
	i := 0
	for i < len(src) && !isGoIdentByte(src[i]) {
		i = goTokenEnd(src, i)
	}

	// Every declaration starts with a keyword at depth zero, so a statement
	// there that starts with func declares a function, and with var variables.
	depth, start := 0, true
	for i < len(src) {
		c := src[i]
		if isGoIdentByte(c) {
			end := goIdentEnd(src, i)
			if start && depth == 0 {
				switch string(src[i:end]) {
				case "func":
					end = b.blankFuncBody(end)
				case "var":
					end = b.blankVarLiterals(end)
				}
			}
			i, start = end, false
			continue
		}
		depth += goBracketDepth(c)
		start = start || c == '\n' || c == ';'
		i = b.skipToken(i)
	}
	return append(src[:b.written], src[b.read:]...)
}

// declBlanker removes text from src in place, from its start to its end.
type declBlanker struct {
	// src holds the text left before written, and the text not yet passed
	// from read on.
	src           []byte
	written, read int
}

// blank removes the text from start to end but for its newlines and the width
// of its last line, unless nothing follows it there. No text before start may
// be removed after.
func (b *declBlanker) blank(start, end int) {
	b.written += copy(b.src[b.written:], b.src[b.read:start])
	b.read = end
	for {
		n := bytes.IndexByte(b.src[start:end], '\n')
		if n < 0 {
			break
		}
		b.src[b.written] = '\n'
		b.written++
		start += n + 1
	}
	if end == len(b.src) || b.src[end] == '\n' {
		return
	}
	for ; start < end; start++ {
		b.src[b.written] = ' '
		b.written++
	}
}

// skipToken returns what goTokenEnd does, and blanks the token if it is a
// comment, other than one that gives the lines after it other positions.
func (b *declBlanker) skipToken(i int) int {
	end := goTokenEnd(b.src, i)
	if b.src[i] == '/' && end > i+1 && !bytes.HasPrefix(b.src[i+2:end], []byte("line ")) {
		b.blank(i, end)
	}
	return end
}

// blankFuncBody blanks the body of the function whose signature starts at
// src[i:]. It returns the offset after the body, or the offset at which it
// found none.
func (b *declBlanker) blankFuncBody(i int) int {
	src := b.src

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
			return b.blankBlock(i)
		}
		inType = inType && c != '}'
		depth += goBracketDepth(c)
		i = b.skipToken(i)
	}
	return i
}

// blankVarLiterals blanks the literals in the values of the variable
// declaration whose var keyword ends at src[i]. It returns the offset at which
// the declaration ends, or an earlier one if a value continues on a new line.
func (b *declBlanker) blankVarLiterals(i int) int {
	src := b.src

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
					i = b.blankBlock(i)
					continue
				}
			}
		}
		openLength = openLength || bytes.HasPrefix(src[i:], []byte("..."))
		inType = inType && c != '}'
		depth += goBracketDepth(c)
		i = b.skipToken(i)
		if depth < outer {
			return i
		}
	}
	return i
}

// blankBlock blanks what is between the brace at src[i] and the one that
// closes it. It returns the offset after the block, or after the brace if the
// file ends before the block does.
func (b *declBlanker) blankBlock(i int) int {
	end := goBlockEnd(b.src, i)
	if end < 0 {
		return i + 1
	}
	b.blank(i+1, end-1)
	return end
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

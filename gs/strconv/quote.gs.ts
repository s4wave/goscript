import * as $ from "@goscript/builtin/index.js";
import * as unicode from "@goscript/unicode/index.js";
import { ErrSyntax } from "./atoi.gs.js";

const lowerhex = "0123456789abcdef";

// hexEscape emits Go's \xNN, \uNNNN, or \UNNNNNNNN escape with width hex digits.
function hexEscape(prefix: string, value: number, width: number): string {
	let out = prefix;
	for (let shift = (width - 1) * 4; shift >= 0; shift -= 4) {
		out += lowerhex[(value >> shift) & 0xf];
	}
	return out;
}

// appendEscapedRune returns the Go-escaped form of one rune, matching
// strconv.appendEscapedRune: printable runes pass through, the standard control
// escapes (\a \b \f \n \r \t \v) are emitted by name, control and DEL bytes
// become \xNN, invalid runes fold to U+FFFD, and the rest become \u/\U. This
// replaces the prior JSON.stringify / fromCharCode shortcuts, which used the
// wrong escape set and truncated runes above U+FFFF.
function appendEscapedRune(
	r: number,
	quote: number,
	asciiOnly: boolean,
	graphicOnly: boolean,
): string {
	if (r === quote || r === 0x5c /* backslash */) {
		return "\\" + String.fromCharCode(r);
	}
	if (asciiOnly) {
		if (r < 0x80 && unicode.IsPrint(r)) {
			return String.fromCharCode(r);
		}
	} else if (unicode.IsPrint(r) || (graphicOnly && unicode.IsGraphic(r))) {
		return $.runeToString(r);
	}
	switch (r) {
		case 0x07:
			return "\\a";
		case 0x08:
			return "\\b";
		case 0x0c:
			return "\\f";
		case 0x0a:
			return "\\n";
		case 0x0d:
			return "\\r";
		case 0x09:
			return "\\t";
		case 0x0b:
			return "\\v";
	}
	if (r < 0x20 || r === 0x7f) {
		return hexEscape("\\x", r & 0xff, 2);
	}
	if (r < 0 || r > 0x10ffff || (r >= 0xd800 && r <= 0xdfff)) {
		r = 0xfffd; // !utf8.ValidRune: fold to RuneError before emitting \u.
	}
	if (r < 0x10000) {
		return hexEscape("\\u", r, 4);
	}
	return hexEscape("\\U", r, 8);
}

// quoteWith renders s as a Go quoted literal using quote as the delimiter.
function quoteWith(
	s: string,
	quote: number,
	asciiOnly: boolean,
	graphicOnly: boolean,
): string {
	// Each rune is escaped as needed, an ASCII byte being its own rune.
	const q = quote === 0x22 ? '"' : String.fromCharCode(quote);
	const len = s.length;
	let i = 0;
	while (i < len) {
		const c = s.charCodeAt(i);
		if (c < 0x20 || c >= 0x7f || c === quote || c === 0x5c) {
			break;
		}
		i++;
	}
	if (i === len) {
		return q + s + q;
	}
	let out = i > 0 ? q + s.slice(0, i) : q;
	while (i < len) {
		const c = s.charCodeAt(i);
		if (c >= 0x20 && c < 0x7f && c !== quote && c !== 0x5c) {
			const start = i;
			i++;
			while (i < len) {
				const ch = s.charCodeAt(i);
				if (ch < 0x20 || ch >= 0x7f || ch === quote || ch === 0x5c) {
					break;
				}
				i++;
			}
			out += s.slice(start, i);
			continue;
		}
		if (c < 0x80) {
			out += appendEscapedRune(c, quote, asciiOnly, graphicOnly);
			i++;
			continue;
		}

		// An invalid byte is escaped as \xNN, as in Go.
		const [r, width] = $.decodeRuneInString(s, i);
		if (width === 1 && r === 0xfffd) {
			out += hexEscape("\\x", c, 2);
			i++;
			continue;
		}

		// A valid rune is escaped as a whole.
		out += appendEscapedRune(r, quote, asciiOnly, graphicOnly);
		i += width;
	}
	return out + q;
}

// quoteRuneWith renders a single rune as a Go quoted character literal.
function quoteRuneWith(
	r: number,
	quote: number,
	asciiOnly: boolean,
	graphicOnly: boolean,
): string {
	// An invalid rune quotes as U+FFFD, which is printable.
	if (r < 0 || r > 0x10ffff || (r >= 0xd800 && r <= 0xdfff)) {
		r = 0xfffd;
	}
	return (
		String.fromCharCode(quote) +
		appendEscapedRune(r, quote, asciiOnly, graphicOnly) +
		String.fromCharCode(quote)
	);
}

// Quote returns a double-quoted Go string literal representing s.
// The returned string uses Go escape sequences (\t, \n, \xFF, \u0100) for control characters and non-printable characters.
export function Quote(s: string): string {
	return quoteWith(s, 0x22 /* " */, false, false);
}

// QuoteToASCII returns a double-quoted Go string literal representing s.
// The returned string uses Go escape sequences (\t, \n, \xFF, \u0100) for control characters and non-ASCII characters.
export function QuoteToASCII(s: string): string {
	return quoteWith(s, 0x22, true, false);
}

// QuoteToGraphic returns a double-quoted Go string literal representing s.
// The returned string leaves Unicode graphic characters unchanged.
export function QuoteToGraphic(s: string): string {
	return quoteWith(s, 0x22, false, true);
}

// QuoteRune returns a single-quoted Go character literal representing the rune.
export function QuoteRune(r: number): string {
	return quoteRuneWith(r, 0x27 /* ' */, false, false);
}

// QuoteRuneToASCII returns a single-quoted Go character literal representing the rune.
export function QuoteRuneToASCII(r: number): string {
	return quoteRuneWith(r, 0x27, true, false);
}

// QuoteRuneToGraphic returns a single-quoted Go character literal representing the rune.
export function QuoteRuneToGraphic(r: number): string {
	return quoteRuneWith(r, 0x27, false, true);
}

// CanBackquote reports whether the string s can be represented unchanged as a
// single-line backquoted string. Go decodes UTF-8 runes: a tab is allowed, but
// other control bytes below space, a backtick, DEL, an invalid byte
// (utf8.RuneError at width 1), and a BOM (U+FEFF, invisible) are rejected.
function canBackquoteBytes(bytes: Uint8Array): boolean {
	let i = 0;
	while (i < bytes.length) {
		const [r, wid] = $.decodeRune(bytes, i);
		i += wid;
		if (wid > 1) {
			if (r === 0xfeff) {
				return false; // BOMs are invisible and should not be quoted.
			}
			continue; // Other multibyte runes are valid and assumed printable.
		}
		if (r === 0xfffd) {
			return false; // utf8.RuneError from an invalid single byte.
		}
		if ((r < 0x20 && r !== 0x09) || r === 0x60 || r === 0x7f) {
			return false;
		}
	}
	return true;
}

export function CanBackquote(s: string): boolean {
	const len = s.length;
	let i = 0;
	while (i < len) {
		const c = s.charCodeAt(i);
		if (c < 0x80) {
			if ((c < 0x20 && c !== 0x09) || c === 0x60 || c === 0x7f) {
				return false;
			}
			i++;
			continue;
		}
		if (c > 0xff) {
			return canBackquoteBytes($.stringToBytes(s));
		}
		const [r, wid] = $.decodeRuneInString(s, i);
		i += wid;
		if (wid > 1) {
			if (r === 0xfeff) {
				return false;
			}
			continue;
		}
		if (r === 0xfffd) {
			return false;
		}
	}
	return true;
}

// unhex returns the value of the hex digit byte b and whether b is a hex digit.
function unhex(b: number): [number, boolean] {
	if (b >= 0x30 && b <= 0x39) {
		return [b - 0x30, true];
	}
	if (b >= 0x61 && b <= 0x66) {
		return [b - 0x61 + 10, true];
	}
	if (b >= 0x41 && b <= 0x46) {
		return [b - 0x41 + 10, true];
	}
	return [0, false];
}

// unquoteCharBytes decodes the first character or byte in the escaped byte
// sequence starting at pos, returning [value, multibyte, newPos, err]. It is the
// byte-oriented core shared by the exported UnquoteChar and Unquote so that
// \xNN raw bytes and multibyte source runes round-trip exactly as in Go.
function unquoteCharBytes(
	bytes: Uint8Array,
	pos: number,
	quote: number,
): [number, boolean, number, $.GoError] {
	if (pos >= bytes.length) {
		return [0, false, pos, ErrSyntax];
	}
	const c = bytes[pos];
	if (c === quote && (quote === 0x27 || quote === 0x22)) {
		return [0, false, pos, ErrSyntax];
	}
	if (c >= 0x80) {
		const [r, size] = $.decodeRune(bytes, pos);
		return [r, true, pos + size, null];
	}
	if (c !== 0x5c /* backslash */) {
		return [c, false, pos + 1, null];
	}
	if (pos + 1 >= bytes.length) {
		return [0, false, pos, ErrSyntax];
	}
	const e = bytes[pos + 1];
	let p = pos + 2;
	switch (e) {
		case 0x61: // \a
			return [0x07, false, p, null];
		case 0x62: // \b
			return [0x08, false, p, null];
		case 0x66: // \f
			return [0x0c, false, p, null];
		case 0x6e: // \n
			return [0x0a, false, p, null];
		case 0x72: // \r
			return [0x0d, false, p, null];
		case 0x74: // \t
			return [0x09, false, p, null];
		case 0x76: // \v
			return [0x0b, false, p, null];
		case 0x78: // \x
		case 0x75: // \u
		case 0x55: { // \U
			const n = e === 0x78 ? 2 : e === 0x75 ? 4 : 8;
			if (p + n > bytes.length) {
				return [0, false, pos, ErrSyntax];
			}
			let v = 0;
			for (let j = 0; j < n; j++) {
				const [x, ok] = unhex(bytes[p + j]);
				if (!ok) {
					return [0, false, pos, ErrSyntax];
				}
				v = (v << 4) | x;
			}
			p += n;
			if (e === 0x78) {
				return [v, false, p, null]; // single byte
			}
			if (v < 0 || v > 0x10ffff || (v >= 0xd800 && v <= 0xdfff)) {
				return [0, false, pos, ErrSyntax]; // !utf8.ValidRune
			}
			return [v, true, p, null];
		}
		case 0x30:
		case 0x31:
		case 0x32:
		case 0x33:
		case 0x34:
		case 0x35:
		case 0x36:
		case 0x37: { // octal \N
			let v = e - 0x30;
			if (p + 2 > bytes.length) {
				return [0, false, pos, ErrSyntax];
			}
			for (let j = 0; j < 2; j++) {
				const x = bytes[p + j] - 0x30;
				if (x < 0 || x > 7) {
					return [0, false, pos, ErrSyntax];
				}
				v = (v << 3) | x;
			}
			p += 2;
			if (v > 255) {
				return [0, false, pos, ErrSyntax];
			}
			return [v, false, p, null];
		}
		case 0x5c: // backslash
			return [0x5c, false, p, null];
		case 0x27: // '
		case 0x22: // "
			if (e !== quote) {
				return [0, false, pos, ErrSyntax];
			}
			return [e, false, p, null];
		default:
			return [0, false, pos, ErrSyntax];
	}
}

// UnquoteChar decodes the first character or byte in the escaped string or
// character literal represented by the string s. quote is the delimiting byte
// (' or "), or 0 to disallow neither.
export function UnquoteChar(s: string, quote: number): [number, boolean, string, $.GoError] {
	const bytes = $.stringToBytes(s);
	const [value, multibyte, newPos, err] = unquoteCharBytes(bytes, 0, quote);
	if (err !== null) {
		return [0, false, "", err];
	}
	return [value, multibyte, $.bytesToString(bytes.subarray(newPos)), null];
}

// unquoteBytes decodes the quoted literal at the start of bytes, as Go's
// unquote does. It returns the value, the bytes after the literal, and an
// error. When unescape is false the value keeps its quotes and escapes, which
// is what QuotedPrefix returns; when it is true the value is the bytes the
// literal denotes, which is what Unquote returns. A quoted string without
// escapes holds one rune, and a run of bytes that is not UTF-8 is replaced by
// U+FFFD, as Go's decoder does.
function unquoteBytes(
	bytes: Uint8Array,
	unescape: boolean,
): [Uint8Array, Uint8Array, $.GoError] {
	const n = bytes.length;
	const none = new Uint8Array(0);
	if (n < 2) {
		return [none, bytes, ErrSyntax];
	}
	const quote = bytes[0];

	// The literal ends at the first matching quote.
	let end = -1;
	for (let i = 1; i < n; i++) {
		if (bytes[i] === quote) {
			end = i + 1;
			break;
		}
	}
	if (end < 0) {
		return [none, bytes, ErrSyntax];
	}
	const rest = bytes.subarray(end);

	// A backquoted literal is copied as it is, without its carriage returns.
	if (quote === 0x60) {
		if (!unescape) {
			return [bytes.subarray(0, end), rest, null];
		}
		const inner = bytes.subarray(1, end - 1);
		if (!inner.includes(0x0d)) {
			return [inner, rest, null];
		}
		const out: number[] = [];
		for (let i = 0; i < inner.length; i++) {
			if (inner[i] !== 0x0d) {
				out.push(inner[i]);
			}
		}
		return [Uint8Array.from(out), rest, null];
	}
	if (quote !== 0x22 && quote !== 0x27) {
		return [none, bytes, ErrSyntax];
	}

	// A literal without escapes or a newline needs no decoding when its text is
	// valid UTF-8, or when it holds a single rune between single quotes.
	const head = bytes.subarray(0, end);
	let escapes = false;
	let newline = false;
	for (let i = 0; i < end; i++) {
		if (head[i] === 0x5c) {
			escapes = true;
		} else if (head[i] === 0x0a) {
			newline = true;
		}
	}
	if (!escapes && !newline) {
		const inner = bytes.subarray(1, end - 1);
		let valid: boolean;
		if (quote === 0x22) {
			valid = validUTF8(inner);
		} else {
			const [r, size] = $.decodeRune(inner, 0);
			valid = size === inner.length && (r !== 0xfffd || size !== 1);
		}
		if (valid) {
			return [unescape ? inner : head, rest, null];
		}
	}

	// Escapes are decoded one character at a time, stopping at the closing
	// quote. A newline inside the literal, and a single-quoted literal that
	// holds more than one character, are both syntax errors.
	let pos = 1;
	const buf: number[] | null = unescape ? [] : null;
	while (pos < n && bytes[pos] !== quote) {
		if (bytes[pos] === 0x0a) {
			return [none, bytes, ErrSyntax];
		}
		const [c, multibyte, newPos, err] = unquoteCharBytes(bytes, pos, quote);
		if (err !== null) {
			return [none, bytes, ErrSyntax];
		}
		pos = newPos;
		if (buf !== null) {
			if (c < 0x80 || !multibyte) {
				buf.push(c & 0xff);
			} else {
				const encoded = $.runeToString(c);
				for (let k = 0; k < encoded.length; k++) {
					buf.push(encoded.charCodeAt(k));
				}
			}
		}
		if (quote === 0x27) {
			break;
		}
	}
	if (!(pos < n && bytes[pos] === quote)) {
		return [none, bytes, ErrSyntax];
	}
	pos++;
	if (buf === null) {
		return [bytes.subarray(0, pos), bytes.subarray(pos), null];
	}
	return [Uint8Array.from(buf), bytes.subarray(pos), null];
}

// validUTF8 reports whether bytes holds no invalid UTF-8 sequence.
function validUTF8(bytes: Uint8Array): boolean {
	for (let i = 0; i < bytes.length; ) {
		const [r, size] = $.decodeRune(bytes, i);
		if (size === 0 || (r === 0xfffd && size === 1)) {
			return false;
		}
		i += size;
	}
	return true;
}

// Unquote interprets s as a single-quoted, double-quoted, or backquoted Go
// string literal, returning the string value that s quotes.
export function Unquote(s: string): [string, $.GoError] {
	// Fast path for a plain ASCII double-quoted literal.
	const slen = s.length;
	if (slen >= 2 && s.charCodeAt(0) === 0x22 && s.charCodeAt(slen - 1) === 0x22) {
		let simple = true;
		for (let i = 1; i < slen - 1; i++) {
			const c = s.charCodeAt(i);
			if (c >= 0x80 || c === 0x5c || c === 0x22 || c === 0x0a) {
				simple = false;
				break;
			}
		}
		if (simple) {
			return [s.slice(1, slen - 1), null];
		}
	}

	const [out, rem, err] = unquoteBytes($.stringToBytes(s), true);
	if (rem.length > 0) {
		return ["", ErrSyntax];
	}
	return [$.bytesToString(out), err];
}

// QuotedPrefix returns the quoted string (as understood by Unquote) at the prefix of s.
export function QuotedPrefix(s: string): [string, $.GoError] {
	const [out, _rem, err] = unquoteBytes($.stringToBytes(s), false);
	if (err !== null) {
		return ["", err];
	}
	return [$.bytesToString(out), null];
}

// AppendQuote appends a double-quoted Go string literal representing s to dst and returns the extended buffer.
export function AppendQuote(dst: $.Bytes, s: string): $.Bytes {
	const quoted = Quote(s);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// AppendQuoteToASCII appends a double-quoted Go string literal representing s to dst and returns the extended buffer.
export function AppendQuoteToASCII(dst: $.Bytes, s: string): $.Bytes {
	const quoted = QuoteToASCII(s);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// AppendQuoteToGraphic appends a double-quoted Go string literal representing s to dst and returns the extended buffer.
export function AppendQuoteToGraphic(dst: $.Bytes, s: string): $.Bytes {
	const quoted = QuoteToGraphic(s);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// AppendQuoteRune appends a single-quoted Go character literal representing the rune to dst and returns the extended buffer.
export function AppendQuoteRune(dst: $.Bytes, r: number): $.Bytes {
	const quoted = QuoteRune(r);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// AppendQuoteRuneToASCII appends a single-quoted Go character literal representing the rune to dst and returns the extended buffer.
export function AppendQuoteRuneToASCII(dst: $.Bytes, r: number): $.Bytes {
	const quoted = QuoteRuneToASCII(r);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// AppendQuoteRuneToGraphic appends a single-quoted Go character literal representing the rune to dst and returns the extended buffer.
export function AppendQuoteRuneToGraphic(dst: $.Bytes, r: number): $.Bytes {
	const quoted = QuoteRuneToGraphic(r);
	return $.appendSlice(dst as $.Slice<number>, $.stringToBytes(quoted), $.byteSliceHint);
}

// IsPrint reports whether the rune is defined as printable by Go.
export function IsPrint(r: number): boolean {
	return unicode.IsPrint(r);
}

// IsGraphic reports whether the rune is defined as a Graphic by Unicode.
export function IsGraphic(r: number): boolean {
	return unicode.IsGraphic(r);
}
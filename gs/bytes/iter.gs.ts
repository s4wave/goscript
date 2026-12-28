import * as $ from "@goscript/builtin/index.js";
import { Index, IndexByte } from "./bytes.gs.js";

import * as iter from "@goscript/iter/index.js"

import * as unicode from "@goscript/unicode/index.js"

import * as utf8 from "@goscript/unicode/utf8/index.js"

// yieldEach yields each part that next returns until it returns undefined or
// the loop body stops. Only a body that suspends makes it return a promise.
function yieldEach(
	_yield: ((p0: $.Bytes) => iter.YieldResult) | null,
	next: () => $.Bytes | undefined,
): void | globalThis.Promise<void> {
	for (let part = next(); part !== undefined; part = next()) {
		const more = _yield!(part)
		if (more instanceof Promise) {
			return more.then((ok) => (ok ? yieldEach(_yield, next) : undefined))
		}
		if (!more) {
			return
		}
	}
}

// Lines returns an iterator over the newline-terminated lines in the byte slice s.
// The lines yielded by the iterator include their terminating newlines.
// If s is empty, the iterator yields no lines at all.
// If s does not end in a newline, the final yielded line will not end in a newline.
// It returns a single-use iterator.
export function Lines(s: $.Bytes): iter.Seq<$.Bytes> {
	return (_yield) => yieldEach(_yield, () => {
		if ($.len(s) === 0) {
			return undefined
		}
		const i = IndexByte(s, 10)
		const line = i >= 0 ? $.goSlice(s, undefined, i + 1) : s
		s = i >= 0 ? $.goSlice(s, i + 1, undefined) : null
		return $.goSlice(line, undefined, $.len(line), $.len(line))
	})
}

// explodeSeq returns an iterator over the runes in s.
export function explodeSeq(s: $.Bytes): iter.Seq<$.Bytes> {
	return (_yield) => {
		let size = 0
		return yieldEach(_yield, () => {
			s = $.goSlice(s, size, undefined)
			if ($.len(s) === 0) {
				return undefined
			}
			size = utf8.DecodeRune(s)[1]
			return $.goSlice(s, undefined, size, size)
		})
	}
}

// splitSeq is SplitSeq or SplitAfterSeq, configured by how many
// bytes of sep to include in the results (none or all).
export function splitSeq(s: $.Bytes, sep: $.Bytes, sepSave: number): iter.Seq<$.Bytes> {
	if ($.len(sep) == 0) {
		return explodeSeq(s)
	}
	return (_yield) => {
		// The part yielded last is passed once the next one is asked for.
		let passed = 0
		let done = false
		return yieldEach(_yield, () => {
			if (done) {
				return undefined
			}
			s = $.goSlice(s, passed, undefined)
			const i = Index(s, sep)
			if (i < 0) {
				done = true
				return $.goSlice(s, undefined, $.len(s), $.len(s))
			}
			passed = i + $.len(sep)
			return $.goSlice(s, undefined, i + sepSave, i + sepSave)
		})
	}
}

// SplitSeq returns an iterator over all subslices of s separated by sep.
// The iterator yields the same subslices that would be returned by [Split](s, sep),
// but without constructing a new slice containing the subslices.
// It returns a single-use iterator.
export function SplitSeq(s: $.Bytes, sep: $.Bytes): iter.Seq<$.Bytes> {
	return splitSeq(s, sep, 0)
}

// SplitAfterSeq returns an iterator over subslices of s split after each instance of sep.
// The iterator yields the same subslices that would be returned by [SplitAfter](s, sep),
// but without constructing a new slice containing the subslices.
// It returns a single-use iterator.
export function SplitAfterSeq(s: $.Bytes, sep: $.Bytes): iter.Seq<$.Bytes> {
	return splitSeq(s, sep, $.len(sep))
}

// FieldsSeq returns an iterator over subslices of s split around runs of
// whitespace characters, as defined by [unicode.IsSpace].
// The iterator yields the same subslices that would be returned by [Fields](s),
// but without constructing a new slice containing the subslices.
export function FieldsSeq(s: $.Bytes): iter.Seq<$.Bytes> {
	return FieldsFuncSeq(s, unicode.IsSpace)
}

// FieldsFuncSeq returns an iterator over subslices of s split around runs of
// Unicode code points satisfying f(c).
// The iterator yields the same subslices that would be returned by [FieldsFunc](s),
// but without constructing a new slice containing the subslices.
export function FieldsFuncSeq(s: $.Bytes, f: ((p0: number) => boolean) | null): iter.Seq<$.Bytes> {
	return (_yield) => {
		let at = 0
		return yieldEach(_yield, () => {
			// The next field starts at the first rune that is not a separator.
			const length = $.len(s)
			let start = -1
			let i = at
			while (i < length) {
				let size = 1
				let r = $.arrayIndex(s!, i) as number
				if (r >= utf8.RuneSelf) {
					;[r, size] = utf8.DecodeRune(s, i)
				}
				if (!f!(r)) {
					if (start < 0) {
						start = i
					}
				} else if (start >= 0) {
					at = i + size
					return $.goSlice(s, start, i, i)
				}
				i += size
			}
			at = length
			return start < 0 ? undefined : $.goSlice(s, start, length, length)
		})
	}
}

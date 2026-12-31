// Generated file based on mediatype.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"
import * as strings from "@goscript/strings/index.js"
import * as unicode from "@goscript/unicode/index.js"
import "@goscript/unicode/index.js"

$.registerTypePackagePath("internal/mediatype", ["mediatype.Param"])

export class Param {
	public declare Name: string

	public declare AllowExt: boolean

	// The remaining fields are set by ParseParams:
	public declare IsSet: boolean

	public declare Value: string

	public declare extValue: string

	public declare extIsSet: boolean

	constructor(__goscriptValue?: boolean, Name$?: string, AllowExt$?: boolean, IsSet$?: boolean, Value$?: string, extValue$?: string, extIsSet$?: boolean) {
		this.Name = Name$ ?? ""
		this.AllowExt = AllowExt$ ?? false
		this.IsSet = IsSet$ ?? false
		this.Value = Value$ ?? ""
		this.extValue = extValue$ ?? ""
		this.extIsSet = extIsSet$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Param {
		return new Param(true, this.Name, this.AllowExt, this.IsSet, this.Value, this.extValue, this.extIsSet)
	}

	public __goscriptAssign(source: Param): this {
		this.Name = source.Name
		this.AllowExt = source.AllowExt
		this.IsSet = source.IsSet
		this.Value = source.Value
		this.extValue = source.extValue
		this.extIsSet = source.extIsSet
		return this
	}

	static __typeInfo = $.registerStructType(
		"mediatype.Param",
		() => new Param(),
		[],
		Param,
		() => [{ name: "Name", key: "Name", type: /* @__PURE__ */ $.basicType("string") }, { name: "AllowExt", key: "AllowExt", type: /* @__PURE__ */ $.basicType("bool") }, { name: "IsSet", key: "IsSet", type: /* @__PURE__ */ $.basicType("bool") }, { name: "Value", key: "Value", type: /* @__PURE__ */ $.basicType("string") }, { name: "extValue", key: "extValue", type: /* @__PURE__ */ $.basicType("string") }, { name: "extIsSet", key: "extIsSet", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export let ErrInvalidMediaParameter: $.GoError = errors.New("mime: invalid media parameter")

export function __goscript_set_ErrInvalidMediaParameter(__goscriptValue: $.GoError): void {
	ErrInvalidMediaParameter = __goscriptValue
}

export let ErrNoMediaType: $.GoError = errors.New("mime: no media type")

export function __goscript_set_ErrNoMediaType(__goscriptValue: $.GoError): void {
	ErrNoMediaType = __goscriptValue
}

export let ErrNoSlashAfterFirstToken: $.GoError = errors.New("mime: expected slash after first token")

export function __goscript_set_ErrNoSlashAfterFirstToken(__goscriptValue: $.GoError): void {
	ErrNoSlashAfterFirstToken = __goscriptValue
}

export let ErrNoTokenAfterSlash: $.GoError = errors.New("mime: expected token after slash")

export function __goscript_set_ErrNoTokenAfterSlash(__goscriptValue: $.GoError): void {
	ErrNoTokenAfterSlash = __goscriptValue
}

export let ErrUnexpectedContentAfterMediaSubtype: $.GoError = errors.New("mime: unexpected content after media subtype")

export function __goscript_set_ErrUnexpectedContentAfterMediaSubtype(__goscriptValue: $.GoError): void {
	ErrUnexpectedContentAfterMediaSubtype = __goscriptValue
}

export function Parse(v: string): [string, string, $.GoError] {
	let mediatype = ""
	let params = ""
	let err: $.GoError = null! as $.GoError
	let [base, , ok] = strings.Cut(v, ";")
	mediatype = strings.TrimSpace(strings.ToLower(base))
	{
		let __goscriptShadow0 = checkMediaTypeDisposition(mediatype)
		if (__goscriptShadow0 != null) {
			return ["", "", __goscriptShadow0]
		}
	}
	if (ok) {
		params = $.sliceStringOrBytes(v, $.stringLen(base), undefined)
	}
	return [mediatype, params, null]
}

export function ParseParams(v: string, params: $.Slice<Param>): $.GoError {
	for (let __goscriptSliceWindow0 = $.sliceRange(params); !$.stringEqual(v, ""); ) {
		let [name, val, rest, err] = NextParam(v)
		if (err != null) {
			return err
		}
		if ($.stringEqual(name, "")) {
			break
		}
		v = rest
		let __goscriptTuple0: any = strings.CutSuffix(name, "*")
		name = __goscriptTuple0[0]
		let isExt: boolean = __goscriptTuple0[1]
		for (let __goscriptRangeTarget0 = params, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
			let p = $.indexRef(params!, i)
			let p$: Param = p == null ? $.pointerTarget<Param>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Param>(p)
			if (!$.stringEqual((p$ as Param).Name, name)) {
				continue
			}
			if (isExt) {
				if (!(p$ as Param).AllowExt) {
					break
				}
				if ((p$ as Param).extIsSet && (!$.stringEqual((p$ as Param).extValue, val))) {
					return ErrInvalidMediaParameter
				}
				;(p$ as Param).extValue = val;
				;(p$ as Param).extIsSet = true
				break
			}
			if ((p$ as Param).IsSet && (!$.stringEqual((p$ as Param).Value, val))) {
				return ErrInvalidMediaParameter
			}
			;(p$ as Param).Value = val;
			;(p$ as Param).IsSet = true
			break
		}
	}
	for (let __goscriptRangeTarget1 = params, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let p = $.indexRef(params!, i)
		let p$: Param = p == null ? $.pointerTarget<Param>(p) : (p as any).__isVarRef === true ? (p as any).value : (p as any).__goValue === undefined ? (p as any) : $.pointerTarget<Param>(p)
		if ((p$ as Param).extIsSet) {
			{
				let [dec, ok] = DecodeExtValue((p$ as Param).extValue)
				if (ok) {
					;(p$ as Param).Value = dec;
					;(p$ as Param).IsSet = true
				}
			}
		}
	}
	return null
}

export function NextParam(params: string): [string, string, string, $.GoError] {
	let key = ""
	let value = ""
	let rest = ""
	let err: $.GoError = null! as $.GoError
	let v = strings.TrimLeftFunc(params, unicode.IsSpace)
	if ($.stringLen(v) == 0) {
		return ["", "", "", null]
	}
	let __goscriptTuple1: any = consumeMediaParam(v)
	key = __goscriptTuple1[0]
	value = __goscriptTuple1[1]
	rest = __goscriptTuple1[2]
	if ($.stringEqual(key, "")) {
		if ($.stringEqual(strings.TrimSpace(rest), ";")) {
			// Ignore trailing semicolons.
			// Not an error.
			return ["", "", "", null]
		}
		return ["", "", "", ErrInvalidMediaParameter]
	}
	return [key, value, rest, null]
}

export function DecodeExtValue(v: string): [string, boolean] {
	let __goscriptTuple2: any = strings.Cut(v, "'")
	let charset: string = __goscriptTuple2[0]
	v = __goscriptTuple2[1]
	let ok: boolean = __goscriptTuple2[2]
	if (!ok) {
		return ["", false]
	}
	let __goscriptTuple3: any = strings.Cut(v, "'")
	let extOtherVals: string = __goscriptTuple3[1]
	ok = __goscriptTuple3[2]
	if (!ok) {
		return ["", false]
	}
	charset = strings.ToLower(charset)
	switch (charset) {
		case "us-ascii":
		case "utf-8":
		{
			break
		}
		default:
		{
			return ["", false]
			break
		}
	}
	return PercentHexUnescape(extOtherVals)
}

export function PercentHexUnescape(s: string): [string, boolean] {
	// Count %, check that they're well-formed.
	let percents = 0
	for (let i = 0; i < $.stringLen(s); ) {
		if ($.indexString(s, i) != 37) {
			i++
			continue
		}
		percents++
		if ((((i + 2) >= $.stringLen(s)) || !ishex($.indexString(s, i + 1))) || !ishex($.indexString(s, i + 2))) {
			return ["", false]
		}
		i += 3
	}
	if (percents == 0) {
		return [s, true]
	}

	let t = $.makeSlice<number>($.stringLen(s) - (2 * percents), undefined, "byte")
	let j = 0
	for (let __goscriptSliceWindow1 = $.sliceRange(t), i = 0; i < $.stringLen(s); ) {
		switch ($.indexString(s, i)) {
			case 37:
			{
				;(__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, j)] = $.uint((((unhex($.indexString(s, i + 1)) << 4) & 0xff)) | unhex($.indexString(s, i + 2)), 8)
				j++
				i += 3
				break
			}
			default:
			{
				;(__goscriptSliceWindow1.backing as any[])[$.windowSlot(__goscriptSliceWindow1, j)] = $.indexString(s, i)
				j++
				i++
				break
			}
		}
	}
	return [$.bytesToString(t), true]
}

export function ishex(c: number): boolean {
	switch ((true as boolean)) {
		case (48 <= c) && (c <= 57):
		{
			return true
			break
		}
		case (97 <= c) && (c <= 102):
		{
			return true
			break
		}
		case (65 <= c) && (c <= 70):
		{
			return true
			break
		}
	}
	return false
}

export function unhex(c: number): number {
	switch ((true as boolean)) {
		case (48 <= c) && (c <= 57):
		{
			return $.uint(((c - 48) & 0xff), 8)
			break
		}
		case (97 <= c) && (c <= 102):
		{
			return $.uint((((((c - 97) & 0xff)) + 10) & 0xff), 8)
			break
		}
		case (65 <= c) && (c <= 70):
		{
			return $.uint((((((c - 65) & 0xff)) + 10) & 0xff), 8)
			break
		}
	}
	return 0
}

export function checkMediaTypeDisposition(s: string): $.GoError {
	let [typ, rest] = consumeToken(s)
	if ($.stringEqual(typ, "")) {
		return ErrNoMediaType
	}
	if ($.stringEqual(rest, "")) {
		return null
	}
	let ok = false
	{
		let __goscriptTuple4: any = strings.CutPrefix(rest, "/")
		rest = __goscriptTuple4[0]
		ok = __goscriptTuple4[1]
		if (!ok) {
			return ErrNoSlashAfterFirstToken
		}
	}
	let __goscriptTuple5: any = consumeToken(rest)
	let subtype: string = __goscriptTuple5[0]
	rest = __goscriptTuple5[1]
	if ($.stringEqual(subtype, "")) {
		return ErrNoTokenAfterSlash
	}
	if (!$.stringEqual(rest, "")) {
		return ErrUnexpectedContentAfterMediaSubtype
	}
	return null
}

export function consumeToken(v: string): [string, string] {
	let token = ""
	let rest = ""
	for (let __goscriptRangeCount0 = $.stringLen(v), i = 0; i < __goscriptRangeCount0; i++) {
		if (!isTokenChar($.indexString(v, i))) {
			return [$.sliceStringOrBytes(v, undefined, i), $.sliceStringOrBytes(v, i, undefined)]
		}
	}
	return [v, ""]
}

export function consumeValue(v: string): [string, string] {
	let value = ""
	let rest = ""
	if ($.stringEqual(v, "")) {
		return [value, rest]
	}
	if ($.indexString(v, 0) != 34) {
		return consumeToken(v)
	}

	// parse a quoted-string
	let buffer = $.varRef($.markAsStructValue(new strings.Builder()))
	let hasEscape = false
	for (let i = 1; i < $.stringLen(v); i++) {
		let r = $.indexString(v, i)
		if (r == 34) {
			if (!hasEscape) {
				return [$.sliceStringOrBytes(v, 1, i), $.sliceStringOrBytes(v, i + 1, undefined)]
			}
			return [buffer.value.String(), $.sliceStringOrBytes(v, i + 1, undefined)]
		}
		// When MSIE sends a full file path (in "intranet mode"), it does not
		// escape backslashes: "C:\dev\go\foo.txt", not "C:\\dev\\go\\foo.txt".
		//
		// No known MIME generators emit unnecessary backslash escapes
		// for simple token characters like numbers and letters.
		//
		// If we see an unnecessary backslash escape, assume it is from MSIE
		// and intended as a literal backslash. This makes Go servers deal better
		// with MSIE without affecting the way they handle conforming MIME
		// generators.
		if (((r == 92) && ((i + 1) < $.stringLen(v))) && isTSpecial($.indexString(v, i + 1))) {
			if (!hasEscape) {
				buffer.value.WriteString($.sliceStringOrBytes(v, 1, i))
				hasEscape = true
			}
			buffer.value.WriteByte($.indexString(v, i + 1))
			i++
			continue
		}
		if ((r == 13) || (r == 10)) {
			return ["", v]
		}
		if (hasEscape) {
			buffer.value.WriteByte(r)
		}
	}
	// Did not find end quote.
	return ["", v]
}

export function consumeMediaParam(v: string): [string, string, string] {
	let param = ""
	let value = ""
	let rest = ""
	rest = strings.TrimLeftFunc(v, unicode.IsSpace)
	let ok = false
	{
		let __goscriptTuple6: any = strings.CutPrefix(rest, ";")
		rest = __goscriptTuple6[0]
		ok = __goscriptTuple6[1]
		if (!ok) {
			return ["", "", v]
		}
	}

	rest = strings.TrimLeftFunc(rest, unicode.IsSpace)
	let __goscriptTuple7: any = consumeToken(rest)
	param = __goscriptTuple7[0]
	rest = __goscriptTuple7[1]
	param = strings.ToLower(param)
	if ($.stringEqual(param, "")) {
		return ["", "", v]
	}

	rest = strings.TrimLeftFunc(rest, unicode.IsSpace)
	{
		let __goscriptTuple8: any = strings.CutPrefix(rest, "=")
		rest = __goscriptTuple8[0]
		ok = __goscriptTuple8[1]
		if (!ok) {
			return ["", "", v]
		}
	}
	rest = strings.TrimLeftFunc(rest, unicode.IsSpace)
	let __goscriptTuple9: any = consumeValue(rest)
	value = __goscriptTuple9[0]
	let rest2: string = __goscriptTuple9[1]
	if (($.stringEqual(value, "")) && ($.stringEqual(rest2, rest))) {
		return ["", "", v]
	}
	rest = rest2
	return [param, value, rest]
}

export function isTSpecial(c: number): boolean {
	// tspecials :=  "(" / ")" / "<" / ">" / "@" /
	//               "," / ";" / ":" / "\" / <">
	//               "/" / "[" / "]" / "?" / "="
	const mask: number = 17331160586600743265244282880
	return ($.uint64Or(($.uint64And(($.uint64Bit(c)), 18158675342946992128n)), ($.uint64And(($.uint64Bit((((c - 64) & 0xff)))), 939524097n)))) != 0n
}

export function isTokenChar(c: number): boolean {
	// token := 1*<any (US-ASCII) CHAR except SPACE, CTLs,
	//             or tspecials>
	const mask: number = 170141183443138071145086560442049888256
	return ($.uint64Or(($.uint64And(($.uint64Bit(c)), 288068722172624896n)), ($.uint64And(($.uint64Bit((((c - 64) & 0xff)))), 9223372035915251710n)))) != 0n
}

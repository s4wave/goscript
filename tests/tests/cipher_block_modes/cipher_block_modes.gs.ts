// Generated file based on cipher_block_modes.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as aes from "@goscript/crypto/aes/index.js"
import * as cipher from "@goscript/crypto/cipher/index.js"
import * as des from "@goscript/crypto/des/index.js"
import * as fmt from "@goscript/fmt/index.js"

export class wrapped {
	public declare Block: cipher.Block | null

	constructor(__goscriptValue?: boolean, Block$?: cipher.Block | null) {
		this.Block = Block$ ?? (null! as cipher.Block | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrapped {
		return new wrapped(true, this.Block)
	}

	public __goscriptAssign(source: wrapped): this {
		this.Block = $.assignFieldValue(this.Block, source.Block)
		return this
	}

	public Encrypt(dst: $.Slice<number>, src: $.Slice<number>): void {
		const w = this;
		$.pointerValue<Exclude<cipher.Block, null>>(w.Block).Encrypt(dst, src)
	}

	public BlockSize(): any {
		return $.pointerValue<Exclude<cipher.Block | null, null>>(this.Block).BlockSize()
	}

	public Decrypt(dst: any, src: any): any {
		return $.pointerValue<Exclude<cipher.Block | null, null>>(this.Block).Decrypt(dst, src)
	}

	static __typeInfo = $.registerStructType(
		"main.wrapped",
		() => new wrapped(),
		() => [{ name: "Encrypt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }, { name: "BlockSize", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }] }, { name: "Decrypt", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [] }],
		wrapped,
		() => [{ name: "Block", key: "Block", type: __goscriptStatic0(), anonymous: true }]
	)
}

export function must(b: cipher.Block | null, err: $.GoError): cipher.Block | null {
	if (err != null) {
		$.panic((err as any))
	}
	return b
}

export async function _try(name: string, f: (() => void) | null): globalThis.Promise<void> {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			fmt.Println(name, $.recover())
		})() })
		void (__goscriptAwait = f!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
}

export function testModes(): void {
	let key = new Uint8Array([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 97, 98, 99, 100, 101, 102])
	let text = new Uint8Array([101, 120, 97, 99, 116, 108, 121, 32, 52, 56, 32, 98, 121, 116, 101, 115, 32, 111, 102, 32, 116, 101, 120, 116, 44, 32, 102, 111, 114, 32, 116, 104, 114, 101, 101, 32, 65, 69, 83, 32, 98, 108, 111, 99, 107, 115, 46, 46])
	for (const [name, b] of $.makeMap<string, cipher.Block | null>([["aes", must(...(aes.NewCipher(key) as [cipher.Block | null, $.GoError]))]])?.entries() ?? []) {
		for (let __goscriptRangeTarget1 = $.arrayToSlice<cipher.Block | null>([b, $.structInterfaceValue<cipher.Block | null>(new wrapped(true, b), "main.wrapped", "main.wrapped"), must(...(des.NewTripleDESCipher($.appendSlice(key, $.goSlice(key, undefined, 8), $.byteSliceHint)) as [cipher.Block | null, $.GoError]))]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
			let __goscriptRangeShadow0 = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as cipher.Block | null)
			let iv = $.goSlice(new Uint8Array([102, 101, 100, 99, 98, 97, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48]), undefined, ((__goscriptRangeShadow0 !== null && (__goscriptRangeShadow0 as any).__isVarRef !== true && ((__goscriptRangeShadow0 as any).__goValue === undefined || (__goscriptRangeShadow0 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptRangeShadow0 as Exclude<cipher.Block, null>) : $.pointerValue<Exclude<cipher.Block, null>>(__goscriptRangeShadow0)).BlockSize() as number))
			let out = $.makeSlice<number>($.sliceLen(text), undefined, "byte")
			$.pointerValue<Exclude<cipher.BlockMode, null>>(cipher.NewCBCEncrypter($.pointerValueOrNil(__goscriptRangeShadow0)!, iv)).CryptBlocks(out, text)
			fmt.Printf("%s cbc %x\n", name, $.interfaceValue(out, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
			$.pointerValue<Exclude<cipher.BlockMode, null>>(cipher.NewCBCDecrypter($.pointerValueOrNil(__goscriptRangeShadow0)!, iv)).CryptBlocks(out, out)
			fmt.Println(bytes.Equal(out, text))
			for (let __goscriptRangeTarget0 = $.arrayToSlice<cipher.Stream | null>([cipher.NewCTR($.pointerValueOrNil(__goscriptRangeShadow0)!, iv), cipher.NewOFB($.pointerValueOrNil(__goscriptRangeShadow0)!, iv), cipher.NewCFBEncrypter($.pointerValueOrNil(__goscriptRangeShadow0)!, iv)]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow1.length; i++) {
				let s = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as cipher.Stream | null)
				void (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<cipher.Stream, null>) : $.pointerValue<Exclude<cipher.Stream, null>>(s)).XORKeyStream($.goSlice(out, undefined, 5), $.goSlice(text, undefined, 5))
				void (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<cipher.Stream, null>) : $.pointerValue<Exclude<cipher.Stream, null>>(s)).XORKeyStream($.goSlice(out, 5, 39), $.goSlice(text, 5, 39))
				void (s !== null && (s as any).__isVarRef !== true && ((s as any).__goValue === undefined || (s as any).__goType?.charCodeAt(0) !== 42) ? (s as Exclude<cipher.Stream, null>) : $.pointerValue<Exclude<cipher.Stream, null>>(s)).XORKeyStream($.goSlice(out, 39, undefined), $.goSlice(text, 39, undefined))
				fmt.Printf("%d %x\n", $.basicInterfaceValue(i, "int"), $.interfaceValue(out, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
			}
			$.pointerValue<Exclude<cipher.Stream, null>>(cipher.NewCFBDecrypter($.pointerValueOrNil(__goscriptRangeShadow0)!, iv)).XORKeyStream(out, out)
			fmt.Println(bytes.Equal(out, text))
		}
	}
}

export async function testGCM(): globalThis.Promise<void> {
	let b = must(...(aes.NewCipher(new Uint8Array([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 97, 98, 99, 100, 101, 102, 48, 49, 50, 51, 52, 53, 54, 55])) as [cipher.Block | null, $.GoError]))
	let text = new Uint8Array([115, 111, 109, 101, 32, 116, 101, 120, 116, 32, 116, 111, 32, 115, 101, 97, 108])
	let data = new Uint8Array([109, 111, 114, 101, 32, 100, 97, 116, 97])
	let show = $.functionValue(async (a: cipher.AEAD | null, err: $.GoError) => {
		if (err != null) {
			fmt.Println((err as any))
			return
		}
		let nonce = $.makeSlice<number>((__goscriptAwait = (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).NonceSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), undefined, "byte")
		for (let __goscriptRangeTarget2 = nonce, __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), i = 0; i < __goscriptRangeWindow2.length; i++) {
			$.sliceElems(nonce!)[$.sliceSlot(nonce!, i)] = $.uint(i, 8)
		}
		let sealed = await (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Seal(new Uint8Array([104, 101, 97, 100]), nonce, text, data)
		fmt.Printf("%d %d %x\n", $.basicInterfaceValue((__goscriptAwait = (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).NonceSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Overhead(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.interfaceValue(sealed, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
		let __goscriptTuple0: any = await (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Open(null, nonce, $.goSlice(sealed, 4, undefined), data)
		let out: $.Slice<number> = __goscriptTuple0[0]
		err = __goscriptTuple0[1]
		fmt.Printf("%q %v\n", $.interfaceValue(out, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
		$.sliceElems(sealed!)[$.sliceSlot(sealed!, 6)] ^= 1
		let __goscriptTuple1: any = await (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Open(null, nonce, $.goSlice(sealed, 4, undefined), data)
		out = __goscriptTuple1[0]
		err = __goscriptTuple1[1]
		fmt.Println($.interfaceValue(out, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
		let __goscriptTuple2: any = await (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Open(null, nonce, $.goSlice(sealed, 4, 8), data)
		err = __goscriptTuple2[1]
		fmt.Println((err as any))
		await _try("nonce", $.functionValue(async () => {
			await (a !== null && (a as any).__isVarRef !== true && ((a as any).__goValue === undefined || (a as any).__goType?.charCodeAt(0) !== 42) ? (a as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(a)).Seal(null, $.goSlice(nonce, 1, undefined), text, null)
		}, __goscriptStatic1()))
	}, __goscriptStatic2())
	await show(...(cipher.NewGCM($.pointerValueOrNil(b)!) as [cipher.AEAD | null, $.GoError]))
	await show(...(cipher.NewGCM($.structInterfaceValue<cipher.Block | null>(new wrapped(true, b), "main.wrapped", "main.wrapped")!) as [cipher.AEAD | null, $.GoError]))
	await show(...(cipher.NewGCMWithNonceSize($.pointerValueOrNil(b)!, 16) as [cipher.AEAD | null, $.GoError]))
	await show(...(cipher.NewGCMWithTagSize($.pointerValueOrNil(b)!, 13) as [cipher.AEAD | null, $.GoError]))
	await show(...(cipher.NewGCMWithTagSize($.pointerValueOrNil(b)!, 3) as [cipher.AEAD | null, $.GoError]))
	await show(...(cipher.NewGCM($.pointerValueOrNil(must(...(des.NewCipher(new Uint8Array([56, 32, 98, 121, 116, 101, 115, 33])) as [cipher.Block | null, $.GoError])))!) as [cipher.AEAD | null, $.GoError]))
	let [r, err] = cipher.NewGCMWithRandomNonce($.pointerValueOrNil(b)!)
	let sealed = await (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(r)).Seal(null, null, text, data)
	let __goscriptTuple3: any = await (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(r)).Open(null, null, sealed, data)
	let out: $.Slice<number> = __goscriptTuple3[0]
	let openErr: $.GoError = __goscriptTuple3[1]
	fmt.Printf("%d %d %d %v %q %v\n", $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(r)).NonceSize(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue((__goscriptAwait = (r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<cipher.AEAD, null>) : $.pointerValue<Exclude<cipher.AEAD, null>>(r)).Overhead(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int"), $.basicInterfaceValue($.sliceLen(sealed), "int"), (err as any), $.interfaceValue(out, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (openErr as any))
}

export async function testSizes(): globalThis.Promise<void> {
	let b = must(...(aes.NewCipher($.makeSlice<number>(16, undefined, "byte")) as [cipher.Block | null, $.GoError]))
	let buf = $.makeSlice<number>(64, undefined, "byte")
	await _try("iv cbc", $.functionValue(() => {
		cipher.NewCBCEncrypter($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 15))
	}, __goscriptStatic1()))
	await _try("iv ctr", $.functionValue(() => {
		cipher.NewCTR($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 17))
	}, __goscriptStatic1()))
	await _try("iv cfb", $.functionValue(() => {
		cipher.NewCFBDecrypter($.pointerValueOrNil(b)!, null)
	}, __goscriptStatic1()))
	await _try("blocks", $.functionValue(() => {
		$.pointerValue<Exclude<cipher.BlockMode, null>>(cipher.NewCBCEncrypter($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 16))).CryptBlocks(buf, $.goSlice(buf, undefined, 17))
	}, __goscriptStatic1()))
	await _try("short", $.functionValue(() => {
		$.pointerValue<Exclude<cipher.BlockMode, null>>(cipher.NewCBCDecrypter($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 16))).CryptBlocks($.goSlice(buf, undefined, 16), $.goSlice(buf, undefined, 32))
	}, __goscriptStatic1()))
	await _try("overlap", $.functionValue(() => {
		$.pointerValue<Exclude<cipher.BlockMode, null>>(cipher.NewCBCEncrypter($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 16))).CryptBlocks($.goSlice(buf, 1, undefined), $.goSlice(buf, undefined, 32))
	}, __goscriptStatic1()))
	await _try("stream", $.functionValue(() => {
		$.pointerValue<Exclude<cipher.Stream, null>>(cipher.NewCTR($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 16))).XORKeyStream($.goSlice(buf, undefined, 3), $.goSlice(buf, undefined, 4))
	}, __goscriptStatic1()))
	await _try("stream overlap", $.functionValue(() => {
		$.pointerValue<Exclude<cipher.Stream, null>>(cipher.NewOFB($.pointerValueOrNil(b)!, $.goSlice(buf, undefined, 16))).XORKeyStream($.goSlice(buf, 1, undefined), $.goSlice(buf, undefined, 32))
	}, __goscriptStatic1()))
	await _try("block", $.functionValue(() => {
		void (b !== null && (b as any).__isVarRef !== true && ((b as any).__goValue === undefined || (b as any).__goType?.charCodeAt(0) !== 42) ? (b as Exclude<cipher.Block, null>) : $.pointerValue<Exclude<cipher.Block, null>>(b)).Encrypt(buf, $.goSlice(buf, undefined, 15))
	}, __goscriptStatic1()))
	let [, err] = aes.NewCipher($.goSlice(buf, undefined, 15))
	let [, ok] = $.typeAssertTuple<aes.KeySizeError>(err, /* @__PURE__ */ $.basicType("int", "aes.KeySizeError"))
	fmt.Println((err as any), ok)
	let __goscriptTuple4: any = des.NewCipher($.goSlice(buf, undefined, 7))
	err = __goscriptTuple4[1]
	fmt.Println((err as any))
}

export async function main(): globalThis.Promise<void> {
	testModes()
	await testGCM()
	await testSizes()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("cipher.Block", "cipher.Block", () => [$.methodSignature("BlockSize", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Decrypt", [["dst", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["src", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("Encrypt", [["dst", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["src", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: ["cipher.AEAD", "error"], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

// Generated file based on eddsa_and_ecdh_checks.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as crypto from "@goscript/crypto/index.js"
import * as ecdh from "@goscript/crypto/ecdh/index.js"
import * as ed25519 from "@goscript/crypto/ed25519/index.js"
import * as sha512 from "@goscript/crypto/sha512/index.js"
import * as hex from "@goscript/encoding/hex/index.js"
import * as fmt from "@goscript/fmt/index.js"
import type * as io from "@goscript/io/index.js"
import "@goscript/crypto/index.js"

export async function testEd25519(): globalThis.Promise<void> {
	let key = (await ed25519.NewKeyFromSeed(new Uint8Array([48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 97, 98, 99, 100, 101, 102, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 97, 98, 99, 100, 101, 102])) as ed25519.PrivateKey)
	let pub = ($.mustTypeAssert<ed25519.PublicKey>(ed25519.PrivateKey_Public(key), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"), "ed25519.PublicKey")) as ed25519.PublicKey)
	let msg = new Uint8Array([109, 101, 115, 115, 97, 103, 101])
	let sum = $.cloneArrayValue(await sha512.Sum512(msg))
	fmt.Printf("%x\n%x\n", $.interfaceValue(pub, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.interfaceValue(await ed25519.Sign((key as ed25519.PrivateKey), msg), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<ed25519.Options | $.VarRef<ed25519.Options> | null>([new ed25519.Options(), new ed25519.Options({Context: "ctx"}), new ed25519.Options({Hash: 7}), new ed25519.Options({Hash: 7, Context: "ctx"}), new ed25519.Options({Hash: 5}), new ed25519.Options({Context: $.bytesToString($.makeSlice<number>(256, undefined, "byte"))})]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let o = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as ed25519.Options | $.VarRef<ed25519.Options> | null)
		let _in: $.Slice<number> = msg
		if ($.pointerValue<ed25519.Options>(o).Hash != 0) {
			_in = $.goSlice(sum, undefined, undefined)
		}
		let __goscriptTuple0: any = await ed25519.PrivateKey_Sign(key, null!, _in, $.pointerValueOrNil($.interfaceValue<crypto.SignerOpts | null>(o, "*ed25519.Options", __goscriptStatic0()))!)
		let sig: $.Slice<number> = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		fmt.Printf("%x %v\n", $.interfaceValue(sig, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
		if (err != null) {
			fmt.Println((await ed25519.VerifyWithOptions((pub as ed25519.PublicKey), _in, $.makeSlice<number>(64, undefined, "byte"), o) as any))
			continue
		}
		fmt.Println((await ed25519.VerifyWithOptions((pub as ed25519.PublicKey), _in, sig, o) as any), await ed25519.Verify((pub as ed25519.PublicKey), msg, sig))
		fmt.Println((await ed25519.VerifyWithOptions((pub as ed25519.PublicKey), _in, sig, new ed25519.Options({Hash: $.pointerValue<ed25519.Options>(o).Hash, Context: "other"})) as any))
		$.sliceElems(sig!)[$.sliceSlot(sig!, 3)] ^= 1
		fmt.Println((await ed25519.VerifyWithOptions((pub as ed25519.PublicKey), _in, sig, o) as any))
	}
	let [, err] = await ed25519.PrivateKey_Sign(key, null!, msg, $.namedValueInterfaceValue<crypto.SignerOpts | null>(crypto.SHA512, "crypto.Hash", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())!)
	fmt.Println((err as any))
}

export function testX25519(): void {
	let c = ecdh.X25519()
	let __goscriptTuple1: any = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<ecdh.Curve, null>) : $.pointerValue<Exclude<ecdh.Curve, null>>(c)).NewPrivateKey(bytes.Repeat(new Uint8Array([7]) as $.Slice<number>, 32))
	let a: ecdh.PrivateKey | $.VarRef<ecdh.PrivateKey> | null = __goscriptTuple1[0]
	let __goscriptTuple2: any = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<ecdh.Curve, null>) : $.pointerValue<Exclude<ecdh.Curve, null>>(c)).NewPrivateKey(bytes.Repeat(new Uint8Array([9]) as $.Slice<number>, 32))
	let b: ecdh.PrivateKey | $.VarRef<ecdh.PrivateKey> | null = __goscriptTuple2[0]
	let __goscriptTuple3: any = ecdh.PrivateKey.prototype.ECDH.call($.pointerValue<ecdh.PrivateKey>(a), (b !== null && (b as any).__isVarRef !== true && (b as any).__goValue === undefined ? ((b as any) as ecdh.PrivateKey).PublicKey() : ecdh.PrivateKey.prototype.PublicKey.call($.pointerValue<ecdh.PrivateKey>(b))))
	let s1: $.Slice<number> = __goscriptTuple3[0]
	let err1: $.GoError = __goscriptTuple3[1]
	let __goscriptTuple4: any = ecdh.PrivateKey.prototype.ECDH.call($.pointerValue<ecdh.PrivateKey>(b), (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as ecdh.PrivateKey).PublicKey() : ecdh.PrivateKey.prototype.PublicKey.call($.pointerValue<ecdh.PrivateKey>(a))))
	let s2: $.Slice<number> = __goscriptTuple4[0]
	let err2: $.GoError = __goscriptTuple4[1]
	fmt.Printf("%x %v %v %v\n", $.interfaceValue(s1, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), bytes.Equal(s1, s2), (err1 as any), (err2 as any))
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["0000000000000000000000000000000000000000000000000000000000000000", "0100000000000000000000000000000000000000000000000000000000000000", "e0eb7a7c3b41b8ae1656e3faf19fc46ada098deb9c32b1fd866205165f49b800", "5f9c95bca3508c24b1d0b1559c83ef5b04445cc4581c8e86d8224eddd09f1157", "ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f", "edffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f", "eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let h = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		let __goscriptTuple5: any = hex.DecodeString(h)
		let raw: $.Slice<number> = __goscriptTuple5[0]
		let __goscriptTuple6: any = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<ecdh.Curve, null>) : $.pointerValue<Exclude<ecdh.Curve, null>>(c)).NewPublicKey(raw)
		let p: ecdh.PublicKey | $.VarRef<ecdh.PublicKey> | null = __goscriptTuple6[0]
		let err: $.GoError = __goscriptTuple6[1]
		if (err != null) {
			fmt.Println((err as any))
			continue
		}
		let __goscriptTuple7: any = (a !== null && (a as any).__isVarRef !== true && (a as any).__goValue === undefined ? ((a as any) as ecdh.PrivateKey).ECDH(p) : ecdh.PrivateKey.prototype.ECDH.call($.pointerValue<ecdh.PrivateKey>(a), p))
		let s: $.Slice<number> = __goscriptTuple7[0]
		err = __goscriptTuple7[1]
		fmt.Println($.interfaceValue(s, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
	}
	let __goscriptTuple8: any = $.pointerValue<Exclude<ecdh.Curve, null>>(ecdh.P256()).NewPrivateKey(bytes.Repeat(new Uint8Array([7]) as $.Slice<number>, 32))
	let p256: ecdh.PrivateKey | $.VarRef<ecdh.PrivateKey> | null = __goscriptTuple8[0]
	let err: $.GoError = __goscriptTuple8[1]
	fmt.Println((err as any))
	let __goscriptTuple9: any = ecdh.PrivateKey.prototype.ECDH.call($.pointerValue<ecdh.PrivateKey>(a), (p256 !== null && (p256 as any).__isVarRef !== true && (p256 as any).__goValue === undefined ? ((p256 as any) as ecdh.PrivateKey).PublicKey() : ecdh.PrivateKey.prototype.PublicKey.call($.pointerValue<ecdh.PrivateKey>(p256))))
	err = __goscriptTuple9[1]
	fmt.Println((err as any))
	let __goscriptTuple10: any = (c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<ecdh.Curve, null>) : $.pointerValue<Exclude<ecdh.Curve, null>>(c)).NewPublicKey($.makeSlice<number>(31, undefined, "byte"))
	err = __goscriptTuple10[1]
	fmt.Println((err as any))
	let __goscriptTuple11: any = $.pointerValue<Exclude<ecdh.Curve, null>>(ecdh.P256()).NewPrivateKey($.makeSlice<number>(32, undefined, "byte"))
	err = __goscriptTuple11[1]
	fmt.Println((err as any))
}

export async function main(): globalThis.Promise<void> {
	await testEd25519()
	testX25519()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("ed25519.Options"), "ed25519.Options", () => [$.methodSignature("HashFunc", [], [/* @__PURE__ */ $.basicType("uint", "crypto.Hash")], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Available: (receiver: any) => (crypto.Hash_Available as any)(($.isVarRef(receiver) ? receiver.value : receiver)), HashFunc: (receiver: any) => (crypto.Hash_HashFunc as any)(($.isVarRef(receiver) ? receiver.value : receiver)), New: (receiver: any) => (crypto.Hash_New as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Size: (receiver: any) => (crypto.Hash_Size as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (crypto.Hash_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("uint", "crypto.Hash"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("HashFunc", [], [/* @__PURE__ */ $.basicType("uint", "crypto.Hash")]), $.methodSignature("New", [], ["hash.Hash"]), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

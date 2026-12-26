// Generated file based on package_import_crypto_pq.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as mldsa from "@goscript/crypto/mldsa/index.js"
import * as mlkem from "@goscript/crypto/mlkem/index.js"
import * as sha3 from "@goscript/crypto/sha3/index.js"
import type * as crypto from "@goscript/crypto/index.js"
import type * as io from "@goscript/io/index.js"

export async function main(): globalThis.Promise<void> {
	// Verify SHA3-256 and SHAKE128/256 one-shot and streaming behavior.
	let s256 = sha3.Sum256(new Uint8Array([97, 98, 99]))
	await $.println("sha3-256 len", 32, "first", s256[0], "last", s256[31])

	let h = sha3.New256()
	void (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as sha3.SHA3).Write(new Uint8Array([97])) : sha3.SHA3.prototype.Write.call(h, new Uint8Array([97])))
	void (h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as sha3.SHA3).Write(new Uint8Array([98, 99])) : sha3.SHA3.prototype.Write.call(h, new Uint8Array([98, 99])))
	await $.println("sha3-256 stream eq", bytes.Equal((h !== null && (h as any).__isVarRef !== true && (h as any).__goValue === undefined ? ((h as any) as sha3.SHA3).Sum(null) : sha3.SHA3.prototype.Sum.call(h, null)), $.goSlice(s256, undefined, undefined)))

	let shake = sha3.NewSHAKE128()
	void (shake !== null && (shake as any).__isVarRef !== true && (shake as any).__goValue === undefined ? ((shake as any) as sha3.SHAKE).Write(new Uint8Array([112, 113, 45, 116, 101, 115, 116])) : sha3.SHAKE.prototype.Write.call(shake, new Uint8Array([112, 113, 45, 116, 101, 115, 116])))
	let part1 = $.makeSlice<number>(16, undefined, "byte")
	let part2 = $.makeSlice<number>(16, undefined, "byte")
	void (shake !== null && (shake as any).__isVarRef !== true && (shake as any).__goValue === undefined ? ((shake as any) as sha3.SHAKE).Read(part1) : sha3.SHAKE.prototype.Read.call(shake, part1))
	void (shake !== null && (shake as any).__isVarRef !== true && (shake as any).__goValue === undefined ? ((shake as any) as sha3.SHAKE).Read(part2) : sha3.SHAKE.prototype.Read.call(shake, part2))
	let full = sha3.SumSHAKE128(new Uint8Array([112, 113, 45, 116, 101, 115, 116]), 32)
	let combined = $.appendSlice(part1, part2, $.byteSliceHint)
	await $.println("shake128 eq", bytes.Equal(combined, full))

	// Verify ML-KEM-768 deterministic keygen + encapsulate/decapsulate round-trip.
	let kemSeed: Uint8Array = $.arrayValue(new Uint8Array(64))
	for (let __goscriptRangeTarget0 = kemSeed, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		kemSeed[$.checkArrayIndex(i, 64)] = $.uint(i + 1, 8)
	}
	let __goscriptTuple0: any = await mlkem.NewDecapsulationKey768($.goSlice(kemSeed, undefined, undefined))
	let dk: mlkem.DecapsulationKey768 | $.VarRef<mlkem.DecapsulationKey768> | null = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	await $.println("mlkem768 keygen ok", err == null)
	let ekBytes = mlkem.EncapsulationKey768.prototype.Bytes.call((dk !== null && (dk as any).__isVarRef !== true && (dk as any).__goValue === undefined ? ((dk as any) as mlkem.DecapsulationKey768).EncapsulationKey() : mlkem.DecapsulationKey768.prototype.EncapsulationKey.call(dk)))
	await $.println("mlkem768 ek len", $.sliceLen(ekBytes), "first", $.typedSliceIndex(ekBytes!, 0), "last", $.typedSliceIndex(ekBytes!, $.sliceLen(ekBytes) - 1))
	let __goscriptTuple1: any = mlkem.NewEncapsulationKey768(ekBytes)
	let ek: mlkem.EncapsulationKey768 | $.VarRef<mlkem.EncapsulationKey768> | null = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println("mlkem768 parse ek ok", err == null)
	let __goscriptTuple2: any = await (ek !== null && (ek as any).__isVarRef !== true && (ek as any).__goValue === undefined ? ((ek as any) as mlkem.EncapsulationKey768).Encapsulate() : mlkem.EncapsulationKey768.prototype.Encapsulate.call(ek))
	let ss1: $.Slice<number> = __goscriptTuple2[0]
	let ct: $.Slice<number> = __goscriptTuple2[1]
	let __goscriptTuple3: any = await (dk !== null && (dk as any).__isVarRef !== true && (dk as any).__goValue === undefined ? ((dk as any) as mlkem.DecapsulationKey768).Decapsulate(ct) : mlkem.DecapsulationKey768.prototype.Decapsulate.call(dk, ct))
	let ss2: $.Slice<number> = __goscriptTuple3[0]
	err = __goscriptTuple3[1]
	await $.println("mlkem768 decap ok", err == null, "ss eq", bytes.Equal(ss1, ss2), "ct len", $.sliceLen(ct))

	// Verify ML-DSA-65 deterministic keygen + sign/verify round-trip.
	let dsaSeed: Uint8Array = $.arrayValue(new Uint8Array(32))
	for (let __goscriptRangeTarget1 = dsaSeed, __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), i = 0; i < __goscriptRangeWindow1.length; i++) {
		dsaSeed[$.checkArrayIndex(i, 32)] = $.uint(i + 42, 8)
	}
	let __goscriptTuple4: any = await mldsa.NewPrivateKey(mldsa.MLDSA65(), $.goSlice(dsaSeed, undefined, undefined))
	let sk: mldsa.PrivateKey | $.VarRef<mldsa.PrivateKey> | null = __goscriptTuple4[0]
	err = __goscriptTuple4[1]
	await $.println("mldsa65 keygen ok", err == null)
	let pkBytes = mldsa.PublicKey.prototype.Bytes.call((sk !== null && (sk as any).__isVarRef !== true && (sk as any).__goValue === undefined ? ((sk as any) as mldsa.PrivateKey).PublicKey() : mldsa.PrivateKey.prototype.PublicKey.call(sk)))
	await $.println("mldsa65 pk len", $.sliceLen(pkBytes), "first", $.typedSliceIndex(pkBytes!, 0), "last", $.typedSliceIndex(pkBytes!, $.sliceLen(pkBytes) - 1))
	let msg = new Uint8Array([115, 112, 97, 99, 101, 119, 97, 118, 101, 32, 112, 111, 115, 116, 45, 113, 117, 97, 110, 116, 117, 109, 32, 115, 105, 103, 110, 97, 116, 117, 114, 101])
	let __goscriptTuple5: any = await (sk !== null && (sk as any).__isVarRef !== true && (sk as any).__goValue === undefined ? ((sk as any) as mldsa.PrivateKey).Sign(null, msg, null) : mldsa.PrivateKey.prototype.Sign.call(sk, null, msg, null))
	let sig: $.Slice<number> = __goscriptTuple5[0]
	err = __goscriptTuple5[1]
	await $.println("mldsa65 sign ok", err == null, "sig len", $.sliceLen(sig))
	let __goscriptTuple6: any = mldsa.NewPublicKey(mldsa.MLDSA65(), pkBytes)
	let pk: mldsa.PublicKey | $.VarRef<mldsa.PublicKey> | null = __goscriptTuple6[0]
	err = __goscriptTuple6[1]
	await $.println("mldsa65 parse pk ok", err == null)
	await $.println("mldsa65 verify ok", await mldsa.Verify(pk, msg, sig, null) == null)
	await $.println("mldsa65 tamper rejected", await mldsa.Verify(pk, new Uint8Array([116, 97, 109, 112, 101, 114, 101, 100]), sig, null) != null)
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

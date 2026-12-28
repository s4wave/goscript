// Generated file based on json_embedded_alias.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as json from "@goscript/encoding/json/index.js"

export class DeviceAuthResponse {
	public declare DeviceCode: string

	public declare UserCode: string

	public declare VerificationURI: string

	public declare Expiry: bigint

	public declare Interval: bigint

	constructor(__goscriptValue?: boolean, DeviceCode$?: string, UserCode$?: string, VerificationURI$?: string, Expiry$?: bigint, Interval$?: bigint) {
		this.DeviceCode = DeviceCode$ ?? ""
		this.UserCode = UserCode$ ?? ""
		this.VerificationURI = VerificationURI$ ?? ""
		this.Expiry = Expiry$ ?? 0n
		this.Interval = Interval$ ?? 0n
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): DeviceAuthResponse {
		return new DeviceAuthResponse(true, this.DeviceCode, this.UserCode, this.VerificationURI, this.Expiry, this.Interval)
	}

	public __goscriptAssign(source: DeviceAuthResponse): this {
		this.DeviceCode = source.DeviceCode
		this.UserCode = source.UserCode
		this.VerificationURI = source.VerificationURI
		this.Expiry = source.Expiry
		this.Interval = source.Interval
		return this
	}

	public UnmarshalJSON(data: $.Slice<number>): $.GoError {
		const c: DeviceAuthResponse | $.VarRef<DeviceAuthResponse> | null = this;
		const c$: DeviceAuthResponse = c == null ? $.pointerTarget<DeviceAuthResponse>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<DeviceAuthResponse>(c)
		class Alias {
			public declare DeviceCode: string

			public declare UserCode: string

			public declare VerificationURI: string

			public declare Expiry: bigint

			public declare Interval: bigint

			constructor(init?: Partial<{DeviceCode?: string, UserCode?: string, VerificationURI?: string, Expiry?: bigint, Interval?: bigint}>, __goscriptValue?: boolean) {
				this.DeviceCode = init?.DeviceCode ?? ("" as string)
				this.UserCode = init?.UserCode ?? ("" as string)
				this.VerificationURI = init?.VerificationURI ?? ("" as string)
				this.Expiry = init?.Expiry ?? (0n as bigint)
				this.Interval = init?.Interval ?? (0n as bigint)
				;(this as any).__goStructValue = __goscriptValue === true
			}

			public clone(): Alias {
				return new Alias(this, true)
			}

			public __goscriptAssign(source: Alias): this {
				this.DeviceCode = source.DeviceCode
				this.UserCode = source.UserCode
				this.VerificationURI = source.VerificationURI
				this.Expiry = source.Expiry
				this.Interval = source.Interval
				return this
			}

			static __typeInfo = __goscriptType0 ??= $.registerStructType(
				"main.Alias",
				() => new Alias(),
				[],
				Alias,
				() => [{ name: "DeviceCode", key: "DeviceCode", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"device_code\"" }, { name: "UserCode", key: "UserCode", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"user_code\"" }, { name: "VerificationURI", key: "VerificationURI", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"verification_uri\"" }, { name: "Expiry", key: "Expiry", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"expires_in,omitempty\"" }, { name: "Interval", key: "Interval", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"interval,omitempty\"" }]
			)
		}
		let aux: $.VarRef<$.VarRef<{"ExpiresIn": bigint, "VerificationURL": string, "Alias": Alias | $.VarRef<Alias> | null}> | null> = $.varRef($.varRef($.anonymousStructValue({ExpiresIn: (0n as bigint), VerificationURL: ("" as string), Alias: $.unsafePointerCast<Alias | $.VarRef<Alias> | null>(c, Alias)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("ExpiresIn", /* @__PURE__ */ $.basicType("int64"), [0], 0, true, { tag: "json:\"expires_in\"" }), /* @__PURE__ */ $.structField("VerificationURL", /* @__PURE__ */ $.basicType("string"), [1], 8, true, { tag: "json:\"verification_url\"" }), /* @__PURE__ */ $.structField("Alias", /* @__PURE__ */ $.pointerType("main.Alias"), [2], 24, true, { anonymous: true })] })))
		{
			let err = (json.Unmarshal(data, $.interfaceValue(aux, "**struct{ExpiresIn int64 \"json:\\\"expires_in\\\"\"; VerificationURL string \"json:\\\"verification_url\\\"\"; *main.Alias}", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("ExpiresIn", /* @__PURE__ */ $.basicType("int64"), [0], 0, true, { tag: "json:\"expires_in\"" }), /* @__PURE__ */ $.structField("VerificationURL", /* @__PURE__ */ $.basicType("string"), [1], 8, true, { tag: "json:\"verification_url\"" }), /* @__PURE__ */ $.structField("Alias", /* @__PURE__ */ $.pointerType("main.Alias"), [2], 24, true, { anonymous: true })] })))) as $.GoError)
			if (err != null) {
				return err
			}
		}
		if ($.pointerValue<{"ExpiresIn": bigint, "VerificationURL": string, "Alias": Alias | $.VarRef<Alias> | null}>(aux.value).ExpiresIn != 0n) {
			;(c$ as DeviceAuthResponse).Expiry = $.int64Add(1000n, $.pointerValue<{"ExpiresIn": bigint, "VerificationURL": string, "Alias": Alias | $.VarRef<Alias> | null}>(aux.value).ExpiresIn)
		}
		if ($.stringEqual((c$ as DeviceAuthResponse).VerificationURI, "")) {
			;(c$ as DeviceAuthResponse).VerificationURI = $.pointerValue<{"ExpiresIn": bigint, "VerificationURL": string, "Alias": Alias | $.VarRef<Alias> | null}>(aux.value).VerificationURL
		}
		return null
	}

	static __typeInfo = $.registerStructType(
		"main.DeviceAuthResponse",
		() => new DeviceAuthResponse(),
		() => [{ name: "UnmarshalJSON", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }],
		DeviceAuthResponse,
		() => [{ name: "DeviceCode", key: "DeviceCode", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"device_code\"" }, { name: "UserCode", key: "UserCode", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"user_code\"" }, { name: "VerificationURI", key: "VerificationURI", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"verification_uri\"" }, { name: "Expiry", key: "Expiry", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"expires_in,omitempty\"" }, { name: "Interval", key: "Interval", type: /* @__PURE__ */ $.basicType("int64"), tag: "json:\"interval,omitempty\"" }]
	)
}

export class Inner {
	public declare A: string

	public declare B: number

	constructor(__goscriptValue?: boolean, A$?: string, B$?: number) {
		this.A = A$ ?? ""
		this.B = B$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Inner {
		return new Inner(true, this.A, this.B)
	}

	public __goscriptAssign(source: Inner): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Inner",
		() => new Inner(),
		[],
		Inner,
		() => [{ name: "A", key: "A", type: /* @__PURE__ */ $.basicType("string"), tag: "json:\"a\"" }, { name: "B", key: "B", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class P {
	public declare N: number

	public declare T: number

	constructor(__goscriptValue?: boolean, N$?: number, T$?: number) {
		this.N = N$ ?? 0
		this.T = T$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): P {
		return new P(true, this.N, this.T)
	}

	public __goscriptAssign(source: P): this {
		this.N = source.N
		this.T = source.T
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.P",
		() => new P(),
		[],
		P,
		() => [{ name: "N", key: "N", type: /* @__PURE__ */ $.basicType("int") }, { name: "T", key: "T", type: /* @__PURE__ */ $.basicType("int"), tag: "json:\"t\"" }]
	)
}

export class Q {
	public declare N: number

	public declare T2: number

	public declare M: number

	constructor(__goscriptValue?: boolean, N$?: number, T2$?: number, M$?: number) {
		this.N = N$ ?? 0
		this.T2 = T2$ ?? 0
		this.M = M$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Q {
		return new Q(true, this.N, this.T2, this.M)
	}

	public __goscriptAssign(source: Q): this {
		this.N = source.N
		this.T2 = source.T2
		this.M = source.M
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Q",
		() => new Q(),
		[],
		Q,
		() => [{ name: "N", key: "N", type: /* @__PURE__ */ $.basicType("int") }, { name: "T2", key: "T2", type: /* @__PURE__ */ $.basicType("int"), tag: "json:\"t\"" }, { name: "M", key: "M", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export class R {
	public declare X: number

	constructor(__goscriptValue?: boolean, X$?: number) {
		this.X = X$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): R {
		return new R(true, this.X)
	}

	public __goscriptAssign(source: R): this {
		this.X = source.X
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.R",
		() => new R(),
		[],
		R,
		() => [{ name: "X", key: "X", type: /* @__PURE__ */ $.basicType("int"), tag: "json:\"V\"" }]
	)
}

export class S {
	public declare V: number

	constructor(__goscriptValue?: boolean, V$?: number) {
		this.V = V$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.V)
	}

	public __goscriptAssign(source: S): this {
		this.V = source.V
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [{ name: "V", key: "V", type: /* @__PURE__ */ $.basicType("int") }]
	)
}

export async function clashes(): globalThis.Promise<void> {
	let c: $.VarRef<{"P": P, "Q": Q, "M": number}> = $.varRef($.anonymousStructValue({"P": new P(true), "Q": new Q(true), "M": 0}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Q", "main.Q", [1], 16, true, { anonymous: true }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.basicType("int"), [2], 40, true)] }))
	{
		let err = (json.Unmarshal(new Uint8Array([123, 34, 78, 34, 58, 49, 44, 34, 116, 34, 58, 50, 44, 34, 77, 34, 58, 51, 125]), $.interfaceValue(c, "*struct{main.P; main.Q; M int}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Q", "main.Q", [1], 16, true, { anonymous: true }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.basicType("int"), [2], 40, true)] }))) as $.GoError)
		if (err != null) {
			await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	await $.println("clash decode:", c.value.P.N, c.value.Q.N, c.value.P.T, c.value.Q.T2, c.value.M, c.value.Q.M)
	let __goscriptAssign0_0: number = 5
	let __goscriptAssign0_1: number = 6
	let __goscriptAssign0_2: number = 7
	let __goscriptAssign0_3: number = 8
	let __goscriptAssign0_4: number = 9
	c.value.P.N = __goscriptAssign0_0
	c.value.Q.N = __goscriptAssign0_1
	c.value.P.T = __goscriptAssign0_2
	c.value.Q.T2 = __goscriptAssign0_3
	c.value.Q.M = __goscriptAssign0_4
	let __goscriptTuple0: any = (json.Marshal($.interfaceValue($.markAsStructValue($.cloneStructValue(c.value)), "struct{main.P; main.Q; M int}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("P", "main.P", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("Q", "main.Q", [1], 16, true, { anonymous: true }), /* @__PURE__ */ $.structField("M", /* @__PURE__ */ $.basicType("int"), [2], 40, true)] })) as [$.Slice<number>, $.GoError])
	let out: $.Slice<number> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	await $.println("clash marshal:", $.bytesToString(out))

	let d: $.VarRef<{"R": R, "S": S}> = $.varRef($.anonymousStructValue({"R": new R(true), "S": new S(true)}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("R", "main.R", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("S", "main.S", [1], 8, true, { anonymous: true })] }))
	{
		let __goscriptShadow0 = (json.Unmarshal(new Uint8Array([123, 34, 86, 34, 58, 52, 125]), $.interfaceValue(d, "*struct{main.R; main.S}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("R", "main.R", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("S", "main.S", [1], 8, true, { anonymous: true })] }))) as $.GoError)
		if (__goscriptShadow0 != null) {
			await $.println("error:", (__goscriptAwait = (__goscriptShadow0 !== null && (__goscriptShadow0 as any).__isVarRef !== true && ((__goscriptShadow0 as any).__goValue === undefined || (__goscriptShadow0 as any).__goType?.charCodeAt(0) !== 42) ? (__goscriptShadow0 as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(__goscriptShadow0)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	await $.println("tagged decode:", d.value.R.X, d.value.S.V)
	d.value.S.V = 10
	let __goscriptTuple1: any = (json.Marshal($.interfaceValue($.markAsStructValue($.cloneStructValue(d.value)), "struct{main.R; main.S}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("R", "main.R", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("S", "main.S", [1], 8, true, { anonymous: true })] })) as [$.Slice<number>, $.GoError])
	out = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	if (err != null) {
		await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	await $.println("tagged marshal:", $.bytesToString(out))
}

export async function main(): globalThis.Promise<void> {
	let da: $.VarRef<DeviceAuthResponse> = $.varRef(new DeviceAuthResponse(true))
	let data = new Uint8Array([123, 34, 100, 101, 118, 105, 99, 101, 95, 99, 111, 100, 101, 34, 58, 34, 100, 99, 34, 44, 34, 117, 115, 101, 114, 95, 99, 111, 100, 101, 34, 58, 34, 117, 99, 34, 44, 34, 118, 101, 114, 105, 102, 105, 99, 97, 116, 105, 111, 110, 95, 117, 114, 108, 34, 58, 34, 104, 116, 116, 112, 115, 58, 47, 47, 120, 47, 100, 101, 118, 105, 99, 101, 34, 44, 34, 101, 120, 112, 105, 114, 101, 115, 95, 105, 110, 34, 58, 49, 56, 48, 48, 44, 34, 105, 110, 116, 101, 114, 118, 97, 108, 34, 58, 53, 125])
	{
		let err = (json.Unmarshal(data, $.interfaceValue(da, "*main.DeviceAuthResponse", /* @__PURE__ */ $.pointerType("main.DeviceAuthResponse"))) as $.GoError)
		if (err != null) {
			await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	await $.println("device:", da.value.DeviceCode, da.value.UserCode, da.value.VerificationURI, da.value.Interval, da.value.Expiry)

	let v: $.VarRef<{"Inner": Inner, "C": boolean}> = $.varRef($.anonymousStructValue({"Inner": new Inner(true), "C": false}, { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Inner", "main.Inner", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("bool"), [1], 24, true, { tag: "json:\"c\"" })] }))
	{
		let err = (json.Unmarshal(new Uint8Array([123, 34, 97, 34, 58, 34, 120, 34, 44, 34, 66, 34, 58, 50, 44, 34, 99, 34, 58, 116, 114, 117, 101, 125]), $.interfaceValue(v, "*struct{main.Inner; C bool \"json:\\\"c\\\"\"}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Inner", "main.Inner", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("bool"), [1], 24, true, { tag: "json:\"c\"" })] }))) as $.GoError)
		if (err != null) {
			await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			return
		}
	}
	await $.println("value:", v.value.Inner.A, v.value.Inner.B, v.value.C)

	let __goscriptTuple2: any = (json.Marshal($.interfaceValue($.markAsStructValue($.cloneStructValue(v.value)), "struct{main.Inner; C bool \"json:\\\"c\\\"\"}", { kind: $.TypeKind.Struct, methods: [], fields: [/* @__PURE__ */ $.structField("Inner", "main.Inner", [0], 0, true, { anonymous: true }), /* @__PURE__ */ $.structField("C", /* @__PURE__ */ $.basicType("bool"), [1], 24, true, { tag: "json:\"c\"" })] })) as [$.Slice<number>, $.GoError])
	let out: $.Slice<number> = __goscriptTuple2[0]
	let err: $.GoError = __goscriptTuple2[1]
	if (err != null) {
		await $.println("error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	await $.println("marshal:", $.bytesToString(out))

	await clashes()
}

var __goscriptType0: any

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

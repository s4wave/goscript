// Generated file based on unique_and_weak_values.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as netip from "@goscript/net/netip/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as _unique from "@goscript/unique/index.js"
import * as weak from "@goscript/weak/index.js"

export class S {
	public declare A: number

	public declare B: string

	constructor(__goscriptValue?: boolean, A$?: number, B$?: string) {
		this.A = A$ ?? 0
		this.B = B$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): S {
		return new S(true, this.A, this.B)
	}

	public __goscriptAssign(source: S): this {
		this.A = source.A
		this.B = source.B
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.S",
		() => new S(),
		[],
		S,
		() => [/* @__PURE__ */ $.structField("A", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("B", /* @__PURE__ */ $.basicType("string"), [1], 8, true)]
	)
}

export class H {
	public declare h: _unique.Handle<S>

	public declare n: number

	constructor(__goscriptValue?: boolean, h$?: _unique.Handle<S>, n$?: number) {
		this.h = h$ ?? $.markAsStructValue(new _unique.Handle<S>())
		this.n = n$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): H {
		return new H(true, $.markAsStructValue($.cloneStructValue(this.h)), this.n)
	}

	public __goscriptAssign(source: H): this {
		$.assignStruct(this.h, source.h)
		this.n = source.n
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.H",
		() => new H(),
		[],
		H,
		() => [/* @__PURE__ */ $.structField("h", "unique.Handle", [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unique_and_weak_values", goSize: [8, 8] }), /* @__PURE__ */ $.structField("n", /* @__PURE__ */ $.basicType("int"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/unique_and_weak_values" })]
	)
}

export function testHandles(): void {
	let a = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new S(true, 1, "x")))) as _unique.Handle<S>)
	let b = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new S(true, 1, "x")))) as _unique.Handle<S>)
	let c = ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic0(), new S(true, 2, "x")))) as _unique.Handle<S>)
	fmt.Println($.structEqual(a, b), $.structEqual(a, c), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(a)).Value()).clone(), "main.S", "main.S"), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(c)).Value()).clone(), "main.S", "main.S"))
	let x = new H(true, $.markAsStructValue($.cloneStructValue(a)))
	let y = (x).clone()
	$.assignStruct(y.h, $.markAsStructValue($.cloneStructValue(c)))
	fmt.Println($.structInterfaceValue(($.markAsStructValue($.cloneStructValue(x.h)).Value()).clone(), "main.S", "main.S"), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(y.h)).Value()).clone(), "main.S", "main.S"), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(a)).Value()).clone(), "main.S", "main.S"), $.structEqual(x, y), $.structEqual(x, new H(true, $.markAsStructValue($.cloneStructValue(b)))))
	let z: $.VarRef<_unique.Handle<S>> = $.varRef($.markAsStructValue(new _unique.Handle<S>()))
	fmt.Println($.structEqual(z.value, a), $.structEqual(z.value, $.markAsStructValue(new _unique.Handle<S>())))
	z.value = $.assignStruct(z.value, $.markAsStructValue($.cloneStructValue(a)))
	z.value = $.assignStruct(z.value, $.markAsStructValue($.cloneStructValue(c)))
	fmt.Println($.structEqual(z.value, c), $.structEqual(a, b), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(a)).Value()).clone(), "main.S", "main.S"))
	let p = z
	$.assignStruct($.pointerValue<_unique.Handle<S>>(p), $.markAsStructValue($.cloneStructValue(a)))
	fmt.Println($.structEqual(z.value, a), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue(c)).Value()).clone(), "main.S", "main.S"), $.structInterfaceValue(($.markAsStructValue($.cloneStructValue($.pointerValue<_unique.Handle<S>>(p))).Value()).clone(), "main.S", "main.S"))
	let m = $.makeMap<_unique.Handle<S>, number>([[$.markAsStructValue($.cloneStructValue(a)), 1], [$.markAsStructValue($.cloneStructValue(c)), 2]])
	fmt.Println($.basicInterfaceValue($.mapGet<_unique.Handle<S>, number, number>(m, b, 0)[0], "int"), $.basicInterfaceValue($.mapGet<_unique.Handle<S>, number, number>(m, _unique.Make(__goscriptStatic0(), new S(true, 2, "x")), 0)[0], "int"), $.basicInterfaceValue($.len(m), "int"))
	let mm = $.makeMap<H, number>([[(x).clone(), 1]])
	fmt.Println($.basicInterfaceValue($.mapGet<H, number, number>(mm, new H(true, $.markAsStructValue($.cloneStructValue(b))), 0)[0], "int"))
	let i: any = $.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(a)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())
	fmt.Println($.comparableEqual(i, $.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(b)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())), $.comparableEqual(i, $.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(c)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())), reflect.DeepEqual($.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(a)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(b)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())), reflect.DeepEqual($.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(a)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), $.namedValueInterfaceValue<any>($.markAsStructValue($.cloneStructValue(c)), "unique.Handle", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())))
	let [, ok] = $.typeAssertTuple<_unique.Handle<S>>(i, "unique.Handle")

	fmt.Println(ok)
	void (() => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover() != null)
			})() })
			let __goscriptShadow0: _unique.Handle<S> = $.markAsStructValue(new _unique.Handle<S>())
			$.markAsStructValue($.cloneStructValue(__goscriptShadow0)).Value()
		} catch (e) {
			__defer.disposePanic(e)
			if (!$.recovered(e)) {
				throw e
			}
		} finally {
			__defer.dispose()
		}
	})()
	let s = $.arrayToSlice<_unique.Handle<string>>([$.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic4(), "a"))), $.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic4(), "b")))])
	let __goscriptAssign0_0: _unique.Handle<string> = $.markAsStructValue($.cloneStructValue($.plainSliceIndex(s!, 1)))
	let __goscriptAssign0_1: _unique.Handle<string> = $.markAsStructValue($.cloneStructValue($.plainSliceIndex(s!, 0)))
	$.assignStruct($.sliceElems(s!)[$.sliceSlot(s!, 0)], __goscriptAssign0_0)
	$.assignStruct($.sliceElems(s!)[$.sliceSlot(s!, 1)], __goscriptAssign0_1)
	fmt.Println($.markAsStructValue($.cloneStructValue($.plainSliceIndex(s!, 0))).Value(), $.markAsStructValue($.cloneStructValue($.plainSliceIndex(s!, 1))).Value(), $.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic4(), "a"))).Value())
	let q = $.arrayValue([$.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic4(), "a"))), $.markAsStructValue(new _unique.Handle<string>())], __goscriptStatic5())
	let r = $.cloneArrayValue(q, __goscriptStatic5())
	$.assignStruct(r[0], ($.markAsStructValue($.cloneStructValue(_unique.Make(__goscriptStatic4(), "c"))) as _unique.Handle<string>))
	fmt.Println($.markAsStructValue($.cloneStructValue(q[0])).Value(), $.markAsStructValue($.cloneStructValue(r[0])).Value(), $.arrayEqual(q, r))

	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["fe80::1%eth0", "::1", "1.2.3.4", "fe80::1%en1", "::ffff:1.2.3.4%x", "1.2.3", "", "1.2.3.4%e"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let [__goscriptShadow1, e] = netip.ParseAddr(s)
		fmt.Println($.structInterfaceValue((__goscriptShadow1).clone(), "netip.Addr", "netip.Addr"), (e as any), __goscriptShadow1.Zone(), __goscriptShadow1.Is4(), __goscriptShadow1.Is6(), __goscriptShadow1.Is4In6(), __goscriptShadow1.IsValid(), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(__goscriptShadow1)).WithZone("q"), "netip.Addr", "netip.Addr"), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(__goscriptShadow1)).WithZone(""), "netip.Addr", "netip.Addr"), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(__goscriptShadow1)).Unmap(), "netip.Addr", "netip.Addr"), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(__goscriptShadow1)).Next(), "netip.Addr", "netip.Addr"), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(__goscriptShadow1)).Prev(), "netip.Addr", "netip.Addr"), $.basicInterfaceValue(__goscriptShadow1.BitLen(), "int"))
	}
	let n1 = netip.MustParseAddr("fe80::1%a")
	let n2 = netip.MustParseAddr("fe80::1%b")
	fmt.Println($.structEqual(n1, n2), $.basicInterfaceValue(n1.Compare(n2), "int"), n1.Less(n2), $.structEqual(n1, netip.MustParseAddr("fe80::1%a")), $.structEqual($.markAsStructValue($.cloneStructValue(n1)).WithZone(""), netip.MustParseAddr("fe80::1")))
	let nm = $.makeMap<netip.Addr, number>([[(n1).clone(), 1], [(n2).clone(), 2]])
	fmt.Println($.basicInterfaceValue($.mapGet<netip.Addr, number, number>(nm, netip.MustParseAddr("fe80::1%b"), 0)[0], "int"), $.basicInterfaceValue($.len(nm), "int"))
	fmt.Printf("%v %+v %s\n", $.structInterfaceValue((n1).clone(), "netip.Addr", "netip.Addr"), $.structInterfaceValue((n1).clone(), "netip.Addr", "netip.Addr"), $.structInterfaceValue((n1).clone(), "netip.Addr", "netip.Addr"))
	let ap = netip.MustParseAddrPort("[fe80::1%a]:80")
	fmt.Println($.structInterfaceValue((ap).clone(), "netip.AddrPort", "netip.AddrPort"), $.markAsStructValue($.cloneStructValue(ap.Addr())).Zone())
	let [pp, e] = netip.ParsePrefix("fe80::1%a/64")
	fmt.Println($.structInterfaceValue((pp).clone(), "netip.Prefix", "netip.Prefix"), (e as any))
	let __goscriptTuple0: any = $.markAsStructValue($.cloneStructValue(n1)).Prefix(64)
	pp = pp.__goscriptAssign(__goscriptTuple0[0])
	e = __goscriptTuple0[1]
	fmt.Println($.structInterfaceValue((pp).clone(), "netip.Prefix", "netip.Prefix"), (e as any), pp.Contains(n1), pp.Contains($.markAsStructValue($.cloneStructValue(n1)).WithZone("")))

	let v = new S(false, 3, "w")
	let w1 = ($.markAsStructValue($.cloneStructValue(weak.Make(__goscriptStatic0(), v))) as weak.Pointer<S>)
	let w2 = ($.markAsStructValue($.cloneStructValue(weak.Make(__goscriptStatic0(), v))) as weak.Pointer<S>)
	fmt.Println($.pointerEqual($.markAsStructValue($.cloneStructValue(w1)).Value(), v), $.structEqual(w1, w2), $.basicInterfaceValue($.pointerValue<S>($.markAsStructValue($.cloneStructValue(w1)).Value()).A, "int"), $.structEqual(w1, weak.Make(__goscriptStatic0(), new S(false, 3, "w"))))
	$.pointerValue<S>(v).A = 9
	fmt.Println($.basicInterfaceValue($.pointerValue<S>($.markAsStructValue($.cloneStructValue(w1)).Value()).A, "int"))
	let w3: weak.Pointer<S> = $.markAsStructValue(new weak.Pointer<S>())
	fmt.Println($.markAsStructValue($.cloneStructValue(w3)).Value() == null, $.structEqual(w3, weak.Make(__goscriptStatic0(), null)), $.structEqual(w3, w1))
	let k = $.varRef(5)
	let wk = ($.markAsStructValue($.cloneStructValue(weak.Make(__goscriptStatic6(), k))) as weak.Pointer<number>)
	$.markAsStructValue($.cloneStructValue(wk)).Value()!.value = 6
	fmt.Println($.basicInterfaceValue(k.value, "int"))
	let wm = $.makeMap<weak.Pointer<S>, number>([[$.markAsStructValue($.cloneStructValue(w1)), 1]])
	fmt.Println($.basicInterfaceValue($.mapGet<weak.Pointer<S>, number, number>(wm, w2, 0)[0], "int"))
	let arr = $.arrayToSlice<S>([new S(true, 1, "a"), new S(true, 2, "b")])
	let we = ($.markAsStructValue($.cloneStructValue(weak.Make(__goscriptStatic0(), $.indexRef(arr!, 1)))) as weak.Pointer<S>)
	$.plainSliceIndex(arr!, 1).A = 7
	fmt.Println($.basicInterfaceValue($.pointerValue<S>($.markAsStructValue($.cloneStructValue(we)).Value()).A, "int"), $.structEqual(we, weak.Make(__goscriptStatic0(), $.indexRef(arr!, 1))))
}

export async function main(): globalThis.Promise<void> {
	testHandles()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: "main.S", zero: () => new S(true) }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Value: (receiver: any) => $.pointerValue(receiver).Value(__goscriptStatic0())})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ("unique.Handle")
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Value", [], ["main.S"])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("string"), zero: () => "" }})
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (/* @__PURE__ */ $.arrayType("unique.Handle", 2))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

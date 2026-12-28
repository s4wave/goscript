// Generated file based on reflect_slice_at.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as unsafe from "@goscript/unsafe/index.js"
import "@goscript/unsafe/index.js"

export class Sub {
	public declare X: number

	public declare Y: string

	constructor(__goscriptValue?: boolean, X$?: number, Y$?: string) {
		this.X = X$ ?? 0
		this.Y = Y$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Sub {
		return new Sub(true, this.X, this.Y)
	}

	public __goscriptAssign(source: Sub): this {
		this.X = source.X
		this.Y = source.Y
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Sub",
		() => new Sub(),
		[],
		Sub,
		() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int"), [0], 0, true), /* @__PURE__ */ $.structField("Y", /* @__PURE__ */ $.basicType("string"), [1], 8, true)]
	)
}

export class T {
	public declare Mbr1: string

	public declare Mbr2: number

	public declare S: Sub

	constructor(__goscriptValue?: boolean, Mbr1$?: string, Mbr2$?: number, S$?: Sub) {
		this.Mbr1 = Mbr1$ ?? ""
		this.Mbr2 = Mbr2$ ?? 0
		this.S = S$ ?? new Sub(true)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): T {
		return new T(true, this.Mbr1, this.Mbr2, this.S.clone())
	}

	public __goscriptAssign(source: T): this {
		this.Mbr1 = source.Mbr1
		this.Mbr2 = source.Mbr2
		this.S.__goscriptAssign(source.S)
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.T",
		() => new T(),
		[],
		T,
		() => [/* @__PURE__ */ $.structField("Mbr1", /* @__PURE__ */ $.basicType("string"), [0], 0, true), /* @__PURE__ */ $.structField("Mbr2", /* @__PURE__ */ $.basicType("int"), [1], 16, true), /* @__PURE__ */ $.structField("S", "main.Sub", [2], 24, true)]
	)
}

export let pt: $.VarRef<T> = $.varRef(new T(true))

export function __goscript_set_pt(__goscriptValue: T): void {
	$.assignStruct(pt.value, __goscriptValue)
}

export function fieldValue(obj: any, fld: reflect.StructField): reflect.Value {
	let ov = reflect.ValueOf(obj)
	let f = $.unsafePointerAt($.wideUintAdd(ov.Pointer(), fld.Offset))
	return reflect.NewAt($.pointerValueOrNil(fld.Type)!, f)
}

export async function newAtOffsets(): globalThis.Promise<void> {
	let typ = reflect.TypeOf($.structInterfaceValue((pt.value).clone(), "main.T", "main.T"))
	let [fld, ] = ((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByName("Mbr2"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.StructField, boolean])
	fieldValue($.interfaceValue(pt, "*main.T", /* @__PURE__ */ $.pointerType("main.T")), fld).Elem().Set(reflect.ValueOf($.basicInterfaceValue(10, "int")))
	await $.println("newat-offset:", pt.value.Mbr2)

	let __goscriptTuple0: any = ((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByName("Mbr1"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.StructField, boolean])
	fld = $.assignStruct(fld, __goscriptTuple0[0])
	fieldValue($.interfaceValue(pt, "*main.T", /* @__PURE__ */ $.pointerType("main.T")), fld).Elem().Set(reflect.ValueOf("new"))
	await $.println("newat-offset:", pt.value.Mbr1, pt.value.Mbr2)

	let [sf, ] = ((__goscriptAwait = (typ !== null && (typ as any).__isVarRef !== true && ((typ as any).__goValue === undefined || (typ as any).__goType?.charCodeAt(0) !== 42) ? (typ as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(typ)).FieldByName("S"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.StructField, boolean])
	let [yf, ] = ((__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(sf.Type).FieldByName("Y"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [reflect.StructField, boolean])
	let ov = reflect.ValueOf($.interfaceValue(pt, "*main.T", /* @__PURE__ */ $.pointerType("main.T")))
	reflect.NewAt($.pointerValueOrNil(yf.Type)!, $.unsafePointerAt($.wideUintAdd(($.wideUintAdd(ov.Pointer(), sf.Offset)), yf.Offset))).Elem().SetString("sub")
	await $.println("newat-offset:", pt.value.S.Y)

	let local = new T()
	fieldValue($.interfaceValue(local, "*main.T", /* @__PURE__ */ $.pointerType("main.T")), fld).Elem().SetString("loc")
	await $.println("newat-offset:", $.pointerValue<T>(local).Mbr1)

	let v = $.varRef(3)
	reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic0()))!, $.unsafePointerAt(reflect.ValueOf($.interfaceValue(v, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))).Pointer())).Elem().SetInt(4n)
	await $.println("newat-offset:", v.value)
}

export async function main(): globalThis.Promise<void> {
	let local = $.varRef(41)
	reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic0()))!, $.unsafePointer(local, __goscriptStatic1())).Elem().SetInt(42n)
	await $.println("newat-local:", local.value)

	class holder {
		public declare Count: number

		constructor(init?: Partial<{Count?: number}>, __goscriptValue?: boolean) {
			this.Count = init?.Count ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): holder {
			return new holder(this, true)
		}

		public __goscriptAssign(source: holder): this {
			this.Count = source.Count
			return this
		}

		static __typeInfo = __goscriptType2 ??= $.registerStructType(
			"main.holder",
			() => new holder(),
			[],
			holder,
			() => [/* @__PURE__ */ $.structField("Count", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
		)
	}
	let h = $.markAsStructValue(new holder({Count: 5}))
	reflect.NewAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic0()))!, $.unsafePointer($.fieldRef(h, "Count"), __goscriptStatic1())).Elem().SetInt(6n)
	await $.println("newat-field:", h.Count)

	let buf = new Uint8Array([1, 2, 3, 4]) as $.Slice<number>
	let bytes = reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic3()))!, $.unsafePointer($.indexRef(buf!, 1), __goscriptStatic4()), 2)
	await $.println("bytes:", bytes.Len(), bytes.Cap(), bytes.Index(0).Uint(), bytes.Index(1).Uint())
	bytes.Index(0).SetUint(9n)
	bytes.Index(1).SetUint(8n)
	await $.println("buf:", $.typedSliceIndex(buf!, 0), $.typedSliceIndex(buf!, 1), $.typedSliceIndex(buf!, 2), $.typedSliceIndex(buf!, 3))

	let ints = $.arrayToSlice<number>([10, 20, 30, 40])
	let intSlice = reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic0()))!, $.unsafePointer($.indexRef(ints!, 1), __goscriptStatic1()), 2)
	intSlice.Index(1).SetInt(77n)
	await $.println("ints:", $.plainSliceIndex(ints!, 0), $.plainSliceIndex(ints!, 1), $.plainSliceIndex(ints!, 2), $.plainSliceIndex(ints!, 3), intSlice.Len(), intSlice.Cap())

	let empty = reflect.SliceAt($.pointerValueOrNil(reflect.TypeFor(__goscriptStatic0()))!, $.unsafePointer(null, __goscriptStatic1()), 0)
	await $.println("empty:", empty.IsNil(), empty.Len(), empty.Cap())

	await newAtOffsets()

	await $.println("reflect_slice_at test finished")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({ size: 8, align: 8, kind: "scalar", scalar: "int" })
}

var __goscriptType2: any

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("uint8"), zero: () => 0 }})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ({ size: 1, align: 1, kind: "scalar", scalar: "uint8" })
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

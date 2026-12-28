// Generated file based on reflect_recover_value_error.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export function field(v: reflect.Value): string {
	let s = ""
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					let [, isErr] = $.typeAssertTuple<reflect.ValueError | $.VarRef<reflect.ValueError> | null>(r, /* @__PURE__ */ $.pointerType("reflect.ValueError"))
					s = (fmt.Sprint("recovered: ", isErr, " ", r) as string)
				}
			}
		})() })
		const __goscriptReturn0: string = v.Field(0).String()
		s = __goscriptReturn0
		__defer.dispose()
		return s
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return s
}

export async function main(): globalThis.Promise<void> {
	class T {
		public declare S: string

		constructor(init?: Partial<{S?: string}>, __goscriptValue?: boolean) {
			this.S = init?.S ?? ("" as string)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): T {
			return new T(this, true)
		}

		public __goscriptAssign(source: T): this {
			this.S = source.S
			return this
		}

		static __typeInfo = __goscriptType0 ??= $.registerStructType(
			"main.T",
			() => new T(),
			[],
			T,
			() => [/* @__PURE__ */ $.structField("S", /* @__PURE__ */ $.basicType("string"), [0], 0, true)]
		)
	}
	await $.println(field(reflect.ValueOf($.structInterfaceValue($.markAsStructValue(new T({S: "ok"})), "main.T", "main.T"))))
	await $.println(field($.markAsStructValue(new reflect.Value())))

	// what may be set, and what a field that is not exported allows
	class inner {
		public declare E: number

		constructor(init?: Partial<{E?: number}>, __goscriptValue?: boolean) {
			this.E = init?.E ?? (0 as number)
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): inner {
			return new inner(this, true)
		}

		public __goscriptAssign(source: inner): this {
			this.E = source.E
			return this
		}

		static __typeInfo = __goscriptType1 ??= $.registerStructType(
			"main.inner",
			() => new inner(),
			[],
			inner,
			() => [/* @__PURE__ */ $.structField("E", /* @__PURE__ */ $.basicType("int"), [0], 0, true)]
		)
	}
	class U {
		public declare X: number

		public declare y: string

		public declare inner: inner

		constructor(init?: Partial<{X?: number, y?: string, inner?: inner}>, __goscriptValue?: boolean) {
			this.X = init?.X ?? (0 as number)
			this.y = init?.y ?? ("" as string)
			this.inner = init?.inner ? $.markAsStructValue($.cloneStructValue(init.inner)) : $.markAsStructValue(new inner())
			;(this as any).__goStructValue = __goscriptValue === true
		}

		public clone(): U {
			return new U(this, true)
		}

		public __goscriptAssign(source: U): this {
			this.X = source.X
			this.y = source.y
			$.assignStruct(this.inner, source.inner)
			return this
		}

		static __typeInfo = __goscriptType2 ??= $.registerStructType(
			"main.U",
			() => new U(),
			[],
			U,
			() => [/* @__PURE__ */ $.structField("X", /* @__PURE__ */ $.basicType("int8"), [0], 0, true), /* @__PURE__ */ $.structField("y", /* @__PURE__ */ $.basicType("string"), [1], 8, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_recover_value_error" }), /* @__PURE__ */ $.structField("inner", "main.inner", [2], 24, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_recover_value_error", anonymous: true })]
		)
	}
	let u = $.varRef($.markAsStructValue(new U({y: "q"})))
	let v = reflect.ValueOf($.interfaceValue(u, "*main.U", /* @__PURE__ */ $.pointerType("main.U"))).Elem()
	let x = v.Field(0)
	let y = v.Field(1)
	let e = v.Field(2).Field(0)
	fmt.Println(x.CanSet(), y.CanSet(), y.CanInterface(), y.CanAddr(), e.CanSet(), $.structInterfaceValue(y, "reflect.Value", __goscriptStatic3()))
	fmt.Println(reflect.ValueOf($.structInterfaceValue($.markAsStructValue($.cloneStructValue(u.value)), "main.U", "main.U")).Field(0).CanSet(), reflect.ValueOf($.interfaceValue($.arrayToSlice<number>([1]), "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).Index(0).CanSet())
	x.SetInt(300n)
	e.SetInt(5n)
	fmt.Println($.basicInterfaceValue(u.value.X, "int8"), $.basicInterfaceValue(u.value.inner.E, "int"))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<(() => void) | null>([$.functionValue(() => {
		reflect.ValueOf($.basicInterfaceValue(1, "int")).SetInt(2n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		reflect.ValueOf($.structInterfaceValue($.markAsStructValue($.cloneStructValue(u.value)), "main.U", "main.U")).Field(0).Set(reflect.ValueOf($.basicInterfaceValue(1, "int8")))
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		x.SetString("a")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		x.Set(y)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		y.SetString("x")
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		y.Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		v.Field(9)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		$.markAsStructValue(new reflect.Value()).Type()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		$.markAsStructValue(new reflect.Value()).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		reflect.ValueOf("a").Int()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo)), $.functionValue(() => {
		reflect.ValueOf($.basicInterfaceValue(1, "int")).Len()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let f = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as (() => void) | null)
		void (() => {
			const __defer = new $.DisposableStack()
			try {
				__defer.defer(() => { (() => {
					fmt.Println($.recover())
				})() })
				f!()
			} catch (e) {
				__defer.disposePanic(e)
				if (!$.recovered(e)) {
					throw e
				}
			} finally {
				__defer.dispose()
			}
		})()
	}
}

var __goscriptType0: any

var __goscriptType1: any

var __goscriptType2: any

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods("reflect.Value", "reflect.Value", () => [$.methodSignature("Addr", [], ["reflect.Value"]), $.methodSignature("Bool", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("Call", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CallSlice", [["in", /* @__PURE__ */ $.sliceType("reflect.Value")]], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("CanAddr", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanComplex", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanConvert", [["t", "reflect.Type"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanFloat", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInt", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanInterface", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanSet", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("CanUint", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Clear"), $.methodSignature("Close"), $.methodSignature("Comparable", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Complex", [], [/* @__PURE__ */ $.basicType("complex128")]), $.methodSignature("Convert", [["t", "reflect.Type"]], ["reflect.Value"]), $.methodSignature("Elem", [], ["reflect.Value"]), $.methodSignature("Equal", [["u", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Field", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("FieldByIndex", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value"]), $.methodSignature("FieldByIndexErr", [["index", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"))]], ["reflect.Value", "error"]), $.methodSignature("FieldByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("FieldByNameFunc", [["match", ({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)]], ["reflect.Value"]), $.methodSignature("Fields", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.StructField", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Float", [], [/* @__PURE__ */ $.basicType("float64")]), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Index", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Int", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("Interface", [], [["i", { kind: $.TypeKind.Interface, methods: [] }]]), $.methodSignature("InterfaceData", [], [/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("uintptr"), 2)]), $.methodSignature("IsNil", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsValid", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Kind", [], [/* @__PURE__ */ $.basicType("uint", "reflect.Kind")]), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("MapIndex", [["key", "reflect.Value"]], ["reflect.Value"]), $.methodSignature("MapKeys", [], [/* @__PURE__ */ $.sliceType("reflect.Value")]), $.methodSignature("MapRange", [], [/* @__PURE__ */ $.pointerType("reflect.MapIter")]), $.methodSignature("Method", [["i", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("MethodByName", [["name", /* @__PURE__ */ $.basicType("string")]], ["reflect.Value"]), $.methodSignature("Methods", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Method", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("NumField", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("NumMethod", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("OverflowComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowFloat", [["x", /* @__PURE__ */ $.basicType("float64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowInt", [["x", /* @__PURE__ */ $.basicType("int64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("OverflowUint", [["x", /* @__PURE__ */ $.basicType("uint64")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Pointer", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("Recv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Send", [["x", "reflect.Value"]]), $.methodSignature("Seq", [], [({ kind: $.TypeKind.Function, name: "iter.Seq", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Seq2", [], [({ kind: $.TypeKind.Function, name: "iter.Seq2", params: [({ kind: $.TypeKind.Function, params: ["reflect.Value", "reflect.Value"], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo)], results: [] } as $.FunctionTypeInfo)]), $.methodSignature("Set", [["x", "reflect.Value"]]), $.methodSignature("SetBool", [["x", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("SetBytes", [["x", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]]), $.methodSignature("SetCap", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetComplex", [["x", /* @__PURE__ */ $.basicType("complex128")]]), $.methodSignature("SetFloat", [["x", /* @__PURE__ */ $.basicType("float64")]]), $.methodSignature("SetInt", [["x", /* @__PURE__ */ $.basicType("int64")]]), $.methodSignature("SetIterKey", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetIterValue", [["iter", /* @__PURE__ */ $.pointerType("reflect.MapIter")]]), $.methodSignature("SetLen", [["n", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("SetMapIndex", [["key", "reflect.Value"], ["elem", "reflect.Value"]]), $.methodSignature("SetPointer", [["x", /* @__PURE__ */ $.basicType("unsafe.Pointer")]]), $.methodSignature("SetString", [["x", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetUint", [["x", /* @__PURE__ */ $.basicType("uint64")]]), $.methodSignature("SetZero"), $.methodSignature("Slice", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("Slice3", [["i", /* @__PURE__ */ $.basicType("int")], ["j", /* @__PURE__ */ $.basicType("int")], ["k", /* @__PURE__ */ $.basicType("int")]], ["reflect.Value"]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("TryRecv", [], [["x", "reflect.Value"], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("TrySend", [["x", "reflect.Value"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Type", [], ["reflect.Type"]), $.methodSignature("Uint", [], [/* @__PURE__ */ $.basicType("uint64")]), $.methodSignature("UnsafeAddr", [], [/* @__PURE__ */ $.basicType("uintptr")]), $.methodSignature("UnsafePointer", [], [/* @__PURE__ */ $.basicType("unsafe.Pointer")])]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

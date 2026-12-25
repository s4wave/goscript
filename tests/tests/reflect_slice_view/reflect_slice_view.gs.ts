// Generated file based on reflect_slice_view.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export type embeddedItems = $.Slice<number>

$.registerNamedType("main.embeddedItems", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")));

export class item {
	public declare name: string

	constructor(__goscriptValue?: boolean, name$?: string) {
		this.name = name$ ?? ""
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): item {
		return new item(true, this.name)
	}

	public __goscriptAssign(source: item): this {
		this.name = source.name
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.item",
		() => new item(),
		[],
		item,
		() => [/* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" })]
	)
}

export class inner {
	public declare Items: $.Slice<number>

	constructor(__goscriptValue?: boolean, Items$?: $.Slice<number>) {
		this.Items = Items$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): inner {
		return new inner(true, this.Items)
	}

	public __goscriptAssign(source: inner): this {
		this.Items = source.Items
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.inner",
		() => new inner(),
		[],
		inner,
		() => [/* @__PURE__ */ $.structField("Items", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true)]
	)
}

export class holder {
	public declare Items: $.Slice<number>

	public declare Array: number[]

	public declare Name: string

	public declare items: $.Slice<number>

	public declare array: number[]

	public declare name: string

	public declare counts: globalThis.Map<string, number> | null

	public declare count: number

	public declare inner: inner

	public declare embeddedItems: embeddedItems

	constructor(__goscriptValue?: boolean, Items$?: $.Slice<number>, Array$?: number[], Name$?: string, items$?: $.Slice<number>, array$?: number[], name$?: string, counts$?: globalThis.Map<string, number> | null, count$?: number, inner$?: inner, embeddedItems$?: embeddedItems) {
		this.Items = Items$ ?? (null! as $.Slice<number>)
		this.Array = Array$ ?? $.arrayValue(globalThis.Array.from({ length: 4 }, () => 0))
		this.Name = Name$ ?? ""
		this.items = items$ ?? (null! as $.Slice<number>)
		this.array = array$ ?? $.arrayValue(globalThis.Array.from({ length: 4 }, () => 0))
		this.name = name$ ?? ""
		this.counts = counts$ ?? (null! as globalThis.Map<string, number> | null)
		this.count = count$ ?? 0
		this.inner = inner$ ?? new inner(true)
		this.embeddedItems = embeddedItems$ ?? (null! as embeddedItems)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): holder {
		return new holder(true, this.Items, $.cloneArrayValue(this.Array, __goscriptStatic0()), this.Name, this.items, $.cloneArrayValue(this.array, __goscriptStatic0()), this.name, this.counts, this.count, this.inner.clone(), this.embeddedItems)
	}

	public __goscriptAssign(source: holder): this {
		this.Items = source.Items
		this.Array = $.assignFieldValue(this.Array, source.Array, __goscriptStatic0())
		this.Name = source.Name
		this.items = source.items
		this.array = $.assignFieldValue(this.array, source.array, __goscriptStatic0())
		this.name = source.name
		this.counts = source.counts
		this.count = source.count
		this.inner.__goscriptAssign(source.inner)
		this.embeddedItems = source.embeddedItems
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.holder",
		() => new holder(),
		[],
		holder,
		() => [/* @__PURE__ */ $.structField("Items", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [0], 0, true), /* @__PURE__ */ $.structField("Array", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4), [1], 24, true), /* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [2], 56, true), /* @__PURE__ */ $.structField("items", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")), [3], 72, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" }), /* @__PURE__ */ $.structField("array", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4), [4], 96, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" }), /* @__PURE__ */ $.structField("name", /* @__PURE__ */ $.basicType("string"), [5], 128, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" }), /* @__PURE__ */ $.structField("counts", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int")), [6], 144, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" }), /* @__PURE__ */ $.structField("count", /* @__PURE__ */ $.basicType("int"), [7], 152, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view" }), /* @__PURE__ */ $.structField("inner", "main.inner", [8], 160, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view", anonymous: true }), /* @__PURE__ */ $.structField("embeddedItems", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int"), "main.embeddedItems"), [9], 184, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/reflect_slice_view", anonymous: true })]
	)
}

export function names(s: $.Slice<item | $.VarRef<item> | null>): string {
	let r = ""
	for (let __goscriptRangeTarget0 = s, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let it = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as item | $.VarRef<item> | null)
		if (it == null) {
			r += "nil "
			continue
		}
		r += $.pointerValue<item>(it).name + " "
	}
	return r
}

export async function access(name: string, v: reflect.Value): globalThis.Promise<void> {
	await $.println(name, (__goscriptAwait = $.pointerValue<Exclude<reflect.Type, null>>(v.Type()).String(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), v.CanAddr(), v.CanSet(), v.CanInterface())
}

export function message(f: (() => void) | null): string {
	let text = ""
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				const __goscriptTypeSwitchValue = $.recover()
				switch ($.typeSwitchCase(__goscriptTypeSwitchValue, __goscriptStatic1())) {
					case 0:
						{
							let r: string = $.typeAssert<string>(__goscriptTypeSwitchValue, /* @__PURE__ */ $.basicType("string")).value
							text = r
						}
						break
					case 1:
						{
							let r: $.GoError = $.typeAssert<$.GoError>(__goscriptTypeSwitchValue, "error").value
							text = ((r !== null && (r as any).__isVarRef !== true && ((r as any).__goValue === undefined || (r as any).__goType?.charCodeAt(0) !== 42) ? (r as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(r)).Error() as string)
						}
						break
				}
			}
		})() })
		f!()
		const __goscriptReturn0: string = "no panic"
		text = __goscriptReturn0
		__defer.dispose()
		return text
	} catch (e) {
		__defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		__defer.dispose()
	}
	return text
}

export async function derived(): globalThis.Promise<void> {
	let h = new holder(false, $.makeSlice<number>(2, 5, "number"), undefined, "hello", $.arrayToSlice<number>([1, 2, 3]), undefined, "world", $.makeMap<string, number>([["a", 1]]), undefined, undefined, ($.arrayToSlice<number>([1, 2, 3]) as embeddedItems))
	let v = reflect.ValueOf($.interfaceValue(h, "*main.holder", /* @__PURE__ */ $.pointerType("main.holder"))).Elem()
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["Items", "Array", "items", "array", "embeddedItems"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let name = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		let field = v.FieldByName(name)
		await access(name, field)
		await access(name + " Slice", field.Slice(0, 2))
		await access(name + " Slice Index", field.Slice(0, 2).Index(0))
		await access(name + " Slice3", field.Slice3(0, 1, 2))
		await $.println(field.Slice3(0, 1, 2).Len(), field.Slice3(0, 1, 2).Cap())
	}
	for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["Name", "name"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let name = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
		await access(name + " Slice", v.FieldByName(name).Slice(1, 3))
		await access(name + " Index", v.FieldByName(name).Index(1))
	}
	let counts = v.FieldByName("counts")
	await access("MapIndex", counts.MapIndex(reflect.ValueOf("a")))
	await access("MapKeys", $.plainSliceIndex(counts.MapKeys()!, 0))
	let iter = counts.MapRange()
	void (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(iter)))
	await access("MapIter Key", (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Key() : reflect.MapIter.prototype.Key.call($.pointerValue<reflect.MapIter>(iter))))
	await access("MapIter Value", (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(iter))))
	void (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Reset(counts) : reflect.MapIter.prototype.Reset.call($.pointerValue<reflect.MapIter>(iter), counts))
	void (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Next() : reflect.MapIter.prototype.Next.call($.pointerValue<reflect.MapIter>(iter)))
	await access("MapIter Reset", (iter !== null && (iter as any).__isVarRef !== true && (iter as any).__goValue === undefined ? ((iter as any) as reflect.MapIter).Value() : reflect.MapIter.prototype.Value.call($.pointerValue<reflect.MapIter>(iter))))
	let exported = reflect.ValueOf($.interfaceValue($.makeMap<string, number>([["world", 1]]), "map[string]int", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("int"))))
	await access("MapIndex key", exported.MapIndex(v.FieldByName("name")))
	await access("Convert", v.FieldByName("count").Convert($.pointerValueOrNil(reflect.TypeOf($.basicInterfaceValue(0n, "int64")))!))
	await access("Addr", v.FieldByName("count").Addr())
	await access("Addr Elem", v.FieldByName("count").Addr().Elem())
	await access("Addr Elem embedded", v.FieldByName("inner").Addr().Elem().Field(0))

	// The capacity bounds a slice, and only an addressable array slices.
	let items = v.FieldByName("Items")
	await $.println(items.Slice(1, 5).Len(), items.Slice(1, 5).Cap())
	await $.println(reflect.ValueOf($.interfaceValue(null, "[]int", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")))).Slice(0, 0).IsNil())
	await $.println(message($.functionValue(() => {
		items.Slice(1, 6)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		items.Slice3(1, 2, 6)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		items.Slice(-1, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		v.FieldByName("Name").Slice(0, 9)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		reflect.ValueOf($.interfaceValue($.arrayValue(globalThis.Array.from({ length: 3 }, () => 0)), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))).Slice(0, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		reflect.ValueOf($.interfaceValue($.arrayValue(globalThis.Array.from({ length: 3 }, () => 0)), "[3]int", /* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 3))).Slice3(0, 1, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		reflect.ValueOf("abc").Slice3(0, 1, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		reflect.ValueOf($.basicInterfaceValue(1, "int")).Slice(0, 1)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		v.FieldByName("items").Slice(0, 1).Interface()
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
	await $.println(message($.functionValue(() => {
		v.FieldByName("items").Slice(0, 1).Index(0).SetInt(9n)
	}, ({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))))
}

export async function main(): globalThis.Promise<void> {
	let a = new item(false, "a")
	let b = new item(false, "b")
	let c = new item(false, "c")

	// a slice of a slice shares its elements: writes through it are seen
	let s: $.VarRef<$.Slice<item | $.VarRef<item> | null>> = $.varRef($.arrayToSlice<item | $.VarRef<item> | null>([a, b, c]))
	let sv = reflect.ValueOf($.interfaceValue(s, "*[]*main.item", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.item"))))).Elem()
	sv.Slice(0, 2).Index(0).Set(reflect.ValueOf($.interfaceValue(c, "*main.item", /* @__PURE__ */ $.pointerType("main.item"))))
	await $.println("set through slice:", names(s.value))

	// deleting with an overlapping copy, as slices.Delete does
	s.value = $.arrayToSlice<item | $.VarRef<item> | null>([a, b, c])
	sv = reflect.ValueOf($.interfaceValue(s, "*[]*main.item", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.item"))))).Elem()
	let n = reflect.Copy(sv.Slice(0, 2), sv.Slice(1, 3))
	sv.Index(2).SetZero()
	sv.Set(sv.Slice(0, 2))
	await $.println("delete first:", n, $.sliceLen(s.value), names(s.value))

	// inserting with an overlapping copy, toward the end
	s.value = $.arrayToSlice<item | $.VarRef<item> | null>([a, b, null])
	sv = reflect.ValueOf($.interfaceValue(s, "*[]*main.item", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("main.item"))))).Elem()
	reflect.Copy(sv.Slice(1, 3), sv.Slice(0, 2))
	sv.Index(0).Set(reflect.ValueOf($.interfaceValue(c, "*main.item", /* @__PURE__ */ $.pointerType("main.item"))))
	await $.println("insert first:", names(s.value))

	// strings and ints too
	let ss: $.VarRef<$.Slice<string>> = $.varRef($.arrayToSlice<string>(["x", "y", "z"]))
	let ssv = reflect.ValueOf($.interfaceValue(ss, "*[]string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))))).Elem()
	reflect.Copy(ssv.Slice(0, 2), ssv.Slice(1, 3))
	await $.println("strings:", $.plainSliceIndex(ss.value!, 0), $.plainSliceIndex(ss.value!, 1), $.plainSliceIndex(ss.value!, 2))

	// a slice of an array shares the array
	let arr = $.varRef($.arrayValue(["p", "q", "r"]))
	let av = reflect.ValueOf($.interfaceValue(arr, "*[3]string", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("string"), 3)))).Elem()
	av.Slice(1, 3).Index(0).SetString("Q")
	await $.println("array:", arr.value[0], arr.value[1], arr.value[2], av.Slice(1, 3).Kind() == 23)

	await derived()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (/* @__PURE__ */ $.arrayType(/* @__PURE__ */ $.basicType("int"), 4))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.typeSwitchSite([/* @__PURE__ */ $.basicType("string"), "error"]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await main()
}

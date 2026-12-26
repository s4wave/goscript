// Generated file based on json_value.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class Person {
	public declare Name: string

	public declare Age: number

	public declare Active: boolean

	constructor(__goscriptValue?: boolean, Name$?: string, Age$?: number, Active$?: boolean) {
		this.Name = Name$ ?? ""
		this.Age = Age$ ?? 0
		this.Active = Active$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Person {
		return new Person(true, this.Name, this.Age, this.Active)
	}

	public __goscriptAssign(source: Person): this {
		this.Name = source.Name
		this.Age = source.Age
		this.Active = source.Active
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Person",
		() => new Person(),
		[],
		Person,
		() => [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true, { tag: "json:\"name\"" }), /* @__PURE__ */ $.structField("Age", /* @__PURE__ */ $.basicType("int"), [1], 16, true, { tag: "json:\"age\"" }), /* @__PURE__ */ $.structField("Active", /* @__PURE__ */ $.basicType("bool"), [2], 24, true, { tag: "json:\"active\"" })]
	)
}

export async function main(): globalThis.Promise<void> {
	let p = new Person(true, "Alice", 30, true)
	let v = reflect.ValueOf($.structInterfaceValue(p, "main.Person", "main.Person"))
	let t = v.Type()

	await $.println("Type:", (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	await $.println("Kind:", reflect.Kind_String((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Kind(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)))
	await $.println("NumField:", (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).NumField(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))

	for (let i = 0; i < (__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).NumField(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait); i++) {
		let sf = $.markAsStructValue($.cloneStructValue(((__goscriptAwait = (t !== null && (t as any).__isVarRef !== true && ((t as any).__goValue === undefined || (t as any).__goType?.charCodeAt(0) !== 42) ? (t as Exclude<reflect.Type, null>) : $.pointerValue<Exclude<reflect.Type, null>>(t)).Field(i), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as reflect.StructField)))
		let fv = v.Field(i)

		await $.println("Field", i, ":", sf.Name)
		await $.println("  FieldValue Kind:", reflect.Kind_String(fv.Kind()))
		await $.println("  FieldValue CanInterface:", fv.CanInterface())

		switch (fv.Kind()) {
			case reflect.String:
			{
				await $.println("  Value:", fv.String())
				break
			}
			case reflect.Int:
			case reflect.Int8:
			case reflect.Int16:
			case reflect.Int32:
			case reflect.Int64:
			{
				await $.println("  Value:", fv.Int())
				break
			}
			case reflect.Bool:
			{
				await $.println("  Value:", fv.Bool())
				break
			}
		}
	}
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

// Generated file based on reflect_struct_basic.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as reflect from "@goscript/reflect/index.js"

export class Person {
	public declare Name: string

	public declare Age: number

	constructor(__goscriptValue?: boolean, Name$?: string, Age$?: number) {
		this.Name = Name$ ?? ""
		this.Age = Age$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Person {
		return new Person(true, this.Name, this.Age)
	}

	public __goscriptAssign(source: Person): this {
		this.Name = source.Name
		this.Age = source.Age
		return this
	}

	static __typeInfo = $.registerStructType(
		"main.Person",
		() => new Person(),
		[],
		Person,
		() => [/* @__PURE__ */ $.structField("Name", /* @__PURE__ */ $.basicType("string"), [0], 0, true), /* @__PURE__ */ $.structField("Age", /* @__PURE__ */ $.basicType("int"), [1], 16, true)]
	)
}

export async function main(): globalThis.Promise<void> {
	let p = new Person(true, "Alice", 30)
	let v = reflect.ValueOf($.structInterfaceValue(p, "main.Person", "main.Person"))
	if (v.Kind() == 25) {
		let f = v.Field(0)
		fmt.Println(f.String())
	}
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

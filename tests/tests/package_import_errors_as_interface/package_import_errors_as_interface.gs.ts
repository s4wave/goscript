// Generated file based on package_import_errors_as_interface.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as errors from "@goscript/errors/index.js"

export type healthError = {
	Error(): string
	Health(): string
}

$.registerInterfaceType(
	"main.healthError",
	null,
	() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }, { name: "Health", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }] }]
);

export class wrappedHealthError {
	public declare err: $.GoError

	constructor(__goscriptValue?: boolean, err$?: $.GoError) {
		this.err = err$ ?? (null! as $.GoError)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrappedHealthError {
		return new wrappedHealthError(true, this.err)
	}

	public __goscriptAssign(source: wrappedHealthError): this {
		this.err = $.assignFieldValue(this.err, source.err)
		return this
	}

	public Error(): string {
		const e: wrappedHealthError | $.VarRef<wrappedHealthError> | null = this;
		return ($.pointerValue<Exclude<$.GoError, null>>($.pointerValue<wrappedHealthError>(e).err).Error() as string)
	}

	public Health(): string {
		const e: wrappedHealthError | $.VarRef<wrappedHealthError> | null = this;
		return "closed"
	}

	public Unwrap(): $.GoError {
		const e: wrappedHealthError | $.VarRef<wrappedHealthError> | null = this;
		return $.pointerValue<wrappedHealthError>(e).err
	}

	static __typeInfo = $.registerStructType(
		"main.wrappedHealthError",
		() => new wrappedHealthError(),
		() => [{ name: "Error", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Health", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("string") }], pointerReceiver: true }, { name: "Unwrap", args: [], returns: [{ type: "error" }], pointerReceiver: true }],
		wrappedHealthError,
		() => [{ name: "err", key: "err", type: "error" }]
	)
}

export async function main(): globalThis.Promise<void> {
	let err = (() => { const __goscriptLiteralField0 = errors.New("root"); return new wrappedHealthError(false, __goscriptLiteralField0) })()

	let target: $.VarRef<healthError | null> = $.varRef(null! as healthError | null)
	let ok = errors.As($.pointerValueOrNil($.interfaceValue<$.GoError>(err, "*main.wrappedHealthError", /* @__PURE__ */ $.pointerType("main.wrappedHealthError")))!, $.interfaceValue(target, "*main.healthError", /* @__PURE__ */ $.pointerType("main.healthError")))
	await $.println("matched:", ok)
	if (ok) {
		await $.println("health:", (__goscriptAwait = $.pointerValue<Exclude<healthError, null>>(target.value).Health(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}

	let healthTarget: $.VarRef<any> = $.varRef(null! as any)
	ok = errors.As($.pointerValueOrNil($.interfaceValue<$.GoError>(err, "*main.wrappedHealthError", /* @__PURE__ */ $.pointerType("main.wrappedHealthError")))!, $.interfaceValue(healthTarget, "*interface{Health() string}", /* @__PURE__ */ $.pointerType({ kind: $.TypeKind.Interface, methods: [$.methodSignature("Health", [], [/* @__PURE__ */ $.basicType("string")])] })))
	await $.println("anonymous matched:", ok)
	if (ok) {
		await $.println("anonymous health:", (__goscriptAwait = $.pointerValue<any>(healthTarget.value).Health(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

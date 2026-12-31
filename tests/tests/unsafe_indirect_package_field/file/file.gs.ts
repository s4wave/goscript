// Generated file based on file.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"
import * as stamp from "@goscript/github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/stamp/index.js"

$.registerTypePackagePath("github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/file", ["file.File"])

export class File {
	public declare Mu: sync.Mutex

	public declare Saved: stamp.Stamp

	public declare Names: $.Slice<string>

	constructor(__goscriptValue?: boolean, Mu$?: sync.Mutex, Saved$?: stamp.Stamp, Names$?: $.Slice<string>) {
		this.Mu = Mu$ ?? $.markAsStructValue(new sync.Mutex())
		this.Saved = Saved$ ?? new stamp.Stamp(true)
		this.Names = Names$ ?? (null! as $.Slice<string>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): File {
		return new File(true, $.markAsStructValue($.cloneStructValue(this.Mu)), this.Saved.clone(), this.Names)
	}

	public __goscriptAssign(source: File): this {
		$.assignStruct(this.Mu, source.Mu)
		this.Saved.__goscriptAssign(source.Saved)
		this.Names = source.Names
		return this
	}

	static __typeInfo = $.registerStructType(
		"file.File",
		() => new File(),
		[],
		File,
		() => [{ name: "Mu", key: "Mu", type: __goscriptStatic0(), goSize: [8, 4] }, { name: "Saved", key: "Saved", type: "stamp.Stamp" }, { name: "Names", key: "Names", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")) }]
	)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

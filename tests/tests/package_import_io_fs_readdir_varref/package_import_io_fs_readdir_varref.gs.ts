// Generated file based on package_import_io_fs_readdir_varref.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fs from "@goscript/io/fs/index.js"
import * as fstest from "@goscript/testing/fstest/index.js"

export class openOnlyFS {
	public declare fsys: fstest.MapFS

	constructor(__goscriptValue?: boolean, fsys$?: fstest.MapFS) {
		this.fsys = fsys$ ?? (null! as fstest.MapFS)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): openOnlyFS {
		return new openOnlyFS(true, this.fsys)
	}

	public __goscriptAssign(source: openOnlyFS): this {
		this.fsys = source.fsys
		return this
	}

	public Open(name: string): [fs.File | null, $.GoError] {
		const o = this;
		return fstest.MapFS_Open(o.fsys, name)
	}

	static __typeInfo = $.registerStructType(
		"main.openOnlyFS",
		() => new openOnlyFS(),
		() => [{ name: "Open", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "fs.File" }, { type: "error" }] }],
		openOnlyFS,
		() => [{ name: "fsys", key: "fsys", type: "fstest.MapFS" }]
	)
}

export async function main(): globalThis.Promise<void> {
	let fsys = $.makeMap<string, fstest.MapFile | $.VarRef<fstest.MapFile> | null>([["b.txt", new fstest.MapFile(false, new Uint8Array([98]))], ["a.txt", new fstest.MapFile(false, new Uint8Array([97]))], ["dir/nested.txt", new fstest.MapFile(false, new Uint8Array([110, 101, 115, 116, 101, 100]))]])

	let __goscriptTuple0: any = await fs.ReadDir($.structInterfaceValue<fs.FS | null>(new openOnlyFS(true, fsys), "main.openOnlyFS", "main.openOnlyFS")!, ".")
	let entries: $.Slice<fs.DirEntry | null> = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	if (err != null) {
		await $.println("err:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
		return
	}
	for (let __goscriptRangeTarget0 = entries, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let entry = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as fs.DirEntry | null)
		await $.println((__goscriptAwait = (entry !== null && (entry as any).__isVarRef !== true && ((entry as any).__goValue === undefined || (entry as any).__goType?.charCodeAt(0) !== 42) ? (entry as Exclude<fs.DirEntry, null>) : $.pointerValue<Exclude<fs.DirEntry, null>>(entry)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (entry !== null && (entry as any).__isVarRef !== true && ((entry as any).__goValue === undefined || (entry as any).__goType?.charCodeAt(0) !== 42) ? (entry as Exclude<fs.DirEntry, null>) : $.pointerValue<Exclude<fs.DirEntry, null>>(entry)).IsDir(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
	}
	// The file info of the root is a pointer to a field of the open directory.
	err = await fs.WalkDir($.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys, "fstest.MapFS", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))!, ".", $.functionValue(async (path: string, d: fs.DirEntry | null, err: $.GoError): globalThis.Promise<$.GoError> => {
		await $.println(path, (__goscriptAwait = (d !== null && (d as any).__isVarRef !== true && ((d as any).__goValue === undefined || (d as any).__goType?.charCodeAt(0) !== 42) ? (d as Exclude<fs.DirEntry, null>) : $.pointerValue<Exclude<fs.DirEntry, null>>(d)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), (__goscriptAwait = (d !== null && (d as any).__isVarRef !== true && ((d as any).__goValue === undefined || (d as any).__goType?.charCodeAt(0) !== 42) ? (d as Exclude<fs.DirEntry, null>) : $.pointerValue<Exclude<fs.DirEntry, null>>(d)).IsDir(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), fs.FileMode_IsDir((__goscriptAwait = (d !== null && (d as any).__isVarRef !== true && ((d as any).__goValue === undefined || (d as any).__goType?.charCodeAt(0) !== 42) ? (d as Exclude<fs.DirEntry, null>) : $.pointerValue<Exclude<fs.DirEntry, null>>(d)).Type(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)))
		return err
	}, __goscriptStatic3()))
	await $.println("walk err:", err == null)
	let __goscriptTuple1: any = await fs.Stat($.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys, "fstest.MapFS", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))!, "b.txt")
	let info: fs.FileInfo | null = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	await $.println(fs.FormatFileInfo($.pointerValueOrNil(info)!), err == null)
	let __goscriptTuple2: any = await fs.Glob($.pointerValueOrNil($.namedValueInterfaceValue<fs.FS | null>(fsys, "fstest.MapFS", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))!, "*.txt")
	let matches: $.Slice<string> = __goscriptTuple2[0]
	err = __goscriptTuple2[1]
	await $.println($.sliceLen(matches), err == null)
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Glob: (receiver: any, ...args: any[]) => (fstest.MapFS_Glob as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Lstat: (receiver: any, ...args: any[]) => (fstest.MapFS_Lstat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Open: (receiver: any, ...args: any[]) => (fstest.MapFS_Open as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadDir: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadDir as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadFile: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadFile as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), ReadLink: (receiver: any, ...args: any[]) => (fstest.MapFS_ReadLink as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Stat: (receiver: any, ...args: any[]) => (fstest.MapFS_Stat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Sub: (receiver: any, ...args: any[]) => (fstest.MapFS_Sub as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), lstat: (receiver: any, ...args: any[]) => (fstest.MapFS_lstat as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), resolveSymlinks: (receiver: any, ...args: any[]) => (fstest.MapFS_resolveSymlinks as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ("fstest.MapFS")
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Glob", [["pattern", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string")), "error"]), $.methodSignature("Lstat", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.FileInfo", "error"]), $.methodSignature("Open", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.File", "error"]), $.methodSignature("ReadDir", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"]), $.methodSignature("ReadFile", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("ReadLink", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string"), "error"]), $.methodSignature("Stat", [["name", /* @__PURE__ */ $.basicType("string")]], ["fs.FileInfo", "error"]), $.methodSignature("Sub", [["dir", /* @__PURE__ */ $.basicType("string")]], ["fs.FS", "error"]), $.methodSignature("lstat", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("fstest.mapFileInfo"), "error"]), $.methodSignature("resolveSymlinks", [["name", /* @__PURE__ */ $.basicType("string")]], [["_", /* @__PURE__ */ $.basicType("string")], ["ok", /* @__PURE__ */ $.basicType("bool")]])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("string"), "fs.DirEntry", "error"], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

// Generated file based on stdlib_func_and_writer_variables.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as os from "@goscript/os/index.js"
import * as sort from "@goscript/sort/index.js"
import * as strings from "@goscript/strings/index.js"
import * as sync from "@goscript/sync/index.js"
import "@goscript/io/index.js"
import "@goscript/os/index.js"

export function _try(name: string, f: (() => void) | null): void {
	const __defer = new $.DisposableStack()
	try {
		__defer.defer(() => { (() => {
			{
				let r = $.recover()
				if (r != null) {
					fmt.Println(name, "PANIC", r)
				}
			}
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
}

export async function main(): globalThis.Promise<void> {
	let f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null = null! as ((_p0: number) => boolean | globalThis.Promise<boolean>) | null
	fmt.Println($.basicInterfaceValue(sort.Search(0, $.syncFunction(f)), "int"))
	_try("search", $.functionValue(() => {
		sort.Search(1, $.syncFunction(f))
	}, __goscriptStatic0()))
	f = $.functionValue((i: number): boolean => {
		return i >= 3
	}, __goscriptStatic1())
	fmt.Println($.basicInterfaceValue(sort.Search(9, $.syncFunction(f)), "int"))
	let g: ((_p0: number) => number | globalThis.Promise<number>) | null = $.functionValue((i: number): number => {
		return 4 - i
	}, __goscriptStatic2())
	fmt.Println(...(() => { const __goscriptTupleArg0 = sort.Find(9, $.syncFunction(g)); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), __goscriptTupleArg0[1]] as [any, any] })())
	let w: io.Writer | null = $.interfaceValue<io.Writer | null>(os.Stdout, "*os.File", __goscriptStatic3())
	await strings.Reader.prototype.WriteTo.call($.pointerValue<strings.Reader>(strings.NewReader("a\n")), $.pointerValueOrNil(w)!)
	await bytes.Reader.prototype.WriteTo.call($.pointerValue<bytes.Reader>(bytes.NewReader(new Uint8Array([98, 10]))), $.pointerValueOrNil(w)!)
	await bytes.Buffer.prototype.WriteTo.call($.pointerValue<bytes.Buffer>(bytes.NewBufferString("c\n")), $.pointerValueOrNil(w)!)
	await strings.Replacer.prototype.WriteString.call($.pointerValue<strings.Replacer>(strings.NewReplacer("a", "b")), $.pointerValueOrNil(w)!, "aa\n")
	let r: io.Reader | null = $.interfaceValue<io.Reader | null>(strings.NewReader("zz"), "*strings.Reader", __goscriptStatic4())
	let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg1 = await b.value.ReadFrom($.pointerValueOrNil(r)!); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int64"), (__goscriptTupleArg1[1] as any)] as [any, any] })()))
	let m = $.varRef($.markAsStructValue(new sync.Map()))
	m.value.Store($.basicInterfaceValue(1, "int"), $.basicInterfaceValue(2, "int"))
	let rf: ((k: any, v: any) => boolean | globalThis.Promise<boolean>) | null = $.functionValue((k: any, v: any): boolean => {
		fmt.Println(k, v)
		return true
	}, __goscriptStatic5())
	m.value.Range($.syncFunction(rf))
	let wg = $.varRef($.markAsStructValue(new sync.WaitGroup()))
	let gf: (() => void) | null = $.functionValue(() => {
		fmt.Println("go")
	}, __goscriptStatic0())
	wg.value.Go(gf)
	await wg.value.Wait()
	let once = $.varRef($.markAsStructValue(new sync.Once()))
	once.value.Do(gf)
	let mw: ((w: io.Writer | null) => [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>) | null = ($.functionValue(((__receiver) => (w: io.Writer | null) => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as strings.Reader).WriteTo(w) : strings.Reader.prototype.WriteTo.call($.pointerValue<strings.Reader>(__receiver), w)))(strings.NewReader("m\n")), __goscriptStatic6(), "strings.(*Reader).WriteTo-fm") as ((w: io.Writer | null) => [bigint, $.GoError] | globalThis.Promise<[bigint, $.GoError]>) | null)
	void (__goscriptAwait = mw!(w), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let c = bytes.Clone(b.value.Bytes())
	fmt.Println($.bytesToString(c))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int")], results: [/* @__PURE__ */ $.basicType("int")] } as $.FunctionTypeInfo))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.File"), "os.File", () => [$.methodSignature("Chdir", [], ["error"], true), $.methodSignature("Chmod", [["mode", /* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]], ["error"], true), $.methodSignature("Chown", [["uid", /* @__PURE__ */ $.basicType("int")], ["gid", /* @__PURE__ */ $.basicType("int")]], ["error"], true), $.methodSignature("Close", [], ["error"], true), $.methodSignature("Fd", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadDir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("Readdir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.FileInfo"), "error"], true), $.methodSignature("Readdirnames", [["n", /* @__PURE__ */ $.basicType("int")]], [["names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], ["err", "error"]], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [["ret", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("SetDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetReadDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetWriteDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("Stat", [], ["fs.FileInfo", "error"], true), $.methodSignature("Sync", [], ["error"], true), $.methodSignature("SyscallConn", [], ["syscall.RawConn", "error"], true), $.methodSignature("Truncate", [["size", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: [{ kind: $.TypeKind.Interface, methods: [] }, { kind: $.TypeKind.Interface, methods: [] }], results: [/* @__PURE__ */ $.basicType("bool")] } as $.FunctionTypeInfo))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (({ kind: $.TypeKind.Function, params: ["io.Writer"], results: [/* @__PURE__ */ $.basicType("int64"), "error"] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

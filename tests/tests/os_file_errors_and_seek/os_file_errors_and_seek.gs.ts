// Generated file based on os_file_errors_and_seek.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as fs from "@goscript/io/fs/index.js"
import * as os from "@goscript/os/index.js"
import * as strings from "@goscript/strings/index.js"
import * as syscall from "@goscript/syscall/index.js"

export function show(dir: string, n: string, err: $.GoError): void {
	let pe: $.VarRef<fs.PathError | $.VarRef<fs.PathError> | null> = $.varRef(null! as fs.PathError | $.VarRef<fs.PathError> | null)
	let en: $.VarRef<syscall.Errno> = $.varRef(0)
	let a = errors.As($.pointerValueOrNil(err)!, $.interfaceValue(pe, "**fs.PathError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("fs.PathError"))))
	let e = errors.As($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<any>(en, "*syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()))
	fmt.Printf("%s: %s | %T %t %t | ne=%t nd=%t inv=%t\n", n, strings.ReplaceAll((fmt.Sprint((err as any)) as string), dir, "$DIR"), (err as any), a, e, errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(fs.ErrNotExist)!), errors.Is($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<$.GoError>(syscall.ENOTDIR, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!), errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(os.ErrInvalid)!))
	if (a) {
		fmt.Println("  ", $.pointerValue<fs.PathError>(pe.value).Op, strings.ReplaceAll($.pointerValue<fs.PathError>(pe.value).Path, dir, "$DIR"), ($.pointerValue<fs.PathError>(pe.value).Err as any), $.comparableEqual($.pointerValue<fs.PathError>(pe.value).Err, $.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())))
	}
}

export async function testReadErrors(dir: string, file: string): globalThis.Promise<void> {
	let no = dir + "/no"
	let __goscriptTuple0: any = await os.Open(no)
	let f: os.File | $.VarRef<os.File> | null = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	show(dir, "open", err)
	fmt.Println(f == null)
	let __goscriptTuple1: any = await os.ReadFile(no)
	err = __goscriptTuple1[1]
	show(dir, "readfile", err)
	let __goscriptTuple2: any = await os.Stat(no)
	err = __goscriptTuple2[1]
	show(dir, "stat", err)
	let __goscriptTuple3: any = await os.Lstat(no)
	err = __goscriptTuple3[1]
	show(dir, "lstat", err)
	let __goscriptTuple4: any = await os.Stat(file + "/x")
	err = __goscriptTuple4[1]
	show(dir, "statnd", err)
	let __goscriptTuple5: any = await os.Readlink(file)
	err = __goscriptTuple5[1]
	show(dir, "readlink", err)
	let __goscriptTuple6: any = await os.ReadDir(no)
	err = __goscriptTuple6[1]
	show(dir, "readdir", err)
	let __goscriptTuple7: any = await os.ReadDir(file)
	err = __goscriptTuple7[1]
	show(dir, "readdirf", err)
	let __goscriptTuple8: any = await os.ReadFile(dir)
	err = __goscriptTuple8[1]
	show(dir, "readfiledir", err)
	let __goscriptTuple9: any = ((__goscriptAwait = $.pointerValue<Exclude<fs.FS, null>>(os.DirFS(dir)).Open("nope"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [fs.File | null, $.GoError])
	err = __goscriptTuple9[1]
	show(dir, "dirfs", err)
	let __goscriptTuple10: any = ((__goscriptAwait = $.pointerValue<Exclude<fs.FS, null>>(os.DirFS(dir)).Open("../x"), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [fs.File | null, $.GoError])
	err = __goscriptTuple10[1]
	show(dir, "dirfs2", err)
	fmt.Println($.namedValueInterfaceValue<any>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()), $.namedValueInterfaceValue<any>(syscall.EACCES, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()), $.namedValueInterfaceValue<any>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()))
	fmt.Println((os.NewSyscallError("x", null!) as any), (os.NewSyscallError("x", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!) as any))
}

export async function testErrno(dir: string, file: string): globalThis.Promise<void> {
	let [, err] = await os.Stat(dir + "/no")
	let en: $.VarRef<syscall.Errno> = $.varRef(0)
	fmt.Println(errors.As($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<any>(en, "*syscall.Errno", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())), en.value == 2, $.basicInterfaceValue($.int(en.value), "int"), $.basicInterfaceValue(13, "uintptr"), $.namedValueInterfaceValue<any>(en.value, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()))
	switch (en.value) {
		case syscall.EACCES:
		{
			fmt.Println("acces")
			break
		}
		case syscall.ENOENT:
		{
			fmt.Println("noent")
			break
		}
	}
	let e2: $.GoError = $.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())
	fmt.Println($.comparableEqual(e2, $.namedValueInterfaceValue<$.GoError>(en.value, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())), errors.Is($.pointerValueOrNil(e2)!, $.pointerValueOrNil(fs.ErrNotExist)!), errors.Is($.pointerValueOrNil(e2)!, $.pointerValueOrNil(fs.ErrExist)!), errors.Is($.namedValueInterfaceValue<$.GoError>(syscall.EPERM, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!, $.pointerValueOrNil(os.ErrPermission)!), errors.Is($.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!, $.pointerValueOrNil(errors.ErrUnsupported)!))
	fmt.Printf("%T %v %d %x %#v %q\n", (e2 as any), (e2 as any), (e2 as any), $.namedValueInterfaceValue<any>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()), (e2 as any), (e2 as any))
	let [to, ok] = $.typeAssertTuple<any>(e2, __goscriptStatic5())
	fmt.Println(ok && (__goscriptAwait = (to !== null && (to as any).__isVarRef !== true && ((to as any).__goValue === undefined || (to as any).__goType?.charCodeAt(0) !== 42) ? (to as any) : $.pointerValue<any>(to)).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), syscall.Errno_Temporary(syscall.EINTR), syscall.Errno_Timeout(syscall.ETIMEDOUT), __goscriptStatic6(), __goscriptStatic7())
	let m = $.makeMap<$.GoError, number>([[$.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()), 5]])
	fmt.Println($.basicInterfaceValue($.mapGet<$.GoError, number, number>(m, $.namedValueInterfaceValue<$.GoError>(en.value, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()), 0)[0], "int"))
	fmt.Println(os.IsNotExist($.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!), os.IsPermission($.pointerValueOrNil(err)!), os.IsTimeout($.namedValueInterfaceValue<$.GoError>(syscall.ETIMEDOUT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!))
	let pe = new fs.PathError({Op: "a", Path: "b", Err: $.namedValueInterfaceValue<$.GoError>(syscall.EEXIST, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())})
	fmt.Println($.interfaceValue(pe, "*fs.PathError", __goscriptStatic8()), os.IsExist($.pointerValueOrNil($.interfaceValue<$.GoError>(pe, "*fs.PathError", __goscriptStatic8()))!), (pe !== null && (pe as any).__isVarRef !== true && (pe as any).__goValue === undefined ? ((pe as any) as fs.PathError).Timeout() : fs.PathError.prototype.Timeout.call($.pointerValue<fs.PathError>(pe))), errors.Is($.pointerValueOrNil($.interfaceValue<$.GoError>(pe, "*fs.PathError", __goscriptStatic8()))!, $.namedValueInterfaceValue<$.GoError>(syscall.EEXIST, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!))
	let le = new os.LinkError({Op: "l", Old: "o", New: "n", Err: $.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())})
	fmt.Printf("%v %T %v\n", $.interfaceValue(le, "*os.LinkError", __goscriptStatic9()), $.interfaceValue(le, "*os.LinkError", __goscriptStatic9()), errors.Is($.pointerValueOrNil($.interfaceValue<$.GoError>(le, "*os.LinkError", __goscriptStatic9()))!, $.namedValueInterfaceValue<$.GoError>(syscall.ENOENT, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!))
	let se = os.NewSyscallError("s", $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!)
	fmt.Printf("%v %T %v\n", (se as any), (se as any), (errors.Unwrap($.pointerValueOrNil(se)!) as any))
	let __goscriptTuple11: any = await os.Open(file)
	let f: os.File | $.VarRef<os.File> | null = __goscriptTuple11[0]
	fmt.Println($.stringEqual((f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(f))), file))
	let __goscriptTuple12: any = await os.File.prototype.ReadAt.call($.pointerValueOrNil(f), $.makeSlice<number>(2, undefined, "byte"), -1n)
	err = __goscriptTuple12[1]
	show(dir, "readat", err)
	fmt.Println((await os.File.prototype.Close.call($.pointerValueOrNil(f)) as any))
	show(dir, "close2", await os.File.prototype.Close.call($.pointerValueOrNil(f)))
	let __goscriptTuple13: any = await os.File.prototype.Read.call($.pointerValueOrNil(f), $.makeSlice<number>(1, undefined, "byte"))
	err = __goscriptTuple13[1]
	show(dir, "readclosed", err)
	let __goscriptTuple14: any = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 0n, 0)
	err = __goscriptTuple14[1]
	show(dir, "seekclosed", err)
	let __goscriptTuple15: any = await os.File.prototype.Stat.call($.pointerValueOrNil(f))
	err = __goscriptTuple15[1]
	show(dir, "statclosed", err)
	let __goscriptTuple16: any = await os.Open("")
	err = __goscriptTuple16[1]
	show(dir, "empty", err)
	let nf: os.File | $.VarRef<os.File> | null = null! as os.File | $.VarRef<os.File> | null
	show(dir, "nil", await os.File.prototype.Close.call($.pointerValueOrNil(nf)))
}

export async function testSeek(dir: string): globalThis.Promise<void> {
	let name = dir + "/seek"
	let __goscriptTuple17: any = await os.Create(name)
	let f: os.File | $.VarRef<os.File> | null = __goscriptTuple17[0]
	let err: $.GoError = __goscriptTuple17[1]
	fmt.Println((err as any))
	fmt.Println(...(await (async () => { const __goscriptTupleArg0 = await os.File.prototype.WriteString.call($.pointerValueOrNil(f), "0123456789"); return [$.basicInterfaceValue(__goscriptTupleArg0[0], "int"), (__goscriptTupleArg0[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg1 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 0n, 1); return [$.basicInterfaceValue(__goscriptTupleArg1[0], "int64"), (__goscriptTupleArg1[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg2 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 2n, 0); return [$.basicInterfaceValue(__goscriptTupleArg2[0], "int64"), (__goscriptTupleArg2[1] as any)] as [any, any] })()))
	let b = $.makeSlice<number>(4, undefined, "byte")
	fmt.Println(...(await (async () => { const __goscriptTupleArg3 = await os.File.prototype.Read.call($.pointerValueOrNil(f), b); return [$.basicInterfaceValue(__goscriptTupleArg3[0], "int"), (__goscriptTupleArg3[1] as any)] as [any, any] })()))
	fmt.Println($.bytesToString(b))
	fmt.Println(...(await (async () => { const __goscriptTupleArg4 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 1n, 1); return [$.basicInterfaceValue(__goscriptTupleArg4[0], "int64"), (__goscriptTupleArg4[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg5 = await os.File.prototype.WriteString.call($.pointerValueOrNil(f), "ab"); return [$.basicInterfaceValue(__goscriptTupleArg5[0], "int"), (__goscriptTupleArg5[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg6 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), -3n, 2); return [$.basicInterfaceValue(__goscriptTupleArg6[0], "int64"), (__goscriptTupleArg6[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg7 = await os.File.prototype.Read.call($.pointerValueOrNil(f), b); return [$.basicInterfaceValue(__goscriptTupleArg7[0], "int"), (__goscriptTupleArg7[1] as any)] as [any, any] })()))
	fmt.Println($.bytesToString(b))
	fmt.Println(...(await (async () => { const __goscriptTupleArg8 = await os.File.prototype.Read.call($.pointerValueOrNil(f), b); return [$.basicInterfaceValue(__goscriptTupleArg8[0], "int"), (__goscriptTupleArg8[1] as any)] as [any, any] })()))
	let __goscriptTuple18: any = await os.File.prototype.Seek.call($.pointerValueOrNil(f), -1n, 0)
	err = __goscriptTuple18[1]
	fmt.Println(err != null, errors.Is($.pointerValueOrNil(err)!, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2())!))
	fmt.Println(...(await (async () => { const __goscriptTupleArg9 = await os.File.prototype.WriteAt.call($.pointerValueOrNil(f), new Uint8Array([90]), 0n); return [$.basicInterfaceValue(__goscriptTupleArg9[0], "int"), (__goscriptTupleArg9[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg10 = await os.File.prototype.ReadAt.call($.pointerValueOrNil(f), b, 8n); return [$.basicInterfaceValue(__goscriptTupleArg10[0], "int"), (__goscriptTupleArg10[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg11 = await os.File.prototype.ReadAt.call($.pointerValueOrNil(f), b, 0n); return [$.basicInterfaceValue(__goscriptTupleArg11[0], "int"), (__goscriptTupleArg11[1] as any)] as [any, any] })()))
	fmt.Println($.bytesToString(b))
	fmt.Println(...(await (async () => { const __goscriptTupleArg12 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 0n, 0); return [$.basicInterfaceValue(__goscriptTupleArg12[0], "int64"), (__goscriptTupleArg12[1] as any)] as [any, any] })()))
	let __goscriptTuple19: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(f, "*os.File", __goscriptStatic10()))!)
	let all: $.Slice<number> = __goscriptTuple19[0]
	err = __goscriptTuple19[1]
	fmt.Println($.bytesToString(all), (err as any))
	let __goscriptTuple20: any = await os.File.prototype.Stat.call($.pointerValueOrNil(f))
	let fi: os.FileInfo | null = __goscriptTuple20[0]
	err = __goscriptTuple20[1]
	fmt.Println($.basicInterfaceValue((__goscriptAwait = (fi !== null && (fi as any).__isVarRef !== true && ((fi as any).__goValue === undefined || (fi as any).__goType?.charCodeAt(0) !== 42) ? (fi as Exclude<fs.FileInfo, null>) : $.pointerValue<Exclude<fs.FileInfo, null>>(fi)).Size(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "int64"), (__goscriptAwait = (fi !== null && (fi as any).__isVarRef !== true && ((fi as any).__goValue === undefined || (fi as any).__goType?.charCodeAt(0) !== 42) ? (fi as Exclude<fs.FileInfo, null>) : $.pointerValue<Exclude<fs.FileInfo, null>>(fi)).Name(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), $.namedValueInterfaceValue<any>((__goscriptAwait = (fi !== null && (fi as any).__isVarRef !== true && ((fi as any).__goValue === undefined || (fi as any).__goType?.charCodeAt(0) !== 42) ? (fi as Exclude<fs.FileInfo, null>) : $.pointerValue<Exclude<fs.FileInfo, null>>(fi)).Mode(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), "fs.FileMode", __goscriptStatic11(), __goscriptStatic12(), __goscriptStatic13()), (err as any))
	fmt.Println((await os.File.prototype.Truncate.call($.pointerValueOrNil(f), 3n) as any), (await os.File.prototype.Close.call($.pointerValueOrNil(f)) as any))
	let __goscriptTuple21: any = await os.OpenFile(name, 1026, 0)
	f = __goscriptTuple21[0]
	err = __goscriptTuple21[1]
	fmt.Println((err as any))
	fmt.Println(...(await (async () => { const __goscriptTupleArg13 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 1n, 0); return [$.basicInterfaceValue(__goscriptTupleArg13[0], "int64"), (__goscriptTupleArg13[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg14 = await os.File.prototype.WriteString.call($.pointerValueOrNil(f), "end"); return [$.basicInterfaceValue(__goscriptTupleArg14[0], "int"), (__goscriptTupleArg14[1] as any)] as [any, any] })()))
	fmt.Println(...(await (async () => { const __goscriptTupleArg15 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 0n, 0); return [$.basicInterfaceValue(__goscriptTupleArg15[0], "int64"), (__goscriptTupleArg15[1] as any)] as [any, any] })()))
	let __goscriptTuple22: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(f, "*os.File", __goscriptStatic10()))!)
	all = __goscriptTuple22[0]
	err = __goscriptTuple22[1]
	fmt.Println($.bytesToString(all), (err as any))
	fmt.Println(...(await (async () => { const __goscriptTupleArg16 = await os.File.prototype.Seek.call($.pointerValueOrNil(f), 2n, 0); return [$.basicInterfaceValue(__goscriptTupleArg16[0], "int64"), (__goscriptTupleArg16[1] as any)] as [any, any] })()))
	let x = $.varRef(0)
	fmt.Println(...(await (async () => { const __goscriptTupleArg17 = await fmt.Fscan($.pointerValueOrNil($.interfaceValue<io.Reader | null>(bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader(" 42 "), "*strings.Reader", __goscriptStatic14())), "*bufio.Reader", /* @__PURE__ */ $.pointerType("bufio.Reader")))!, $.interfaceValue(x, "*int", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")))); return [$.basicInterfaceValue(__goscriptTupleArg17[0], "int"), (__goscriptTupleArg17[1] as any)] as [any, any] })()))
	let s = bufio.NewScanner($.interfaceValue<io.Reader | null>(f, "*os.File", __goscriptStatic10()))
	while (await (s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as bufio.Scanner).Scan() : bufio.Scanner.prototype.Scan.call(s))) {
		fmt.Println((s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as bufio.Scanner).Text() : bufio.Scanner.prototype.Text.call(s)))
	}
	fmt.Println((await os.File.prototype.Close.call($.pointerValueOrNil(f)) as any))
	let __goscriptTuple23: any = await os.OpenFile(name, 192, 0o600)
	err = __goscriptTuple23[1]
	fmt.Println(os.IsExist($.pointerValueOrNil(err)!), errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(fs.ErrExist)!))
}

export async function testAll(): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	let [dir, err] = await os.MkdirTemp("", "goscript")
	if (err != null) {
		fmt.Println((err as any))
		return
	}
	const __goscriptDeferArg0 = dir
	__defer.defer(async () => { await os.RemoveAll(__goscriptDeferArg0) })
	let file = dir + "/file"
	fmt.Println((await os.WriteFile(file, new Uint8Array([104, 101, 108, 108, 111]), 0o600) as any))
	await testReadErrors(dir, file)
	await testErrno(dir, file)
	await testSeek(dir)
}

export async function main(): globalThis.Promise<void> {
	await testAll()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)($.pointerValue(receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)($.pointerValue(receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)($.pointerValue(receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)($.pointerValue(receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno")))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({ kind: $.TypeKind.Interface, methods: [{ name: "Timeout", args: [], returns: [{ name: "_r0", type: /* @__PURE__ */ $.basicType("bool") }] }] })
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ($.namedValueInterfaceValue<any>(0, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()))
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ($.namedValueInterfaceValue<any>(9999, "syscall.Errno", __goscriptStatic3(), __goscriptStatic4(), __goscriptStatic2()))
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("fs.PathError"), "fs.PathError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unwrap", [], ["error"], true)]))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.LinkError"), "os.LinkError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Unwrap", [], ["error"], true)]))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("os.File"), "os.File", () => [$.methodSignature("Chdir", [], ["error"], true), $.methodSignature("Chmod", [["mode", /* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]], ["error"], true), $.methodSignature("Chown", [["uid", /* @__PURE__ */ $.basicType("int")], ["gid", /* @__PURE__ */ $.basicType("int")]], ["error"], true), $.methodSignature("Close", [], ["error"], true), $.methodSignature("Fd", [], [/* @__PURE__ */ $.basicType("uintptr")], true), $.methodSignature("Name", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadDir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.DirEntry"), "error"], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("Readdir", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType("fs.FileInfo"), "error"], true), $.methodSignature("Readdirnames", [["n", /* @__PURE__ */ $.basicType("int")]], [["names", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))], ["err", "error"]], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [["ret", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("SetDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetReadDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("SetWriteDeadline", [["t", "time.Time"]], ["error"], true), $.methodSignature("Stat", [], ["fs.FileInfo", "error"], true), $.methodSignature("Sync", [], ["error"], true), $.methodSignature("SyscallConn", [], ["syscall.RawConn", "error"], true), $.methodSignature("Truncate", [["size", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("Write", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ({IsDir: (receiver: any) => (fs.FileMode_IsDir as any)(($.isVarRef(receiver) ? receiver.value : receiver)), IsRegular: (receiver: any) => (fs.FileMode_IsRegular as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Perm: (receiver: any) => (fs.FileMode_Perm as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (fs.FileMode_String as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Type: (receiver: any) => (fs.FileMode_Type as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (/* @__PURE__ */ $.basicType("uint32", "fs.FileMode"))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ([$.methodSignature("IsDir", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsRegular", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Perm", [], [/* @__PURE__ */ $.basicType("uint32", "fs.FileMode")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Type", [], [/* @__PURE__ */ $.basicType("uint32", "fs.FileMode")])])
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

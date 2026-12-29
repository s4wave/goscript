// Generated file based on http_redirect_and_timeout.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as http from "@goscript/net/http/index.js"
import * as httptest from "@goscript/net/http/httptest/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import type * as url from "@goscript/net/url/index.js"

export async function show(name: string, h: http.Handler | null, r: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<void> {
	let w = httptest.NewRecorder()
	await (h !== null && (h as any).__isVarRef !== true && ((h as any).__goValue === undefined || (h as any).__goType?.charCodeAt(0) !== 42) ? (h as Exclude<http.Handler, null>) : $.pointerValue<Exclude<http.Handler, null>>(h)).ServeHTTP($.pointerValueOrNil($.interfaceValue<http.ResponseWriter | null>(w, "*httptest.ResponseRecorder", __goscriptStatic0()))!, r)
	let res = (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as httptest.ResponseRecorder).Result() : httptest.ResponseRecorder.prototype.Result.call($.pointerValue<httptest.ResponseRecorder>(w)))
	let res$: http.Response = res == null ? $.pointerTarget<http.Response>(res) : (res as any).__isVarRef === true ? (res as any).value : (res as any).__goValue === undefined ? (res as any) : $.pointerTarget<http.Response>(res)
	let __goscriptTuple0: any = await io.ReadAll($.pointerValueOrNil(((res$ as http.Response).Body as io.Reader | null))!)
	let b: $.Slice<number> = __goscriptTuple0[0]
	let body = $.bytesToString(b)
	let ct = http.Header_Get((res$ as http.Response).Header, "Content-Type")
	{
		let i = strings.Index(ct, "boundary=")
		if (i >= 0) {
			let bd = $.sliceStringOrBytes(ct, i + 9, undefined)
			body = strings.ReplaceAll(body, bd, "BOUNDARY")
			http.Header_Set((res$ as http.Response).Header, "Content-Type", strings.ReplaceAll(ct, bd, (fmt.Sprint("B", $.basicInterfaceValue($.stringLen(bd), "int")) as string)))
		}
	}
	http.Header_Del((res$ as http.Response).Header, "Date")
	fmt.Printf("%s: %d %v %q\n", name, $.basicInterfaceValue((res$ as http.Response).StatusCode, "int"), $.namedValueInterfaceValue<any>((res$ as http.Response).Header, "http.Header", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()), body)
}

export async function testRedirect(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["/x", "x", "../x?y=/../z", "", "//host/x", "http://h/a/../b", "/a/../b/", "?q", "#f", "x#f?", "/\xc3\xbc", "/<a>&\"'", "%zz", "./", "/x?u=\xc3\xbc"]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let u = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["GET", "HEAD", "POST"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
			let m = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
			await show(m + " " + u, http.RedirectHandler(u, 302), httptest.NewRequest(m, "/d/e%2Ff/g", null!))
		}
	}
}

export async function testTimeout(): globalThis.Promise<void> {
	let h = $.functionValue((d: time.Duration, then: ((w: http.ResponseWriter | null) => void) | null): http.Handler | null => {
		return $.namedValueInterfaceValue<http.Handler | null>($.namedFunction($.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
			http.Header_Set(((__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).Header(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as http.Header), "X-A", "1")
			void (__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).WriteHeader(201), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			await time.Sleep(d)
			let [, err] = await io.WriteString($.pointerValueOrNil((w as io.Writer | null))!, "late")
			fmt.Println("write", (err as any), ((__goscriptAwait = $.pointerValue<Exclude<context.Context, null>>((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Context() : http.Request.prototype.Context.call($.pointerValue<http.Request>(r)))).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as any), errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(http.ErrHandlerTimeout)!))
			{
				let [, ok] = ((__goscriptAwait = $.pointerValue<Exclude<context.Context, null>>((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Context() : http.Request.prototype.Context.call($.pointerValue<http.Request>(r)))).Deadline(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [time.Time, boolean])
				if (!ok) {
					fmt.Println("no deadline")
				}
			}
		}, __goscriptStatic4()), "http.HandlerFunc", __goscriptStatic5()), "http.HandlerFunc", __goscriptStatic6(), __goscriptStatic5(), __goscriptStatic7())
	}, __goscriptStatic8())
	await show("fast", http.TimeoutHandler($.pointerValueOrNil(h(0n, (null as ((w: http.ResponseWriter | null) => void) | null)))!, 1000000000n, "msg"), httptest.NewRequest("GET", "/", null!))
	await show("slow", http.TimeoutHandler($.pointerValueOrNil(h(60000000n, (null as ((w: http.ResponseWriter | null) => void) | null)))!, 10000000n, "msg"), httptest.NewRequest("GET", "/", null!))
	await time.Sleep(100000000n)
	await show("slow default", http.TimeoutHandler($.pointerValueOrNil(h(60000000n, (null as ((w: http.ResponseWriter | null) => void) | null)))!, 10000000n, ""), httptest.NewRequest("GET", "/", null!))
	await time.Sleep(100000000n)
	let [ctx, cancel] = context.WithCancel($.pointerValueOrNil(context.Background())!)
	$.go(async () => {
		await time.Sleep(10000000n)
		cancel!()
	})
	await show("canceled", http.TimeoutHandler($.pointerValueOrNil(h(60000000n, (null as ((w: http.ResponseWriter | null) => void) | null)))!, 1000000000n, ""), http.Request.prototype.WithContext.call($.pointerValue<http.Request>(httptest.NewRequest("GET", "/", null!)), $.pointerValueOrNil(ctx)!))
	await time.Sleep(100000000n)
	await (async () => {
		const __defer = new $.DisposableStack()
		try {
			__defer.defer(() => { (() => {
				fmt.Println($.recover())
			})() })
			await $.pointerValue<Exclude<http.Handler, null>>(http.TimeoutHandler($.pointerValueOrNil($.namedValueInterfaceValue<http.Handler | null>($.namedFunction($.functionValue((_p0: http.ResponseWriter | null, _p1: http.Request | $.VarRef<http.Request> | null) => {
				$.panic("boom")
			}, __goscriptStatic4()), "http.HandlerFunc", __goscriptStatic5()), "http.HandlerFunc", __goscriptStatic6(), __goscriptStatic5(), __goscriptStatic7()))!, 1000000000n, "")).ServeHTTP($.pointerValueOrNil($.interfaceValue<http.ResponseWriter | null>(httptest.NewRecorder(), "*httptest.ResponseRecorder", __goscriptStatic0()))!, httptest.NewRequest("GET", "/", null!))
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

export async function testMax(): globalThis.Promise<void> {
	let r = http.MaxBytesReader(null!, $.pointerValueOrNil(io.NopCloser($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic9()))!))!, 3n)
	let __goscriptTuple1: any = await io.ReadAll($.pointerValueOrNil((r as io.Reader | null))!)
	let b: $.Slice<number> = __goscriptTuple1[0]
	let err: $.GoError = __goscriptTuple1[1]
	let me: $.VarRef<http.MaxBytesError | $.VarRef<http.MaxBytesError> | null> = $.varRef(null! as http.MaxBytesError | $.VarRef<http.MaxBytesError> | null)
	fmt.Printf("%q %v %v\n", $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any), errors.As($.pointerValueOrNil(err)!, $.interfaceValue(me, "**http.MaxBytesError", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("http.MaxBytesError")))))
	fmt.Println($.basicInterfaceValue($.pointerValue<http.MaxBytesError>(me.value).Limit, "int64"))
	let tr = new http.Transport({Proxy: http.ProxyFromEnvironment})
	let cl = new http.Client({Transport: $.interfaceValue<http.RoundTripper | null>(tr, "*http.Transport", __goscriptStatic11()), CheckRedirect: $.functionValue((req: http.Request | $.VarRef<http.Request> | null, via: $.Slice<http.Request | $.VarRef<http.Request> | null>): $.GoError => {
		return http.ErrUseLastResponse
	}, __goscriptStatic10())})
	fmt.Println((($.pointerValue<http.Client>(cl).CheckRedirect!(null, null) as $.GoError) as any), $.pointerValue<http.Transport>(tr).Proxy != null)
	let p = $.varRef($.markAsStructValue(new http.Protocols()))
	p.value.SetHTTP1(true)
	let q = $.varRef($.markAsStructValue($.cloneStructValue(p.value)))
	q.value.SetHTTP2(true)
	fmt.Println($.structInterfaceValue($.markAsStructValue($.cloneStructValue(p.value)), "http.Protocols", __goscriptStatic12()), $.structInterfaceValue($.markAsStructValue($.cloneStructValue(q.value)), "http.Protocols", __goscriptStatic12()), $.markAsStructValue($.cloneStructValue(q.value)).HTTP2(), $.markAsStructValue($.cloneStructValue(p.value)).HTTP2())
	let s = new http.Server({Addr: ":0", ReadTimeout: 1000000000n, MaxHeaderBytes: 5, Protocols: p})
	fmt.Println(((s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as http.Server).Shutdown($.pointerValueOrNil(context.Background())!) : http.Server.prototype.Shutdown.call($.pointerValue<http.Server>(s), $.pointerValueOrNil(context.Background())!)) as any), ((s !== null && (s as any).__isVarRef !== true && (s as any).__goValue === undefined ? ((s as any) as http.Server).ListenAndServe() : http.Server.prototype.ListenAndServe.call($.pointerValue<http.Server>(s))) as any))
}

export async function main(): globalThis.Promise<void> {
	await testRedirect()
	await testTimeout()
	await testMax()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("httptest.ResponseRecorder"), "httptest.ResponseRecorder", () => [$.methodSignature("Flush", [], [], true), $.methodSignature("Header", [], ["http.Header"], true), $.methodSignature("Result", [], [/* @__PURE__ */ $.pointerType("http.Response")], true), $.methodSignature("Write", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteHeader", [["code", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("WriteString", [["str", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Add: (receiver: any, ...args: any[]) => (http.Header_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (http.Header_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (http.Header_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Get: (receiver: any, ...args: any[]) => (http.Header_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (http.Header_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Values: (receiver: any, ...args: any[]) => (http.Header_Values as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Write: (receiver: any, ...args: any[]) => (http.Header_Write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), WriteSubset: (receiver: any, ...args: any[]) => (http.Header_WriteSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), get: (receiver: any, ...args: any[]) => (http.Header__get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), has: (receiver: any, ...args: any[]) => (http.Header_has as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), sortedKeyValues: (receiver: any, ...args: any[]) => (http.Header_sortedKeyValues as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), write: (receiver: any, ...args: any[]) => (http.Header_write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), writeSubset: (receiver: any, ...args: any[]) => (http.Header_writeSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ("http.Header")
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["http.Header"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Values", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))]), $.methodSignature("Write", [["w", "io.Writer"]], ["error"]), $.methodSignature("WriteSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], ["error"]), $.methodSignature("get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("sortedKeyValues", [["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], [["kvs", /* @__PURE__ */ $.sliceType("http.keyValues")], ["hs", /* @__PURE__ */ $.pointerType("http.headerSorter")]]), $.methodSignature("write", [["w", "io.Writer"], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"]), $.methodSignature("writeSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, name: "http.HandlerFunc", params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({ServeHTTP: (receiver: any, ...args: any[]) => (http.HandlerFunc_ServeHTTP as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("ServeHTTP", [["w", "http.ResponseWriter"], ["r", /* @__PURE__ */ $.pointerType("http.Request")]])])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.basicType("int64", "time.Duration"), ({ kind: $.TypeKind.Function, params: ["http.ResponseWriter"], results: [] } as $.FunctionTypeInfo)], results: ["http.Handler"] } as $.FunctionTypeInfo))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("http.Request"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Request"))], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.Transport"), "http.Transport", () => [$.methodSignature("CancelRequest", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [], true), $.methodSignature("Clone", [], [/* @__PURE__ */ $.pointerType("http.Transport")], true), $.methodSignature("CloseIdleConnections", [], [], true), $.methodSignature("NewClientConn", [["ctx", "context.Context"], ["scheme", /* @__PURE__ */ $.basicType("string")], ["address", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("http.ClientConn"), "error"], true), $.methodSignature("RegisterProtocol", [["scheme", /* @__PURE__ */ $.basicType("string")], ["rt", "http.RoundTripper"]], [], true), $.methodSignature("RoundTrip", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [/* @__PURE__ */ $.pointerType("http.Response"), "error"], true)]))
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= ($.overrideTypeMethods("http.Protocols", "http.Protocols", () => [$.methodSignature("HTTP1", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("HTTP2", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("SetHTTP1", [["ok", /* @__PURE__ */ $.basicType("bool")]], [], true), $.methodSignature("SetHTTP2", [["ok", /* @__PURE__ */ $.basicType("bool")]], [], true), $.methodSignature("SetUnencryptedHTTP2", [["ok", /* @__PURE__ */ $.basicType("bool")]], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("UnencryptedHTTP2", [], [/* @__PURE__ */ $.basicType("bool")])]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

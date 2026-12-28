// Generated file based on net_http_servemux_patterns.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as http from "@goscript/net/http/index.js"
import * as httptest from "@goscript/net/http/httptest/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as context from "@goscript/context/index.js"
import type * as io from "@goscript/io/index.js"
import * as url from "@goscript/net/url/index.js"
import "@goscript/bytes/index.js"
import "@goscript/context/index.js"
import "@goscript/net/url/index.js"

export function route(label: string): http.Handler | null {
	return $.namedValueInterfaceValue<http.Handler | null>($.namedFunction($.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		let body = label + " id=" + (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).PathValue("id") : http.Request.prototype.PathValue.call($.pointerValue<http.Request>(r), "id")) + " path=" + (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).PathValue("path") : http.Request.prototype.PathValue.call($.pointerValue<http.Request>(r), "path")) + " pattern=" + $.pointerValue<http.Request>(r).Pattern
		{
			let [, err] = ((__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).Write($.stringToBytes(body)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError])
			if (err != null) {
				await $.println("write error:", (__goscriptAwait = (err !== null && (err as any).__isVarRef !== true && ((err as any).__goValue === undefined || (err as any).__goType?.charCodeAt(0) !== 42) ? (err as Exclude<$.GoError, null>) : $.pointerValue<Exclude<$.GoError, null>>(err)).Error(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait))
			}
		}
	}, ({ kind: $.TypeKind.Function, params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo)), "http.HandlerFunc", ({ kind: $.TypeKind.Function, name: "http.HandlerFunc", params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo)), "http.HandlerFunc", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2())
}

export async function serve(mux: http.ServeMux | $.VarRef<http.ServeMux> | null, req: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<void> {
	const req$: http.Request = req == null ? $.pointerTarget<http.Request>(req) : (req as any).__isVarRef === true ? (req as any).value : (req as any).__goValue === undefined ? (req as any) : $.pointerTarget<http.Request>(req)
	let rec = httptest.NewRecorder()
	let rec$: httptest.ResponseRecorder = rec == null ? $.pointerTarget<httptest.ResponseRecorder>(rec) : (rec as any).__isVarRef === true ? (rec as any).value : (rec as any).__goValue === undefined ? (rec as any) : $.pointerTarget<httptest.ResponseRecorder>(rec)
	await http.ServeMux.prototype.ServeHTTP.call($.pointerValue<http.ServeMux>(mux), $.pointerValueOrNil($.interfaceValue<http.ResponseWriter | null>(rec, "*httptest.ResponseRecorder", __goscriptStatic3()))!, req)
	await $.println((req$ as http.Request).Method, (req$ as http.Request).Host, $.pointerValue<url.URL>((req$ as http.Request).URL).Path, "->", (rec$ as httptest.ResponseRecorder).Code, bytes.Buffer.prototype.String.call($.pointerValueOrNil((rec$ as httptest.ResponseRecorder).Body)), http.Header_Get((rec !== null && (rec as any).__isVarRef !== true && (rec as any).__goValue === undefined ? ((rec as any) as httptest.ResponseRecorder).Header() : httptest.ResponseRecorder.prototype.Header.call($.pointerValue<httptest.ResponseRecorder>(rec))), "Allow"), http.Header_Get((rec !== null && (rec as any).__isVarRef !== true && (rec as any).__goValue === undefined ? ((rec as any) as httptest.ResponseRecorder).Header() : httptest.ResponseRecorder.prototype.Header.call($.pointerValue<httptest.ResponseRecorder>(rec))), "Location"))
}

export async function _get(mux: http.ServeMux | $.VarRef<http.ServeMux> | null, method: string, target: string): globalThis.Promise<void> {
	await serve(mux, httptest.NewRequest(method, target, null!))
}

export async function register(mux: http.ServeMux | $.VarRef<http.ServeMux> | null, pattern: string, handler: http.Handler | null): globalThis.Promise<void> {
	const __defer = new $.AsyncDisposableStack()
	try {
		__defer.defer(async () => { await (async () => {
			const __goscriptPanic = $.recovering()
			await $.println("register", pattern, "panics:", $.recover(__goscriptPanic) != null)
		})() })
		void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle(pattern, $.pointerValueOrNil(handler)!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), pattern, $.pointerValueOrNil(handler)!))
	} catch (e) {
		await __defer.disposePanic(e)
		if (!$.recovered(e)) {
			throw e
		}
	} finally {
		await __defer.dispose()
	}
}

export async function main(): globalThis.Promise<void> {
	let mux = http.NewServeMux()
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/{$}", $.pointerValueOrNil(route("home"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/{$}", $.pointerValueOrNil(route("home"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("GET /items/{id}", $.pointerValueOrNil(route("get"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "GET /items/{id}", $.pointerValueOrNil(route("get"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("DELETE /items/{id}", $.pointerValueOrNil(route("delete"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "DELETE /items/{id}", $.pointerValueOrNil(route("delete"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("GET /items/new", $.pointerValueOrNil(route("new"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "GET /items/new", $.pointerValueOrNil(route("new"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("POST /items", $.pointerValueOrNil(route("create"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "POST /items", $.pointerValueOrNil(route("create"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/items/{id}/files/{path...}", $.pointerValueOrNil(route("files"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/items/{id}/files/{path...}", $.pointerValueOrNil(route("files"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/static/", $.pointerValueOrNil(route("static"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/static/", $.pointerValueOrNil(route("static"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/static/special", $.pointerValueOrNil(route("special"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/static/special", $.pointerValueOrNil(route("special"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/exact/{$}", $.pointerValueOrNil(route("exact"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/exact/{$}", $.pointerValueOrNil(route("exact"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("example.com/hosted", $.pointerValueOrNil(route("host"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "example.com/hosted", $.pointerValueOrNil(route("host"))!))
	void (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handle("/hosted", $.pointerValueOrNil(route("any-host"))!) : http.ServeMux.prototype.Handle.call($.pointerValue<http.ServeMux>(mux), "/hosted", $.pointerValueOrNil(route("any-host"))!))

	await _get(mux, "GET", "/")
	await _get(mux, "GET", "/missing")
	await _get(mux, "GET", "/items/42")
	await _get(mux, "HEAD", "/items/42")
	await _get(mux, "DELETE", "/items/7")
	await _get(mux, "POST", "/items/7")
	await _get(mux, "GET", "/items/new")
	await _get(mux, "POST", "/items")
	await _get(mux, "GET", "/items")
	await _get(mux, "GET", "/items/a%2Fb")
	await _get(mux, "GET", "/items/a%20b")
	await _get(mux, "PUT", "/items/42/files/a/b/c")
	await _get(mux, "PUT", "/items/42/files/")
	await _get(mux, "PUT", "/items/42/files")
	await _get(mux, "GET", "/static/css/app.css")
	await _get(mux, "GET", "/static/special")
	await _get(mux, "GET", "/static/special/more")
	await _get(mux, "GET", "/static")
	await _get(mux, "GET", "/exact/")
	await _get(mux, "GET", "/exact")
	await _get(mux, "GET", "/exact/x")
	await _get(mux, "GET", "/items//42")

	let hosted: http.Request | $.VarRef<http.Request> | null = httptest.NewRequest("GET", "/hosted", null!)
	await serve(mux, hosted)
	hosted = httptest.NewRequest("GET", "/hosted", null!)
	$.pointerValue<http.Request>(hosted).Host = "other.org:8080"
	await serve(mux, hosted)

	let [h, pattern] = (mux !== null && (mux as any).__isVarRef !== true && (mux as any).__goValue === undefined ? ((mux as any) as http.ServeMux).Handler(httptest.NewRequest("GET", "/items/9", null!)) : http.ServeMux.prototype.Handler.call($.pointerValue<http.ServeMux>(mux), httptest.NewRequest("GET", "/items/9", null!)))
	await $.println("handler:", h != null, pattern)

	let req = httptest.NewRequest("GET", "/", null!)
	await $.println("unset:", $.stringEqual((req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).PathValue("id") : http.Request.prototype.PathValue.call($.pointerValue<http.Request>(req), "id")), ""))
	void (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).SetPathValue("id", "set") : http.Request.prototype.SetPathValue.call($.pointerValue<http.Request>(req), "id", "set"))
	await $.println("set:", (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).PathValue("id") : http.Request.prototype.PathValue.call($.pointerValue<http.Request>(req), "id")), http.Request.prototype.PathValue.call($.pointerValue<http.Request>(http.Request.prototype.Clone.call($.pointerValue<http.Request>(req), $.pointerValueOrNil((req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).Context() : http.Request.prototype.Context.call($.pointerValue<http.Request>(req))))!)), "id"))

	await register(mux, "GET /items/{name}", route("conflict"))
	await register(mux, "/items/new", route("overlap"))
	await register(mux, "/items/{id}/files/{path...}", route("duplicate"))
	await register(mux, "/a/{x}/{x}", route("duplicate name"))
	await register(mux, "/a/{x", route("unclosed"))
	await register(mux, "/a/{$}/b", route("dollar not last"))
	await register(mux, "/a/{x...}/b", route("multi not last"))
	await register(mux, "BAD(METHOD /a", route("method"))
	await register(mux, "a", route("no slash"))
	await register(mux, "", route("empty"))
	await register(mux, "/nil", null)
	await register(mux, "/ok/{id}", route("ok"))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({ServeHTTP: (receiver: any, ...args: any[]) => (http.HandlerFunc_ServeHTTP as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (({ kind: $.TypeKind.Function, name: "http.HandlerFunc", params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("ServeHTTP", [["w", "http.ResponseWriter"], ["r", /* @__PURE__ */ $.pointerType("http.Request")]])])
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("httptest.ResponseRecorder"), "httptest.ResponseRecorder", () => [$.methodSignature("Flush", [], [], true), $.methodSignature("Header", [], ["http.Header"], true), $.methodSignature("Result", [], [/* @__PURE__ */ $.pointerType("http.Response")], true), $.methodSignature("Write", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteHeader", [["code", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("WriteString", [["str", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

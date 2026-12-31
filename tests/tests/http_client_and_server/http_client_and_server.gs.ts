// Generated file based on http_client_and_server.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as bytes from "@goscript/bytes/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as http from "@goscript/net/http/index.js"
import * as cookiejar from "@goscript/net/http/cookiejar/index.js"
import * as httptest from "@goscript/net/http/httptest/index.js"
import * as url from "@goscript/net/url/index.js"
import * as reflect from "@goscript/reflect/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import * as multipart from "@goscript/mime/multipart/index.js"
import "@goscript/mime/multipart/index.js"

export class direct {
	public declare h: http.Handler | null

	constructor(__goscriptValue?: boolean, h$?: http.Handler | null) {
		this.h = h$ ?? (null! as http.Handler | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): direct {
		return new direct(true, this.h)
	}

	public __goscriptAssign(source: direct): this {
		this.h = $.assignFieldValue(this.h, source.h)
		return this
	}

	public async RoundTrip(r: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<[http.Response | $.VarRef<http.Response> | null, $.GoError]> {
		const d = this;
		let w = httptest.NewRecorder()
		let _in = http.Request.prototype.Clone.call($.pointerValue<http.Request>(r), $.pointerValueOrNil((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Context() : http.Request.prototype.Context.call($.pointerValue<http.Request>(r))))!)
		let _in$: http.Request = _in == null ? $.pointerTarget<http.Request>(_in) : (_in as any).__isVarRef === true ? (_in as any).value : (_in as any).__goValue === undefined ? (_in as any) : $.pointerTarget<http.Request>(_in)
		if ((_in$ as http.Request).Body == null) {
			;(_in$ as http.Request).Body = $.structInterfaceValue<io.ReadCloser | null>($.markAsStructValue($.cloneStructValue($.pointerValue<any>(http.NoBody))), "http.noBody", __goscriptStatic1())
		}
		await $.pointerValue<Exclude<http.Handler, null>>(d.h).ServeHTTP($.pointerValueOrNil($.interfaceValue<http.ResponseWriter | null>(w, "*httptest.ResponseRecorder", __goscriptStatic2()))!, _in)
		let res = (w !== null && (w as any).__isVarRef !== true && (w as any).__goValue === undefined ? ((w as any) as httptest.ResponseRecorder).Result() : httptest.ResponseRecorder.prototype.Result.call($.pointerValue<httptest.ResponseRecorder>(w)))
		let res$: http.Response = res == null ? $.pointerTarget<http.Response>(res) : (res as any).__isVarRef === true ? (res as any).value : (res as any).__goValue === undefined ? (res as any) : $.pointerTarget<http.Response>(res);
		;(res$ as http.Response).Request = r
		http.Header_Del((res$ as http.Response).Header, "Date")
		{
			let err = (__goscriptAwait = $.pointerValue<Exclude<context.Context, null>>((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Context() : http.Request.prototype.Context.call($.pointerValue<http.Request>(r)))).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
			if (err != null) {
				return [null, err]
			}
		}
		return [res, null]
	}

	static __typeInfo = $.registerStructType(
		"main.direct",
		() => new direct(),
		() => [$.methodSignature("RoundTrip", [["r", /* @__PURE__ */ $.pointerType("http.Request")]], [/* @__PURE__ */ $.pointerType("http.Response"), "error"])],
		direct,
		() => [/* @__PURE__ */ $.structField("h", __goscriptStatic0(), [0], 0, false, { pkgPath: "github.com/s4wave/goscript/tests/tests/http_client_and_server" })]
	)
}

export class submission {
	public declare Request: http.Request | $.VarRef<http.Request> | null

	constructor(__goscriptValue?: boolean, Request$?: http.Request | $.VarRef<http.Request> | null) {
		this.Request = Request$ ?? (null! as http.Request | $.VarRef<http.Request> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): submission {
		return new submission(true, this.Request)
	}

	public __goscriptAssign(source: submission): this {
		this.Request = source.Request
		return this
	}

	public AddCookie(c: any): any {
		return $.pointerValue<http.Request>(this.Request).AddCookie(c)
	}

	public BasicAuth(): any {
		return $.pointerValue<http.Request>(this.Request).BasicAuth()
	}

	public Clone(ctx: any): any {
		return $.pointerValue<http.Request>(this.Request).Clone(ctx)
	}

	public Context(): any {
		return $.pointerValue<http.Request>(this.Request).Context()
	}

	public Cookie(name: any): any {
		return $.pointerValue<http.Request>(this.Request).Cookie(name)
	}

	public Cookies(): any {
		return $.pointerValue<http.Request>(this.Request).Cookies()
	}

	public CookiesNamed(name: any): any {
		return $.pointerValue<http.Request>(this.Request).CookiesNamed(name)
	}

	public FormFile(key: any): any {
		return $.pointerValue<http.Request>(this.Request).FormFile(key)
	}

	public FormValue(key: any): any {
		return $.pointerValue<http.Request>(this.Request).FormValue(key)
	}

	public MultipartReader(): any {
		return $.pointerValue<http.Request>(this.Request).MultipartReader()
	}

	public ParseForm(): any {
		return $.pointerValue<http.Request>(this.Request).ParseForm()
	}

	public ParseMultipartForm(maxMemory: any): any {
		return $.pointerValue<http.Request>(this.Request).ParseMultipartForm(maxMemory)
	}

	public PathValue(name: any): any {
		return $.pointerValue<http.Request>(this.Request).PathValue(name)
	}

	public PostFormValue(key: any): any {
		return $.pointerValue<http.Request>(this.Request).PostFormValue(key)
	}

	public ProtoAtLeast(major: any, minor: any): any {
		return $.pointerValue<http.Request>(this.Request).ProtoAtLeast(major, minor)
	}

	public Referer(): any {
		return $.pointerValue<http.Request>(this.Request).Referer()
	}

	public SetBasicAuth(username: any, password: any): any {
		return $.pointerValue<http.Request>(this.Request).SetBasicAuth(username, password)
	}

	public SetPathValue(name: any, value: any): any {
		return $.pointerValue<http.Request>(this.Request).SetPathValue(name, value)
	}

	public UserAgent(): any {
		return $.pointerValue<http.Request>(this.Request).UserAgent()
	}

	public WithContext(ctx: any): any {
		return $.pointerValue<http.Request>(this.Request).WithContext(ctx)
	}

	public Write(w: any): any {
		return $.pointerValue<http.Request>(this.Request).Write(w)
	}

	public WriteProxy(w: any): any {
		return $.pointerValue<http.Request>(this.Request).WriteProxy(w)
	}

	static __typeInfo = $.registerStructType(
		"main.submission",
		() => new submission(),
		() => [$.methodSignature("AddCookie", [["c", /* @__PURE__ */ $.pointerType("http.Cookie")]]), $.methodSignature("BasicAuth", [], [["username", /* @__PURE__ */ $.basicType("string")], ["password", /* @__PURE__ */ $.basicType("string")], ["ok", /* @__PURE__ */ $.basicType("bool")]]), $.methodSignature("Clone", [["ctx", "context.Context"]], [/* @__PURE__ */ $.pointerType("http.Request")]), $.methodSignature("Context", [], ["context.Context"]), $.methodSignature("Cookie", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("http.Cookie"), "error"]), $.methodSignature("Cookies", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))]), $.methodSignature("CookiesNamed", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))]), $.methodSignature("FormFile", [["key", /* @__PURE__ */ $.basicType("string")]], ["multipart.File", /* @__PURE__ */ $.pointerType("multipart.FileHeader"), "error"]), $.methodSignature("FormValue", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("MultipartReader", [], [/* @__PURE__ */ $.pointerType("multipart.Reader"), "error"]), $.methodSignature("ParseForm", [], ["error"]), $.methodSignature("ParseMultipartForm", [["maxMemory", /* @__PURE__ */ $.basicType("int64")]], ["error"]), $.methodSignature("PathValue", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("PostFormValue", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("ProtoAtLeast", [["major", /* @__PURE__ */ $.basicType("int")], ["minor", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Referer", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("SetBasicAuth", [["username", /* @__PURE__ */ $.basicType("string")], ["password", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("SetPathValue", [["name", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("UserAgent", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("WithContext", [["ctx", "context.Context"]], [/* @__PURE__ */ $.pointerType("http.Request")]), $.methodSignature("Write", [["w", "io.Writer"]], ["error"]), $.methodSignature("WriteProxy", [["w", "io.Writer"]], ["error"])],
		submission,
		() => [/* @__PURE__ */ $.structField("Request", __goscriptStatic17(), [0], 0, true, { anonymous: true })]
	)
}

export function mux(): http.ServeMux | $.VarRef<http.ServeMux> | null {
	let m = http.NewServeMux()
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "GET /login", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await http.SetCookie($.pointerValueOrNil(w)!, (() => { const __goscriptLiteralField0 = $.markAsStructValue($.cloneStructValue(time.Date(2100, 1, 2, 3, 4, 5, 0, time.UTC))); return new http.Cookie({Name: "id", Value: "a b", Path: "/", Expires: __goscriptLiteralField0, HttpOnly: true}) })())
		await http.SetCookie($.pointerValueOrNil(w)!, new http.Cookie({Name: "no", Value: "1", Path: "/other", SameSite: 2}))
		await http.Redirect($.pointerValueOrNil(w)!, r, "/home?x=1", 303)
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "/home", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		let __goscriptTuple0: any = (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Cookie("id") : http.Request.prototype.Cookie.call($.pointerValue<http.Request>(r), "id"))
		let c: http.Cookie | $.VarRef<http.Cookie> | null = __goscriptTuple0[0]
		let err: $.GoError = __goscriptTuple0[1]
		await fmt.Fprintf($.pointerValueOrNil((w as io.Writer | null))!, "%s %s %v %v %q", $.pointerValue<http.Request>(r).Method, $.interfaceValue($.pointerValue<http.Request>(r).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")), $.interfaceValue(c, "*http.Cookie", __goscriptStatic4()), (err as any), (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Referer() : http.Request.prototype.Referer.call($.pointerValue<http.Request>(r))))
		let __goscriptTuple1: any = (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Cookie("no") : http.Request.prototype.Cookie.call($.pointerValue<http.Request>(r), "no"))
		err = __goscriptTuple1[1]
		await fmt.Fprint($.pointerValueOrNil((w as io.Writer | null))!, " ", (err as any))
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "/loop", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await http.Redirect($.pointerValueOrNil(w)!, r, "/loop", 302)
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "/again", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await http.Redirect($.pointerValueOrNil(w)!, r, "/echo", 307)
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "/away", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await http.Redirect($.pointerValueOrNil(w)!, r, "http://other.test/echo", 302)
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "/echo", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		let __goscriptTuple2: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Request>(r).Body as io.Reader | null))!)
		let b: $.Slice<number> = __goscriptTuple2[0]
		let err: $.GoError = __goscriptTuple2[1]
		http.Header_Set(((__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).Header(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as http.Header), "X-Auth", http.Header_Get($.pointerValue<http.Request>(r).Header, "Authorization"))
		void (__goscriptAwait = (w !== null && (w as any).__isVarRef !== true && ((w as any).__goValue === undefined || (w as any).__goType?.charCodeAt(0) !== 42) ? (w as Exclude<http.ResponseWriter, null>) : $.pointerValue<Exclude<http.ResponseWriter, null>>(w)).WriteHeader(201), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		await fmt.Fprintf($.pointerValueOrNil((w as io.Writer | null))!, "%s %q %d %v %s", $.pointerValue<http.Request>(r).Method, $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.basicInterfaceValue($.pointerValue<http.Request>(r).ContentLength, "int64"), (err as any), http.Header_Get($.pointerValue<http.Request>(r).Header, "Content-Type"))
	}, __goscriptStatic3()))
	http.ServeMux.prototype.HandleFunc.call($.pointerValue<http.ServeMux>(m), "POST /form/{id...}", $.functionValue(async (w: http.ResponseWriter | null, r: http.Request | $.VarRef<http.Request> | null) => {
		await fmt.Fprint($.pointerValueOrNil((w as io.Writer | null))!, (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).PathValue("id") : http.Request.prototype.PathValue.call($.pointerValue<http.Request>(r), "id")), await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).FormValue("a") : http.Request.prototype.FormValue.call($.pointerValue<http.Request>(r), "a")), await (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).PostFormValue("a") : http.Request.prototype.PostFormValue.call($.pointerValue<http.Request>(r), "a")), $.namedValueInterfaceValue<any>($.pointerValue<http.Request>(r).Form, "url.Values", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()), $.namedValueInterfaceValue<any>($.pointerValue<http.Request>(r).PostForm, "url.Values", __goscriptStatic5(), __goscriptStatic6(), __goscriptStatic7()))
	}, __goscriptStatic3()))
	return m
}

export async function testClient(): globalThis.Promise<void> {
	let __goscriptTuple3: any = cookiejar.New(null)
	let jar: cookiejar.Jar | $.VarRef<cookiejar.Jar> | null = __goscriptTuple3[0]
	let c = new http.Client({Transport: $.structInterfaceValue<http.RoundTripper | null>((() => { const __goscriptLiteralField1 = $.interfaceValue<http.Handler | null>(mux(), "*http.ServeMux", __goscriptStatic8()); return new direct(true, __goscriptLiteralField1) })(), "main.direct", "main.direct"), Jar: $.interfaceValue<http.CookieJar | null>(jar, "*cookiejar.Jar", /* @__PURE__ */ $.pointerType("cookiejar.Jar"))})
	let c$: http.Client = c == null ? $.pointerTarget<http.Client>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<http.Client>(c)
	let print = $.functionValue(async (res: http.Response | $.VarRef<http.Response> | null, err: $.GoError) => {
		if (res == null) {
			await fmt.Println("nil", (err as any))
			return
		}
		let __goscriptTuple4: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Response>(res).Body as io.Reader | null))!)
		let b: $.Slice<number> = __goscriptTuple4[0]
		let readErr: $.GoError = __goscriptTuple4[1]
		await $.pointerValue<Exclude<io.ReadCloser, null>>($.pointerValue<http.Response>(res).Body).Close()
		await fmt.Printf("%s %s %q %v %v %v %s\n", $.pointerValue<http.Response>(res).Status, $.pointerValue<http.Response>(res).Proto, $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), $.namedValueInterfaceValue<any>($.pointerValue<http.Response>(res).Header, "http.Header", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()), (err as any), (readErr as any), $.interfaceValue($.pointerValue<http.Request>($.pointerValue<http.Response>(res).Request).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")))
	}, __goscriptStatic12())
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://site.test/login") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://site.test/login"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	let __goscriptTuple5: any = url.Parse("http://site.test/")
	let u: url.URL | $.VarRef<url.URL> | null = __goscriptTuple5[0]
	fmt.Println($.interfaceValue(await (jar !== null && (jar as any).__isVarRef !== true && (jar as any).__goValue === undefined ? ((jar as any) as cookiejar.Jar).Cookies(u) : cookiejar.Jar.prototype.Cookies.call(jar, u)), "[]*http.Cookie", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))))
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://site.test/loop") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://site.test/loop"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	await print(...((await http.Client.prototype.Post.call($.pointerValue<http.Client>(c), "http://site.test/again", "text/x", $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("body"), "*strings.Reader", __goscriptStatic13()))!)) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	await print(...((await http.Client.prototype.Post.call($.pointerValue<http.Client>(c), "http://site.test/again", "text/x", $.pointerValueOrNil(io.MultiReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("body"), "*strings.Reader", __goscriptStatic13()))!))!)) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	await print(...((await http.Client.prototype.PostForm.call($.pointerValue<http.Client>(c), "http://site.test/form/7/8?a=0&b=2", $.makeMap<string, $.Slice<string>>([["a", $.arrayToSlice<string>(["1", "\xc3\xa9"])]]))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Head("http://site.test/echo") : http.Client.prototype.Head.call($.pointerValue<http.Client>(c), "http://site.test/echo"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://site.test/nothing") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://site.test/nothing"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	let __goscriptTuple6: any = http.NewRequest("GET", "http://user:pw@site.test/away", null!)
	let req: http.Request | $.VarRef<http.Request> | null = __goscriptTuple6[0]
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Do(req) : http.Client.prototype.Do.call($.pointerValue<http.Client>(c), req))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]));
	;(c$ as http.Client).CheckRedirect = $.functionValue((req: http.Request | $.VarRef<http.Request> | null, via: $.Slice<http.Request | $.VarRef<http.Request> | null>): $.GoError => {
		if ($.sliceLen(via) == 2) {
			return http.ErrUseLastResponse
		}
		return null
	}, __goscriptStatic14())
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://site.test/loop") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://site.test/loop"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]));
	;(c$ as http.Client).CheckRedirect = $.functionValue((_p0: http.Request | $.VarRef<http.Request> | null, _p1: $.Slice<http.Request | $.VarRef<http.Request> | null>): $.GoError => {
		return errors.New("stay")
	}, __goscriptStatic14())
	await print(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://site.test/loop") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://site.test/loop"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	let [ctx, cancel] = context.WithCancel($.pointerValueOrNil(context.Background())!)
	void (__goscriptAwait = cancel!(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let __goscriptTuple7: any = http.NewRequestWithContext($.pointerValueOrNil(ctx)!, "GET", "http://site.test/echo", null!)
	req = __goscriptTuple7[0]
	let [, err] = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Do(req) : http.Client.prototype.Do.call($.pointerValue<http.Client>(c), req))
	let ue: $.VarRef<url.Error | $.VarRef<url.Error> | null> = $.varRef(null! as url.Error | $.VarRef<url.Error> | null)
	await fmt.Println((err as any), errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(context.Canceled)!), errors.As($.pointerValueOrNil(err)!, $.interfaceValue(ue, "**url.Error", /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.pointerType("url.Error")))))
	let __goscriptTuple8: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://bad host/") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://bad host/"))
	err = __goscriptTuple8[1]
	await fmt.Println((err as any))
}

export async function testWire(): globalThis.Promise<void> {
	let __goscriptTuple9: any = http.NewRequest("POST", "http://h.test/p?q=1", $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hello"), "*strings.Reader", __goscriptStatic13()))!)
	let req: http.Request | $.VarRef<http.Request> | null = __goscriptTuple9[0]
	http.Header_Set($.pointerValue<http.Request>(req).Header, "B", "2")
	http.Header_Set($.pointerValue<http.Request>(req).Header, "A", "1")
	void (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).AddCookie(new http.Cookie({Name: "c", Value: "v w"})) : http.Request.prototype.AddCookie.call($.pointerValue<http.Request>(req), new http.Cookie({Name: "c", Value: "v w"})))
	void (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).SetBasicAuth("u", "p") : http.Request.prototype.SetBasicAuth.call($.pointerValue<http.Request>(req), "u", "p"))
	let b = $.varRef($.markAsStructValue(new bytes.Buffer()))
	await fmt.Println((await (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic15()))!) : http.Request.prototype.Write.call($.pointerValue<http.Request>(req), $.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic15()))!)) as any))
	fmt.Printf("%q\n", b.value.String())
	let __goscriptTuple10: any = await http.ReadRequest(bufio.NewReader($.interfaceValue<io.Reader | null>(b, "*bytes.Buffer", __goscriptStatic15())))
	let _in: http.Request | $.VarRef<http.Request> | null = __goscriptTuple10[0]
	let err: $.GoError = __goscriptTuple10[1]
	let __goscriptTuple11: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Request>(_in).Body as io.Reader | null))!)
	let body: $.Slice<number> = __goscriptTuple11[0]
	await fmt.Println($.pointerValue<http.Request>(_in).Method, $.interfaceValue($.pointerValue<http.Request>(_in).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")), $.pointerValue<http.Request>(_in).Host, $.pointerValue<http.Request>(_in).RequestURI, $.basicInterfaceValue($.pointerValue<http.Request>(_in).ContentLength, "int64"), $.bytesToString(body), $.interfaceValue((_in !== null && (_in as any).__isVarRef !== true && (_in as any).__goValue === undefined ? ((_in as any) as http.Request).Cookies() : http.Request.prototype.Cookies.call($.pointerValue<http.Request>(_in))), "[]*http.Cookie", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))), (err as any))
	let __goscriptTuple12: any = http.NewRequest("PUT", "http://h.test/", $.pointerValueOrNil(io.MultiReader($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("chunk"), "*strings.Reader", __goscriptStatic13()))!, $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("ed"), "*strings.Reader", __goscriptStatic13()))!))!)
	req = __goscriptTuple12[0]
	$.pointerValue<http.Request>(req).Trailer = $.makeMap<string, $.Slice<string>>([["Sum", $.arrayToSlice<string>(["9"])]])
	await fmt.Println((await (req !== null && (req as any).__isVarRef !== true && (req as any).__goValue === undefined ? ((req as any) as http.Request).Write($.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic15()))!) : http.Request.prototype.Write.call($.pointerValue<http.Request>(req), $.pointerValueOrNil($.interfaceValue<io.Writer | null>(b, "*bytes.Buffer", __goscriptStatic15()))!)) as any))
	fmt.Printf("%q\n", b.value.String())
	let __goscriptTuple13: any = await http.ReadRequest(bufio.NewReader($.interfaceValue<io.Reader | null>(b, "*bytes.Buffer", __goscriptStatic15())))
	_in = __goscriptTuple13[0]
	let __goscriptTuple14: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Request>(_in).Body as io.Reader | null))!)
	body = __goscriptTuple14[0]
	err = __goscriptTuple14[1]
	await fmt.Println($.interfaceValue($.pointerValue<http.Request>(_in).TransferEncoding, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.bytesToString(body), $.namedValueInterfaceValue<any>($.pointerValue<http.Request>(_in).Trailer, "http.Header", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()), (err as any))
	for (let __goscriptRangeTarget0 = $.arrayToSlice<string>(["HTTP/1.1 200 OK\r\nContent-Length: 3\r\n\r\nabcdef", "HTTP/1.1 200 OK\r\nContent-Length: 9\r\n\r\nabc", "HTTP/1.0 404 Not Found\r\n\r\nall of it", "HTTP/1.1 204 No Content\r\n\r\nx", "HTTP/1.1 200\r\nTransfer-Encoding: chunked\r\n\r\n3\r\nabc\r\n0\r\nT: 1\r\n\r\n", "HTTP/1.1 200 OK\r\nContent-Length: 3\r\nContent-Length: 4\r\n\r\nabcd", "HTTP/1.1 20 OK\r\n\r\n", "nothing", ""]), __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow0.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + __rangeIndex] as string)
		let __goscriptTuple15: any = await http.ReadResponse(bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic13())), null)
		let res: http.Response | $.VarRef<http.Response> | null = __goscriptTuple15[0]
		let __goscriptShadow0: $.GoError = __goscriptTuple15[1]
		let res$: http.Response = res == null ? $.pointerTarget<http.Response>(res) : (res as any).__isVarRef === true ? (res as any).value : (res as any).__goValue === undefined ? (res as any) : $.pointerTarget<http.Response>(res)
		if (__goscriptShadow0 != null) {
			await fmt.Println((__goscriptShadow0 as any))
			continue
		}
		let __goscriptTuple16: any = await io.ReadAll($.pointerValueOrNil(((res$ as http.Response).Body as io.Reader | null))!)
		let __goscriptShadow1: $.Slice<number> = __goscriptTuple16[0]
		__goscriptShadow0 = __goscriptTuple16[1]
		await fmt.Printf("%q %d %d %v %v %q %v\n", (res$ as http.Response).Status, $.basicInterfaceValue((res$ as http.Response).StatusCode, "int"), $.basicInterfaceValue((res$ as http.Response).ContentLength, "int64"), (res$ as http.Response).Close, $.namedValueInterfaceValue<any>((res$ as http.Response).Trailer, "http.Header", __goscriptStatic9(), __goscriptStatic10(), __goscriptStatic11()), $.interfaceValue(__goscriptShadow1, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (__goscriptShadow0 as any))
	}
	for (let __goscriptRangeTarget1 = $.arrayToSlice<string>(["GET / HTTP/1.1\r\nHost: a\r\nHost: b\r\n\r\n", "GET /\r\n\r\n", "G@T / HTTP/1.1\r\n\r\n", "GET / HTTP/1.1\r\nbad header\r\n\r\n", "GET % HTTP/1.1\r\n\r\n", "GET / HTTP/9\r\n\r\n"]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow1.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + __rangeIndex] as string)
		let [, __goscriptShadow2] = await http.ReadRequest(bufio.NewReader($.interfaceValue<io.Reader | null>(strings.NewReader(s), "*strings.Reader", __goscriptStatic13())))
		await fmt.Println((__goscriptShadow2 as any))
	}
}

export async function testCookies(): globalThis.Promise<void> {
	for (let __goscriptRangeTarget2 = $.arrayToSlice<http.Cookie | $.VarRef<http.Cookie> | null>([new http.Cookie({Name: "a", Value: "b"}), new http.Cookie({Name: "a b", Value: "c"}), new http.Cookie({Name: "q", Value: "x,y z", Quoted: true}), new http.Cookie({Name: "all", Value: "1", Path: "/p", Domain: ".d.test", MaxAge: 5, Secure: true, HttpOnly: true, SameSite: 3, Partitioned: true}), (() => { const __goscriptLiteralField2 = $.markAsStructValue($.cloneStructValue(time.Unix(1n, 0n))); return new http.Cookie({Name: "gone", Expires: __goscriptLiteralField2, MaxAge: -1}) })()]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
		let c = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as http.Cookie | $.VarRef<http.Cookie> | null)
		await fmt.Println($.interfaceValue(c, "*http.Cookie", __goscriptStatic4()), ((c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Cookie).Valid() : http.Cookie.prototype.Valid.call($.pointerValue<http.Cookie>(c))) as any))
	}
	for (let __goscriptRangeTarget3 = $.arrayToSlice<string>(["a=b; Path=/x; Max-Age=0; secure; HttpOnly; SameSite=Lax; Other=1", "a=\"b c\"; Expires=Mon, 02 Jan 2006 15:04:05 GMT", "=b", "a", "a=b; expires=bad"]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget3), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
		let s = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as string)
		let __goscriptTuple17: any = http.ParseSetCookie(s)
		let c: http.Cookie | $.VarRef<http.Cookie> | null = __goscriptTuple17[0]
		let err: $.GoError = __goscriptTuple17[1]
		let c$: http.Cookie = c == null ? $.pointerTarget<http.Cookie>(c) : (c as any).__isVarRef === true ? (c as any).value : (c as any).__goValue === undefined ? (c as any) : $.pointerTarget<http.Cookie>(c)
		if (err != null) {
			await fmt.Println((err as any))
			continue
		}
		fmt.Printf("%q %q %q %v %d %v %v %v %q %v\n", (c$ as http.Cookie).Name, (c$ as http.Cookie).Value, (c$ as http.Cookie).Path, $.structInterfaceValue($.markAsStructValue($.cloneStructValue((c$ as http.Cookie).Expires)), "time.Time", __goscriptStatic16()), $.basicInterfaceValue((c$ as http.Cookie).MaxAge, "int"), (c$ as http.Cookie).Secure, (c$ as http.Cookie).HttpOnly, $.namedValueInterfaceValue<any>((c$ as http.Cookie).SameSite, "http.SameSite", {}, /* @__PURE__ */ $.basicType("int", "http.SameSite")), $.interfaceValue((c$ as http.Cookie).Unparsed, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), (c$ as http.Cookie).Quoted)
	}
	fmt.Println(...(() => { const __goscriptTupleArg0 = http.ParseCookie("a=1; b=2;c=\"3\""); return [$.interfaceValue(__goscriptTupleArg0[0], "[]*http.Cookie", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))), (__goscriptTupleArg0[1] as any)] as [any, any] })())
	fmt.Println(...(() => { const __goscriptTupleArg1 = http.ParseCookie("a=1; b;c"); return [$.interfaceValue(__goscriptTupleArg1[0], "[]*http.Cookie", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))), (__goscriptTupleArg1[1] as any)] as [any, any] })())
}

export function formRequest(contentType: string): submission {
	const body: string = "--xB\r\nContent-Disposition: form-data; name=\"a\"\r\n\r\nbody\r\n--xB\r\nContent-Disposition: form-data; name=\"upload\"; filename=\"abc.txt\"\r\n\r\none\x00two\r\n--xB--\r\n"
	let __goscriptTuple18: any = http.NewRequest(http.MethodPost, "/?a=query", $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("--xB\r\nContent-Disposition: form-data; name=\"a\"\r\n\r\nbody\r\n--xB\r\nContent-Disposition: form-data; name=\"upload\"; filename=\"abc.txt\"\r\n\r\none\x00two\r\n--xB--\r\n"), "*strings.Reader", __goscriptStatic13()))!)
	let r: http.Request | $.VarRef<http.Request> | null = __goscriptTuple18[0]
	http.Header_Set($.pointerValue<http.Request>(r).Header, "Content-Type", contentType)
	return new submission(true, r)
}

export async function testMultipart(): globalThis.Promise<void> {
	const form: string = "multipart/form-data; boundary=xB"
	let r = $.varRef(formRequest("multipart/form-data; boundary=xB"))
	fmt.Println("values", await $.pointerValue<http.Request>(r.value.Request).FormValue("a"), await $.pointerValue<http.Request>(r.value.Request).PostFormValue("a"))
	let __goscriptTuple19: any = await $.pointerValue<http.Request>(r.value.Request).FormFile("upload")
	let f: multipart.File | null = __goscriptTuple19[0]
	let h: multipart.FileHeader | $.VarRef<multipart.FileHeader> | null = __goscriptTuple19[1]
	let err: $.GoError = __goscriptTuple19[2]
	let h$: multipart.FileHeader = h == null ? $.pointerTarget<multipart.FileHeader>(h) : (h as any).__isVarRef === true ? (h as any).value : (h as any).__goValue === undefined ? (h as any) : $.pointerTarget<multipart.FileHeader>(h)
	if (err != null) {
		$.panic((err as any))
	}
	let __goscriptTuple20: any = await io.ReadAll($.pointerValueOrNil((f as io.Reader | null))!)
	let data: $.Slice<number> = __goscriptTuple20[0]
	err = __goscriptTuple20[1]
	await fmt.Printf("file %s %d %q %v\n", (h$ as multipart.FileHeader).Filename, $.basicInterfaceValue((h$ as multipart.FileHeader).Size, "int64"), $.interfaceValue(data, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (err as any))
	void (__goscriptAwait = (f !== null && (f as any).__isVarRef !== true && ((f as any).__goValue === undefined || (f as any).__goType?.charCodeAt(0) !== 42) ? (f as Exclude<multipart.File, null>) : $.pointerValue<Exclude<multipart.File, null>>(f)).Close(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
	let __goscriptTuple21: any = await $.pointerValue<http.Request>(r.value.Request).FormFile("none")
	err = __goscriptTuple21[2]
	await fmt.Println("missing", $.comparableEqual(err, http.ErrMissingFile), (await $.pointerValue<http.Request>(r.value.Request).ParseMultipartForm(1n) as any), $.basicInterfaceValue($.sliceLen($.mapGet<string, $.Slice<string>, $.Slice<string>>($.pointerValue<http.Request>(r.value.Request).PostForm, "a", null)[0]), "int"))
	let __goscriptTuple22: any = await $.pointerValue<http.Request>(r.value.Request).MultipartReader()
	err = __goscriptTuple22[1]
	await fmt.Println((err as any))
	r.value = r.value.__goscriptAssign(formRequest("multipart/mixed; boundary=xB"))
	let __goscriptTuple23: any = await $.pointerValue<http.Request>(r.value.Request).MultipartReader()
	let stream: multipart.Reader | $.VarRef<multipart.Reader> | null = __goscriptTuple23[0]
	err = __goscriptTuple23[1]
	if (err != null) {
		$.panic((err as any))
	}
	let __goscriptTuple24: any = await (stream !== null && (stream as any).__isVarRef !== true && (stream as any).__goValue === undefined ? ((stream as any) as multipart.Reader).NextPart() : multipart.Reader.prototype.NextPart.call(stream))
	let part: multipart.Part | $.VarRef<multipart.Part> | null = __goscriptTuple24[0]
	err = __goscriptTuple24[1]
	if (err != null) {
		$.panic((err as any))
	}
	let __goscriptTuple25: any = await io.ReadAll($.pointerValueOrNil($.interfaceValue<io.Reader | null>(part, "*multipart.Part", /* @__PURE__ */ $.pointerType("multipart.Part")))!)
	data = __goscriptTuple25[0]
	err = __goscriptTuple25[1]
	await fmt.Println("part", (part !== null && (part as any).__isVarRef !== true && (part as any).__goValue === undefined ? ((part as any) as multipart.Part).FormName() : multipart.Part.prototype.FormName.call(part)), $.bytesToString(data), (err as any))
	let __goscriptTuple26: any = await $.pointerValue<http.Request>(r.value.Request).MultipartReader()
	err = __goscriptTuple26[1]
	await fmt.Println((err as any), (await $.pointerValue<http.Request>(r.value.Request).ParseMultipartForm(1n) as any))
	let __goscriptTuple27: any = await $.pointerValue<http.Request>(r.value.Request).FormFile("upload")
	err = __goscriptTuple27[2]
	await fmt.Println((err as any))
	let __goscriptTuple28: any = await $.pointerValue<http.Request>(formRequest("multipart/form-data").Request).MultipartReader()
	err = __goscriptTuple28[1]
	fmt.Println("boundary", $.comparableEqual(err, $.interfaceValue<$.GoError>(http.ErrMissingBoundary, "*http.ProtocolError", __goscriptStatic18())))
}

export async function main(): globalThis.Promise<void> {
	let clone: http.RoundTripper | null = $.interfaceValue<http.RoundTripper | null>(http.Transport.prototype.Clone.call($.pointerValue<http.Transport>($.mustTypeAssert<http.Transport | $.VarRef<http.Transport> | null>(http.DefaultTransport, /* @__PURE__ */ $.pointerType("http.Transport")))), "*http.Transport", __goscriptStatic19())
	fmt.Println("transport", reflect.ValueOf((http.DefaultTransport as any)).Kind() == 22, reflect.ValueOf((clone as any)).Kind() == 22, !$.comparableEqual(clone, http.DefaultTransport))
	await testMultipart()
	await testClient()
	await testWire()
	await testCookies()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("http.Handler", "http.Handler", () => [$.methodSignature("ServeHTTP", ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")])]))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods("http.noBody", "http.noBody", () => [$.methodSignature("Close", [], ["error"]), $.methodSignature("Read", [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], [/* @__PURE__ */ $.basicType("int"), "error"]), $.methodSignature("WriteTo", ["io.Writer"], [/* @__PURE__ */ $.basicType("int64"), "error"])]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("httptest.ResponseRecorder"), "httptest.ResponseRecorder", () => [$.methodSignature("Flush", [], [], true), $.methodSignature("Header", [], ["http.Header"], true), $.methodSignature("Result", [], [/* @__PURE__ */ $.pointerType("http.Response")], true), $.methodSignature("Write", [["buf", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.basicType("int"), "error"], true), $.methodSignature("WriteHeader", [["code", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("WriteString", [["str", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("int"), "error"], true)]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.Cookie"), "http.Cookie", () => [$.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Valid", [], ["error"], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= ({Add: (receiver: any, ...args: any[]) => (url.Values_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (url.Values_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (url.Values_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Encode: (receiver: any) => (url.Values_Encode as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Get: (receiver: any, ...args: any[]) => (url.Values_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Has: (receiver: any, ...args: any[]) => (url.Values_Has as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (url.Values_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ("url.Values")
}

var __goscriptStatic7$value: any
function __goscriptStatic7(): any {
	return __goscriptStatic7$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["url.Values"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Encode", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]])])
}

var __goscriptStatic8$value: any
function __goscriptStatic8(): any {
	return __goscriptStatic8$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.ServeMux"), "http.ServeMux", () => [$.methodSignature("Handle", [["pattern", /* @__PURE__ */ $.basicType("string")], ["handler", "http.Handler"]], [], true), $.methodSignature("HandleFunc", [["pattern", /* @__PURE__ */ $.basicType("string")], ["handler", ({ kind: $.TypeKind.Function, params: ["http.ResponseWriter", /* @__PURE__ */ $.pointerType("http.Request")], results: [] } as $.FunctionTypeInfo)]], [], true), $.methodSignature("Handler", [["r", /* @__PURE__ */ $.pointerType("http.Request")]], [["h", "http.Handler"], ["pattern", /* @__PURE__ */ $.basicType("string")]], true), $.methodSignature("ServeHTTP", [["w", "http.ResponseWriter"], ["r", /* @__PURE__ */ $.pointerType("http.Request")]], [], true)]))
}

var __goscriptStatic9$value: any
function __goscriptStatic9(): any {
	return __goscriptStatic9$value ??= ({Add: (receiver: any, ...args: any[]) => (http.Header_Add as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Clone: (receiver: any) => (http.Header_Clone as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Del: (receiver: any, ...args: any[]) => (http.Header_Del as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Get: (receiver: any, ...args: any[]) => (http.Header_Get as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Set: (receiver: any, ...args: any[]) => (http.Header_Set as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Values: (receiver: any, ...args: any[]) => (http.Header_Values as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Write: (receiver: any, ...args: any[]) => (http.Header_Write as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), WriteSubset: (receiver: any, ...args: any[]) => (http.Header_WriteSubset as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args))})
}

var __goscriptStatic10$value: any
function __goscriptStatic10(): any {
	return __goscriptStatic10$value ??= ("http.Header")
}

var __goscriptStatic11$value: any
function __goscriptStatic11(): any {
	return __goscriptStatic11$value ??= ([$.methodSignature("Add", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Clone", [], ["http.Header"]), $.methodSignature("Del", [["key", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Set", [["key", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]]), $.methodSignature("Values", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))]), $.methodSignature("Write", [["w", "io.Writer"]], ["error"]), $.methodSignature("WriteSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], ["error"]), $.methodSignature("get", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("has", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("sortedKeyValues", [["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))]], [["kvs", /* @__PURE__ */ $.sliceType("http.keyValues")], ["hs", /* @__PURE__ */ $.pointerType("http.headerSorter")]]), $.methodSignature("write", [["w", "io.Writer"], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"]), $.methodSignature("writeSubset", [["w", "io.Writer"], ["exclude", /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("bool"))], ["trace", /* @__PURE__ */ $.pointerType("httptrace.ClientTrace")]], ["error"])])
}

var __goscriptStatic12$value: any
function __goscriptStatic12(): any {
	return __goscriptStatic12$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("http.Response"), "error"], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic13$value: any
function __goscriptStatic13(): any {
	return __goscriptStatic13$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic14$value: any
function __goscriptStatic14(): any {
	return __goscriptStatic14$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("http.Request"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Request"))], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic15$value: any
function __goscriptStatic15(): any {
	return __goscriptStatic15$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("bytes.Buffer"), "bytes.Buffer", () => [$.methodSignature("Available", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("AvailableBuffer", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Bytes", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Cap", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Grow", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Next", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], true), $.methodSignature("Peek", [["n", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"], true), $.methodSignature("Read", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadBytes", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["err", "error"]], true), $.methodSignature("ReadFrom", [["r", "io.Reader"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true), $.methodSignature("ReadRune", [], [["r", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadString", [["delim", /* @__PURE__ */ $.basicType("uint8")]], [["line", /* @__PURE__ */ $.basicType("string")], ["err", "error"]], true), $.methodSignature("Reset", [], [], true), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Truncate", [["n", /* @__PURE__ */ $.basicType("int")]], [], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("Write", [["p", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteByte", [["c", /* @__PURE__ */ $.basicType("uint8")]], ["error"], true), $.methodSignature("WriteRune", [["r", /* @__PURE__ */ $.basicType("int32")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteString", [["s", /* @__PURE__ */ $.basicType("string")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic16$value: any
function __goscriptStatic16(): any {
	return __goscriptStatic16$value ??= ($.overrideTypeMethods("time.Time", "time.Time", () => [$.methodSignature("Add", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("AddDate", [["years", /* @__PURE__ */ $.basicType("int")], ["months", /* @__PURE__ */ $.basicType("int")], ["days", /* @__PURE__ */ $.basicType("int")]], ["time.Time"]), $.methodSignature("After", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("AppendBinary", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("AppendFormat", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]), $.methodSignature("AppendText", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Before", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Clock", [], [["hour", /* @__PURE__ */ $.basicType("int")], ["min", /* @__PURE__ */ $.basicType("int")], ["sec", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Compare", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Date", [], [["year", /* @__PURE__ */ $.basicType("int")], ["month", /* @__PURE__ */ $.basicType("int", "time.Month")], ["day", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("Day", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Equal", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Format", [["layout", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GoString", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("GobDecode", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("GobEncode", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Hour", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("ISOWeek", [], [["year", /* @__PURE__ */ $.basicType("int")], ["week", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("In", [["loc", /* @__PURE__ */ $.pointerType("time.Location")]], ["time.Time"]), $.methodSignature("IsDST", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("IsZero", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Local", [], ["time.Time"]), $.methodSignature("Location", [], [/* @__PURE__ */ $.pointerType("time.Location")]), $.methodSignature("MarshalBinary", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalJSON", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("MarshalText", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")), "error"]), $.methodSignature("Minute", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Month", [], [/* @__PURE__ */ $.basicType("int", "time.Month")]), $.methodSignature("Nanosecond", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Round", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("Second", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Sub", [["u", "time.Time"]], [/* @__PURE__ */ $.basicType("int64", "time.Duration")]), $.methodSignature("Truncate", [["d", /* @__PURE__ */ $.basicType("int64", "time.Duration")]], ["time.Time"]), $.methodSignature("UTC", [], ["time.Time"]), $.methodSignature("Unix", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMicro", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixMilli", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnixNano", [], [/* @__PURE__ */ $.basicType("int64")]), $.methodSignature("UnmarshalBinary", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalJSON", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("UnmarshalText", [["data", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], ["error"], true), $.methodSignature("Weekday", [], [/* @__PURE__ */ $.basicType("int", "time.Weekday")]), $.methodSignature("Year", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("YearDay", [], [/* @__PURE__ */ $.basicType("int")]), $.methodSignature("Zone", [], [["name", /* @__PURE__ */ $.basicType("string")], ["offset", /* @__PURE__ */ $.basicType("int")]]), $.methodSignature("ZoneBounds", [], [["start", "time.Time"], ["end", "time.Time"]])]))
}

var __goscriptStatic17$value: any
function __goscriptStatic17(): any {
	return __goscriptStatic17$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.Request"), "http.Request", () => [$.methodSignature("AddCookie", [["c", /* @__PURE__ */ $.pointerType("http.Cookie")]], [], true), $.methodSignature("BasicAuth", [], [["username", /* @__PURE__ */ $.basicType("string")], ["password", /* @__PURE__ */ $.basicType("string")], ["ok", /* @__PURE__ */ $.basicType("bool")]], true), $.methodSignature("Clone", [["ctx", "context.Context"]], [/* @__PURE__ */ $.pointerType("http.Request")], true), $.methodSignature("Context", [], ["context.Context"], true), $.methodSignature("Cookie", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("http.Cookie"), "error"], true), $.methodSignature("Cookies", [], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))], true), $.methodSignature("CookiesNamed", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))], true), $.methodSignature("FormFile", [["key", /* @__PURE__ */ $.basicType("string")]], ["multipart.File", /* @__PURE__ */ $.pointerType("multipart.FileHeader"), "error"], true), $.methodSignature("FormValue", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("MultipartReader", [], [/* @__PURE__ */ $.pointerType("multipart.Reader"), "error"], true), $.methodSignature("ParseForm", [], ["error"], true), $.methodSignature("ParseMultipartForm", [["maxMemory", /* @__PURE__ */ $.basicType("int64")]], ["error"], true), $.methodSignature("PathValue", [["name", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("PostFormValue", [["key", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("ProtoAtLeast", [["major", /* @__PURE__ */ $.basicType("int")], ["minor", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Referer", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("SetBasicAuth", [["username", /* @__PURE__ */ $.basicType("string")], ["password", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("SetPathValue", [["name", /* @__PURE__ */ $.basicType("string")], ["value", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("UserAgent", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("WithContext", [["ctx", "context.Context"]], [/* @__PURE__ */ $.pointerType("http.Request")], true), $.methodSignature("Write", [["w", "io.Writer"]], ["error"], true), $.methodSignature("WriteProxy", [["w", "io.Writer"]], ["error"], true)]))
}

var __goscriptStatic18$value: any
function __goscriptStatic18(): any {
	return __goscriptStatic18$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.ProtocolError"), "http.ProtocolError", () => [$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")], true), $.methodSignature("Is", [["err", "error"]], [/* @__PURE__ */ $.basicType("bool")], true)]))
}

var __goscriptStatic19$value: any
function __goscriptStatic19(): any {
	return __goscriptStatic19$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.Transport"), "http.Transport", () => [$.methodSignature("CancelRequest", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [], true), $.methodSignature("Clone", [], [/* @__PURE__ */ $.pointerType("http.Transport")], true), $.methodSignature("CloseIdleConnections", [], [], true), $.methodSignature("NewClientConn", [["ctx", "context.Context"], ["scheme", /* @__PURE__ */ $.basicType("string")], ["address", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("http.ClientConn"), "error"], true), $.methodSignature("RegisterProtocol", [["scheme", /* @__PURE__ */ $.basicType("string")], ["rt", "http.RoundTripper"]], [], true), $.methodSignature("RoundTrip", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [/* @__PURE__ */ $.pointerType("http.Response"), "error"], true)]))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

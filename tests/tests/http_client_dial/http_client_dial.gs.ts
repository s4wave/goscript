// Generated file based on http_client_dial.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as bufio from "@goscript/bufio/index.js"
import * as context from "@goscript/context/index.js"
import * as errors from "@goscript/errors/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as io from "@goscript/io/index.js"
import * as net from "@goscript/net/index.js"
import * as http from "@goscript/net/http/index.js"
import * as url from "@goscript/net/url/index.js"
import * as strings from "@goscript/strings/index.js"
import * as time from "@goscript/time/index.js"
import "@goscript/net/url/index.js"

export class jar {
	public declare m: globalThis.Map<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>> | null

	constructor(__goscriptValue?: boolean, m$?: globalThis.Map<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>> | null) {
		this.m = m$ ?? (null! as globalThis.Map<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): jar {
		return new jar(true, this.m)
	}

	public __goscriptAssign(source: jar): this {
		this.m = source.m
		return this
	}

	public Cookies(u: url.URL | $.VarRef<url.URL> | null): $.Slice<http.Cookie | $.VarRef<http.Cookie> | null> {
		const j: jar | $.VarRef<jar> | null = this;
		return $.mapGet<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>>($.pointerValue<jar>(j).m, $.pointerValue<url.URL>(u).Host, null)[0]
	}

	public SetCookies(u: url.URL | $.VarRef<url.URL> | null, c: $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>): void {
		const j: jar | $.VarRef<jar> | null = this;
		const j$: jar = j == null ? $.pointerTarget<jar>(j) : (j as any).__isVarRef === true ? (j as any).value : (j as any).__goValue === undefined ? (j as any) : $.pointerTarget<jar>(j)
		const u$: url.URL = u == null ? $.pointerTarget<url.URL>(u) : (u as any).__isVarRef === true ? (u as any).value : (u as any).__goValue === undefined ? (u as any) : $.pointerTarget<url.URL>(u)
		$.mapSet((j$ as jar).m, (u$ as url.URL).Host, $.appendSlice($.mapGet<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>>((j$ as jar).m, (u$ as url.URL).Host, null)[0], c, $.appendZeros.nil))
	}

	static __typeInfo = $.registerStructType(
		"main.jar",
		() => new jar(),
		() => [{ name: "Cookies", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie")) }], pointerReceiver: true }, { name: "SetCookies", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		jar,
		() => [{ name: "m", key: "m", type: /* @__PURE__ */ $.mapType(/* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))) }]
	)
}

export class wrap {
	public declare rt: http.RoundTripper | null

	public declare n: $.VarRef<number> | null

	constructor(__goscriptValue?: boolean, rt$?: http.RoundTripper | null, n$?: $.VarRef<number> | null) {
		this.rt = rt$ ?? (null! as http.RoundTripper | null)
		this.n = n$ ?? (null! as $.VarRef<number> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): wrap {
		return new wrap(true, this.rt, this.n)
	}

	public __goscriptAssign(source: wrap): this {
		this.rt = $.assignFieldValue(this.rt, source.rt)
		this.n = source.n
		return this
	}

	public async RoundTrip(r: http.Request | $.VarRef<http.Request> | null): globalThis.Promise<[http.Response | $.VarRef<http.Response> | null, $.GoError]> {
		const w = this;
		w.n!.value++
		return $.pointerValue<Exclude<http.RoundTripper, null>>(w.rt).RoundTrip(r)
	}

	static __typeInfo = $.registerStructType(
		"main.wrap",
		() => new wrap(),
		() => [{ name: "RoundTrip", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.pointerType("http.Response") }, { type: "error" }] }],
		wrap,
		() => [{ name: "rt", key: "rt", type: __goscriptStatic2() }, { name: "n", key: "n", type: /* @__PURE__ */ $.pointerType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export async function serve(c: net.Conn | null, addr: string): globalThis.Promise<void> {
	await using __defer = new $.AsyncDisposableStack()
	const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => __receiver.Close())((c !== null && (c as any).__isVarRef !== true && ((c as any).__goValue === undefined || (c as any).__goType?.charCodeAt(0) !== 42) ? (c as Exclude<net.Conn, null>) : $.pointerValue<Exclude<net.Conn, null>>(c))), __goscriptStatic0(), "net.Conn.Close-fm")
	__defer.defer(async () => { (__goscriptAwait = __goscriptDeferCallee0(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) })
	let __goscriptTuple0: any = await http.ReadRequest(bufio.NewReader((c as io.Reader | null)))
	let r: http.Request | $.VarRef<http.Request> | null = __goscriptTuple0[0]
	let err: $.GoError = __goscriptTuple0[1]
	let r$: http.Request = r == null ? $.pointerTarget<http.Request>(r) : (r as any).__isVarRef === true ? (r as any).value : (r as any).__goValue === undefined ? (r as any) : $.pointerTarget<http.Request>(r)
	if (err != null) {
		return
	}
	let __goscriptTuple1: any = await io.ReadAll($.pointerValueOrNil(((r$ as http.Request).Body as io.Reader | null))!)
	let body: $.Slice<number> = __goscriptTuple1[0]
	let res = new http.Response({StatusCode: 200, ProtoMajor: 1, ProtoMinor: 1, Header: $.makeMap<string, $.Slice<string>>([]), Request: r})
	let res$: http.Response = res == null ? $.pointerTarget<http.Response>(res) : (res as any).__isVarRef === true ? (res as any).value : (res as any).__goValue === undefined ? (res as any) : $.pointerTarget<http.Response>(res)
	let text = (fmt.Sprintf("%s %s %s cookies=%v body=%q referer=%q", (r$ as http.Request).Method, addr, $.interfaceValue((r$ as http.Request).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")), $.interfaceValue((r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Cookies() : http.Request.prototype.Cookies.call($.pointerValue<http.Request>(r))), "[]*http.Cookie", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Cookie"))), $.interfaceValue(body, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (r !== null && (r as any).__isVarRef !== true && (r as any).__goValue === undefined ? ((r as any) as http.Request).Referer() : http.Request.prototype.Referer.call($.pointerValue<http.Request>(r)))) as string)
	switch ($.pointerValue<url.URL>((r$ as http.Request).URL).Path) {
		case "/login":
		{
			;(res$ as http.Response).StatusCode = 303
			http.Header_Set((res$ as http.Response).Header, "Location", "/home")
			http.Header_Add((res$ as http.Response).Header, "Set-Cookie", "id=1; Path=/")
			break
		}
		case "/away":
		{
			;(res$ as http.Response).StatusCode = 307
			http.Header_Set((res$ as http.Response).Header, "Location", "http://b.test:81/end")
			break
		}
		case "/loop":
		{
			;(res$ as http.Response).StatusCode = 302
			http.Header_Set((res$ as http.Response).Header, "Location", "/loop")
			break
		}
		case "/slow":
		{
			await time.Sleep(300000000n)
			break
		}
		case "/slowbody":
		{
			await io.WriteString($.pointerValueOrNil((c as io.Writer | null))!, "HTTP/1.1 200 OK\r\nContent-Length: 10\r\n\r\nabc")
			await time.Sleep(300000000n)
			return
			break
		}
	}
	;(res$ as http.Response).Body = io.NopCloser($.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader(text), "*strings.Reader", __goscriptStatic1()))!);
	;(res$ as http.Response).ContentLength = $.int64($.stringLen(text))
	await (res !== null && (res as any).__isVarRef !== true && (res as any).__goValue === undefined ? ((res as any) as http.Response).Write($.pointerValueOrNil((c as io.Writer | null))!) : http.Response.prototype.Write.call($.pointerValue<http.Response>(res), $.pointerValueOrNil((c as io.Writer | null))!))
}

export async function dial(network: string, addr: string): globalThis.Promise<[net.Conn | null, $.GoError]> {
	if (strings.HasPrefix(addr, "refuse")) {
		return [null, errors.New("refused")]
	}
	let [a, b] = net.Pipe()
	const __goscriptDeferArg0 = b
	const __goscriptDeferArg1 = addr
	$.go(async () => { await serve(__goscriptDeferArg0, __goscriptDeferArg1) })
	return [a, null]
}

export async function testDial(): globalThis.Promise<void> {
	let dc = $.functionValue(async (ctx: context.Context | null, network: string, addr: string): globalThis.Promise<[net.Conn | null, $.GoError]> => {
		return dial(network, addr)
	}, __goscriptStatic3())
	let n = $.varRef(0)
	let rts = $.arrayToSlice<http.RoundTripper | null>([$.interfaceValue<http.RoundTripper | null>(new http.Transport({DialContext: dc}), "*http.Transport", __goscriptStatic4()), $.interfaceValue<http.RoundTripper | null>(new http.Transport({Dial: dial}), "*http.Transport", __goscriptStatic4()), $.structInterfaceValue<http.RoundTripper | null>(new wrap(true, $.interfaceValue<http.RoundTripper | null>(new http.Transport({DialContext: dc}), "*http.Transport", __goscriptStatic4()), n), "main.wrap", "main.wrap"), $.interfaceValue<http.RoundTripper | null>(new http.Transport({DialTLSContext: dc}), "*http.Transport", __goscriptStatic4()), $.interfaceValue<http.RoundTripper | null>(new http.Transport({DialTLS: dial}), "*http.Transport", __goscriptStatic4())])
	for (let __goscriptRangeTarget0 = rts, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let rt = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as http.RoundTripper | null)
		let base = "http"
		if (i >= 3) {
			base = "https"
		}
		let j = new jar(false, $.makeMap<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>>([]))
		let seen: $.Slice<string> = null! as $.Slice<string>
		let c = new http.Client({Transport: rt, CheckRedirect: $.functionValue((r: http.Request | $.VarRef<http.Request> | null, via: $.Slice<http.Request | $.VarRef<http.Request> | null>): $.GoError => {
			seen = $.appendOne(seen, (fmt.Sprint($.pointerValue<http.Request>(r).Method, $.interfaceValue($.pointerValue<http.Request>(r).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")), $.basicInterfaceValue($.sliceLen(via), "int")) as string))
			if ($.sliceLen(via) == 3) {
				return http.ErrUseLastResponse
			}
			return null
		}, __goscriptStatic5()), Jar: $.interfaceValue<http.CookieJar | null>(j, "*main.jar", /* @__PURE__ */ $.pointerType("main.jar")), Timeout: 5000000000n})
		let show = $.functionValue(async (res: http.Response | $.VarRef<http.Response> | null, err: $.GoError) => {
			if (res == null) {
				await fmt.Println($.basicInterfaceValue(i, "int"), "nil", (err as any))
				return
			}
			let __goscriptTuple2: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Response>(res).Body as io.Reader | null))!)
			let b: $.Slice<number> = __goscriptTuple2[0]
			let e: $.GoError = __goscriptTuple2[1]
			await fmt.Printf("%d %d %q %v %v %v %v\n", $.basicInterfaceValue(i, "int"), $.basicInterfaceValue($.pointerValue<http.Response>(res).StatusCode, "int"), $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), (e as any), (err as any), $.interfaceValue(seen, "[]string", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("string"))), $.interfaceValue($.pointerValue<http.Request>($.pointerValue<http.Response>(res).Request).URL, "*url.URL", /* @__PURE__ */ $.pointerType("url.URL")))
			await $.pointerValue<Exclude<io.ReadCloser, null>>($.pointerValue<http.Response>(res).Body).Close()
			seen = null
		}, __goscriptStatic6())
		await show(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get(base + "://a.test/login") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), base + "://a.test/login"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
		await show(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get(base + "://a.test:82/loop") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), base + "://a.test:82/loop"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
		if (i < 3) {
			await show(...((await http.Client.prototype.Post.call($.pointerValue<http.Client>(c), "http://a.test/away", "text/plain", $.pointerValueOrNil($.interfaceValue<io.Reader | null>(strings.NewReader("hi"), "*strings.Reader", __goscriptStatic1()))!)) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
		}
		fmt.Println($.basicInterfaceValue($.len($.pointerValue<jar>(j).m), "int"))
		await show(...((await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get(base + "://refuse.test/") : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), base + "://refuse.test/"))) as [http.Response | $.VarRef<http.Response> | null, $.GoError]))
	}
	fmt.Println($.basicInterfaceValue(n.value, "int"))
}

export async function testTimeouts(): globalThis.Promise<void> {
	let hang = $.makeChannel<{}>(0, {}, "both")
	for (let __goscriptRangeTarget3 = $.arrayToSlice<((ctx: context.Context | null, network: string, addr: string) => [net.Conn | null, $.GoError] | globalThis.Promise<[net.Conn | null, $.GoError]>) | null>([$.functionValue(async (ctx: context.Context | null, network: string, addr: string): globalThis.Promise<[net.Conn | null, $.GoError]> => {
		return dial(network, addr)
	}, __goscriptStatic3()), $.functionValue(async (ctx: context.Context | null, network: string, addr: string): globalThis.Promise<[net.Conn | null, $.GoError]> => {
		await $.chanRecv(((__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Done(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as $.Channel<{}> | null))
		return [null, (__goscriptAwait = (ctx !== null && (ctx as any).__isVarRef !== true && ((ctx as any).__goValue === undefined || (ctx as any).__goType?.charCodeAt(0) !== 42) ? (ctx as Exclude<context.Context, null>) : $.pointerValue<Exclude<context.Context, null>>(ctx)).Err(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)]
	}, __goscriptStatic3()), $.functionValue(async (ctx: context.Context | null, network: string, addr: string): globalThis.Promise<[net.Conn | null, $.GoError]> => {
		await $.chanRecv(hang)
		return [null, errors.New("late")]
	}, __goscriptStatic3())]), __goscriptRangeWindow1 = $.sliceRange(__goscriptRangeTarget3), i = 0; i < __goscriptRangeWindow1.length; i++) {
		let d = (__goscriptRangeWindow1.backing[__goscriptRangeWindow1.offset + i] as ((ctx: context.Context | null, network: string, addr: string) => [net.Conn | null, $.GoError] | globalThis.Promise<[net.Conn | null, $.GoError]>) | null)
		for (let __goscriptRangeTarget2 = $.arrayToSlice<string>(["/slow", "/slowbody"]), __goscriptRangeWindow2 = $.sliceRange(__goscriptRangeTarget2), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow2.length; __rangeIndex++) {
			let p = (__goscriptRangeWindow2.backing[__goscriptRangeWindow2.offset + __rangeIndex] as string)
			let n = $.varRef(0)
			for (let __goscriptRangeTarget1 = $.arrayToSlice<http.RoundTripper | null>([$.interfaceValue<http.RoundTripper | null>(new http.Transport({DialContext: d}), "*http.Transport", __goscriptStatic4()), $.structInterfaceValue<http.RoundTripper | null>(new wrap(true, $.interfaceValue<http.RoundTripper | null>(new http.Transport({DialContext: d}), "*http.Transport", __goscriptStatic4()), n), "main.wrap", "main.wrap")]), __goscriptRangeWindow3 = $.sliceRange(__goscriptRangeTarget1), __rangeIndex = 0; __rangeIndex < __goscriptRangeWindow3.length; __rangeIndex++) {
				let rt = (__goscriptRangeWindow3.backing[__goscriptRangeWindow3.offset + __rangeIndex] as http.RoundTripper | null)
				let start = $.markAsStructValue($.cloneStructValue(time.Now()))
				let c = new http.Client({Transport: rt, Jar: $.interfaceValue<http.CookieJar | null>(new jar(false, $.makeMap<string, $.Slice<http.Cookie | $.VarRef<http.Cookie> | null>>([])), "*main.jar", /* @__PURE__ */ $.pointerType("main.jar")), Timeout: 50000000n})
				let __goscriptTuple3: any = await (c !== null && (c as any).__isVarRef !== true && (c as any).__goValue === undefined ? ((c as any) as http.Client).Get("http://a.test" + p) : http.Client.prototype.Get.call($.pointerValue<http.Client>(c), "http://a.test" + p))
				let res: http.Response | $.VarRef<http.Response> | null = __goscriptTuple3[0]
				let err: $.GoError = __goscriptTuple3[1]
				let b: $.Slice<number> = null! as $.Slice<number>
				if (res != null) {
					let __goscriptTuple4: any = await io.ReadAll($.pointerValueOrNil(($.pointerValue<http.Response>(res).Body as io.Reader | null))!)
					b = __goscriptTuple4[0]
					err = __goscriptTuple4[1]
				}
				let ne: $.VarRef<net.Error | null> = $.varRef(null! as net.Error | null)
				let reading = strings.HasSuffix(await fmt.Sprint((err as any)), "while reading body)")
				fmt.Printf("%d %s %q %v %v %v\n", $.basicInterfaceValue(i, "int"), p, $.interfaceValue(b, "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))), errors.As($.pointerValueOrNil(err)!, $.interfaceValue(ne, "*net.Error", /* @__PURE__ */ $.pointerType("net.Error"))) && (__goscriptAwait = $.pointerValue<Exclude<net.Error, null>>(ne.value).Timeout(), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait), errors.Is($.pointerValueOrNil(err)!, $.pointerValueOrNil(context.DeadlineExceeded)!), reading)
				{
					let e = time.Since(start)
					if (e > 250000000n) {
						fmt.Println("too slow")
					}
				}
			}
		}
	}
	let [ctx, cancel] = context.WithCancel($.pointerValueOrNil(context.Background())!)
	time.AfterFunc(20000000n, cancel)
	let __goscriptTuple5: any = http.NewRequestWithContext($.pointerValueOrNil(ctx)!, "GET", "http://a.test/slow", null!)
	let r: http.Request | $.VarRef<http.Request> | null = __goscriptTuple5[0]
	let [, err] = await http.Client.prototype.Do.call($.pointerValue<http.Client>((new http.Client({Transport: $.interfaceValue<http.RoundTripper | null>(new http.Transport({DialContext: $.functionValue(async (_p0: context.Context | null, _p1: string, _p2: string): globalThis.Promise<[net.Conn | null, $.GoError]> => {
		await $.chanRecv(hang)
		return [null, null]
	}, __goscriptStatic3())}), "*http.Transport", __goscriptStatic4())}))), r)
	await fmt.Println((err as any))
	hang.close()
}

export async function main(): globalThis.Promise<void> {
	await testDial()
	await testTimeouts()
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("strings.Reader"), "strings.Reader", () => [$.methodSignature("Len", [], [/* @__PURE__ */ $.basicType("int")], true), $.methodSignature("Read", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadAt", [["b", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8"))], ["off", /* @__PURE__ */ $.basicType("int64")]], [["n", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("ReadByte", [], [/* @__PURE__ */ $.basicType("uint8"), "error"], true), $.methodSignature("ReadRune", [], [["ch", /* @__PURE__ */ $.basicType("int32")], ["size", /* @__PURE__ */ $.basicType("int")], ["err", "error"]], true), $.methodSignature("Reset", [["s", /* @__PURE__ */ $.basicType("string")]], [], true), $.methodSignature("Seek", [["offset", /* @__PURE__ */ $.basicType("int64")], ["whence", /* @__PURE__ */ $.basicType("int")]], [/* @__PURE__ */ $.basicType("int64"), "error"], true), $.methodSignature("Size", [], [/* @__PURE__ */ $.basicType("int64")], true), $.methodSignature("UnreadByte", [], ["error"], true), $.methodSignature("UnreadRune", [], ["error"], true), $.methodSignature("WriteTo", [["w", "io.Writer"]], [["n", /* @__PURE__ */ $.basicType("int64")], ["err", "error"]], true)]))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ($.overrideTypeMethods("http.RoundTripper", "http.RoundTripper", () => [$.methodSignature("RoundTrip", [/* @__PURE__ */ $.pointerType("http.Request")], [/* @__PURE__ */ $.pointerType("http.Response"), "error"])]))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= (({ kind: $.TypeKind.Function, params: ["context.Context", /* @__PURE__ */ $.basicType("string"), /* @__PURE__ */ $.basicType("string")], results: ["net.Conn", "error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= ($.overrideTypeMethods(/* @__PURE__ */ $.pointerType("http.Transport"), "http.Transport", () => [$.methodSignature("CancelRequest", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [], true), $.methodSignature("Clone", [], [/* @__PURE__ */ $.pointerType("http.Transport")], true), $.methodSignature("CloseIdleConnections", [], [], true), $.methodSignature("NewClientConn", [["ctx", "context.Context"], ["scheme", /* @__PURE__ */ $.basicType("string")], ["address", /* @__PURE__ */ $.basicType("string")]], [/* @__PURE__ */ $.pointerType("http.ClientConn"), "error"], true), $.methodSignature("RegisterProtocol", [["scheme", /* @__PURE__ */ $.basicType("string")], ["rt", "http.RoundTripper"]], [], true), $.methodSignature("RoundTrip", [["req", /* @__PURE__ */ $.pointerType("http.Request")]], [/* @__PURE__ */ $.pointerType("http.Response"), "error"], true)]))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("http.Request"), /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.pointerType("http.Request"))], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= (({ kind: $.TypeKind.Function, params: [/* @__PURE__ */ $.pointerType("http.Response"), "error"], results: [] } as $.FunctionTypeInfo))
}

var __goscriptAwait: any

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

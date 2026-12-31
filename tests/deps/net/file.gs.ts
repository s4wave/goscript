// Generated file based on file.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as os from "@goscript/os/index.js"
import type * as time from "@goscript/time/index.js"
import * as __goscript_file_stub from "./file_stub.gs.ts"
import * as __goscript_net from "./net.gs.ts"
import "@goscript/os/index.js"

export type fileAddr = string

$.registerNamedValueType(
	"net.fileAddr",
	{Network: (receiver: any) => (fileAddr_Network as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (fileAddr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))},
	[$.methodSignature("Network", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

$.registerNamedValueType(
	"*net.fileAddr",
	{Network: (receiver: any) => (fileAddr_Network as any)($.pointerValue(receiver)), String: (receiver: any) => (fileAddr_String as any)($.pointerValue(receiver))},
	[$.methodSignature("Network", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])]
);

export function fileAddr_Network(recv: fileAddr): string {
	return "file+net"
}

export function fileAddr_String(f: fileAddr): string {
	return f
}

export function FileConn(f: os.File | $.VarRef<os.File> | null): [__goscript_net.Conn | null, $.GoError] {
	let c: __goscript_net.Conn | null = null! as __goscript_net.Conn | null
	let err: $.GoError = null! as $.GoError
	let __goscriptTuple0: any = __goscript_file_stub.fileConn(f)
	c = __goscriptTuple0[0]
	err = __goscriptTuple0[1]
	if (err != null) {
		err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField0 = $.namedValueInterfaceValue<__goscript_net.Addr | null>((f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(f))), "net.fileAddr", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()); return new __goscript_net.OpError(false, "file", "file+net", null, __goscriptLiteralField0, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
	}
	return [c, err]
}

export function FileListener(f: os.File | $.VarRef<os.File> | null): [__goscript_net.Listener | null, $.GoError] {
	let ln: __goscript_net.Listener | null = null! as __goscript_net.Listener | null
	let err: $.GoError = null! as $.GoError
	let __goscriptTuple1: any = __goscript_file_stub.fileListener(f)
	ln = __goscriptTuple1[0]
	err = __goscriptTuple1[1]
	if (err != null) {
		err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField1 = $.namedValueInterfaceValue<__goscript_net.Addr | null>((f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(f))), "net.fileAddr", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()); return new __goscript_net.OpError(false, "file", "file+net", null, __goscriptLiteralField1, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
	}
	return [ln, err]
}

export function FilePacketConn(f: os.File | $.VarRef<os.File> | null): [__goscript_net.PacketConn | null, $.GoError] {
	let c: __goscript_net.PacketConn | null = null! as __goscript_net.PacketConn | null
	let err: $.GoError = null! as $.GoError
	let __goscriptTuple2: any = __goscript_file_stub.filePacketConn(f)
	c = __goscriptTuple2[0]
	err = __goscriptTuple2[1]
	if (err != null) {
		err = $.interfaceValue<$.GoError>((() => { const __goscriptLiteralField2 = $.namedValueInterfaceValue<__goscript_net.Addr | null>((f !== null && (f as any).__isVarRef !== true && (f as any).__goValue === undefined ? ((f as any) as os.File).Name() : os.File.prototype.Name.call($.pointerValue<os.File>(f))), "net.fileAddr", __goscriptStatic0(), __goscriptStatic1(), __goscriptStatic2()); return new __goscript_net.OpError(false, "file", "file+net", null, __goscriptLiteralField2, err) })(), "*net.OpError", /* @__PURE__ */ $.pointerType("net.OpError"))
	}
	return [c, err]
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ({Network: (receiver: any) => (fileAddr_Network as any)(($.isVarRef(receiver) ? receiver.value : receiver)), String: (receiver: any) => (fileAddr_String as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= (/* @__PURE__ */ $.basicType("string", "net.fileAddr"))
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= ([$.methodSignature("Network", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("String", [], [/* @__PURE__ */ $.basicType("string")])])
}

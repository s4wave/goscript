// Generated file based on readmimeheader.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as textproto from "@goscript/net/textproto/index.js"
import "@goscript/unsafe/index.js"
import * as __goscript_linkname_net_textproto_reader from "@goscript/net/textproto/reader.gs.js"
import "@goscript/net/textproto/index.js"

export async function readMIMEHeader(r: textproto.Reader | $.VarRef<textproto.Reader> | null, maxMemory: bigint, maxHeaders: bigint): globalThis.Promise<[textproto.MIMEHeader, $.GoError]> {
	return await __goscript_linkname_net_textproto_reader.readMIMEHeader(r, maxMemory, maxHeaders)
}

import "@goscript/net/netip/index.js"
import "@goscript/slices/index.js"
import "@goscript/internal/poll/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "@goscript/context/index.js"
import "@goscript/errors/index.js"
import "@goscript/internal/bytealg/index.js"
import "@goscript/internal/godebug/index.js"
import "@goscript/internal/stringslite/index.js"
import "@goscript/io/fs/index.js"
import "@goscript/runtime/index.js"
import "@goscript/sync/index.js"
import "@goscript/internal/singleflight/index.js"
import "@goscript/internal/nettrace/index.js"
import "@goscript/io/index.js"
import "@goscript/cmp/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/unsafe/index.js"
import "@goscript/vendor/golang.org/x/net/dns/dnsmessage/index.js"
import "@goscript/os/index.js"
import "@goscript/syscall/index.js"
import * as __goscript_file0 from "./dnsclient_unix.gs.ts"
import * as __goscript_file1 from "./dnsconfig.gs.ts"
import * as __goscript_file2 from "./hook.gs.ts"
import * as __goscript_file3 from "./lookup.gs.ts"
import * as __goscript_file4 from "./lookup_unix.gs.ts"

let initialized = false

export async function __goscript_package_init(): globalThis.Promise<void> {
	if (initialized) {
		return
	}
	initialized = true
	__goscript_file0.__goscript_init_errServerTemporarilyMisbehaving()
	__goscript_file1.__goscript_init_defaultNS()
	__goscript_file1.__goscript_init_getHostname()
	__goscript_file2.__goscript_init_testHookLookupIP()
	__goscript_file2.__goscript_init_testPreHookSetKeepAlive()
	__goscript_file2.__goscript_init_testHookSetKeepAlive()
	__goscript_file3.__goscript_init_protocols()
	await __goscript_file4.__goscript_init_readProtocolsOnce()
}

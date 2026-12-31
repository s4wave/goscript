import "@goscript/errors/index.js"
import "@goscript/syscall/index.js"
import "@goscript/sync/atomic/index.js"
import "@goscript/time/index.js"
import "@goscript/io/index.js"
import "@goscript/internal/strconv/index.js"
import "@goscript/internal/syscall/unix/index.js"
import "@goscript/sync/index.js"
import * as __goscript_file0 from "./sendfile.gs.ts"

let initialized = false

export async function __goscript_package_init(): globalThis.Promise<void> {
	if (initialized) {
		return
	}
	initialized = true
	__goscript_file0.__goscript_init_TestHookDidSendFile()
}

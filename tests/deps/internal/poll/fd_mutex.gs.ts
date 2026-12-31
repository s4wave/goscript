// Generated file based on fd_mutex.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as syscall from "@goscript/syscall/index.js"
import type * as time from "@goscript/time/index.js"
import type * as __goscript_fd from "./fd.gs.ts"
import type * as __goscript_fd_fsync_posix from "./fd_fsync_posix.gs.ts"
import type * as __goscript_fd_poll_js from "./fd_poll_js.gs.ts"
import type * as __goscript_fd_posix from "./fd_posix.gs.ts"
import type * as __goscript_fd_unix from "./fd_unix.gs.ts"
import type * as __goscript_fd_unixjs from "./fd_unixjs.gs.ts"
import "@goscript/syscall/index.js"

$.registerTypePackagePath("internal/poll", ["poll.fdMutex"])

export class fdMutex {
	public declare state: bigint

	public declare rsema: number

	public declare wsema: number

	constructor(__goscriptValue?: boolean, state$?: bigint, rsema$?: number, wsema$?: number) {
		this.state = state$ ?? 0n
		this.rsema = rsema$ ?? 0
		this.wsema = wsema$ ?? 0
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): fdMutex {
		return new fdMutex(true, this.state, this.rsema, this.wsema)
	}

	public __goscriptAssign(source: fdMutex): this {
		this.state = source.state
		this.rsema = source.rsema
		this.wsema = source.wsema
		return this
	}

	public decref(): boolean {
		const mu: fdMutex | $.VarRef<fdMutex> | null = this;
		const mu$: fdMutex = mu == null ? $.pointerTarget<fdMutex>(mu) : (mu as any).__isVarRef === true ? (mu as any).value : (mu as any).__goValue === undefined ? (mu as any) : $.pointerTarget<fdMutex>(mu)
		while (true) {
			let old = atomic.LoadUint64($.fieldRef((mu$ as fdMutex), "state"))
			if (($.uint64And(old, 8388600n)) == 0n) {
				$.panic("inconsistent poll.fdMutex")
			}
			let _new = $.uint64Sub(old, 8n)
			if (atomic.CompareAndSwapUint64($.fieldRef((mu$ as fdMutex), "state"), old, _new)) {
				return ($.uint64And(_new, 8388601n)) == 1n
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public incref(): boolean {
		const mu: fdMutex | $.VarRef<fdMutex> | null = this;
		const mu$: fdMutex = mu == null ? $.pointerTarget<fdMutex>(mu) : (mu as any).__isVarRef === true ? (mu as any).value : (mu as any).__goValue === undefined ? (mu as any) : $.pointerTarget<fdMutex>(mu)
		while (true) {
			let old = atomic.LoadUint64($.fieldRef((mu$ as fdMutex), "state"))
			if (($.uint64And(old, 1n)) != 0n) {
				return false
			}
			let _new = $.uint64Add(old, 8n)
			if (($.uint64And(_new, 8388600n)) == 0n) {
				$.panic("too many concurrent operations on a single file or socket (max 1048575)")
			}
			if (atomic.CompareAndSwapUint64($.fieldRef((mu$ as fdMutex), "state"), old, _new)) {
				return true
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public increfAndClose(): boolean {
		const mu: fdMutex | $.VarRef<fdMutex> | null = this;
		const mu$: fdMutex = mu == null ? $.pointerTarget<fdMutex>(mu) : (mu as any).__isVarRef === true ? (mu as any).value : (mu as any).__goValue === undefined ? (mu as any) : $.pointerTarget<fdMutex>(mu)
		while (true) {
			let old = atomic.LoadUint64($.fieldRef((mu$ as fdMutex), "state"))
			if (($.uint64And(old, 1n)) != 0n) {
				return false
			}
			// Mark as closed and acquire a reference.
			let _new = $.uint64Add(($.uint64Or(old, 1n)), 8n)
			if (($.uint64And(_new, 8388600n)) == 0n) {
				$.panic("too many concurrent operations on a single file or socket (max 1048575)")
			}
			// Remove all read and write waiters.
			_new = $.uint64AndNot(_new, 9223372036846387200n)
			if (atomic.CompareAndSwapUint64($.fieldRef((mu$ as fdMutex), "state"), old, _new)) {
				// Wake all read and write waiters,
				// they will observe closed flag after wakeup.
				while (($.uint64And(old, 8796084633600n)) != 0n) {
					old = $.uint64Sub(old, 8388608n)
					runtime_Semrelease($.fieldRef((mu$ as fdMutex), "rsema"))
				}
				while (($.uint64And(old, 9223363240761753600n)) != 0n) {
					old = $.uint64Sub(old, 8796093022208n)
					runtime_Semrelease($.fieldRef((mu$ as fdMutex), "wsema"))
				}
				return true
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public rwlock(read: boolean, wait: boolean): boolean {
		const mu: fdMutex | $.VarRef<fdMutex> | null = this;
		const mu$: fdMutex = mu == null ? $.pointerTarget<fdMutex>(mu) : (mu as any).__isVarRef === true ? (mu as any).value : (mu as any).__goValue === undefined ? (mu as any) : $.pointerTarget<fdMutex>(mu)
		let mutexBit = 0n
		let mutexWait = 0n
		let mutexMask = 0n
		let mutexSema: $.VarRef<number> | null = null! as $.VarRef<number> | null
		if (read) {
			mutexBit = 2n
			mutexWait = 8388608n
			mutexMask = 8796084633600n
			mutexSema = $.fieldRef((mu$ as fdMutex), "rsema")
		} else {
			mutexBit = 4n
			mutexWait = 8796093022208n
			mutexMask = 9223363240761753600n
			mutexSema = $.fieldRef((mu$ as fdMutex), "wsema")
		}
		while (true) {
			let old = atomic.LoadUint64($.fieldRef((mu$ as fdMutex), "state"))
			if (($.uint64And(old, 1n)) != 0n) {
				return false
			}
			let _new = 0n
			if (($.uint64And(old, mutexBit)) == 0n) {
				// Lock is free, acquire it.
				_new = $.uint64Add(($.uint64Or(old, mutexBit)), 8n)
				if (($.uint64And(_new, 8388600n)) == 0n) {
					$.panic("too many concurrent operations on a single file or socket (max 1048575)")
				}
			} else {
				// Wait for lock.
				if (!wait) {
					return false
				}
				_new = $.uint64Add(old, mutexWait)
				if (($.uint64And(_new, mutexMask)) == 0n) {
					$.panic("too many concurrent operations on a single file or socket (max 1048575)")
				}
			}
			if (atomic.CompareAndSwapUint64($.fieldRef((mu$ as fdMutex), "state"), old, _new)) {
				if (($.uint64And(old, mutexBit)) == 0n) {
					return true
				}
				runtime_Semacquire(mutexSema)
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public rwunlock(read: boolean): boolean {
		const mu: fdMutex | $.VarRef<fdMutex> | null = this;
		const mu$: fdMutex = mu == null ? $.pointerTarget<fdMutex>(mu) : (mu as any).__isVarRef === true ? (mu as any).value : (mu as any).__goValue === undefined ? (mu as any) : $.pointerTarget<fdMutex>(mu)
		let mutexBit = 0n
		let mutexWait = 0n
		let mutexMask = 0n
		let mutexSema: $.VarRef<number> | null = null! as $.VarRef<number> | null
		if (read) {
			mutexBit = 2n
			mutexWait = 8388608n
			mutexMask = 8796084633600n
			mutexSema = $.fieldRef((mu$ as fdMutex), "rsema")
		} else {
			mutexBit = 4n
			mutexWait = 8796093022208n
			mutexMask = 9223363240761753600n
			mutexSema = $.fieldRef((mu$ as fdMutex), "wsema")
		}
		while (true) {
			let old = atomic.LoadUint64($.fieldRef((mu$ as fdMutex), "state"))
			if ((($.uint64And(old, mutexBit)) == 0n) || (($.uint64And(old, 8388600n)) == 0n)) {
				$.panic("inconsistent poll.fdMutex")
			}
			// Drop lock, drop reference and wake read waiter if present.
			let _new = $.uint64Sub(($.uint64AndNot(old, mutexBit)), 8n)
			if (($.uint64And(old, mutexMask)) != 0n) {
				_new = $.uint64Sub(_new, mutexWait)
			}
			if (atomic.CompareAndSwapUint64($.fieldRef((mu$ as fdMutex), "state"), old, _new)) {
				if (($.uint64And(old, mutexMask)) != 0n) {
					runtime_Semrelease(mutexSema)
				}
				return ($.uint64And(_new, 8388601n)) == 1n
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	static __typeInfo = $.registerStructType(
		"poll.fdMutex",
		() => new fdMutex(),
		() => [{ name: "decref", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "incref", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "increfAndClose", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "rwlock", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "rwunlock", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }],
		fdMutex,
		() => [{ name: "state", key: "state", type: /* @__PURE__ */ $.basicType("uint64") }, { name: "rsema", key: "rsema", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "wsema", key: "wsema", type: /* @__PURE__ */ $.basicType("uint32") }]
	)
}

export const mutexClosed: number = 1

export const mutexRLock: number = 2

export const mutexWLock: number = 4

export const mutexRef: number = 8

export const mutexRefMask: number = 8388600

export const mutexRWait: number = 8388608

export const mutexRMask: number = 8796084633600

export const mutexWWait: number = 8796093022208

export const mutexWMask: number = 9223363240761753600

export const readlock: boolean = true

export const writeLock: boolean = false

export const waitLock: boolean = true

export const tryLock: boolean = false

export const overflowMsg: string = "too many concurrent operations on a single file or socket (max 1048575)"

export function runtime_Semacquire(sema: $.VarRef<number> | null): void {
}

export function runtime_Semrelease(sema: $.VarRef<number> | null): void {
}

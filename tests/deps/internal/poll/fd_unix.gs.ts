// Generated file based on fd_unix.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as syscall from "@goscript/syscall/index.js"
import * as atomic from "@goscript/sync/atomic/index.js"
import * as time from "@goscript/time/index.js"
import * as io from "@goscript/io/index.js"
import * as strconv from "@goscript/internal/strconv/index.js"
import * as unix from "@goscript/internal/syscall/unix/index.js"
import * as __goscript_fd from "./fd.gs.ts"
import type * as __goscript_fd_fsync_posix from "./fd_fsync_posix.gs.ts"
import * as __goscript_fd_mutex from "./fd_mutex.gs.ts"
import * as __goscript_fd_poll_js from "./fd_poll_js.gs.ts"
import * as __goscript_fd_posix from "./fd_posix.gs.ts"
import * as __goscript_fd_unixjs from "./fd_unixjs.gs.ts"
import * as __goscript_sys_cloexec from "./sys_cloexec.gs.ts"
import "@goscript/time/index.js"
import "@goscript/io/index.js"

$.registerTypePackagePath("internal/poll", ["poll.FD"])

export class FD {
	// Lock sysfd and serialize access to Read and Write methods.
	public declare fdmu: __goscript_fd_mutex.fdMutex

	// System file descriptor. Immutable until Close.
	public declare Sysfd: number

	public declare SysFile: __goscript_fd_unixjs.SysFile

	// I/O poller.
	public declare pd: __goscript_fd_poll_js.pollDesc

	// Semaphore signaled when file is closed.
	public declare csema: number

	// Non-zero if this file has been set to blocking mode.
	public declare isBlocking: number

	// Whether this is a streaming descriptor, as opposed to a
	// packet-based descriptor like a UDP socket. Immutable.
	public declare IsStream: boolean

	// Whether a zero byte read indicates EOF. This is false for a
	// message based socket connection.
	public declare ZeroReadIsEOF: boolean

	// Whether this is a file rather than a network socket.
	public declare isFile: boolean

	constructor(__goscriptValue?: boolean, fdmu$?: __goscript_fd_mutex.fdMutex, Sysfd$?: number, SysFile$?: __goscript_fd_unixjs.SysFile, pd$?: __goscript_fd_poll_js.pollDesc, csema$?: number, isBlocking$?: number, IsStream$?: boolean, ZeroReadIsEOF$?: boolean, isFile$?: boolean) {
		this.fdmu = fdmu$ ?? new __goscript_fd_mutex.fdMutex(true)
		this.Sysfd = Sysfd$ ?? 0
		this.SysFile = SysFile$ ?? new __goscript_fd_unixjs.SysFile(true)
		this.pd = pd$ ?? new __goscript_fd_poll_js.pollDesc(true)
		this.csema = csema$ ?? 0
		this.isBlocking = isBlocking$ ?? 0
		this.IsStream = IsStream$ ?? false
		this.ZeroReadIsEOF = ZeroReadIsEOF$ ?? false
		this.isFile = isFile$ ?? false
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): FD {
		return new FD(true, this.fdmu.clone(), this.Sysfd, this.SysFile.clone(), this.pd.clone(), this.csema, this.isBlocking, this.IsStream, this.ZeroReadIsEOF, this.isFile)
	}

	public __goscriptAssign(source: FD): this {
		this.fdmu.__goscriptAssign(source.fdmu)
		this.Sysfd = source.Sysfd
		this.SysFile.__goscriptAssign(source.SysFile)
		this.pd.__goscriptAssign(source.pd)
		this.csema = source.csema
		this.isBlocking = source.isBlocking
		this.IsStream = source.IsStream
		this.ZeroReadIsEOF = source.ZeroReadIsEOF
		this.isFile = source.isFile
		return this
	}

	public async Accept(): globalThis.Promise<[number, syscall.Sockaddr | null, string, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [-1, null, "", err]
			}
		}
		const __goscriptDeferCallee0 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee0() })

		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [-1, null, "", err]
			}
		}
		while (true) {
			let [s, rsa, errcall, err] = await __goscript_sys_cloexec.accept((fd$ as FD).Sysfd)
			if (err == null) {
				return [s, rsa, "", err]
			}
			{
				let __goscriptSwitch0 = err
				switch ((true as boolean)) {
					case $.comparableEqual(__goscriptSwitch0, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())):
					{
						continue
						break
					}
					case $.comparableEqual(__goscriptSwitch0, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())):
					{
						if ((fd$ as FD).pd.pollable()) {
							{
								err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
								if (err == null) {
									continue
								}
							}
						}
						break
					}
					case $.comparableEqual(__goscriptSwitch0, $.namedValueInterfaceValue<$.GoError>(syscall.ECONNABORTED, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())):
					{
						continue
						break
					}
				}
			}
			return [-1, null, errcall, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async Close(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.increfAndClose()) {
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}

		// Unblock any I/O.  Once it all unblocks and returns,
		// so that it cannot be referring to fd.sysfd anymore,
		// the final decref will close fd.sysfd. This should happen
		// fairly quickly, since all the I/O is non-blocking, and any
		// attempts to block in the pollDesc will return errClosing(fd.isFile).
		void (fd$ as FD).pd.evict()

		// The call to decref will call destroy if there are no other
		// references.
		let err = await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).decref() : FD.prototype.decref.call(fd))

		// Wait until the descriptor is closed. If this was the only
		// reference, it is already closed. Only wait if the file has
		// not been set to blocking mode, as otherwise any current I/O
		// may be blocking, and that would block the Close.
		// No need for an atomic read of isBlocking, increfAndClose means
		// we have exclusive access to fd.
		if ((fd$ as FD).isBlocking == 0) {
			__goscript_fd_mutex.runtime_Semacquire($.fieldRef((fd$ as FD), "csema"))
		}

		return err
	}

	public async Dup(): globalThis.Promise<[number, string, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return [-1, "", err]
			}
		}
		const __goscriptDeferCallee1 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee1() })
		return DupCloseOnExec($.pointerValue<FD>(fd).Sysfd)
	}

	public async Fchdir(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee2 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee2() })
		return syscall.Fchdir($.pointerValue<FD>(fd).Sysfd)
	}

	public async Fchmod(mode: number): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee3 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee3() })
		return await __goscript_fd_posix.ignoringEINTR($.functionValue((): $.GoError => {
			return syscall.Fchmod($.pointerValue<FD>(fd).Sysfd, mode)
		}, __goscriptStatic4()))
	}

	public async Fchown(uid: number, gid: number): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee4 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee4() })
		return await __goscript_fd_posix.ignoringEINTR($.functionValue((): $.GoError => {
			return syscall.Fchown($.pointerValue<FD>(fd).Sysfd, uid, gid)
		}, __goscriptStatic4()))
	}

	public async Fstat(s: syscall.Stat_t | $.VarRef<syscall.Stat_t> | null): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee5 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee5() })
		return await __goscript_fd_posix.ignoringEINTR($.functionValue((): $.GoError => {
			return syscall.Fstat($.pointerValue<FD>(fd).Sysfd, s)
		}, __goscriptStatic4()))
	}

	public async Fsync(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee6 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee6() })
		return await __goscript_fd_posix.ignoringEINTR($.functionValue((): $.GoError => {
			return syscall.Fsync($.pointerValue<FD>(fd).Sysfd)
		}, __goscriptStatic4()))
	}

	public async Ftruncate(size: bigint): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee7 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee7() })
		return await __goscript_fd_posix.ignoringEINTR($.functionValue((): $.GoError => {
			return syscall.Ftruncate($.pointerValue<FD>(fd).Sysfd, size)
		}, __goscriptStatic4()))
	}

	public Init(net: string, pollable: boolean): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		void (fd$ as FD).SysFile.init()

		// We don't actually care about the various network types.
		if ($.stringEqual(net, "file")) {
			;(fd$ as FD).isFile = true
		}
		if (!pollable) {
			;(fd$ as FD).isBlocking = 1
			return null
		}
		let err = (fd$ as FD).pd.init(fd)
		if (err != null) {
			// If we could not initialize the runtime poller,
			// assume we are using blocking mode.
			;(fd$ as FD).isBlocking = 1
		}
		return err
	}

	public async Pread(p: $.Slice<number>, off: bigint): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		// Call incref, not readLock, because since pread specifies the
		// offset it is independent from other reads.
		// Similarly, using the poller doesn't make sense for pread.
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		if ((fd$ as FD).IsStream && ($.sliceLen(p) > 1073741824)) {
			p = $.goSlice(p, undefined, 1073741824)
		}
		let __goscriptTuple0: any = await __goscript_fd_posix.ignoringEINTR2(__goscriptStatic6(), $.functionValue((): [number, $.GoError] => {
			return syscall.Pread((fd$ as FD).Sysfd, p, off)
		}, __goscriptStatic5()))
		let n: number = (__goscriptTuple0[0] as number)
		let err: $.GoError = __goscriptTuple0[1]
		if (err != null) {
			n = 0
		}
		await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).decref() : FD.prototype.decref.call(fd))
		err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
		return [n, err]
	}

	public async Pwrite(p: $.Slice<number>, off: bigint): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		// Call incref, not writeLock, because since pwrite specifies the
		// offset it is independent from other writes.
		// Similarly, using the poller doesn't make sense for pwrite.
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee8 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee8() })
		let nn = 0
		while (true) {
			let max = $.sliceLen(p)
			if ((fd$ as FD).IsStream && ((max - nn) > 1073741824)) {
				max = nn + 1073741824
			}
			let [n, err] = syscall.Pwrite((fd$ as FD).Sysfd, $.goSlice(p, nn, max), $.int64Add(off, $.int64(nn)))
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (n > 0) {
				nn += n
			}
			if (nn == $.sliceLen(p)) {
				return [nn, err]
			}
			if (err != null) {
				return [nn, err]
			}
			if (n == 0) {
				return [nn, io.ErrUnexpectedEOF]
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async RawControl(f: ((_p0: number) => void) | null): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee9 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee9() })
		void (__goscriptAwait = f!($.uint($.pointerValue<FD>(fd).Sysfd, 64)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)
		return null
	}

	public async RawRead(f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee10 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee10() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return err
			}
		}
		while (true) {
			if ((__goscriptAwait = f!($.uint((fd$ as FD).Sysfd, 64)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				return null
			}
			{
				let err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
				if (err != null) {
					return err
				}
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async RawWrite(f: ((_p0: number) => boolean | globalThis.Promise<boolean>) | null): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee11 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee11() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return err
			}
		}
		while (true) {
			if ((__goscriptAwait = f!($.uint((fd$ as FD).Sysfd, 64)), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait)) {
				return null
			}
			{
				let err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
				if (err != null) {
					return err
				}
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async Read(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee12 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee12() })
		if ($.sliceLen(p) == 0) {
			// If the caller wanted a zero byte read, return immediately
			// without trying (but after acquiring the readLock).
			// Otherwise syscall.Read returns 0, nil which looks like
			// io.EOF.
			//
			// Waiting for readability instead was proposed in
			// go.dev/cl/22031 and abandoned. Blocking would change
			// the behavior of existing callers, and the netpoller's
			// edge-triggered notifications alone cannot detect data
			// that is already buffered. See go.dev/issue/15735.
			return [0, null]
		}
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		if ((fd$ as FD).IsStream && ($.sliceLen(p) > 1073741824)) {
			p = $.goSlice(p, undefined, 1073741824)
		}
		while (true) {
			let [n, err] = await ignoringEINTRIO(syscall.Read, (fd$ as FD).Sysfd, p)
			if (err != null) {
				n = 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadDirent(buf: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee13 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee13() })
		while (true) {
			let [n, err] = await ignoringEINTRIO(syscall.ReadDirent, (fd$ as FD).Sysfd, buf)
			if (err != null) {
				n = 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			// Do not call eofError; caller does not expect to see io.EOF.
			return [n, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadFrom(p: $.Slice<number>): globalThis.Promise<[number, syscall.Sockaddr | null, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, null, err]
			}
		}
		const __goscriptDeferCallee14 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee14() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, null, err]
			}
		}
		while (true) {
			let [n, sa, err] = syscall.Recvfrom((fd$ as FD).Sysfd, p, 0)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				n = 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, sa, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadFromInet4(p: $.Slice<number>, _from: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee15 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee15() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		while (true) {
			let [n, err] = unix.RecvfromInet4((fd$ as FD).Sysfd, p, 0, _from)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				n = 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadFromInet6(p: $.Slice<number>, _from: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee16 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee16() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		while (true) {
			let [n, err] = unix.RecvfromInet6((fd$ as FD).Sysfd, p, 0, _from)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				n = 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadMsg(p: $.Slice<number>, oob: $.Slice<number>, flags: number): globalThis.Promise<[number, number, number, syscall.Sockaddr | null, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, 0, 0, null, err]
			}
		}
		const __goscriptDeferCallee17 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee17() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, 0, null, err]
			}
		}
		while (true) {
			let [n, oobn, sysflags, sa, err] = syscall.Recvmsg((fd$ as FD).Sysfd, p, oob, flags)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				// TODO(dfc) should n and oobn be set to 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, oobn, sysflags, sa, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadMsgInet4(p: $.Slice<number>, oob: $.Slice<number>, flags: number, sa4: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, number, number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, 0, 0, err]
			}
		}
		const __goscriptDeferCallee18 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee18() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, 0, err]
			}
		}
		while (true) {
			let [n, oobn, sysflags, err] = unix.RecvmsgInet4((fd$ as FD).Sysfd, p, oob, flags, sa4)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				// TODO(dfc) should n and oobn be set to 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, oobn, sysflags, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async ReadMsgInet6(p: $.Slice<number>, oob: $.Slice<number>, flags: number, sa6: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, number, number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).readLock() : FD.prototype.readLock.call(fd))
			if (err != null) {
				return [0, 0, 0, err]
			}
		}
		const __goscriptDeferCallee19 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).readUnlock() : FD.prototype.readUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).readUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee19() })
		{
			let err = (fd$ as FD).pd.prepareRead((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, 0, err]
			}
		}
		while (true) {
			let [n, oobn, sysflags, err] = unix.RecvmsgInet6((fd$ as FD).Sysfd, p, oob, flags, sa6)
			if (err != null) {
				if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
					continue
				}
				// TODO(dfc) should n and oobn be set to 0
				if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
					{
						err = (fd$ as FD).pd.waitRead((fd$ as FD).isFile)
						if (err == null) {
							continue
						}
					}
				}
			}
			err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).eofError(n, err) : FD.prototype.eofError.call(fd, n, err))
			return [n, oobn, sysflags, err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async Seek(offset: bigint, whence: number): globalThis.Promise<[bigint, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return [0n, err]
			}
		}
		const __goscriptDeferCallee20 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee20() })
		return syscall.Seek($.pointerValue<FD>(fd).Sysfd, offset, whence)
	}

	public async SetBlocking(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee21 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee21() })
		// Atomic store so that concurrent calls to SetBlocking
		// do not cause a race condition. isBlocking only ever goes
		// from 0 to 1 so there is no real race here.
		atomic.StoreUint32($.fieldRef((fd$ as FD), "isBlocking"), 1)
		return syscall.SetNonblock((fd$ as FD).Sysfd, false)
	}

	public async SetDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		return __goscript_fd_poll_js.setDeadlineImpl(fd, t, 233)
	}

	public async SetReadDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		return __goscript_fd_poll_js.setDeadlineImpl(fd, t, 114)
	}

	public async SetWriteDeadline(t: time.Time): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		return __goscript_fd_poll_js.setDeadlineImpl(fd, t, 119)
	}

	public async Shutdown(how: number): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).incref() : FD.prototype.incref.call(fd))
			if (err != null) {
				return err
			}
		}
		const __goscriptDeferCallee22 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).decref() : FD.prototype.decref.call(__receiver)))(fd), __goscriptStatic4(), "internal/poll.(*FD).decref-fm")
		__defer.defer(async () => { await __goscriptDeferCallee22() })
		return syscall.Shutdown($.pointerValue<FD>(fd).Sysfd, how)
	}

	public WaitWrite(): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		return (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
	}

	public async Write(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee23 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee23() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		let nn = 0
		while (true) {
			let max = $.sliceLen(p)
			if ((fd$ as FD).IsStream && ((max - nn) > 1073741824)) {
				max = nn + 1073741824
			}
			let [n, err] = await ignoringEINTRIO(syscall.Write, (fd$ as FD).Sysfd, $.goSlice(p, nn, max))
			if (n > 0) {
				if (n > (max - nn)) {
					// This can reportedly happen when using
					// some VPN software. Issue #61060.
					// If we don't check this we will panic
					// with slice bounds out of range.
					// Use a more informative panic.
					$.panic("invalid return from write: got " + strconv.Itoa(n) + " from a write of " + strconv.Itoa(max - nn))
				}
				nn += n
			}
			if (nn == $.sliceLen(p)) {
				return [nn, err]
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [nn, err]
			}
			if (n == 0) {
				return [nn, io.ErrUnexpectedEOF]
			}
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteMsg(p: $.Slice<number>, oob: $.Slice<number>, sa: syscall.Sockaddr | null): globalThis.Promise<[number, number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, 0, err]
			}
		}
		const __goscriptDeferCallee24 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee24() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, err]
			}
		}
		while (true) {
			let [n, err] = syscall.SendmsgN((fd$ as FD).Sysfd, p, oob, sa, 0)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [n, 0, err]
			}
			return [n, $.sliceLen(oob), err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteMsgInet4(p: $.Slice<number>, oob: $.Slice<number>, sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, 0, err]
			}
		}
		const __goscriptDeferCallee25 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee25() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, err]
			}
		}
		while (true) {
			let [n, err] = unix.SendmsgNInet4((fd$ as FD).Sysfd, p, oob, sa, 0)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [n, 0, err]
			}
			return [n, $.sliceLen(oob), err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteMsgInet6(p: $.Slice<number>, oob: $.Slice<number>, sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, 0, err]
			}
		}
		const __goscriptDeferCallee26 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee26() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, 0, err]
			}
		}
		while (true) {
			let [n, err] = unix.SendmsgNInet6((fd$ as FD).Sysfd, p, oob, sa, 0)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [n, 0, err]
			}
			return [n, $.sliceLen(oob), err]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteOnce(p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee27 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee27() })
		return await ignoringEINTRIO(syscall.Write, $.pointerValue<FD>(fd).Sysfd, p)
	}

	public async WriteTo(p: $.Slice<number>, sa: syscall.Sockaddr | null): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee28 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee28() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		while (true) {
			let err: $.GoError = syscall.Sendto((fd$ as FD).Sysfd, p, 0, sa)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [0, err]
			}
			return [$.sliceLen(p), null]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteToInet4(p: $.Slice<number>, sa: syscall.SockaddrInet4 | $.VarRef<syscall.SockaddrInet4> | null): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee29 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee29() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		while (true) {
			let err = unix.SendtoInet4((fd$ as FD).Sysfd, p, 0, sa)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [0, err]
			}
			return [$.sliceLen(p), null]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public async WriteToInet6(p: $.Slice<number>, sa: syscall.SockaddrInet6 | $.VarRef<syscall.SockaddrInet6> | null): globalThis.Promise<[number, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		await using __defer = new $.AsyncDisposableStack()
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		{
			let err = (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).writeLock() : FD.prototype.writeLock.call(fd))
			if (err != null) {
				return [0, err]
			}
		}
		const __goscriptDeferCallee30 = $.functionValue(((__receiver) => () => (__receiver !== null && (__receiver as any).__isVarRef !== true && (__receiver as any).__goValue === undefined ? ((__receiver as any) as FD).writeUnlock() : FD.prototype.writeUnlock.call(__receiver)))(fd), __goscriptStatic0(), "internal/poll.(*FD).writeUnlock-fm")
		__defer.defer(async () => { await __goscriptDeferCallee30() })
		{
			let err = (fd$ as FD).pd.prepareWrite((fd$ as FD).isFile)
			if (err != null) {
				return [0, err]
			}
		}
		while (true) {
			let err = unix.SendtoInet6((fd$ as FD).Sysfd, p, 0, sa)
			if ($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
				continue
			}
			if (($.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EAGAIN, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) && (fd$ as FD).pd.pollable()) {
				{
					err = (fd$ as FD).pd.waitWrite((fd$ as FD).isFile)
					if (err == null) {
						continue
					}
				}
			}
			if (err != null) {
				return [0, err]
			}
			return [$.sliceLen(p), null]
		}
		throw new globalThis.Error("goscript: unreachable return")
	}

	public closing(): boolean {
		const fd: FD | $.VarRef<FD> | null = this;
		return ($.uint64And(atomic.LoadUint64($.fieldRef($.pointerValue<FD>(fd).fdmu, "state")), 1n)) != 0n
	}

	public async decref(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		if ($.pointerValue<FD>(fd).fdmu.decref()) {
			return (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
		}
		return null
	}

	public async destroy(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		// Poller may want to unregister fd in readiness notification mechanism,
		// so this must be executed before CloseFunc.
		void (fd$ as FD).pd.close()

		let err = await (fd$ as FD).SysFile.destroy((fd$ as FD).Sysfd);

		;(fd$ as FD).Sysfd = -1
		__goscript_fd_mutex.runtime_Semrelease($.fieldRef((fd$ as FD), "csema"))
		return err
	}

	public eofError(n: number, err: $.GoError): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		if (((n == 0) && (err == null)) && $.pointerValue<FD>(fd).ZeroReadIsEOF) {
			return io.EOF
		}
		return err
	}

	public incref(): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.incref()) {
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}
		return null
	}

	public readLock(): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.rwlock(true, true)) {
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}
		return null
	}

	public async readUnlock(): globalThis.Promise<void> {
		const fd: FD | $.VarRef<FD> | null = this;
		if ($.pointerValue<FD>(fd).fdmu.rwunlock(true)) {
			await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
		}
	}

	public async readWriteLock(): globalThis.Promise<$.GoError> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.rwlock(true, true)) {
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}
		if (!(fd$ as FD).fdmu.rwlock(false, true)) {
			if ((fd$ as FD).fdmu.rwunlock(true)) {
				await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
			}
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}
		return null
	}

	public async readWriteUnlock(): globalThis.Promise<void> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		void (fd$ as FD).fdmu.rwunlock(true)
		if ((fd$ as FD).fdmu.rwunlock(false)) {
			await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
		}
	}

	public async tryReadWriteLock(): globalThis.Promise<[boolean, $.GoError]> {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.rwlock(true, false)) {
			if ((fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).closing() : FD.prototype.closing.call(fd))) {
				return [false, __goscript_fd.errClosing((fd$ as FD).isFile)]
			}
			return [false, null]
		}
		if (!(fd$ as FD).fdmu.rwlock(false, false)) {
			if ((fd$ as FD).fdmu.rwunlock(true)) {
				await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
			}
			if ((fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).closing() : FD.prototype.closing.call(fd))) {
				return [false, __goscript_fd.errClosing((fd$ as FD).isFile)]
			}
			return [false, null]
		}
		return [true, null]
	}

	public writeLock(): $.GoError {
		const fd: FD | $.VarRef<FD> | null = this;
		const fd$: FD = fd == null ? $.pointerTarget<FD>(fd) : (fd as any).__isVarRef === true ? (fd as any).value : (fd as any).__goValue === undefined ? (fd as any) : $.pointerTarget<FD>(fd)
		if (!(fd$ as FD).fdmu.rwlock(false, true)) {
			return __goscript_fd.errClosing((fd$ as FD).isFile)
		}
		return null
	}

	public async writeUnlock(): globalThis.Promise<void> {
		const fd: FD | $.VarRef<FD> | null = this;
		if ($.pointerValue<FD>(fd).fdmu.rwunlock(false)) {
			await (fd !== null && (fd as any).__isVarRef !== true && (fd as any).__goValue === undefined ? ((fd as any) as FD).destroy() : FD.prototype.destroy.call(fd))
		}
	}

	public init(): any {
		return $.pointerValue<__goscript_fd_unixjs.SysFile>(this.SysFile).init()
	}

	static __typeInfo = $.registerStructType(
		"poll.FD",
		() => new FD(),
		() => [{ name: "Accept", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "Close", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Dup", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("string") }, { type: "error" }], pointerReceiver: true }, { name: "Fchdir", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Fchmod", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Fchown", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Fstat", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Fsync", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Ftruncate", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Init", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Pread", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Pwrite", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "RawControl", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "RawRead", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "RawWrite", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Read", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadDirent", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadFrom", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadFromInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "syscall.Sockaddr" }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "ReadMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "Seek", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int64") }, { type: "error" }], pointerReceiver: true }, { name: "SetBlocking", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetReadDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "SetWriteDeadline", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Shutdown", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "WaitWrite", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "Write", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsg", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteMsgInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteOnce", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteTo", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToInet4", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "WriteToInet6", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: /* @__PURE__ */ $.basicType("int") }, { type: "error" }], pointerReceiver: true }, { name: "closing", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }], pointerReceiver: true }, { name: "decref", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "destroy", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "eofError", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }, { type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [{ type: "error" }], pointerReceiver: true }, { name: "incref", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "readLock", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "readUnlock", args: [], returns: [], pointerReceiver: true }, { name: "readWriteLock", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "readWriteUnlock", args: [], returns: [], pointerReceiver: true }, { name: "tryReadWriteLock", args: [], returns: [{ type: /* @__PURE__ */ $.basicType("bool") }, { type: "error" }], pointerReceiver: true }, { name: "writeLock", args: [], returns: [{ type: "error" }], pointerReceiver: true }, { name: "writeUnlock", args: [], returns: [], pointerReceiver: true }, { name: "init", args: [], returns: [], pointerReceiver: true }],
		FD,
		() => [{ name: "fdmu", key: "fdmu", type: "poll.fdMutex" }, { name: "Sysfd", key: "Sysfd", type: /* @__PURE__ */ $.basicType("int") }, { name: "SysFile", key: "SysFile", type: "poll.SysFile", anonymous: true }, { name: "pd", key: "pd", type: "poll.pollDesc" }, { name: "csema", key: "csema", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "isBlocking", key: "isBlocking", type: /* @__PURE__ */ $.basicType("uint32") }, { name: "IsStream", key: "IsStream", type: /* @__PURE__ */ $.basicType("bool") }, { name: "ZeroReadIsEOF", key: "ZeroReadIsEOF", type: /* @__PURE__ */ $.basicType("bool") }, { name: "isFile", key: "isFile", type: /* @__PURE__ */ $.basicType("bool") }]
	)
}

export const maxRW: number = 1073741824

export let dupCloexecUnsupported = $.varRef($.markAsStructValue(new atomic.Bool()))

export function __goscript_set_dupCloexecUnsupported(__goscriptValue: atomic.Bool): void {
	$.assignStruct(dupCloexecUnsupported.value, __goscriptValue)
}

export function DupCloseOnExec(fd: number): [number, string, $.GoError] {
	if (((1 as number) != 0) && !dupCloexecUnsupported.value.Load()) {
		let [r0, err] = unix.Fcntl(fd, 1, 0)
		if (err == null) {
			return [r0, "", null]
		}
		{
			let __goscriptSwitch1 = err
			switch ((true as boolean)) {
				case $.comparableEqual(__goscriptSwitch1, $.namedValueInterfaceValue<$.GoError>(syscall.EINVAL, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())):
				case $.comparableEqual(__goscriptSwitch1, $.namedValueInterfaceValue<$.GoError>(syscall.ENOSYS, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3())):
				{
					dupCloexecUnsupported.value.Store(true)
					break
				}
				default:
				{
					return [-1, "fcntl", err]
					break
				}
			}
		}
	}
	return __goscript_fd_unixjs.dupCloseOnExecOld(fd)
}

export async function ignoringEINTRIO(fn: ((fd: number, p: $.Slice<number>) => [number, $.GoError] | globalThis.Promise<[number, $.GoError]>) | null, fd: number, p: $.Slice<number>): globalThis.Promise<[number, $.GoError]> {
	while (true) {
		let [n, err] = ((__goscriptAwait = fn!(fd, p), __goscriptAwait instanceof Promise ? await __goscriptAwait : __goscriptAwait) as [number, $.GoError])
		if (!$.comparableEqual(err, $.namedValueInterfaceValue<$.GoError>(syscall.EINTR, "syscall.Errno", __goscriptStatic1(), __goscriptStatic2(), __goscriptStatic3()))) {
			return [n, err]
		}
	}
	throw new globalThis.Error("goscript: unreachable return")
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= (({ kind: $.TypeKind.Function, params: [], results: [] } as $.FunctionTypeInfo))
}

var __goscriptStatic1$value: any
function __goscriptStatic1(): any {
	return __goscriptStatic1$value ??= ({Error: (receiver: any) => (syscall.Errno_Error as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Is: (receiver: any, ...args: any[]) => (syscall.Errno_Is as any)(($.isVarRef(receiver) ? receiver.value : receiver), ...$.stripGenericTypeArgs(args)), Temporary: (receiver: any) => (syscall.Errno_Temporary as any)(($.isVarRef(receiver) ? receiver.value : receiver)), Timeout: (receiver: any) => (syscall.Errno_Timeout as any)(($.isVarRef(receiver) ? receiver.value : receiver))})
}

var __goscriptStatic2$value: any
function __goscriptStatic2(): any {
	return __goscriptStatic2$value ??= (/* @__PURE__ */ $.basicType("uintptr", "syscall.Errno"))
}

var __goscriptStatic3$value: any
function __goscriptStatic3(): any {
	return __goscriptStatic3$value ??= ([$.methodSignature("Error", [], [/* @__PURE__ */ $.basicType("string")]), $.methodSignature("Is", [["target", "error"]], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Temporary", [], [/* @__PURE__ */ $.basicType("bool")]), $.methodSignature("Timeout", [], [/* @__PURE__ */ $.basicType("bool")])])
}

var __goscriptStatic4$value: any
function __goscriptStatic4(): any {
	return __goscriptStatic4$value ??= (({ kind: $.TypeKind.Function, params: [], results: ["error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic5$value: any
function __goscriptStatic5(): any {
	return __goscriptStatic5$value ??= (({ kind: $.TypeKind.Function, params: [], results: [/* @__PURE__ */ $.basicType("int"), "error"] } as $.FunctionTypeInfo))
}

var __goscriptStatic6$value: any
function __goscriptStatic6(): any {
	return __goscriptStatic6$value ??= ({[$.genericTypeArgsMarker]: $.genericTypeArgsBrand, T: { type: /* @__PURE__ */ $.basicType("int"), zero: () => 0 }})
}

var __goscriptAwait: any

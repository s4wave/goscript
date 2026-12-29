import * as $ from "@goscript/builtin/index.js";
import { ErrClosed, ErrInvalid, ErrUnimplemented } from "./error.gs.js";
import { LinkError } from "./file_constants_js.gs.js";

import * as fs from "@goscript/io/fs/index.js"
import { FileInfoToDirEntry } from "@goscript/io/fs/readdir.js"
import * as io from "@goscript/io/index.js"
import * as time from "@goscript/time/index.js"
import * as syscall from "@goscript/syscall/index.js"
import {
	DenoFileLike,
	DenoStream,
	getHostRuntime,
	HostUnsupportedError,
	NodeFSModule,
	resetHostRuntimeForTests,
} from "@goscript/builtin/hostio.js"
import { newRawConn } from "./rawconn_js.gs.js"
import { callbackFSCall, callbackFSPath, callbackFSSetwd, getCallbackFS, goStringResult, hostArgs } from "./callbackfs.js"

export type HostStatLike = {
	isDirectory(): boolean
	isSymbolicLink?(): boolean
	mode?: number
	mtime?: Date | null
	mtimeMs?: number
	size?: number
	dev?: number
	ino?: number
}

// newHostError returns the Go error for an error that the host threw: an
// fs.PathError or a LinkError that holds an error number, as in Go, where the
// operation and the path of the file are known, and otherwise its cause
// alone. The caller gives the operation, which the host's error may name more
// exactly, and the path or the two paths of it as Go strings.
export function newHostError(err: unknown, hostOp = "", name?: string, newName?: string): $.GoError {
	// The error's cause is an error number, or keeps the host's text where
	// the host gives no code that Go has a number for.
	const errno = hostErrno[hostErrorText(err, "code")]
	const cause = errno !== undefined ? syscall.errnoError(errno) : $.newError(
			err instanceof Error ? err.message
			: typeof err === "string" ? err
			: String(err),
		)

	// The operation is the one the host names, or else hostOp.
	const syscallName = hostErrorText(err, "syscall") || hostOp
	const op = hostOps[syscallName] ?? syscallName
	const path = name ?? $.goString(hostErrorText(err, "path"))
	if (op === "" || (path === "" && name === undefined)) {
		return cause
	}
	return newName !== undefined ?
			new LinkError({ Op: op, Old: path, New: newName, Err: cause })
		: new fs.PathError({ Op: op, Path: path, Err: cause })
}

// hostErrorText returns the text of a property of an error of the host, or ""
// if it has none.
function hostErrorText(err: unknown, property: string): string {
	const value = typeof err === "object" && err !== null ? Reflect.get(err, property) : undefined
	return typeof value === "string" ? value : ""
}

// hostOps names the operations of package os whose name in Go differs from
// that of the host's system call.
const hostOps: Record<string, string> = {
	copyfile: "open",
	fstat: "stat",
	ftruncate: "truncate",
	fsync: "sync",
	lutime: "chtimes",
	mkdtemp: "mkdir",
	rm: "remove",
	rmdir: "remove",
	scandir: "open",
	unlink: "remove",
	utime: "chtimes",
	utimes: "chtimes",
}

// hostErrno holds the error number of each code of the host that a file
// operation gives.
const hostErrno: Record<string, syscall.Errno | undefined> = {
	EACCES: syscall.EACCES,
	EAGAIN: syscall.EAGAIN,
	EBADF: syscall.EBADF,
	EBUSY: syscall.EBUSY,
	EEXIST: syscall.EEXIST,
	EINVAL: syscall.EINVAL,
	EIO: syscall.EIO,
	EISDIR: syscall.EISDIR,
	ELOOP: syscall.ELOOP,
	EMFILE: syscall.EMFILE,
	ENAMETOOLONG: syscall.ENAMETOOLONG,
	ENOENT: syscall.ENOENT,
	ENOSPC: syscall.ENOSPC,
	ENOSYS: syscall.ENOSYS,
	ENOTDIR: syscall.ENOTDIR,
	ENOTEMPTY: syscall.ENOTEMPTY,
	EPERM: syscall.EPERM,
	EPIPE: syscall.EPIPE,
	EROFS: syscall.EROFS,
	EXDEV: syscall.EXDEV,
}

// callbackFSInvoke calls the named function of the callback filesystem, if
// the host uses one, with the given arguments. An error names the given
// paths. It returns the first result
// of the call, or ErrUnimplemented when there is no callback filesystem.
export async function callbackFSInvoke(name: string, paths: string[], ...args: unknown[]): Promise<[unknown, $.GoError]> {
	const cbfs = getCallbackFS()
	if (cbfs === null) {
		return [undefined, ErrUnimplemented]
	}
	try {
		return [await callbackFSCall(cbfs, name, ...args), null]
	} catch (err) {
		return [undefined, newHostError(err, name, ...paths)]
	}
}

// callbackFSResult is like callbackFSInvoke, for a function whose first
// argument is a path, which it resolves against the working directory.
export function callbackFSResult(name: string, path: string, ...args: unknown[]): Promise<[unknown, $.GoError]> {
	return callbackFSInvoke(name, [path], callbackFSPath(path), ...args)
}

// callbackFSErr is like callbackFSResult, for a function with no result.
export async function callbackFSErr(name: string, path: string, ...args: unknown[]): Promise<$.GoError> {
	const [, err] = await callbackFSResult(name, path, ...args)
	return err
}

// getNodeFS returns the host's Node fs module, wrapped so that its functions
// take Go strings, such as paths, and return Go strings, such as directory
// entry names, converting them from and to JavaScript text.
export function getNodeFS(): NodeFSModule | null {
	// There may be no Node fs module.
	const raw = getHostRuntime().nodeFS
	if (raw === null || raw === undefined) {
		return null
	}

	// The wrapper is made once for each module.
	if (raw !== goStringNodeFSRaw) {
		goStringNodeFSRaw = raw
		goStringNodeFS = goStringFunctions(raw) as NodeFSModule
	}
	return goStringNodeFS
}

let goStringNodeFSRaw: NodeFSModule | null = null
let goStringNodeFS: NodeFSModule | null = null

// goStringFunctions wraps the functions of a host module so that their string
// arguments are Go strings and their string results are returned as Go
// strings.
function goStringFunctions(module: object): object {
	return new Proxy(module, {
		get(target, prop) {
			// Properties other than functions are left as they are.
			const value = Reflect.get(target, prop)
			if (typeof value !== "function") {
				return value
			}

			// A function converts its strings.
			return (...args: unknown[]) => goStringResult(value.apply(target, hostArgs(args)))
		},
	})
}

export function getDeno(): any | null {
	return getHostRuntime().deno
}

export function getPlatform(): string {
	return getHostRuntime().platform
}

// getEnv returns the value of the environment variable name. It reads
// syscall's environment first, which holds Setenv's values when the
// environment is kept in memory, as in a browser, and then the host's.
export function getEnv(name: string): string {
	const [value, ok] = syscall.Getenv(name)
	if (ok) {
		return value
	}
	return $.goString(getHostRuntime().getEnv($.jsString(name)))
}

export function getDenoStream(fd: number): DenoStream | null {
	return getHostRuntime().getStdioHandle(fd)
}

function readFD(fd: number, b: Uint8Array): [number, $.GoError] {
	if (b.length === 0) {
		return [0, null]
	}

	try {
		const n = getHostRuntime().readFD(fd, b)
		if (n === null || n === 0) {
			return [0, io.EOF]
		}
		return [n, null]
	} catch (err) {
		if (err instanceof HostUnsupportedError) {
			return [0, ErrUnimplemented]
		}
		return [0, newHostError(err)]
	}
}

function writeFD(fd: number, b: Uint8Array): [number, $.GoError] {
	if (b.length === 0) {
		return [0, null]
	}

	try {
		return [getHostRuntime().writeFD(fd, b), null]
	} catch (err) {
		if (err instanceof HostUnsupportedError) {
			return [0, ErrUnimplemented]
		}
		return [0, newHostError(err)]
	}
}

function readHandle(handle: DenoFileLike, b: Uint8Array): [number, $.GoError] {
	if (typeof handle.readSync !== "function") {
		return [0, ErrUnimplemented]
	}
	try {
		const n = handle.readSync(b)
		if (n === null || n === 0) {
			return [0, io.EOF]
		}
		return [n, null]
	} catch (err) {
		return [0, newHostError(err)]
	}
}

function writeHandle(handle: DenoFileLike, b: Uint8Array): [number, $.GoError] {
	if (typeof handle.writeSync !== "function") {
		return [0, ErrUnimplemented]
	}
	try {
		let offset = 0
		while (offset < b.length) {
			const n = handle.writeSync(b.subarray(offset))
			if (!Number.isFinite(n) || n < 0) {
				throw new Error(`invalid write result: ${n}`)
			}
			if (n === 0) {
				throw new Error("short write")
			}
			offset += n
		}
		return [b.length, null]
	} catch (err) {
		return [0, newHostError(err)]
	}
}

class hostFileInfo {
	public name: string
	public modTime: time.Time
	public mode: fs.FileMode
	public size: number
	public sys: HostStatLike | null

	constructor(init?: Partial<{modTime?: time.Time, mode?: fs.FileMode, name?: string, size?: number, sys?: HostStatLike | null}>) {
		this.name = init?.name ?? ""
		this.modTime = init?.modTime ?? time.Unix(0n, 0n)
		this.mode = init?.mode ?? 0
		this.size = init?.size ?? 0
		this.sys = init?.sys ?? null
	}

	public IsDir(): boolean {
		return fs.FileMode_IsDir(this.mode)
	}

	public ModTime(): time.Time {
		return this.modTime
	}

	public Mode(): fs.FileMode {
		return this.mode
	}

	public Name(): string {
		return this.name
	}

	public Size(): bigint {
		return BigInt(this.size)
	}

	public Sys(): HostStatLike | null {
		return this.sys
	}
}

export function createFileInfo(name: string, stat: HostStatLike): fs.FileInfo {
	const normalizedName = name.replace(/\\/g, "/").split("/").filter((part) => part !== "").slice(-1)[0] ?? name
	let mode = (stat.mode ?? 0) & fs.ModePerm
	if (stat.isDirectory()) {
		mode |= fs.ModeDir
	}
	if (stat.isSymbolicLink?.()) {
		mode |= fs.ModeSymlink
	}

	let mtimeMs = 0
	if (typeof stat.mtimeMs === "number") {
		mtimeMs = stat.mtimeMs
	} else if (stat.mtime instanceof Date) {
		mtimeMs = stat.mtime.getTime()
	}

	return new hostFileInfo({
		modTime: time.UnixMilli(BigInt(Math.trunc(mtimeMs))),
		mode,
		name: normalizedName,
		size: Math.trunc(stat.size ?? 0),
		sys: stat,
	})
}

function joinFilePath(dir: string, name: string): string {
	if (dir === "" || dir === ".") {
		return name
	}
	return dir.replace(/\/+$/, "") + "/" + name
}

export async function readDirectoryInfos(name: string): Promise<[fs.FileInfo[] | null, $.GoError]> {
	const denoObj = getDeno()
	if (denoObj?.readDirSync) {
		try {
			const infos: fs.FileInfo[] = []
			for (const entry of denoObj.readDirSync(name)) {
				infos.push(createFileInfo(entry.name, {
					isDirectory: () => entry.isDirectory,
					isSymbolicLink: () => entry.isSymlink,
					mode: 0,
					size: 0,
				}))
			}
			return [infos, null]
		} catch (err) {
			return [null, newHostError(err, "open", name)]
		}
	}
	const nodeFS = getNodeFS()
	if (nodeFS?.readdirSync) {
		try {
			const infos = nodeFS.readdirSync(name, { withFileTypes: true }).map((entry: any) => {
				const childName = $.goString(String(entry.name))
				const childPath = joinFilePath(name, childName)
				if (nodeFS.lstatSync) {
					try {
						return createFileInfo(childName, nodeFS.lstatSync(childPath))
					} catch {
						// Fall back to Dirent metadata when the child cannot be statted.
					}
				}
				return createFileInfo(childName, {
					isDirectory: () => typeof entry.isDirectory === "function" ? entry.isDirectory() : false,
					isSymbolicLink: () => typeof entry.isSymbolicLink === "function" ? entry.isSymbolicLink() : false,
					mode: 0,
					size: 0,
				})
			})
			return [infos, null]
		} catch (err) {
			return [null, newHostError(err, "open", name)]
		}
	}
	if (getCallbackFS() !== null) {
		const [names, err] = await callbackFSResult("readdir", name)
		if (err !== null) {
			return [null, err]
		}
		const infos: fs.FileInfo[] = []
		for (const childName of names as string[]) {
			const [stat, serr] = await callbackFSResult("lstat", joinFilePath(name, childName))
			if (serr !== null) {
				return [null, serr]
			}
			infos.push(createFileInfo(childName, stat as HostStatLike))
		}
		return [infos, null]
	}
	return [null, ErrUnimplemented]
}

function consumeDirectoryEntries<T>(entries: T[], offset: number, n: number): [$.Slice<T>, number, $.GoError] {
	if (n <= 0) {
		return [$.arrayToSlice(entries.slice(offset)), entries.length, null]
	}
	if (offset >= entries.length) {
		return [null, offset, io.EOF]
	}
	const next = Math.min(entries.length, offset + n)
	return [$.arrayToSlice(entries.slice(offset, next)), next, null]
}

export function createHostFile(
	name: string,
	fd: number = -1,
	handle: DenoFileLike | null = null,
	callback: callbackFileState | null = null,
): File {
	return new File({
		callback,
		fd,
		file: new file({ handle: handle ?? getHostRuntime().getStdioHandle(fd), path: name }),
		name,
	})
}

export { resetHostRuntimeForTests }

// Time Re-export essential types.
export type Time = time.Time;
export type FileInfo = fs.FileInfo;
export type FileMode = fs.FileMode;
export type DirEntry = fs.DirEntry;

// Time Export runtime values for ES module compatibility.
export const Time = null as any;
export const FileInfo = null as any;
// DirEntry FileMode is now a class, so we re-export it directly from fs.
export const DirEntry = null as any;

// Getpagesize returns the underlying system's memory page size.
export function Getpagesize(): number {
	// Return a standard page size for JavaScript environment
	// Most systems use 4096 bytes as the default page size
	return 4096
}

// File adapts host file descriptors and file handles to Go's os.File surface.
// errNegativeOffset is the cause of the error of ReadAt and WriteAt.
const errNegativeOffset = $.newError("negative offset")

export class File {
	public declare file: file | null

	public name: string
	public closed: boolean
	public fd: number
	public dirEntryOffset: number
	public dirInfoOffset: number
	public cachedDirEntries: fs.DirEntry[] | null
	public cachedDirInfos: fs.FileInfo[] | null
	// callback is the state of a file opened on the callback filesystem,
	// whose reads and writes take an explicit position, or null.
	public callback: callbackFileState | null
	// pos counts the bytes that this File read and wrote, or is the position
	// that Seek set. sought is whether Seek was called on a file of Node,
	// whose reads and writes take the position from then on. append is
	// whether writes go to the end of the file whatever the position is.
	public pos: number
	public sought: boolean
	public append: boolean

	constructor(init?: Partial<{append?: boolean, callback?: callbackFileState | null, closed?: boolean, fd?: number, file?: file | null, name?: string}>) {
		this.name = init?.name ?? ""
		this.closed = init?.closed ?? false
		this.fd = init?.fd ?? -1
		this.dirEntryOffset = 0
		this.dirInfoOffset = 0
		this.cachedDirEntries = null
		this.cachedDirInfos = null
		this.callback = init?.callback ?? null
		this.pos = 0
		this.sought = false
		this.append = init?.append ?? false
		this.file = init?.file ?? null
	}

	public clone(): File {
		const f = new File({
			closed: this.closed,
			fd: this.fd,
			file: this.file,
			name: this.name,
		})
		f.callback = this.callback
		f.pos = this.pos
		f.sought = this.sought
		f.append = this.append
		return f
	}

	// callbackCall calls the named function of the callback filesystem with
	// the file descriptor and the given arguments, returning its first result.
	private callbackCall(name: string, ...args: unknown[]): Promise<[unknown, $.GoError]> {
		return callbackFSInvoke(name, [this.name], this.fd, ...args)
	}

	// callbackRead reads into b from the given position of the file on the
	// callback filesystem, or from its current position when it is null.
	private async callbackRead(b: Uint8Array, position: number | null): Promise<[number, $.GoError]> {
		if (b.length === 0) {
			return [0, null]
		}
		const [n, err] = await this.callbackCall("read", b, 0, b.length, position)
		if (err !== null) {
			return [0, err]
		}
		if (Number(n) === 0) {
			return [0, io.EOF]
		}
		return [Number(n), null]
	}

	// callbackWrite writes all of b at the given position of the file on the
	// callback filesystem, or at its end when it is null. Like Go's File.Write,
	// it repeats short writes until b is written or an error occurs.
	private async callbackWrite(b: Uint8Array, position: number | null): Promise<[number, $.GoError]> {
		let written = 0
		while (written < b.length) {
			const at = position === null ? null : position + written
			const [n, err] = await this.callbackCall("write", b, written, b.length - written, at)
			if (err !== null) {
				return [written, err]
			}
			if (Number(n) <= 0) {
				return [written, io.ErrShortWrite]
			}
			written += Number(n)
		}
		return [written, null]
	}

	public async Readdir(n: number): Promise<[$.Slice<fs.FileInfo>, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [null, ErrInvalid]
		}
		if (this.closed) {
			return [null, this.wrapErr("readdir", ErrClosed)]
		}
		if (this.cachedDirInfos === null) {
			const [infos, err] = await readDirectoryInfos(this.name)
			if (err !== null) {
				return [null, err]
			}
			this.cachedDirInfos = infos ?? []
			this.dirInfoOffset = 0
		}
		const [out, next, err] = consumeDirectoryEntries(this.cachedDirInfos, this.dirInfoOffset, n)
		this.dirInfoOffset = next
		return [out, err]
	}

	public async Readdirnames(n: number): Promise<[$.Slice<string>, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [null, ErrInvalid]
		}
		const [infos, err] = await this.Readdir(n)
		if (err !== null) {
			return [null, err]
		}
		return [$.arrayToSlice((infos ?? []).map((info) => info!.Name())), null]
	}

	public async ReadDir(n: number): Promise<[$.Slice<fs.DirEntry>, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [null, ErrInvalid]
		}
		if (this.closed) {
			return [null, this.wrapErr("readdir", ErrClosed)]
		}
		if (this.cachedDirEntries === null) {
			const [infos, err] = await readDirectoryInfos(this.name)
			if (err !== null) {
				return [null, err]
			}
			this.cachedDirEntries = (infos ?? []).map((info) => FileInfoToDirEntry(info)).filter((entry): entry is fs.DirEntry => entry !== null)
			this.dirEntryOffset = 0
		}
		const [out, next, err] = consumeDirectoryEntries(this.cachedDirEntries, this.dirEntryOffset, n)
		this.dirEntryOffset = next
		return [out, err]
	}

	public async readdir(n: number, mode: readdirMode): Promise<[$.Slice<string>, $.Slice<fs.DirEntry>, $.Slice<fs.FileInfo>, $.GoError]> {
		if (mode === readdirName) {
			const [names, err] = await this.Readdirnames(n)
			return [names, null, null, err]
		}
		if (mode === readdirDirEntry) {
			const [entries, err] = await this.ReadDir(n)
			return [null, entries, null, err]
		}
		const [infos, err] = await this.Readdir(n)
		return [null, null, infos, err]
	}

	public Name(): string {
		return this.name
	}

	public async Read(b: $.Bytes): Promise<[number, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0, ErrInvalid]
		}
		if (this.closed) {
			return [0, this.wrapErr("read", ErrClosed)]
		}
		if (this.fd < 0) {
			return [0, ErrInvalid]
		}
		if (b === null) {
			return [0, null]
		}
		const buf = $.bytesToUint8Array(b)
		const handle = this.file?.handle
		let n: number
		let err: $.GoError
		if (this.callback !== null) {
			;[n, err] = await this.callbackRead(buf, this.callback.pos)
			this.callback.pos += n
		} else if (handle && typeof handle.readSync === "function") {
			;[n, err] = readHandle(handle, buf)
		} else {
			;[n, err] = this.sought ? this.nodeReadAt(buf, this.pos) : readFD(this.fd, buf)
			this.pos += n
		}
		if (!(b instanceof Uint8Array) && n > 0) {
			$.copy(b, buf.subarray(0, n))
		}
		return [n, this.wrapErr("read", err)]
	}

	// nodeReadAt reads into b from the given position of a file of Node.
	private nodeReadAt(b: Uint8Array, position: number): [number, $.GoError] {
		if (b.length === 0) {
			return [0, null]
		}
		const nodeFS = getNodeFS()
		if (!nodeFS?.readSync) {
			return [0, ErrUnimplemented]
		}
		try {
			const n = nodeFS.readSync(this.fd, b, 0, b.length, position)
			return n === 0 ? [0, io.EOF] : [n, null]
		} catch (err) {
			return [0, newHostError(err, "read", this.name)]
		}
	}

	// nodeWriteAt writes all of b at the given position of a file of Node.
	private nodeWriteAt(b: Uint8Array, position: number): [number, $.GoError] {
		const nodeFS = getNodeFS()
		if (!nodeFS?.writeSync) {
			return [0, ErrUnimplemented]
		}
		let written = 0
		try {
			while (written < b.length) {
				written += nodeFS.writeSync(this.fd, b, written, b.length - written, position + written)
			}
			return [written, null]
		} catch (err) {
			return [written, newHostError(err, "write", this.name)]
		}
	}

	public async ReadAt(b: $.Bytes, off: bigint): Promise<[number, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0, ErrInvalid]
		}
		if (this.closed) {
			return [0, this.wrapErr("read", ErrClosed)]
		}
		if (off < 0n) {
			return [0, this.wrapErr("readat", errNegativeOffset)]
		}
		if (b === null) {
			return [0, null]
		}
		const buf = $.bytesToUint8Array(b)
		const position = Number(off)
		if (this.callback !== null) {
			// ReadAt fills b unless an error occurs, so short reads repeat.
			let n = 0
			let err: $.GoError = null
			while (n < buf.length && err === null) {
				let nr: number
				;[nr, err] = await this.callbackRead(buf.subarray(n), position + n)
				n += nr
			}
			if (!(b instanceof Uint8Array) && n > 0) {
				$.copy(b, buf.subarray(0, n))
			}
			return [n, err]
		}
		const handle = this.file?.handle
		if (handle && typeof handle.seekSync === "function") {
			try {
				handle.seekSync(position, io.SeekStart)
				return await this.Read(b)
			} catch (err) {
				return [0, newHostError(err, "read", this.name)]
			}
		}
		if (this.fd < 0) {
			return [0, ErrInvalid]
		}

		// ReadAt fills b unless an error occurs, so short reads repeat.
		let n = 0
		let err: $.GoError = null
		while (n < buf.length && err === null) {
			let nr: number
			;[nr, err] = this.nodeReadAt(buf.subarray(n), position + n)
			n += nr
		}
		if (!(b instanceof Uint8Array) && n > 0) {
			$.copy(b, buf.subarray(0, n))
		}
		return [n, err]
	}

	public async ReadFrom(r: io.Reader | null): Promise<[bigint, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0n, ErrInvalid]
		}
		if (this.closed) {
			return [0n, this.wrapErr("write", ErrClosed)]
		}
		const buf = $.makeSlice<number>(32 * 1024, undefined, "byte")
		let written = 0
		while (true) {
			const [nr, er] = await (r!.Read(buf) as Promise<[number, $.GoError]> | [number, $.GoError])
			if (nr > 0) {
				const [nw, ew] = await this.Write($.goSlice(buf, 0, nr))
				if (nw < 0 || nr < nw) {
					return [BigInt(written), ew ?? io.ErrShortWrite]
				}
				written += nw
				if (ew !== null) {
					return [BigInt(written), ew]
				}
				if (nr !== nw) {
					return [BigInt(written), io.ErrShortWrite]
				}
			}
			if (er !== null) {
				if (er === io.EOF) {
					return [BigInt(written), null]
				}
				return [BigInt(written), er]
			}
		}
	}

	public async Write(b: $.Bytes): Promise<[number, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0, ErrInvalid]
		}
		if (this.closed) {
			return [0, this.wrapErr("write", ErrClosed)]
		}
		if (this.fd < 0) {
			return [0, ErrInvalid]
		}
		if (b === null) {
			return [0, null]
		}
		const buf = $.bytesToUint8Array(b)
		if (this.callback !== null) {
			const state = this.callback
			const [n, err] = await this.callbackWrite(buf, state.append ? null : state.pos)
			state.pos += n
			return [n, err]
		}
		const handle = this.file?.handle
		if (handle && typeof handle.writeSync === "function") {
			const [n, err] = writeHandle(handle, buf)
			return [n, this.wrapErr("write", err)]
		}
		const [n, err] = this.sought && !this.append ? this.nodeWriteAt(buf, this.pos) : writeFD(this.fd, buf)
		this.pos += n
		return [n, this.wrapErr("write", err)]
	}

	public async WriteAt(b: $.Bytes, off: bigint): Promise<[number, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0, ErrInvalid]
		}
		if (this.closed) {
			return [0, this.wrapErr("write", ErrClosed)]
		}
		if (off < 0n) {
			return [0, this.wrapErr("writeat", errNegativeOffset)]
		}
		if (b === null) {
			return [0, null]
		}
		const buf = $.bytesToUint8Array(b)
		const position = Number(off)
		if (this.callback !== null) {
			return this.callbackWrite(buf, position)
		}
		const handle = this.file?.handle
		if (handle && typeof handle.seekSync === "function") {
			try {
				handle.seekSync(position, io.SeekStart)
				return await this.Write(b)
			} catch (err) {
				return [0, newHostError(err, "write", this.name)]
			}
		}
		if (this.fd < 0) {
			return [0, ErrInvalid]
		}
		return this.nodeWriteAt(buf, position)
	}

	public async WriteTo(w: io.Writer | null): Promise<[bigint, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0n, ErrInvalid]
		}
		if (this.closed) {
			return [0n, this.wrapErr("read", ErrClosed)]
		}
		const buf = $.makeSlice<number>(32 * 1024, undefined, "byte")
		let written = 0
		while (true) {
			const [nr, er] = await this.Read(buf)
			if (nr > 0) {
				const [nw, ew] = await (w!.Write($.goSlice(buf, 0, nr)) as Promise<[number, $.GoError]> | [number, $.GoError])
				if (nw < 0 || nr < nw) {
					return [BigInt(written), ew ?? io.ErrShortWrite]
				}
				written += nw
				if (ew !== null) {
					return [BigInt(written), ew]
				}
				if (nr !== nw) {
					return [BigInt(written), io.ErrShortWrite]
				}
			}
			if (er !== null) {
				if (er === io.EOF) {
					return [BigInt(written), null]
				}
				return [BigInt(written), er]
			}
		}
	}

	public async Seek(offset: bigint, whence: number): Promise<[bigint, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [0n, ErrInvalid]
		}
		if (this.closed) {
			return [0n, this.wrapErr("seek", ErrClosed)]
		}
		if (this.callback !== null) {
			return this.seekTo(this.callback, Number(offset), whence)
		}
		const handle = this.file?.handle
		if (!handle && this.fd > 2 && getNodeFS()?.readSync) {
			// Node has no seek, so later reads and writes give their position.
			const result = await this.seekTo(this, Number(offset), whence)
			this.sought = this.sought || result[1] === null
			return result
		}
		if (!handle || typeof handle.seekSync !== "function") {
			return [0n, ErrUnimplemented]
		}
		try {
			return [BigInt(handle.seekSync(Number(offset), whence)), null]
		} catch (err) {
			return [0n, newHostError(err, "seek", this.name)]
		}
	}

	// seekTo sets the position in state for the next read or write of a file
	// on a host that has no seek of its own.
	private async seekTo(state: { pos: number }, offset: number, whence: number): Promise<[bigint, $.GoError]> {
		let base = 0
		switch (whence) {
		case io.SeekStart:
			break
		case io.SeekCurrent:
			base = state.pos
			break
		case io.SeekEnd: {
			const [info, err] = await this.Stat()
			if (err !== null) {
				return [0n, err]
			}
			base = Number(info!.Size())
			break
		}
		default:
			return [0n, this.wrapErr("seek", syscall.errnoError(syscall.EINVAL))]
		}
		if (base + offset < 0) {
			return [0n, this.wrapErr("seek", syscall.errnoError(syscall.EINVAL))]
		}
		state.pos = base + offset
		return [BigInt(state.pos), null]
	}

	public WriteString(s: string): Promise<[number, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return Promise.resolve([0, ErrInvalid])
		}
		return this.Write($.stringToBytes(s))
	}

	public async Chmod(mode: number): Promise<$.GoError> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("chmod", ErrClosed)
		}
		if (this.callback !== null) {
			const [, err] = await this.callbackCall("fchmod", mode)
			return err
		}
		if (this.name === "") {
			return ErrUnimplemented
		}
		const denoObj = getDeno()
		if (denoObj?.chmodSync) {
			try {
				denoObj.chmodSync(this.name, mode)
				return null
			} catch (err) {
				return newHostError(err, "chmod", this.name)
			}
		}
		const nodeFS = getNodeFS()
		if (nodeFS?.chmodSync) {
			try {
				nodeFS.chmodSync(this.name, mode)
				return null
			} catch (err) {
				return newHostError(err, "chmod", this.name)
			}
		}
		return ErrUnimplemented
	}

	public SetDeadline(t: time.Time): $.GoError {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		return ErrUnimplemented
	}

	public SetReadDeadline(t: time.Time): $.GoError {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		return ErrUnimplemented
	}

	public SetWriteDeadline(t: time.Time): $.GoError {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		return ErrUnimplemented
	}

	public SyscallConn(): [any, $.GoError] {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [null, ErrInvalid]
		}
		if (this.closed) {
			return [null, this.wrapErr("SyscallConn", ErrClosed)]
		}
		if (this.fd < 0) {
			return [null, ErrInvalid]
		}
		return [newRawConn(this), null]
	}

	public async Close(): Promise<$.GoError> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("close", ErrClosed)
		}
		const handle = this.file?.handle
		if (this.callback !== null) {
			const [, err] = await this.callbackCall("close")
			if (err !== null) {
				return err
			}
		} else if (handle && typeof handle.close === "function") {
			try {
				handle.close()
			} catch (err) {
				return newHostError(err, "close", this.name)
			}
		} else if (this.fd > 2) {
			const nodeFS = getNodeFS()
			if (nodeFS?.closeSync) {
				try {
					nodeFS.closeSync(this.fd)
				} catch (err) {
					return newHostError(err, "close", this.name)
				}
			}
		}
		this.closed = true
		return null
	}

	public async Chown(uid: number, gid: number): Promise<$.GoError> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("chown", ErrClosed)
		}
		if (this.callback !== null) {
			const [, err] = await this.callbackCall("fchown", uid, gid)
			return err
		}
		if (this.name === "") {
			return ErrUnimplemented
		}
		const denoObj = getDeno()
		if (denoObj?.chownSync) {
			try {
				denoObj.chownSync(this.name, uid, gid)
				return null
			} catch (err) {
				return newHostError(err, "chown", this.name)
			}
		}
		const nodeFS = getNodeFS()
		if (nodeFS?.chownSync) {
			try {
				nodeFS.chownSync(this.name, uid, gid)
				return null
			} catch (err) {
				return newHostError(err, "chown", this.name)
			}
		}
		return ErrUnimplemented
	}

	public async Truncate(size: bigint): Promise<$.GoError> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("truncate", ErrClosed)
		}
		if (this.callback !== null) {
			const [, err] = await this.callbackCall("ftruncate", Number(size))
			return err
		}
		const handle = this.file?.handle
		if (handle && typeof handle.truncateSync === "function") {
			try {
				handle.truncateSync(Number(size))
				return null
			} catch (err) {
				return newHostError(err, "truncate", this.name)
			}
		}
		const nodeFS = getNodeFS()
		if (nodeFS?.ftruncateSync && this.fd >= 0) {
			try {
				nodeFS.ftruncateSync(this.fd, Number(size))
				return null
			} catch (err) {
				return newHostError(err, "truncate", this.name)
			}
		}
		return ErrUnimplemented
	}

	public async Sync(): Promise<$.GoError> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("sync", ErrClosed)
		}
		if (this.callback !== null) {
			const [, err] = await this.callbackCall("fsync")
			return err
		}
		const handle = this.file?.handle
		if (handle && typeof handle.syncSync === "function") {
			try {
				handle.syncSync()
				return null
			} catch (err) {
				return newHostError(err, "sync", this.name)
			}
		}
		const nodeFS = getNodeFS()
		if (nodeFS?.fsyncSync && this.fd >= 0) {
			try {
				nodeFS.fsyncSync(this.fd)
				return null
			} catch (err) {
				return newHostError(err, "sync", this.name)
			}
		}
		return ErrUnimplemented
	}

	public Chdir(): $.GoError {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return ErrInvalid
		}
		if (this.closed) {
			return this.wrapErr("chdir", ErrClosed)
		}
		if (this.callback !== null) {
			callbackFSSetwd(this.name)
			return null
		}
		const processObj = (globalThis as any).process
		if (processObj?.chdir && this.name !== "") {
			try {
				processObj.chdir(this.name)
				return null
			} catch (err) {
				return newHostError(err, "chdir", this.name)
			}
		}
		const denoObj = getDeno()
		if (denoObj?.chdir && this.name !== "") {
			try {
				denoObj.chdir(this.name)
				return null
			} catch (err) {
				return newHostError(err, "chdir", this.name)
			}
		}
		return ErrUnimplemented
	}

	public Fd(): syscall.uintptr {
		// The descriptor of a nil *File is ^uintptr(0), as in Go.
		if (this == null) {
			return $.uint("18446744073709551615", 64)
		}
		return this.fd
	}

	public async Stat(): Promise<[fs.FileInfo, $.GoError]> {
		// A nil *File is invalid, as Go's checkValid reports.
		if (this == null) {
			return [null, ErrInvalid]
		}
		if (this.closed) {
			return [null, this.wrapErr("stat", ErrClosed)]
		}
		if (this.callback !== null) {
			const [stat, err] = await this.callbackCall("fstat")
			return err !== null ? [null, err] : [createFileInfo(this.name, stat as HostStatLike), null]
		}
		const handle = this.file?.handle
		if (handle && typeof handle.statSync === "function") {
			try {
				return [createFileInfo(this.name, handle.statSync()), null]
			} catch (err) {
				return [null, newHostError(err, "stat", this.name)]
			}
		}
		const nodeFS = getNodeFS()
		if (nodeFS?.fstatSync && this.fd >= 0) {
			try {
				return [createFileInfo(this.name, nodeFS.fstatSync(this.fd)), null]
			} catch (err) {
				return [null, newHostError(err, "stat", this.name)]
			}
		}
		return [null, ErrUnimplemented]
	}

	// Internal methods
	public checkValid(op: string): $.GoError {
		if (this.closed) {
			return this.wrapErr(op, ErrClosed)
		}
		if (this.fd < 0) {
			return ErrInvalid
		}
		return null
	}

	// wrapErr returns err as the error of an operation on the file. A nil
	// error, io.EOF, ErrUnimplemented and an error that already names the
	// file are returned as they are.
	public wrapErr(op: string, err: $.GoError): $.GoError {
		if (err === null || err === io.EOF || err === ErrUnimplemented || err instanceof fs.PathError) {
			return err
		}
		return new fs.PathError({ Op: op, Path: this.name, Err: err })
	}

	// Register this type with the runtime type system
	static __typeInfo = $.registerStructType(
		'os.File',
		new File(),
		[
			{ name: "Readdir", args: [{ name: "n", type: { kind: $.TypeKind.Basic, name: "number" } }], returns: [{ type: { kind: $.TypeKind.Slice, elemType: "fs.FileInfo" } }, { type: $.errorInterfaceType }] },
			{ name: "Read", args: [{ name: "b", type: { kind: $.TypeKind.Slice, elemType: { kind: $.TypeKind.Basic, name: "number" } } }], returns: [{ type: { kind: $.TypeKind.Basic, name: "number" } }, { type: $.errorInterfaceType }] },
			{ name: "Close", args: [], returns: [{ type: $.errorInterfaceType }] }
		],
		File,
		[{ name: "file", key: "file", type: { kind: $.TypeKind.Pointer, elemType: "file" } }, { name: "name", key: "name", type: { kind: $.TypeKind.Basic, name: "string" } }, { name: "closed", key: "closed", type: { kind: $.TypeKind.Basic, name: "boolean" } }, { name: "fd", key: "fd", type: { kind: $.TypeKind.Basic, name: "number" } }]
	);
}

// callbackFileState is the state of a File on the callback filesystem.
type callbackFileState = {
	// append is whether the file was opened with O_APPEND, so that writes
	// go to its end.
	append: boolean
	// pos is the position of the next read or write.
	pos: number
}

class file {
	public handle: DenoFileLike | null
	public path: string

	constructor(init?: Partial<{handle?: DenoFileLike | null, path?: string}>) {
		this.handle = init?.handle ?? null
		this.path = init?.path ?? ""
	}
}

// readdirMode mirrors the Go runtime helper enum.
type readdirMode = number
const readdirName: readdirMode = 0
const readdirDirEntry: readdirMode = 1
const readdirFileInfo: readdirMode = 2

// ModeDir File mode constants.
export let ModeDir: fs.FileMode = fs.ModeDir
export let ModeAppend: fs.FileMode = fs.ModeAppend
export let ModeExclusive: fs.FileMode = fs.ModeExclusive
export let ModeTemporary: fs.FileMode = fs.ModeTemporary
export let ModeSymlink: fs.FileMode = fs.ModeSymlink
export let ModeDevice: fs.FileMode = fs.ModeDevice
export let ModeNamedPipe: fs.FileMode = fs.ModeNamedPipe
export let ModeSocket: fs.FileMode = fs.ModeSocket
export let ModeSetuid: fs.FileMode = fs.ModeSetuid
export let ModeSetgid: fs.FileMode = fs.ModeSetgid
export let ModeCharDevice: fs.FileMode = fs.ModeCharDevice
export let ModeSticky: fs.FileMode = fs.ModeSticky
export let ModeIrregular: fs.FileMode = fs.ModeIrregular

export let ModeType: fs.FileMode = fs.ModeType
export let ModePerm: fs.FileMode = fs.ModePerm

// SameFile reports whether fi1 and fi2 describe the same file, which have the
// same device and number. It only knows the results of the functions here.
export function SameFile(fi1: fs.FileInfo, fi2: fs.FileInfo): boolean {
	const a = fi1 instanceof hostFileInfo ? fi1.sys : null
	const b = fi2 instanceof hostFileInfo ? fi2.sys : null
	if (a === null || b === null || a.ino === undefined) {
		return false
	}
	return a.ino === b.ino && a.dev === b.dev
}

// FileMode_IsDir FileMode wrapper functions - re-export from fs module.
export function FileMode_IsDir(receiver: fs.FileMode): boolean {
	return fs.FileMode_IsDir(receiver)
}

export function FileMode_IsRegular(receiver: fs.FileMode): boolean {
	return fs.FileMode_IsRegular(receiver)
}

export function FileMode_Perm(receiver: fs.FileMode): fs.FileMode {
	return fs.FileMode_Perm(receiver)
}

export function FileMode_String(receiver: fs.FileMode): string {
	return fs.FileMode_String(receiver)
}

export function FileMode_Type(receiver: fs.FileMode): fs.FileMode {
	return fs.FileMode_Type(receiver)
} 

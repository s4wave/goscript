import * as $ from "@goscript/builtin/index.js";
import * as time from "@goscript/time/index.js"
import { ErrUnimplemented } from "./error.gs.js";
import { callbackFSErr, getDeno, getNodeFS, newHostError } from "./types_js.gs.js";
import { getCallbackFS } from "./callbackfs.js";
import { Stat as statPath } from "./stat_js.gs.js";

export function syscallMode(i: number): number {
	return 0
}

export function ignoringEINTR(fn: () => $.GoError): $.GoError {
	return fn()
}

export function ignoringEINTR2(fn: () => [string, $.GoError]): [string, $.GoError] {
	return fn()
}

function runSyncOrHostError(op: string, name: string, fn: () => void): $.GoError {
	try {
		fn()
		return null
	} catch (err) {
		return newHostError(err, op, name)
	}
}

export async function Chmod(name: string, mode: number): Promise<$.GoError> {
	const denoObj = getDeno()
	const denoChmod = denoObj?.chmodSync
	if (denoChmod) {
		return runSyncOrHostError("chmod", name, () => denoChmod.call(denoObj, name, mode))
	}
	const nodeFS = getNodeFS()
	const nodeChmod = nodeFS?.chmodSync
	if (nodeChmod) {
		return runSyncOrHostError("chmod", name, () => nodeChmod.call(nodeFS, name, mode))
	}
	return callbackFSErr("chmod", name, mode)
}

export async function Chown(name: string, uid: number, gid: number): Promise<$.GoError> {
	const denoObj = getDeno()
	const denoChown = denoObj?.chownSync
	if (denoChown) {
		return runSyncOrHostError("chown", name, () => denoChown.call(denoObj, name, uid, gid))
	}
	const nodeFS = getNodeFS()
	const nodeChown = nodeFS?.chownSync
	if (nodeChown) {
		return runSyncOrHostError("chown", name, () => nodeChown.call(nodeFS, name, uid, gid))
	}
	return callbackFSErr("chown", name, uid, gid)
}

export async function Lchown(name: string, uid: number, gid: number): Promise<$.GoError> {
	const nodeFS = getNodeFS()
	const nodeLchown = nodeFS?.lchownSync
	if (nodeLchown) {
		return runSyncOrHostError("lchown", name, () => nodeLchown.call(nodeFS, name, uid, gid))
	}
	return callbackFSErr("lchown", name, uid, gid)
}

// Chtimes changes the access and modification times of the named file.
// A zero time.Time leaves that file time unchanged, so the host's current
// time is read back and passed through.
export async function Chtimes(name: string, atime: time.Time, mtime: time.Time): Promise<$.GoError> {
	const denoObj = getDeno()
	if (denoObj?.utimeSync) {
		try {
			const current = atime.IsZero() || mtime.IsZero() ? denoObj.statSync(name) : null
			denoObj.utimeSync(name, fileTime(atime, current?.atime), fileTime(mtime, current?.mtime))
			return null
		} catch (err) {
			return newHostError(err, "chtimes", name)
		}
	}
	const nodeFS = getNodeFS()
	if (nodeFS?.utimesSync && nodeFS.statSync) {
		try {
			const current = atime.IsZero() || mtime.IsZero() ? nodeFS.statSync(name) : null
			nodeFS.utimesSync(name, fileTime(atime, current?.atime), fileTime(mtime, current?.mtime))
			return null
		} catch (err) {
			return newHostError(err, "chtimes", name)
		}
	}
	if (getCallbackFS() !== null) {
		return chtimesCallback(name, atime, mtime)
	}
	return ErrUnimplemented
}

// fileTime converts t to a host Date, keeping current when t is zero.
function fileTime(t: time.Time, current: Date | null | undefined): Date {
	return t.IsZero() && current ? current : new Date(Number(t.UnixMilli()))
}

// chtimesCallback changes the file times on the callback filesystem, which
// takes them in seconds, as Go's js/wasm port passes them.
async function chtimesCallback(name: string, atime: time.Time, mtime: time.Time): Promise<$.GoError> {
	let current: time.Time | null = null
	if (atime.IsZero() || mtime.IsZero()) {
		const [info, err] = await statPath(name)
		if (err !== null) {
			return err
		}
		current = info!.ModTime()
	}
	const seconds = (t: time.Time) => Number((t.IsZero() && current !== null ? current : t).UnixMilli()) / 1000
	return callbackFSErr("utimes", name, seconds(atime), seconds(mtime))
}

import * as $ from "@goscript/builtin/index.js";
import { callbackFSResult, createFileInfo, getDeno, getNodeFS, newHostError } from "./types_js.gs.js";
import { getCallbackFS, type CallbackStat } from "./callbackfs.js";

import * as fs from "@goscript/io/fs/index.js"

async function statWithHost(op: "stat" | "lstat", name: string): Promise<[fs.FileInfo, $.GoError]> {
	const syncMethod = op === "stat" ? "statSync" : "lstatSync"
	const denoObj = getDeno()
	if (denoObj?.[syncMethod]) {
		try {
			return [createFileInfo(name, denoObj[syncMethod](name)), null]
		} catch (err) {
			return [null, newHostError(err, op, name)]
		}
	}
	const nodeFS = getNodeFS()
	if (nodeFS?.[syncMethod]) {
		try {
			return [createFileInfo(name, nodeFS[syncMethod](name)), null]
		} catch (err) {
			return [null, newHostError(err, op, name)]
		}
	}
	if (op === "stat" || getCallbackFS() !== null) {
		const [stat, err] = await callbackFSResult(op, name)
		return err !== null ? [null, err] : [createFileInfo(name, stat as CallbackStat), null]
	}
	return Stat(name)
}

// Stat returns a [FileInfo] describing the named file.
// If there is an error, it will be of type [*PathError].
export function Stat(name: string): Promise<[fs.FileInfo, $.GoError]> {
	return statWithHost("stat", name)
}

// Lstat returns a [FileInfo] describing the named file.
// If the file is a symbolic link, the returned FileInfo
// describes the symbolic link. Lstat makes no attempt to follow the link.
// If there is an error, it will be of type [*PathError].
export function Lstat(name: string): Promise<[fs.FileInfo, $.GoError]> {
	return statWithHost("lstat", name)
}

// statNolog is the same as Stat, for use in DirFS.
export function statNolog(name: string): Promise<[fs.FileInfo, $.GoError]> {
	return Stat(name)
}

// lstatNolog is the same as Lstat, for use in DirFS.
export function lstatNolog(name: string): Promise<[fs.FileInfo, $.GoError]> {
	return Lstat(name)
}

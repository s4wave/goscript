import * as $ from "@goscript/builtin/index.js";
import { ErrUnimplemented } from "./error.gs.js";
import { readDirectoryInfos } from "./types_js.gs.js";
import { FileInfoToDirEntry } from "@goscript/io/fs/readdir.js";

import * as fs from "@goscript/io/fs/index.js"

type DirEntry = fs.DirEntry;

// ReadDir reads the directory name and returns its entries sorted by name.
// Each entry's Info carries the lstat mode, as Go's ReadDir does.
export async function ReadDir(name: string): Promise<[$.Slice<DirEntry>, $.GoError]> {
	const [infos, err] = await readDirectoryInfos(name)
	if (err !== null) {
		return [null, err]
	}
	const list = infos!
	const entries: DirEntry[] = []
	for (let i = 0; i < list.length; i++) {
		const entry = FileInfoToDirEntry(list[i])
		if (entry !== null) {
			entries.push(entry)
		}
	}
	entries.sort((a, b) => $.stringCompare(a?.Name() ?? "", b?.Name() ?? ""))
	return [$.arrayToSlice(entries), null]
}

export async function CopyFS(dir: string, fsys: fs.FS): Promise<$.GoError> {
	return ErrUnimplemented
}

// Generated file based on package_import_path_filepath.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as filepath from "@goscript/path/filepath/index.js"

export async function main(): globalThis.Promise<void> {
	// Test Basic path operations
	let path = "dir/subdir/file.txt"

	// Test Base
	let base = filepath.Base(path)
	await $.println("Base:", base)

	// Test Dir
	let dir = filepath.Dir(path)
	await $.println("Dir:", dir)

	// Test Ext
	let ext = filepath.Ext(path)
	await $.println("Ext:", ext)

	// Test Clean
	let dirty = "dir//subdir/../subdir/./file.txt"
	let clean = filepath.Clean(dirty)
	await $.println("Clean:", clean)

	// Test Join
	let joined = filepath.Join("dir", "subdir", "file.txt")
	await $.println("Join:", joined)
	let joinedSpread = filepath.Join(...($.arrayToSlice<string>(["dir", "spread.txt"]) ?? []))
	await $.println("Join spread:", joinedSpread)

	// Test Split
	let [dir2, file] = filepath.Split(path)
	await $.println("Split dir:", dir2)
	await $.println("Split file:", file)

	// Test IsAbs
	let abs = filepath.IsAbs("/absolute/path")
	await $.println("IsAbs /absolute/path:", abs)
	let rel = filepath.IsAbs("relative/path")
	await $.println("IsAbs relative/path:", rel)

	// Test ToSlash and FromSlash
	let windowsPath = "dir\\subdir\\file.txt"
	let slashed = filepath.ToSlash(windowsPath)
	await $.println("ToSlash:", slashed)
	let backslashed = filepath.FromSlash("dir/subdir/file.txt")
	await $.println("FromSlash:", backslashed)

	// Test VolumeName
	let vol = filepath.VolumeName("C:\\Windows\\System32")
	await $.println("VolumeName:", vol)

	// Test Match
	let [matched, err] = filepath.Match("*.txt", "file.txt")
	if (err == null) {
		await $.println("Match *.txt file.txt:", matched)
	}

	let [matched2, err2] = filepath.Match("dir/*", "dir/file.txt")
	if (err2 == null) {
		await $.println("Match dir/* dir/file.txt:", matched2)
	}

	// Test HasPrefix
	let hasPrefix = filepath.HasPrefix("/usr/local/bin", "/usr/local")
	await $.println("HasPrefix /usr/local/bin /usr/local:", hasPrefix)

	// Test IsLocal
	let local = filepath.IsLocal("file.txt")
	await $.println("IsLocal file.txt:", local)
	let nonLocal = filepath.IsLocal("../file.txt")
	await $.println("IsLocal ../file.txt:", nonLocal)

	// Test SplitList
	let pathList = "/usr/bin:/usr/local/bin:/bin"
	let split = filepath.SplitList(pathList)
	await $.println("SplitList length:", $.sliceLen(split))
	for (let __goscriptRangeTarget0 = split, __goscriptRangeWindow0 = $.sliceRange(__goscriptRangeTarget0), i = 0; i < __goscriptRangeWindow0.length; i++) {
		let p = (__goscriptRangeWindow0.backing[__goscriptRangeWindow0.offset + i] as string)
		await $.println("SplitList", i, ":", p)
	}

	await $.println("test finished")
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

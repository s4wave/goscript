import * as $ from "@goscript/builtin/index.js";
import { getDeno } from "./types_js.gs.js";

// runtime_args returns the program arguments as Go reports them: the program
// name first, then the arguments it was started with. Convert host text
// to Go's UTF-8 byte strings at the boundary, including the program name.
export function runtime_args(): $.Slice<string> {
	const denoObj = getDeno()
	if ($.isArrayOrGoSlice(denoObj?.args)) {
		return $.arrayToSlice([denoObj.mainModule ?? "deno", ...denoObj.args].map($.goString))
	}
	// argv holds the interpreter path, then the script path and its arguments.
	const processObj = (globalThis as any).process
	if ($.isArrayOrGoSlice(processObj?.argv)) {
		return $.arrayToSlice(processObj.argv.slice(1).map($.goString))
	}
	// A browser has no command line: Go's js/wasm runtime names the program
	// "js" there, and programs index os.Args[0] and slice os.Args[1:].
	return $.arrayToSlice<string>(["js"])
}

export function runtime_beforeExit(exitCode: number): void {
	// No-op in JavaScript.
}

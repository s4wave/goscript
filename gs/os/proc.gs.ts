import * as $ from "@goscript/builtin/index.js";
import { NewSyscallError, ErrUnimplemented } from "./error.gs.js";
import { runtime_args as hostRuntimeArgs, runtime_beforeExit as hostRuntimeBeforeExit } from "./proc_js.gs.js";

import * as runtime from "@goscript/runtime/index.js"

import * as syscall from "@goscript/syscall/index.js"

export class ProcessExitError extends Error {
	public readonly __goscriptExitCode: number

	constructor(code: number) {
		super("process exited with status " + String(code))
		this.name = "ProcessExitError"
		this.__goscriptExitCode = code
	}
}

// Args hold the command-line arguments, starting with the program name.
export let Args: $.Slice<string> = runtime_args()

export function __goscript_set_Args(value: $.Slice<string>): void {
	Args = value
}

export function runtime_args(): $.Slice<string> {
	return hostRuntimeArgs()
}

// hostId returns the id that a method of the host's process gives, or -1 where
// it has none, as in a browser.
function hostId(method: string): number {
	const process: unknown = Reflect.get(globalThis, 'process')
	const get: unknown = typeof process === 'object' && process !== null ? Reflect.get(process, method) : undefined
	return typeof get === 'function' ? (get.call(process) as number) : -1
}

// Getuid returns the numeric user id of the caller.
//
// On Windows, it returns -1.
export function Getuid(): number {
	return hostId('getuid')
}

// Geteuid returns the numeric effective user id of the caller.
//
// On Windows, it returns -1.
export function Geteuid(): number {
	return hostId('geteuid')
}

// Getgid returns the numeric group id of the caller.
//
// On Windows, it returns -1.
export function Getgid(): number {
	return hostId('getgid')
}

// Getegid returns the numeric effective group id of the caller.
//
// On Windows, it returns -1.
export function Getegid(): number {
	return hostId('getegid')
}

// Getgroups returns a list of the numeric ids of groups that the caller belongs to.
//
// On Windows, it returns [syscall.EWINDOWS]. See the [os/user] package
// for a possible alternative.
export function Getgroups(): [$.Slice<number>, $.GoError] {
	return [$.arrayToSlice<number>([]), ErrUnimplemented]
}

// Exit causes the current program to exit with the given status code.
// Conventionally, code zero indicates success, non-zero an error.
// The program terminates immediately; deferred functions are not run.
//
// For portability, the status code should be in the range [0, 125].
export function Exit(code: number): void {

	// Testlog functionality is not available in JavaScript.
	// if (code == 0 && testlog.PanicOnExit0()) {
	//	$.panic("unexpected call to os.Exit(0) during test")
	// }

	// Inform the runtime that os.Exit is being called. If -race is
	// enabled, this will give race detector a chance to fail the
	// program (racy programs do not have the right to finish
	// successfully). If coverage is enabled, then this call will
	// enable us to write out a coverage data file.
	runtime_beforeExit(code)

	// Exit the process of Node, Bun or Deno. Elsewhere, unwind the goroutine,
	// which ends the program.
	if ($.exitHostProcess(code)) {
		return
	}
	throw new ProcessExitError(code)
}

export function runtime_beforeExit(exitCode: number): void {
	hostRuntimeBeforeExit(exitCode)
}

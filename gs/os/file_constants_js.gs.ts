import * as $ from "@goscript/builtin/index.js";
import { ErrUnimplemented } from "./error.gs.js";
import { getEnv, getPlatform } from "./types_js.gs.js";

const tempDirEnvKeys = ["TMPDIR", "TEMP", "TMP"]
const winCacheDirEnvKeys = ["LOCALAPPDATA", "APPDATA", "USERPROFILE"]
const winConfigDirEnvKeys = ["APPDATA", "USERPROFILE"]
const winHomeDirEnvKeys = ["USERPROFILE", "HOMEDRIVE", "HOME"]

function pickFirstEnv(keys: readonly string[]): string {
	for (let i = 0; i < keys.length; i++) {
		const value = getEnv(keys[i])
		if (value !== "") {
			return value
		}
	}
	return ""
}

function trimTrailingSlashes(path: string): string {
	let end = path.length
	while (end > 0 && path.charCodeAt(end - 1) === 47) {
		end--
	}
	return end === path.length ? path : path.slice(0, end)
}

// O_RDONLY File open flags - using values compatible with typical Unix systems.
export const O_RDONLY = 0
export const O_WRONLY = 1
export const O_RDWR = 2
export const O_APPEND = 1024
export const O_CREATE = 64
export const O_EXCL = 128
export const O_SYNC = 1052672
export const O_TRUNC = 512

// SEEK_SET Seek constants.
export const SEEK_SET = 0
export const SEEK_CUR = 1
export const SEEK_END = 2

// LinkError carries details for link-related path errors.
export class LinkError {
	public declare Op: string

	public declare Old: string

	public declare New: string

	public declare Err: $.GoError

	constructor(init?: Partial<{Op?: string, Old?: string, New?: string, Err?: $.GoError}>) {
		this.Op = init?.Op ?? ""
		this.Old = init?.Old ?? ""
		this.New = init?.New ?? ""
		this.Err = init?.Err ?? null
	}

	public Error(): string | PromiseLike<string> {
		const e = this;
		// Err.Error() may be async, so resolve it lazily instead of
		// interpolating a possible Promise into the text.
		const inner = e.Err?.Error();
		if (inner == null || typeof inner === "string") {
			return e.Op + " " + e.Old + " " + e.New + ": " + (inner ?? "");
		}
		return Promise.resolve(inner).then((text) => e.Op + " " + e.Old + " " + e.New + ": " + text);
	}

	public Unwrap(): $.GoError {
		const e = this
		return e.Err
	}
}

$.registerErrorType(
	"os.LinkError",
	LinkError,
	[
		$.structField("Op", $.basicType("string"), [0], 0, true),
		$.structField("Old", $.basicType("string"), [1], 16, true),
		$.structField("New", $.basicType("string"), [2], 32, true),
		$.structField("Err", "error", [3], 48, true),
	],
	[$.methodSignature("Unwrap", [], ["error"], true)],
)

export function TempDir(): string {
	const value = pickFirstEnv(tempDirEnvKeys)
	if (value !== "") {
		return value
	}
	return getPlatform() === "win32" ? "." : "/tmp"
}

export function UserCacheDir(): [string, $.GoError] {
	if (getPlatform() === "win32") {
		const value = pickFirstEnv(winCacheDirEnvKeys)
		if (value !== "") {
			return [value, null]
		}
		return ["", ErrUnimplemented]
	}
	const value = getEnv("XDG_CACHE_HOME")
	if (value !== "") {
		return [value, null]
	}
	const [home, err] = UserHomeDir()
	if (err !== null || home === "") {
		return ["", err ?? ErrUnimplemented]
	}
	return [trimTrailingSlashes(home) + "/.cache", null]
}

export function UserConfigDir(): [string, $.GoError] {
	if (getPlatform() === "win32") {
		const value = pickFirstEnv(winConfigDirEnvKeys)
		if (value !== "") {
			return [value, null]
		}
		return ["", ErrUnimplemented]
	}
	const value = getEnv("XDG_CONFIG_HOME")
	if (value !== "") {
		return [value, null]
	}
	const [home, err] = UserHomeDir()
	if (err !== null || home === "") {
		return ["", err ?? ErrUnimplemented]
	}
	return [trimTrailingSlashes(home) + "/.config", null]
}

export function UserHomeDir(): [string, $.GoError] {
	const value = getPlatform() === "win32" ? pickFirstEnv(winHomeDirEnvKeys) : getEnv("HOME")
	if (value !== "") {
		return [value, null]
	}
	return ["", ErrUnimplemented]
}

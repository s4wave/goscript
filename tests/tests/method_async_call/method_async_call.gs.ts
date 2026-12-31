// Generated file based on method_async_call.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as sync from "@goscript/sync/index.js"

export class FileTracker {
	public declare mutex: sync.Mutex

	public declare lines: $.Slice<number>

	constructor(__goscriptValue?: boolean, mutex$?: sync.Mutex, lines$?: $.Slice<number>) {
		this.mutex = mutex$ ?? $.markAsStructValue(new sync.Mutex())
		this.lines = lines$ ?? (null! as $.Slice<number>)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): FileTracker {
		return new FileTracker(true, $.markAsStructValue($.cloneStructValue(this.mutex)), this.lines)
	}

	public __goscriptAssign(source: FileTracker): this {
		$.assignStruct(this.mutex, source.mutex)
		this.lines = source.lines
		return this
	}

	public AddLine(offset: number): void {
		const f: FileTracker | $.VarRef<FileTracker> | null = this;
		const f$: FileTracker = f == null ? $.pointerTarget<FileTracker>(f) : (f as any).__isVarRef === true ? (f as any).value : (f as any).__goValue === undefined ? (f as any) : $.pointerTarget<FileTracker>(f)
		void (f$ as FileTracker).mutex.Lock();
		;(f$ as FileTracker).lines = $.appendOne((f$ as FileTracker).lines, offset)
		void (f$ as FileTracker).mutex.Unlock()
	}

	static __typeInfo = $.registerStructType(
		"main.FileTracker",
		() => new FileTracker(),
		() => [{ name: "AddLine", args: [{ type: { kind: $.TypeKind.Basic, name: "unknown" } }], returns: [], pointerReceiver: true }],
		FileTracker,
		() => [{ name: "mutex", key: "mutex", type: __goscriptStatic0(), goSize: [8, 4] }, { name: "lines", key: "lines", type: /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("int")) }]
	)
}

export class Scanner {
	public declare file: FileTracker | $.VarRef<FileTracker> | null

	constructor(__goscriptValue?: boolean, file$?: FileTracker | $.VarRef<FileTracker> | null) {
		this.file = file$ ?? (null! as FileTracker | $.VarRef<FileTracker> | null)
		;(this as any).__goStructValue = __goscriptValue === true
	}

	public clone(): Scanner {
		return new Scanner(true, this.file)
	}

	public __goscriptAssign(source: Scanner): this {
		this.file = source.file
		return this
	}

	public next(): void {
		const s: Scanner | $.VarRef<Scanner> | null = this;
		FileTracker.prototype.AddLine.call($.pointerValue<Scanner>(s).file, 10)
	}

	static __typeInfo = $.registerStructType(
		"main.Scanner",
		() => new Scanner(),
		() => [{ name: "next", args: [], returns: [], pointerReceiver: true }],
		Scanner,
		() => [{ name: "file", key: "file", type: /* @__PURE__ */ $.pointerType("main.FileTracker") }]
	)
}

export async function main(): globalThis.Promise<void> {
	let tracker = new FileTracker(false, undefined, $.arrayToSlice<number>([]))
	let scanner = new Scanner(false, tracker)
	void (scanner !== null && (scanner as any).__isVarRef !== true && (scanner as any).__goValue === undefined ? ((scanner as any) as Scanner).next() : Scanner.prototype.next.call(scanner))
	await $.println($.sliceLen($.pointerValue<FileTracker>(tracker).lines))
}

var __goscriptStatic0$value: any
function __goscriptStatic0(): any {
	return __goscriptStatic0$value ??= ($.overrideTypeMethods("sync.Mutex", "sync.Mutex", () => [$.methodSignature("Lock", [], [], true), $.methodSignature("TryLock", [], [/* @__PURE__ */ $.basicType("bool")], true), $.methodSignature("Unlock", [], [], true)]))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

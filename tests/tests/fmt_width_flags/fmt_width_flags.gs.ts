// Generated file based on fmt_width_flags.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"
import * as math from "@goscript/math/index.js"

export async function main(): globalThis.Promise<void> {
	await $.println((fmt.Sprintf("[%08.3f]", $.basicInterfaceValue(3.14159, "float64")) as string))
	await $.println((fmt.Sprintf("[%08.3f]", $.basicInterfaceValue(-3.14159, "float64")) as string))
	await $.println((fmt.Sprintf("[%+08.2f]", $.basicInterfaceValue(2.5, "float64")) as string))
	await $.println((fmt.Sprintf("[%08.2e]", $.basicInterfaceValue(-1.5, "float64")) as string))
	await $.println((fmt.Sprintf("[%08f]", $.basicInterfaceValue(math.Inf(-1), "float64")) as string))
	await $.println((fmt.Sprintf("[%08.2f]", $.basicInterfaceValue(math.NaN(), "float64")) as string))
	await $.println((fmt.Sprintf("[%-08.3f]", $.basicInterfaceValue(3.14159, "float64")) as string))
	await $.println((fmt.Sprintf("[%08.3f]", $.basicInterfaceValue(12345678.9, "float64")) as string))
	await $.println((fmt.Sprintf("[%08d]", $.basicInterfaceValue(-42, "int")) as string))
	await $.println((fmt.Sprintf("[%+06d]", $.basicInterfaceValue(42, "int")) as string))
	await $.println((fmt.Sprintf("[% 06d]", $.basicInterfaceValue(42, "int")) as string))
	await $.println((fmt.Sprintf("[%#08x]", $.basicInterfaceValue(255, "int")) as string))
	await $.println((fmt.Sprintf("[%08x]", $.basicInterfaceValue(-255, "int")) as string))
	await $.println((fmt.Sprintf("[%06s]", "ab") as string))
	await $.println((fmt.Sprintf("[%8.3f]", $.basicInterfaceValue(-3.14159, "float64")) as string))
	await $.println((fmt.Sprintf("[%07.2f]", $.basicInterfaceValue(0.0, "float64")) as string))

	// Precision on string, quoted, hex-string, and integer verbs.
	await $.println((fmt.Sprintf("[%.2s]", "abc") as string))
	await $.println((fmt.Sprintf("[%5.1s]", "abc") as string))
	await $.println((fmt.Sprintf("[%-5.1s]", "abc") as string))
	await $.println((fmt.Sprintf("[%05.1s]", "abc") as string))
	await $.println((fmt.Sprintf("[%.0s]", "abc") as string))
	await $.println((fmt.Sprintf("[%.s]", "abc") as string))
	await $.println((fmt.Sprintf("[%.2s]", "\xe6\x97\xa5\xe6\x9c\xac\xe8\xaa\x9e") as string))
	await $.println((fmt.Sprintf("[%5.2s]", "\xe6\x97\xa5\xe6\x9c\xac\xe8\xaa\x9e") as string))
	await $.println((fmt.Sprintf("[%.2s]", $.interfaceValue(new Uint8Array([230, 151, 165, 230, 156, 172, 232, 170, 158]), "[]byte", /* @__PURE__ */ $.sliceType(/* @__PURE__ */ $.basicType("uint8")))) as string))
	await $.println((fmt.Sprintf("[%.2q]", "\xe6\x97\xa5\xe6\x9c\xac\xe8\xaa\x9e") as string))
	await $.println((fmt.Sprintf("[%8.2q]", "abc") as string))
	await $.println((fmt.Sprintf("[%.2x]", "abc") as string))
	await $.println((fmt.Sprintf("[%8.2x]", "abc") as string))
	await $.println((fmt.Sprintf("[%08.2x]", "abc") as string))
	await $.println((fmt.Sprintf("[%.0x]", "abc") as string))
	await $.println((fmt.Sprintf("[%8.3d]", $.basicInterfaceValue(7, "int")) as string))
	await $.println((fmt.Sprintf("[%08.3d]", $.basicInterfaceValue(7, "int")) as string))
	await $.println((fmt.Sprintf("[%08.3d]", $.basicInterfaceValue(-7, "int")) as string))
	await $.println((fmt.Sprintf("[%-8.3d]", $.basicInterfaceValue(7, "int")) as string))
	await $.println((fmt.Sprintf("[%+8.3d]", $.basicInterfaceValue(7, "int")) as string))
	await $.println((fmt.Sprintf("[%.0d]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%.d]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%5.0d]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%05.0d]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%+.0d]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%#.0x]", $.basicInterfaceValue(0, "int")) as string))
	await $.println((fmt.Sprintf("[%.0d]", $.basicInterfaceValue(5, "int")) as string))
	await $.println((fmt.Sprintf("[%#8.4x]", $.basicInterfaceValue(0x1a, "int")) as string))
	await $.println((fmt.Sprintf("[%#08.4x]", $.basicInterfaceValue(0x1a, "int")) as string))
	await $.println((fmt.Sprintf("[%#8.4X]", $.basicInterfaceValue(0x1a, "int")) as string))
	await $.println((fmt.Sprintf("[%#8.4o]", $.basicInterfaceValue(7, "int")) as string))
	await $.println((fmt.Sprintf("[%#8.4b]", $.basicInterfaceValue(5, "int")) as string))
	await $.println((fmt.Sprintf("[%08.4b]", $.basicInterfaceValue(5, "int")) as string))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

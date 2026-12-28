// Generated file based on number_literal_separators.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"

export const perm: number = 493

export async function main(): globalThis.Promise<void> {
	// Legacy octal literals, with and without separators.
	fmt.Println($.basicInterfaceValue(0o755, "int"), $.basicInterfaceValue(0o123, "int"), $.basicInterfaceValue(0o0, "int"), $.basicInterfaceValue(0o7, "int"), $.basicInterfaceValue(0o123, "int"), $.basicInterfaceValue(-493, "int"), $.basicInterfaceValue(493n, "int64"), $.basicInterfaceValue(18446744073709551615n, "uint64"))

	// A separator may follow the base prefix.
	fmt.Println($.basicInterfaceValue(0xff, "int"), $.basicInterfaceValue(0X1F_FF, "int"), $.basicInterfaceValue(0b1, "int"), $.basicInterfaceValue(0B1_0, "int"), $.basicInterfaceValue(0o17, "int"), $.basicInterfaceValue(0O1_7, "int"), $.basicInterfaceValue(-9223372036854775808n, "int64"), $.basicInterfaceValue(3n, "uint64"))

	// Floating-point and imaginary literals may start with 0 and a separator.
	fmt.Println($.basicInterfaceValue(1.5, "float64"), $.basicInterfaceValue(10.5, "float64"), $.basicInterfaceValue(90, "float64"), $.basicInterfaceValue(0.5, "float64"), $.basicInterfaceValue(0.5, "float64"), $.basicInterfaceValue(16, "float64"), $.basicInterfaceValue(3, "float64"), $.basicInterfaceValue(1_0.2_5, "float64"))
	fmt.Println($.basicInterfaceValue($.complex(0, 1), "complex128"), $.basicInterfaceValue($.complex(0, 15), "complex128"), $.basicInterfaceValue($.complex(0, 123), "complex128"), $.basicInterfaceValue($.complex(0, 7.5), "complex128"), $.basicInterfaceValue($.complex(0, 3), "complex128"))

	// Raw strings keep backslashes and what TypeScript would interpolate.
	fmt.Println("a${b}c", "\\n\\t\\\\", "$", "\\${y}", "\\", "$${z}", "${x}", "`${t}`")
	fmt.Println("multi\n${line}\n\\end")
	fmt.Printf("%q %d\n", "const ${a} \\n", $.basicInterfaceValue(7, "int"))
}

if ($.isMainScript(import.meta)) {
	await $.runMain(main)
}

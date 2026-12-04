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
}

if ($.isMainScript(import.meta)) {
	await main()
}

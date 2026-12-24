// Generated file based on subpkg.go
// Updated when compliance tests are re-run, DO NOT EDIT!

import * as $ from "@goscript/builtin/index.js"
import * as fmt from "@goscript/fmt/index.js"

export function Handle(): void {
	{
		let r = $.recover()
		if (r != null) {
			fmt.Println("handled", r)
		}
	}
}

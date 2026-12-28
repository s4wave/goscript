package main

import "fmt"

const perm = 0755

func main() {
	// Legacy octal literals, with and without separators.
	fmt.Println(0755, 0123, 00, 0_7, 01_2_3, -perm, int64(0755), uint64(01777777777777777777777))

	// A separator may follow the base prefix.
	fmt.Println(0x_ff, 0X_1F_FF, 0b_1, 0B_1_0, 0o_17, 0O_1_7, int64(-0x_8000000000000000), uint64(0b_11))

	// Floating-point and imaginary literals may start with 0 and a separator.
	fmt.Println(0_1.5, 01_0.5, 0_9e1, 00.5, 0_0.5, 0x_1p4, 0X_1.8P1, 1_0.2_5)
	fmt.Println(0_1i, 0x_fi, 0123i, 0_7.5i, 0x_1.8p1i)

	// Raw strings keep backslashes and what TypeScript would interpolate.
	fmt.Println(`a${b}c`, `\n\t\\`, `$`, `\${y}`, `\`, `$${z}`, "${x}", "`${t}`")
	fmt.Println(`multi
${line}
\end`)
	fmt.Printf("%q %d\n", `const ${a} \n`, len(`\x00${}`))
}

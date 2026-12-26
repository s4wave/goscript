// signbitView is the view of the bytes of the float of Signbit.
const signbitView = new DataView(new ArrayBuffer(8))

// Signbit reports whether x is negative or negative zero. It reads the IEEE-754
// sign bit directly for NaN so that negative NaN (sign bit set) reports true,
// matching Go; finite, infinite, and zero values take the direct fast path.
export function Signbit(x: number): boolean {
	if (x < 0) {
		return true
	}
	if (x > 0) {
		return false
	}
	if (x === 0) {
		return 1 / x < 0
	}
	const dv = signbitView
	dv.setFloat64(0, x)
	return (dv.getUint8(0) & 0x80) !== 0
}

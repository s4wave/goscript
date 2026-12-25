package main

import "strconv"

func main() {
	// Test Atoi
	i, err := strconv.Atoi("42")
	if err == nil {
		println("Atoi result:", i)
	}

	// Test Itoa
	s := strconv.Itoa(123)
	println("Itoa result:", s)

	// Test ParseInt
	i64, err := strconv.ParseInt("456", 10, 64)
	if err == nil {
		println("ParseInt result:", i64)
	}

	// Test FormatInt
	formatted := strconv.FormatInt(789, 10)
	println("FormatInt result:", formatted)

	// Test ParseFloat
	f, err := strconv.ParseFloat("3.14", 64)
	if err == nil {
		println("ParseFloat result:", strconv.FormatFloat(f, 'f', 2, 64))
	}

	// Test FormatFloat
	floatStr := strconv.FormatFloat(2.718, 'f', 3, 64)
	println("FormatFloat result:", floatStr)

	// Test ParseBool
	b, err := strconv.ParseBool("true")
	if err == nil {
		println("ParseBool result:", b)
	}

	// Test FormatBool
	boolStr := strconv.FormatBool(false)
	println("FormatBool result:", boolStr)

	// Test Quote
	quoted := strconv.Quote("hello world")
	println("Quote result:", quoted)

	// Test Unquote
	unquoted, err := strconv.Unquote(`"hello world"`)
	if err == nil {
		println("Unquote result:", unquoted)
	}

	// Test error cases
	_, err = strconv.Atoi("invalid")
	if err != nil {
		println("Atoi error handled")
	}

	_, err = strconv.ParseFloat("invalid", 64)
	if err != nil {
		println("ParseFloat error handled")
	}

	// Integers at the limits of an exact number and of each size.
	for _, s := range []string{"0", "-0", "+7", "", "-", "+", "1_0", "12a", "999999999999999", "-9007199254740991", "99999999999999999999"} {
		n, err := strconv.Atoi(s)
		if err != nil {
			println("Atoi error:", err.Error())
			continue
		}
		println("Atoi:", s, n)
	}
	for _, s := range []string{"9007199254740991", "9007199254740992", "18446744073709551615", "18446744073709551616", "99999999999999999999x"} {
		n, err := strconv.ParseUint(s, 10, 64)
		println("ParseUint:", s, strconv.FormatUint(n, 10), strconv.FormatUint(n, 36), err == nil)
	}
	small, err := strconv.ParseUint("fF", 16, 8)
	println("ParseUint hex:", small, err == nil)
	small, err = strconv.ParseUint("100", 16, 8)
	println("ParseUint range:", small, err.Error())

	// Appending fills the spare capacity of its destination.
	spare := make([]byte, 1, 8)
	spare[0] = 'n'
	extended := strconv.AppendInt(spare, -42, 10)
	println("AppendInt:", string(extended), cap(extended), string(spare[:4]))

	println("test finished")
}

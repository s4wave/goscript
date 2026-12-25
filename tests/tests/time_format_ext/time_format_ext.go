package main

import "time"

func main() {
	// Fixed time with a specific offset and nanoseconds
	locPDT := time.FixedZone("PDT", -7*60*60) // -07:00
	t1 := time.Date(2025, time.May, 25, 17, 42, 56, 123456789, locPDT)

	println("--- Specific Time (2025-05-25 17:42:56.123456789 -0700 PDT) ---")
	// Timezone patterns
	println("Layout Z07:00  -> " + t1.Format("2006-01-02 15:04:05 Z07:00"))
	println("Layout -07:00  -> " + t1.Format("2006-01-02 15:04:05 -07:00"))
	println("Layout -0700   -> " + t1.Format("2006-01-02 15:04:05 -0700"))
	println("Layout -07     -> " + t1.Format("2006-01-02 15:04:05 -07"))
	println("Layout Z       -> " + t1.Format("2006-01-02 15:04:05 Z"))
	println("Layout MST     -> " + t1.Format("2006-01-02 15:04:05 MST")) // Go: -0700 (since not MST zone), TS: MST (literal)

	// Nanosecond patterns (fixed)
	println("Layout .000000000 -> " + t1.Format("15:04:05.000000000"))
	println("Layout .000000   -> " + t1.Format("15:04:05.000000"))
	println("Layout .000      -> " + t1.Format("15:04:05.000"))

	// Nanosecond patterns (trimming)
	println("Layout .999999999 -> " + t1.Format("15:04:05.999999999"))
	println("Layout .999999   -> " + t1.Format("15:04:05.999999"))
	println("Layout .999      -> " + t1.Format("15:04:05.999"))

	// Combined layout
	println("Layout Combined  -> " + t1.Format("Mon Jan _2 15:04:05.999999999 Z07:00 2006"))

	// Fixed time with zero nanoseconds for trimming tests
	locPST := time.FixedZone("PST", -8*60*60) // -08:00
	t2 := time.Date(2025, time.May, 25, 17, 42, 56, 0, locPST)
	println("--- Specific Time (2025-05-25 17:42:56.000 -0800 PST) ---")
	println("Layout .999 (zero ns) -> " + t2.Format("15:04:05.999"))
	println("Layout .000 (zero ns) -> " + t2.Format("15:04:05.000"))

	// Fixed UTC time for Z and Z07:00 patterns
	t3 := time.Date(2025, time.May, 25, 17, 42, 56, 123456789, time.UTC)
	println("--- UTC Time (2025-05-25 17:42:56.123456789 Z) ---")
	println("Layout Z07:00 (UTC) -> " + t3.Format("2006-01-02 15:04:05 Z07:00"))
	println("Layout Z (UTC)      -> " + t3.Format("2006-01-02 15:04:05 Z"))
	println("Layout -07:00 (UTC) -> " + t3.Format("2006-01-02 15:04:05 -07:00"))
	println("Layout MST (UTC)    -> " + t3.Format("2006-01-02 15:04:05 MST")) // Go: +0000, TS: MST
	elements(t1.In(time.FixedZone("XDT", 3*3600+1800)))
	zones()
}

// elements formats and parses every element of a layout.
func elements(t time.Time) {
	println(t.String(), t.GoString())
	for _, layout := range []string{
		time.UnixDate, time.RubyDate, time.RFC822, time.RFC850, time.RFC1123, time.RFC3339Nano, time.Kitchen, time.StampMicro,
		"2006-1-2 3:4:5 pm .000 ,999 Z0700 Z07:00 -07 Z07:00:00 -070000 __2 002 Jan January Mon Monday 06 01 _2",
		"Janet Monk _2006 .0001 05x",
	} {
		s := t.Format(layout)
		parsed, err := time.Parse(layout, s)
		println(s, "|", parsed.String(), err == nil)
	}
	println(t.In(time.FixedZone("", 0)).String(), t.In(time.FixedZone("", -90)).Format("MST -07:00:00"))
}

// zones checks times in zones whose offset depends on the time.
func zones() {
	ny, err := time.LoadLocation("America/New_York")
	println(ny.String(), err == nil)
	for _, t := range []time.Time{
		time.Date(2024, time.March, 10, 1, 59, 59, 0, ny),
		time.Date(2024, time.March, 10, 2, 30, 0, 0, ny),
		time.Date(2024, time.November, 3, 1, 30, 0, 0, ny),
		time.Date(2024, time.November, 3, 2, 0, 0, 0, ny),
	} {
		name, offset := t.Zone()
		println(t.String(), name, offset, t.IsDST(), t.Unix(), t.AddDate(0, 6, 0).String())
	}
	t, err := time.ParseInLocation("2006-01-02 15:04 MST", "2024-07-01 12:00 EST", ny)
	println(t.String(), err == nil)
	for _, value := range []string{"2024-03-20 12:00 EST", "2024-03-20 12:00 EDT", "2024-12-20 12:00 EDT"} {
		t, err = time.ParseInLocation("2006-01-02 15:04 MST", value, ny)
		println(t.String(), err == nil)
	}

	// Nanoseconds out of range carry into the wall clock across a transition.
	println(time.Date(2024, time.March, 10, 1, 59, 59, 1e9, ny).String())
	println(time.Date(2024, time.November, 3, 2, 0, 0, -1, ny).String())
	_, err = time.LoadLocation("No/Where")
	println(err.Error())
	_, err = time.LoadLocation("../etc")
	println(err.Error())

	// Times parsed with the same offset are equal, also as map keys.
	a, _ := time.Parse(time.RFC3339, "2024-07-01T12:00:00+05:00")
	b, _ := time.Parse(time.RFC3339, "2024-07-01T12:00:00+05:00")
	println(a == b, map[time.Time]bool{a: true}[b])
}

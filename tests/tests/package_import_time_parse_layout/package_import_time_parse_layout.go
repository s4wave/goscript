package main

import "time"

// fieldLayouts holds *time.Location values in struct fields that are passed
// to time.ParseInLocation, as github.com/BurntSushi/toml does.
var fieldLayouts = []struct {
	fmt   string
	value string
	zone  *time.Location
}{
	{time.RFC3339, "2025-05-15T01:10:42Z", time.UTC},
	{time.DateTime, "2025-05-15 01:10:42", time.FixedZone("local-datetime", 0)},
	{time.DateTime, "2025-05-15 01:10:42", time.FixedZone("PDT", -7*60*60)},
}

func main() {
	// The layouts github.com/BurntSushi/toml tries in order, with a fixed
	// zone standing in for its local date/time locations.
	local := time.FixedZone("local", 0)
	layouts := []string{
		time.RFC3339Nano,
		"2006-01-02T15:04:05.999999999",
		"2006-01-02",
		"15:04:05.999999999",
		"2006-01-02T15:04Z07:00",
		"2006-01-02T15:04",
		"15:04",
	}
	values := []string{
		"1979-05-27T07:32:00Z",
		"1979-05-27T00:32:00.999999-07:00",
		"1979-05-27T07:32:00",
		"1979-05-27T00:32:00.5",
		"1979-05-27",
		"07:32:00",
		"00:32:00.999999",
		"1979-05-27T07:32Z",
		"1979-05-27T07:32",
		"07:32",
		"1979-05-27 07:32:00",
	}
	for _, v := range values {
		matched := false
		for _, l := range layouts {
			t, err := time.ParseInLocation(l, v, local)
			if err != nil {
				continue
			}
			println(v, "=>", l, "=>", t.Format(time.RFC3339Nano), t.Location().String(), t.Year())
			matched = true
			break
		}
		if !matched {
			println(v, "=> no match")
		}
	}

	// Errors match Go's ParseError text.
	bad := [][2]string{
		{time.RFC3339, "2025-05-15"},
		{"2006-01-02", "2025-05-15T01:02"},
		{"2006-01-02", "2025-13-01"},
		{"2006-01-02", "2025-02-30"},
		{"15:04", "25:00"},
		{time.DateTime, "2025-5-15 01:10:42"},
	}
	for _, b := range bad {
		_, err := time.Parse(b[0], b[1])
		if err == nil {
			println("unexpected success:", b[0], b[1])
			continue
		}
		println(err.Error())
	}

	// Other layout elements.
	other := [][2]string{
		{time.RFC1123Z, "Mon, 02 Jan 2006 15:04:05 -0700"},
		{time.Kitchen, "3:04PM"},
		{time.ANSIC, "Mon Jan  2 15:04:05 2006"},
		{"January 2, 2006 at 3:04pm", "March 9, 2024 at 11:30am"},
		{"2006.002", "2024.060"},
		{time.StampMilli, "Jan  2 15:04:05.123"},
		{time.DateTime, "2025-05-15 01:10:42.25"},
		{time.RFC1123, "Mon, 02 Jan 2006 15:04:05 UTC"},
	}
	for _, o := range other {
		t, err := time.Parse(o[0], o[1])
		if err != nil {
			println("error:", err.Error())
			continue
		}
		println(o[1], "=>", t.Format(time.RFC3339Nano), t.Location().String())
	}

	// ParseDuration handles compound and fractional durations.
	durations := []string{"1m30s", "1.5h", "-2h45m3.5s", "300ms", "1us", "0", "", "1", "3x", ".s"}
	for _, s := range durations {
		d, err := time.ParseDuration(s)
		if err != nil {
			println(err.Error())
			continue
		}
		println(s, "=>", d.String())
	}

	// ParseInLocation takes the location from a struct field.
	for _, f := range fieldLayouts {
		t, err := time.ParseInLocation(f.fmt, f.value, f.zone)
		if err != nil {
			println("error:", err.Error())
			continue
		}
		println("parsed:", t.Format(time.RFC3339Nano), t.Location().String(), t.Unix())
	}
	rfc3339()
}

// rfc3339 parses text at and past the limits of RFC 3339.
func rfc3339() {
	for _, v := range []string{
		"2024-02-29T00:00:00+23:59",
		"0000-01-01T00:00:00Z",
		"9999-12-31T23:59:59.999999999-00:00",
		"2025-01-01T23:59:59.1234567891234Z",
		"2025-01-01T3:59:59Z",
		"2025-01-01T23:59:59,5Z",
		"2023-02-29T00:00:00Z",
		"2025-01-00T00:00:00Z",
		"2025-01-01T24:00:00Z",
		"2025-01-01T23:59:60Z",
		"2025-01-01T23:59:59.Z",
		"2025-01-01T03:59:59+24:00",
		"2025-01-01T03:59:59+07:60",
		"2025-01-01T03:59:59+0700",
		"2025-01-01T03:59:59",
		"2025-01-01T03:59:59Zx",
		"2025-01-01T03:59:59*01:00",
		"+025-01-01T03:59:59Z",
	} {
		t, err := time.Parse(time.RFC3339, v)
		if err != nil {
			println(err.Error())
			continue
		}
		println(v, "=>", t.Format(time.RFC3339Nano), t.UTC().String())
	}
}

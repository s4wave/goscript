// Zones have the abbreviations and bounds of the time zone database, also
// where JavaScript names a zone by its offset only.
package main

import (
	"fmt"
	"time"
)

func main() {
	for _, name := range []string{
		"America/New_York", "America/Sao_Paulo", "America/St_Johns",
		"Africa/Cairo", "Africa/Johannesburg", "Africa/Lagos", "Africa/Nairobi",
		"Asia/Dubai", "Asia/Hong_Kong", "Asia/Jakarta", "Asia/Jerusalem",
		"Asia/Karachi", "Asia/Kolkata", "Asia/Manila", "Asia/Seoul",
		"Asia/Shanghai", "Asia/Singapore", "Asia/Tokyo",
		"Australia/Adelaide", "Australia/Lord_Howe", "Australia/Perth",
		"Australia/Sydney", "Europe/Dublin", "Europe/London", "Europe/Moscow",
		"Pacific/Auckland", "Pacific/Honolulu", "UTC",
	} {
		location, err := time.LoadLocation(name)
		if err != nil {
			fmt.Println(err)
			continue
		}
		for _, sec := range []int64{1705276800, 1720915200} {
			t := time.Unix(sec, 0).In(location)
			fmt.Println(name, t, t.Format(time.RFC1123))
		}
		if name == "Asia/Jakarta" {
			continue
		}
		p, err := time.ParseInLocation("2006-01-02 15:04 MST", "2024-01-15 10:00 "+time.Unix(1705276800, 0).In(location).Format("MST"), location)
		fmt.Println(p, err)
	}
	for _, name := range []string{"America/New_York", "Europe/London", "Australia/Sydney", "Asia/Tokyo"} {
		location, _ := time.LoadLocation(name)
		start, end := time.Unix(1705276800, 5).In(location).ZoneBounds()
		fmt.Println(name, start, end, start.IsZero(), end.IsZero())
	}
	start, end := time.Unix(0, 0).In(time.FixedZone("x", 60)).ZoneBounds()
	fmt.Println(start, end)
	fmt.Println(time.Month(-1), time.Weekday(9), time.Month(13), time.Weekday(3))
	var day time.Weekday = 5
	day++
	fmt.Println(day, day == time.Saturday, int(day)%7)
}

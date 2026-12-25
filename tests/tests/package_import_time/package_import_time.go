package main

import (
	"math"
	"sync/atomic"
	"time"
)

func main() {
	now := time.Now()
	setTime := time.Date(2025, time.May, 15, 1, 10, 42, 0, time.UTC)
	if now.Sub(setTime) < time.Hour*24 {
		println("expected we are > 24 hrs past may 15, incorrect")
	}

	println("preset time", setTime.String())
	println("unix", setTime.Unix())
	println("unix micro", setTime.UnixMicro())
	println("unix nano", setTime.UnixNano())
	println("unix milli", setTime.UnixMilli())

	// day, month, etc.
	println("day", setTime.Day())
	println("month", setTime.Month())
	println("january", time.January)
	println("year", setTime.Year())
	println("hour", setTime.Hour())
	println("minute", setTime.Minute())
	println("second", setTime.Second())
	println("nanosecond", setTime.Nanosecond())
	year, month, day := setTime.Date()
	println("date tuple", year, month, day)
	hour, minute, second := setTime.Clock()
	println("clock tuple", hour, minute, second)
	zoneName, zoneOffset := setTime.Zone()
	println("zone tuple", zoneName, zoneOffset)
	println("add date", setTime.AddDate(1, 2, 3).UTC().Format(time.RFC3339))

	// other functions on setTime
	println("weekday", setTime.Weekday().String())
	println("location", setTime.Location().String())
	println("utc", setTime.UTC().Format("2006-01-02T15:04:05Z07:00"))
	println("seconds", (1500 * time.Millisecond).Seconds())
	println("duration string", (1500 * time.Millisecond).String())
	println("negative duration before", time.Now().After(time.Now().Add(-60*time.Second)))

	duration, durationErr := time.ParseDuration("1.5s")
	println("parsed duration", duration, durationErr == nil)
	_, badDurationErr := time.ParseDuration("not-a-duration")
	println("bad duration err", badDurationErr != nil)

	timer := time.AfterFunc(math.MaxInt64, func() {})
	println("max duration timer stopped", timer.Stop())
	maxDuration := time.Duration(math.MaxInt64)
	println("max duration converted", maxDuration > 0)

	parsed, parseErr := time.Parse(time.RFC3339, "2025-05-15T01:10:42Z")
	println("parsed time", parsed.UTC().Format(time.RFC3339), parseErr == nil)
	println("parsed nano", parsed.UTC().Format(time.RFC3339Nano))
	_, badParseErr := time.Parse(time.RFC3339, "not-a-time")
	println("bad time err", badParseErr != nil)

	marshal()
	local()
	timers()
}

// local checks that Now, Unix and Time.Local give local times. The results
// hold in any local time zone.
func local() {
	t := time.Date(2026, 10, 13, 22, 30, 0, 0, time.UTC)
	l := t.Local()
	println("local location", l.Location() == time.Local, l.Equal(t))
	_, off := l.Zone()
	wall := (l.Hour()*3600 + l.Minute()*60 - off + 2*86400) % 86400
	println("local wall clock matches offset", wall == 22*3600+30*60)
	name, _ := l.Zone()
	println("local zone name is an abbreviation", name != "" && name != "Local")
	println("local zone name formats as MST", l.Format("MST") == name)
	println("now location", time.Now().Location() == time.Local)
	println("unix location", time.Unix(0, 0).Location() == time.Local, time.UnixMilli(0).Location() == time.Local)
	println("local utc location", l.UTC().Location().String())
	println("unix equal", time.Unix(1760394600, 0).Equal(time.Date(2025, 10, 13, 22, 30, 0, 0, time.UTC)))
}

// marshal round-trips a time through its JSON and text forms.
func marshal() {
	t := time.Date(2025, time.May, 15, 1, 10, 42, 123456789, time.UTC)
	b, err := t.MarshalJSON()
	println("marshal json", string(b), err == nil)
	var u time.Time
	err = u.UnmarshalJSON(b)
	println("unmarshal json", err == nil, u.Equal(t))
	println("unmarshal json null", u.UnmarshalJSON([]byte("null")) == nil, u.Equal(t))
	println("unmarshal json number err", u.UnmarshalJSON([]byte("12")) != nil)

	text, err := t.MarshalText()
	println("marshal text", string(text), err == nil)
	var v time.Time
	println("unmarshal text", v.UnmarshalText(text) == nil, v.Equal(t))
	println("unmarshal bad text", v.UnmarshalText([]byte("bad")) != nil, v.IsZero())

	_, err = time.Date(10000, time.January, 1, 0, 0, 0, 0, time.UTC).MarshalJSON()
	println("marshal json year 10000 err", err.Error())
}

// timers stops and resets a timer held in an atomic pointer, whose type
// argument has a zero Timer.
func timers() {
	var p atomic.Pointer[time.Timer]
	p.Store(time.NewTimer(time.Hour))
	t := p.Load()
	println("timer stop", t.Stop(), t.Stop())
	println("timer reset", t.Reset(time.Hour), t.Reset(time.Hour))
	t.Stop()
	tickers()
	binary()
}

// tickers checks that a ticker drops ticks for a slow receiver, and that no
// stale time is received after Stop.
func tickers() {
	try := func(f func()) {
		defer func() { println(recover().(string)) }()
		f()
	}
	try(func() { time.NewTicker(0) })
	hourly := time.NewTicker(time.Hour)
	defer hourly.Stop()
	try(func() { hourly.Reset(-1) })
	println("tick zero", time.Tick(0) == nil)
	ticker := time.NewTicker(time.Millisecond)
	time.Sleep(20 * time.Millisecond)
	<-ticker.C
	ticker.Stop()
	select {
	case <-ticker.C:
		println("stale tick")
	default:
		println("no stale tick")
	}
	timer := time.NewTimer(0)
	time.Sleep(5 * time.Millisecond)
	println("timer not received", timer.Stop(), timer.Stop())
}

// binary round-trips a time through its binary form.
func binary() {
	t := time.Date(2025, time.May, 15, 1, 10, 42, 123456789, time.FixedZone("X", 3601))
	b, err := t.MarshalBinary()
	var u time.Time
	println("binary", len(b), err == nil, u.UnmarshalBinary(b) == nil, u.Equal(t), u.String())
	println(u.UnmarshalBinary(nil).Error(), u.UnmarshalBinary(b[:3]).Error())
}

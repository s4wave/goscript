package gsbench

import (
	"testing"
	"time"
)

// BenchmarkTimeFormat measures formatting a new time, as a logger does.
func BenchmarkTimeFormat(b *testing.B) {
	t := time.Date(2025, time.May, 25, 17, 42, 56, 123456789, time.UTC)
	n := 0
	for i := 0; i < b.N; i++ {
		n += len(t.Add(time.Duration(i) * time.Second).Format(time.RFC3339Nano))
	}
	sinkU32 = uint32(n)
}

// BenchmarkTimeParse measures parsing a timestamp with a zone offset.
func BenchmarkTimeParse(b *testing.B) {
	n := 0
	for i := 0; i < b.N; i++ {
		t, err := time.Parse(time.RFC3339, "2025-05-25T17:42:56.123-07:00")
		if err != nil {
			b.Fatal(err)
		}
		n += t.Nanosecond()
	}
	sinkU32 = uint32(n)
}

package main

import "testing"

func RunSubtest(t *testing.T, ch chan string) bool {
	return t.Run("child", func(t *testing.T) {
		if <-ch != "ok" {
			t.Fatalf("unexpected value")
		}
	})
}

// CleanUp registers cleanups that wait for a call through a variable.
func CleanUp(t *testing.T, tb testing.TB, ch chan string, wait func(chan string) string) {
	t.Cleanup(func() {
		got := wait(ch)
		println("cleaned up:", got)
	})
	tb.Cleanup(func() {
		got := wait(ch)
		println("cleaned up:", got)
	})
}

func receive(ch chan string) string {
	return <-ch
}

func main() {
	_ = receive
	println("testing async subtest compiled")
}

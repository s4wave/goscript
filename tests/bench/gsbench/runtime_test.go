package gsbench

import (
	"fmt"
	"reflect"
	"sync"
	"testing"
)

// guarded is a counter whose methods defer the unlock of its mutex.
type guarded struct {
	mu sync.Mutex
	n  int
}

func (g *guarded) add(n int) {
	g.mu.Lock()
	defer g.mu.Unlock()
	g.n += n
}

// BenchmarkDeferUnlock calls a method that holds a mutex until it returns.
func BenchmarkDeferUnlock(b *testing.B) {
	var g guarded
	for i := range b.N {
		g.add(i)
	}
	sinkI += g.n
}

// BenchmarkDeferClosure defers two closures that change a named result.
func BenchmarkDeferClosure(b *testing.B) {
	f := func(x int) (r int) {
		defer func() { r += x }()
		defer func() { r *= 2 }()
		return x + 1
	}
	for i := range b.N {
		sinkI += f(i & 0xff)
	}
}

// BenchmarkPanicRecover panics in a call and recovers in a deferred closure.
func BenchmarkPanicRecover(b *testing.B) {
	f := func(x int) (r int) {
		defer func() {
			if e := recover(); e != nil {
				r = e.(int)
			}
		}()
		panic(x)
	}
	for i := range b.N {
		sinkI += f(i & 0xff)
	}
}

// BenchmarkGoroutineSpawn starts 100 goroutines and waits for them.
func BenchmarkGoroutineSpawn(b *testing.B) {
	for range b.N {
		var wg sync.WaitGroup
		for range 100 {
			wg.Add(1)
			go func() {
				defer wg.Done()
				sinkI++
			}()
		}
		wg.Wait()
	}
}

// BenchmarkMutexContended passes a mutex between eight goroutines that hold it
// while they block.
func BenchmarkMutexContended(b *testing.B) {
	var mu sync.Mutex
	var wg sync.WaitGroup
	step := make(chan struct{}, 1)
	for range 8 {
		wg.Go(func() {
			for range b.N {
				mu.Lock()
				step <- struct{}{}
				<-step
				mu.Unlock()
			}
		})
	}
	wg.Wait()
}

// BenchmarkSelectDefault polls a channel with nothing to receive.
func BenchmarkSelectDefault(b *testing.B) {
	c := make(chan int, 1)
	for range b.N {
		select {
		case v := <-c:
			sinkI += v
		default:
			sinkI++
		}
	}
}

// BenchmarkMapRange iterates over a map of 1000 entries.
func BenchmarkMapRange(b *testing.B) {
	m := make(map[int]int, 1000)
	for i := range 1000 {
		m[i] = i
	}
	for range b.N {
		for k, v := range m {
			sinkI += k ^ v
		}
	}
}

// BenchmarkArrayWrite counts bytes in an array, as a histogram does.
func BenchmarkArrayWrite(b *testing.B) {
	data := make([]byte, 1000)
	for i := range data {
		data[i] = byte(i * 7)
	}
	for range b.N {
		var counts [256]int
		var ring [16]int
		for i, c := range data {
			counts[c]++
			ring[i&15] = i
			ring[i%len(ring)]++
		}
		sinkI += counts[7] + ring[3]
	}
}

// record is a struct that the reflect and format benchmarks walk.
type record struct {
	Name  string
	Count int
	Ratio float64
	Tags  []string
}

// BenchmarkReflectFields reads the fields of a struct by reflection.
func BenchmarkReflectFields(b *testing.B) {
	r := record{"name", 3, 1.5, []string{"a", "b"}}
	for range b.N {
		v := reflect.ValueOf(&r).Elem()
		for i := range v.NumField() {
			if v.Field(i).Kind() == reflect.Int {
				sinkI += int(v.Field(i).Int())
			}
			sinkI += len(v.Type().Field(i).Name)
		}
	}
}

// BenchmarkSprintfStruct formats a struct with its field names.
func BenchmarkSprintfStruct(b *testing.B) {
	r := record{"name", 3, 1.5, []string{"a", "b"}}
	for range b.N {
		sinkI += len(fmt.Sprintf("%+v", r))
	}
}

// BenchmarkSprintfVerbs formats numbers and strings with widths.
func BenchmarkSprintfVerbs(b *testing.B) {
	for i := range b.N {
		sinkI += len(fmt.Sprintf("%5d|%-8s|%08.3f|%x|%q", i, "ab", 3.25, i, "q"))
	}
}

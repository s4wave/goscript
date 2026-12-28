// The sync/atomic functions and types wrap, compare and swap as Go does.
package main

import (
	"fmt"
	"math"
	"runtime"
	"sync"
	"sync/atomic"
	"unsafe"
)

func try(name string, f func()) {
	defer func() {
		r := recover()
		if r == nil {
			return
		}
		_, ok := r.(runtime.Error)
		fmt.Println(name, "PANIC", ok, r)
	}()
	f()
}

type P struct{ A, B int }
type T struct {
	n  int64
	i  atomic.Int32
	u  atomic.Uint64
	p  atomic.Pointer[P]
	v  atomic.Value
	b  atomic.Bool
	ip atomic.Uintptr
}

func testFuncs() {
	var i32 int32 = math.MaxInt32
	var u32 uint32 = math.MaxUint32
	var i64 int64 = math.MaxInt64
	var u64 uint64 = math.MaxUint64
	var up uintptr = math.MaxUint32
	fmt.Println(atomic.AddInt32(&i32, 1), atomic.AddUint32(&u32, 2), atomic.AddInt64(&i64, 1), atomic.AddUint64(&u64, 2), atomic.AddUintptr(&up, 2))
	fmt.Println(atomic.AddUint32(&u32, ^uint32(0)), atomic.AddUint64(&u64, ^uint64(4)), atomic.AddUintptr(&up, ^uintptr(0)))
	fmt.Println(up)
	fmt.Println(atomic.AddInt32(&i32, -1), atomic.AddInt64(&i64, math.MinInt64))
	fmt.Println(atomic.AndInt32(&i32, -16))
	fmt.Println(i32)
	fmt.Println(atomic.OrInt32(&i32, -8))
	fmt.Println(i32)
	fmt.Println(atomic.AndUint32(&u32, 0xf0f0f0f0))
	fmt.Println(u32)
	fmt.Println(atomic.OrUint32(&u32, 1<<31))
	fmt.Println(u32)
	u32, u64, up = 0xffffffff, 1<<63|5, 1<<40|7
	fmt.Println(atomic.AndUint32(&u32, 0x80000001))
	fmt.Println(u32)
	fmt.Println(atomic.OrUint32(&u32, 0x40000000))
	fmt.Println(u32)
	fmt.Println(atomic.AndUint64(&u64, 1<<63|4))
	fmt.Println(u64)
	fmt.Println(atomic.OrUint64(&u64, 1<<62))
	fmt.Println(u64)
	fmt.Println(atomic.AndInt64(&i64, -1))
	fmt.Println(i64)
	fmt.Println(atomic.OrInt64(&i64, math.MinInt64))
	fmt.Println(i64)
	fmt.Println(atomic.AndUintptr(&up, 1<<40|3))
	fmt.Println(up)
	fmt.Println(atomic.OrUintptr(&up, 1<<33))
	fmt.Println(up)
	fmt.Println(atomic.CompareAndSwapInt32(&i32, i32, -9))
	fmt.Println(i32)
	fmt.Println(atomic.CompareAndSwapInt32(&i32, 0, 1), atomic.CompareAndSwapUint32(&u32, u32, 1<<31))
	fmt.Println(u32)
	fmt.Println(atomic.CompareAndSwapInt64(&i64, i64, -9))
	fmt.Println(i64)
	fmt.Println(atomic.CompareAndSwapUint64(&u64, u64, 1<<63))
	fmt.Println(u64)
	fmt.Println(atomic.CompareAndSwapUintptr(&up, up, 1<<50))
	fmt.Println(up)
	fmt.Println(atomic.SwapInt32(&i32, 4), atomic.SwapUint32(&u32, 5), atomic.SwapInt64(&i64, 6), atomic.SwapUint64(&u64, 7), atomic.SwapUintptr(&up, 8))
	fmt.Println(atomic.LoadInt32(&i32), atomic.LoadUint32(&u32), atomic.LoadInt64(&i64), atomic.LoadUint64(&u64), atomic.LoadUintptr(&up))
	atomic.StoreInt32(&i32, -1)
	atomic.StoreUint32(&u32, 1<<31)
	atomic.StoreInt64(&i64, math.MinInt64)
	atomic.StoreUint64(&u64, 1<<63)
	atomic.StoreUintptr(&up, 1<<63)
	fmt.Println(i32, u32, i64, u64, up)
	x := &T{}
	atomic.AddInt64(&x.n, 5)
	arr := []int32{1, 2}
	atomic.AddInt32(&arr[1], 5)
	fmt.Println(x.n, arr)
	var np *int32
	try("nil", func() { atomic.AddInt32(np, 1) })
	a := 1
	ptr := unsafe.Pointer(&a)
	b := 2
	fmt.Println(*(*int)(atomic.LoadPointer(&ptr)), atomic.CompareAndSwapPointer(&ptr, unsafe.Pointer(&a), unsafe.Pointer(&b)), *(*int)(ptr))
	fmt.Println(*(*int)(atomic.SwapPointer(&ptr, unsafe.Pointer(&a))), *(*int)(ptr))
	atomic.StorePointer(&ptr, nil)
	fmt.Println(ptr == nil)
}

func testTypes() {
	var x T
	fmt.Println(x.i.Load(), x.u.Load(), x.p.Load() == nil, x.v.Load() == nil, x.b.Load(), x.ip.Load())
	fmt.Println(x.i.Add(math.MaxInt32), x.i.Add(1), x.i.And(-1), x.i.Or(1), x.i.Load(), x.i.Swap(3), x.i.CompareAndSwap(3, 4), x.i.CompareAndSwap(3, 5), x.i.Load())
	fmt.Println(x.u.Add(^uint64(0)), x.u.Add(2), x.u.Or(1<<63), x.u.And(1<<63), x.u.Load(), x.u.Swap(1), x.u.CompareAndSwap(1, 2), x.u.Load())
	fmt.Println(x.ip.Add(math.MaxUint32), x.ip.Add(3), x.ip.Or(1<<45), x.ip.And(1<<45|2), x.ip.Load(), x.ip.Swap(1), x.ip.CompareAndSwap(1, 1<<40), x.ip.Load())
	var i64 atomic.Int64
	fmt.Println(i64.Add(math.MaxInt64), i64.Add(1), i64.And(-2), i64.Or(3), i64.Load(), i64.Swap(-1), i64.CompareAndSwap(-1, 7), i64.Load())
	var u32 atomic.Uint32
	fmt.Println(u32.Add(^uint32(0)), u32.Add(2), u32.Or(1<<31), u32.And(1<<31), u32.Load(), u32.Swap(9), u32.CompareAndSwap(9, 1<<31), u32.Load())
	fmt.Println(x.b.Swap(true), x.b.Load(), x.b.CompareAndSwap(true, false), x.b.CompareAndSwap(true, false), x.b.Load())
	x.b.Store(true)
	p, q := &P{1, 2}, &P{1, 2}
	x.p.Store(p)
	fmt.Println(x.p.Load() == p, x.p.Load() == q, x.p.CompareAndSwap(q, p), x.p.CompareAndSwap(p, q), x.p.Load() == q, x.p.Swap(nil) == q, x.p.Load() == nil)
	x.p.Store(p)
	x.p.Load().A = 7
	fmt.Println(*p, x.p.CompareAndSwap(p, nil), x.p.CompareAndSwap(nil, q), *x.p.Load())
	var pi atomic.Pointer[int]
	n := 5
	pi.Store(&n)
	*pi.Load()++
	fmt.Println(n, pi.Load() == &n, pi.CompareAndSwap(&n, nil), pi.Load() == nil)
	var ps atomic.Pointer[[]string]
	s := []string{"a"}
	ps.Store(&s)
	*ps.Load() = append(*ps.Load(), "b")
	fmt.Println(s, len(*ps.Load()))
	var pm atomic.Pointer[map[string]int]
	m := map[string]int{"a": 1}
	pm.Store(&m)
	(*pm.Load())["b"] = 2
	fmt.Println(m)
	var np *atomic.Int32
	try("nilm", func() { np.Add(1) })
	arr := make([]atomic.Int64, 3)
	arr[1].Add(4)
	fmt.Println(arr[1].Load(), arr[0].Load())
	mp := map[string]*atomic.Int64{"a": {}}
	mp["a"].Add(3)
	fmt.Println(mp["a"].Load())
	tp := &T{}
	tp.i.Store(5)
	f := tp.i.Add
	f(3)
	fmt.Println(tp.i.Load())
}

func testValue() {
	var v atomic.Value
	fmt.Println(v.Load())
	try("cas nil new", func() { v.CompareAndSwap(nil, nil) })
	try("store nil", func() { v.Store(nil) })
	try("swap nil", func() { v.Swap(nil) })
	fmt.Println(v.Swap(1), v.Load())
	try("store type", func() { v.Store("a") })
	try("swap type", func() { v.Swap(int64(1)) })
	try("cas type", func() { v.CompareAndSwap(1, "b") })
	try("cas old type", func() { fmt.Println(v.CompareAndSwap("a", 2)) })
	fmt.Println(v.CompareAndSwap(2, 3), v.CompareAndSwap(1, 3), v.Load())
	var w atomic.Value
	w.Store([]int{1})
	try("cas uncomparable", func() { w.CompareAndSwap([]int{1}, []int{2}) })
	w.Store([]int(nil))
	fmt.Println(w.Load().([]int) == nil)
	var z atomic.Value
	z.Store(P{1, 2})
	fmt.Println(z.CompareAndSwap(P{1, 2}, P{3, 4}), z.Load(), z.CompareAndSwap(P{1, 2}, P{}))
	try("ptr type", func() { z.Store(&P{}) })
	var y atomic.Value
	fmt.Println(y.CompareAndSwap(nil, "x"), y.Load(), y.CompareAndSwap(nil, "z"), y.Load())
	var e atomic.Value
	e.Store(map[string]int{"a": 1})
	e.Load().(map[string]int)["b"] = 2
	fmt.Println(e.Load())
	var fn atomic.Value
	fn.Store(func() int { return 4 })
	fmt.Println(fn.Load().(func() int)())
	type my int
	try("named", func() { v.Store(my(1)) })
	var ev atomic.Value
	ev.Store(fmt.Errorf("a"))
	try("err", func() { ev.Store(runtime.Error(nil)) })
}

func testConc() {
	var wg sync.WaitGroup
	var n atomic.Int64
	var c int32
	for i := 0; i < 50; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for {
				o := atomic.LoadInt32(&c)
				if atomic.CompareAndSwapInt32(&c, o, o+1) {
					break
				}
				runtime.Gosched()
			}
			n.Add(int64(i))
		}()
	}
	wg.Wait()
	fmt.Println(n.Load(), c)
	var once atomic.Bool
	hits := 0
	for range 3 {
		if once.CompareAndSwap(false, true) {
			hits++
		}
	}
	fmt.Println(hits)
}

func main() {
	testFuncs()
	testTypes()
	testValue()
	testConc()
}

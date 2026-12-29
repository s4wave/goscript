// Handles of package unique compare by value and copy, addresses with a zone use
// them, and weak pointers point to variables, as in Go.
package main

import (
	"fmt"
	"net/netip"
	"reflect"
	"unique"
	"weak"
)

type S struct {
	A int
	B string
}
type H struct {
	h unique.Handle[S]
	n int
}

func testHandles() {
	a, b, c := unique.Make(S{1, "x"}), unique.Make(S{1, "x"}), unique.Make(S{2, "x"})
	fmt.Println(a == b, a == c, a.Value(), c.Value())
	x := H{h: a}
	y := x
	y.h = c
	fmt.Println(x.h.Value(), y.h.Value(), a.Value(), x == y, x == H{h: b})
	var z unique.Handle[S]
	fmt.Println(z == a, z == unique.Handle[S]{})
	z = a
	z = c
	fmt.Println(z == c, a == b, a.Value())
	p := &z
	*p = a
	fmt.Println(z == a, c.Value(), p.Value())
	m := map[unique.Handle[S]]int{a: 1, c: 2}
	fmt.Println(m[b], m[unique.Make(S{2, "x"})], len(m))
	mm := map[H]int{x: 1}
	fmt.Println(mm[H{h: b}])
	var i any = a
	fmt.Println(i == any(b), i == any(c), reflect.DeepEqual(a, b), reflect.DeepEqual(a, c))
	_, ok := i.(unique.Handle[S])

	fmt.Println(ok)
	func() {
		defer func() { fmt.Println(recover() != nil) }()
		var z unique.Handle[S]
		_ = z.Value()
	}()
	s := []unique.Handle[string]{unique.Make("a"), unique.Make("b")}
	s[0], s[1] = s[1], s[0]
	fmt.Println(s[0].Value(), s[1].Value(), unique.Make("a").Value())
	q := [2]unique.Handle[string]{unique.Make("a")}
	r := q
	r[0] = unique.Make("c")
	fmt.Println(q[0].Value(), r[0].Value(), q == r)

	for _, s := range []string{"fe80::1%eth0", "::1", "1.2.3.4", "fe80::1%en1", "::ffff:1.2.3.4%x", "1.2.3", "", "1.2.3.4%e"} {
		a, e := netip.ParseAddr(s)
		fmt.Println(a, e, a.Zone(), a.Is4(), a.Is6(), a.Is4In6(), a.IsValid(), a.WithZone("q"), a.WithZone(""), a.Unmap(), a.Next(), a.Prev(), a.BitLen())
	}
	n1, n2 := netip.MustParseAddr("fe80::1%a"), netip.MustParseAddr("fe80::1%b")
	fmt.Println(n1 == n2, n1.Compare(n2), n1.Less(n2), n1 == netip.MustParseAddr("fe80::1%a"), n1.WithZone("") == netip.MustParseAddr("fe80::1"))
	nm := map[netip.Addr]int{n1: 1, n2: 2}
	fmt.Println(nm[netip.MustParseAddr("fe80::1%b")], len(nm))
	fmt.Printf("%v %+v %s\n", n1, n1, n1)
	ap := netip.MustParseAddrPort("[fe80::1%a]:80")
	fmt.Println(ap, ap.Addr().Zone())
	pp, e := netip.ParsePrefix("fe80::1%a/64")
	fmt.Println(pp, e)
	pp, e = n1.Prefix(64)
	fmt.Println(pp, e, pp.Contains(n1), pp.Contains(n1.WithZone("")))

	v := &S{3, "w"}
	w1, w2 := weak.Make(v), weak.Make(v)
	fmt.Println(w1.Value() == v, w1 == w2, w1.Value().A, w1 == weak.Make(&S{3, "w"}))
	v.A = 9
	fmt.Println(w1.Value().A)
	var w3 weak.Pointer[S]
	fmt.Println(w3.Value() == nil, w3 == weak.Make[S](nil), w3 == w1)
	k := 5
	wk := weak.Make(&k)
	*wk.Value() = 6
	fmt.Println(k)
	wm := map[weak.Pointer[S]]int{w1: 1}
	fmt.Println(wm[w2])
	arr := []S{{1, "a"}, {2, "b"}}
	we := weak.Make(&arr[1])
	arr[1].A = 7
	fmt.Println(we.Value().A, we == weak.Make(&arr[1]))
}

func main() {
	testHandles()
}

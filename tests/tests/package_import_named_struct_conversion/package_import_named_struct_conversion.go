package main

import (
	"math/big"
	"time"
)

type LocalTime time.Time

type amount big.Int

func (a amount) negative() string {
	v := big.Int(a)
	return v.Neg(&v).String()
}

func negate(x interface{ negative() string }) string { return x.negative() }

func asTime(t LocalTime) time.Time {
	return time.Time(t)
}

func asLocal(t time.Time) LocalTime {
	return LocalTime(t)
}

func main() {
	first := LocalTime(time.Unix(11, 0).UTC())
	println("as time:", asTime(first).Unix())

	second := asLocal(time.Unix(22, 0).UTC())
	println("as local:", time.Time(second).Unix())

	a := amount(*big.NewInt(75))
	b := a
	a = amount(*big.NewInt(-12))
	println(negate(b), negate(a), negate(amount{}))
	v := big.Int(b)
	println(v.String())

	p := (*big.Int)(&a)
	p.SetInt64(9)
	println(negate(a), (*amount)(p) == &a)
	n := big.NewInt(10)
	ap := (*amount)(n)
	n.SetInt64(17)
	println(negate(*ap), (*big.Int)(ap) == n)
	var empty *amount
	println((*big.Int)(empty) == nil)
}

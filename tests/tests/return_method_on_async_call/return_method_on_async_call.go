package main

type point struct{ X, Y int }

func (p point) Add(q point) point { return point{p.X + q.X, p.Y + q.Y} }

// at receives from a channel, so that a call of it is awaited.
func at() point {
	c := make(chan point, 1)
	c <- point{35, 35}
	return <-c
}

// moved returns the result of a method of the result of an awaited call:
// the method must still be called.
func moved(from func() point) point {
	return from().Add(point{6, 0})
}

func movedFunc(from func() point) func() point {
	return func() point { return from().Add(point{6, 0}) }
}

func main() {
	p := moved(at)
	println("moved:", p.X, p.Y)
	q := movedFunc(at)()
	println("movedFunc:", q.X, q.Y)
}

package draw

// Drawer has a method that takes a nil receiver.
type Drawer struct{ Count int }

func (d *Drawer) Drawn() int {
	if d == nil {
		return -1
	}
	return d.Count
}

package window

import "github.com/s4wave/goscript/tests/tests/generic_indirect_package_receiver/draw"

type drawer interface{ Drawn() int }

// Base calls a method of its type argument.
type Base[D drawer] struct{ Draw D }

func (b *Base[D]) Drawn() int { return b.Draw.Drawn() }

// Window names draw.Drawer only in the type of its embedded field.
type Window struct{ Base[*draw.Drawer] }

func New(count int) *Window {
	return &Window{Base[*draw.Drawer]{Draw: &draw.Drawer{Count: count}}}
}

package main

type box[T any] struct {
	value T
}

func (b *box[T]) Value() T {
	return b.value
}

type holder[T any] struct {
	box[T]
}

type reader[T any] interface {
	Value() T
}

func direct[T any](b *box[T]) T {
	return b.Value()
}

func throughInterface[T any](r reader[T]) T {
	return r.Value()
}

func promoted[T any](h *holder[T]) T {
	return h.Value()
}

func methodExpression[T any](b *box[T]) T {
	value := (*box[T]).Value
	return value(b)
}

type list[T any] []T

func (l list[T]) At(i int) T { return l[i] }
func (l *list[T]) Push(v T)  { *l = append(*l, v) }

type names struct{ list[string] }
type embedded struct{ names }
type typed[U any] struct{ list[U] }

func main() {
	var n embedded
	n.Push("Ada")
	var v typed[int64]
	v.Push(34)
	println("slices:", n.At(0), v.At(0))
	b := &box[int]{value: 7}
	println("direct:", direct(b))
	println("interface:", throughInterface[int](b))
	println("promoted:", promoted(&holder[int]{box: *b}))
	println("expression:", methodExpression(b))
}

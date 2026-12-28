// Package nou returns pointers to parts of structs without importing unsafe.
package nou

type Leaf struct {
	X byte
	V [2][2]uint16
}
type Mid struct {
	N uint32
	Leaf
	L [2]Leaf
	W [3]int64
	Z [2]string
	G Gen[uint16]
	U struct {
		A byte
		Q [2]uint32
	}
}
type Gen[T any] struct {
	A T
	B [2][2]T
}

func (m *Mid) Row(i int) []uint16            { return m.L[1].V[i][:] }
func (m *Mid) RowP(i int) *[2]uint16         { return &m.L[1].V[i] }
func (m *Mid) LeafP(i int) *Leaf             { return &m.L[i] }
func (m *Mid) Emb() *Leaf                    { return &m.Leaf }
func (m *Mid) Elem(i int) *uint16            { return &m.L[1].V[i][1] }
func (m *Mid) W64(i int) *int64              { return &m.W[i] }
func (m *Mid) WS() []int64                   { return m.W[1:] }
func (m *Mid) Str(i int) *string             { return &m.Z[i] }
func (m *Mid) GenP() *Gen[uint16]            { return &m.G }
func (m *Mid) GenRow(i int) []uint16         { return m.G.B[i][:] }
func (m *Mid) Anon() *uint32                 { return &m.U.Q[1] }
func (m *Mid) Num() *uint32                  { return &m.N }
func Of(s []Mid, i int) *Mid                 { return &s[i] }
func RowOf(s []Mid, i int) []uint16          { return s[i].Leaf.V[1][:] }
func ArrRow(a *[3][4]uint16, i int) []uint16 { return a[i][1:] }
func ArrRow64(a *[3][4]int64, i int) []int64 { return a[i][1:] }

type Rower interface {
	Row(int) []uint16
	LeafP(int) *Leaf
	Elem(int) *uint16
}

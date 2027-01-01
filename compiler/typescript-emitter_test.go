package compiler

import (
	"slices"
	"testing"
)

func TestSortedStructDeclsNestedZeroValues(t *testing.T) {
	// One anonymous field constructs several local types. Visit them in
	// declaration order, still emitting each one's dependencies first.
	decls := []loweredDecl{
		{structType: &loweredStruct{name: "Outer", fields: []loweredStructField{
			{structValue: true, zero: `$.anonymousStructValue({"a": new A(), "z": new Z(), "b": new B()})`},
		}}},
		{structType: &loweredStruct{name: "Z", fields: []loweredStructField{
			{structValue: true, zero: "new Base()"},
		}}},
		{structType: &loweredStruct{name: "A"}},
		{structType: &loweredStruct{name: "B"}},
		{structType: &loweredStruct{name: "Base"}},
	}
	want := []string{"Base", "Z", "A", "B", "Outer"}
	for range 64 {
		var got []string
		for _, decl := range sortedStructDecls(decls) {
			got = append(got, decl.structType.name)
		}
		if !slices.Equal(got, want) {
			t.Fatalf("declaration order = %v, want %v", got, want)
		}
	}
}

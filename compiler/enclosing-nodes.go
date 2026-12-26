package compiler

import (
	"cmp"
	"go/ast"
	"go/token"
	"slices"
)

// enclosingNodes returns the nodes of file that contain the source from pos to
// end, or the source at pos if end is pos, the innermost node first and
// without the file itself. It reads only the declaration around pos, so its
// cost does not grow with the size of the file.
func enclosingNodes(file *ast.File, pos, end token.Pos) []ast.Node {
	// Declarations are in source order, so search for the last one that
	// starts at or before pos.
	idx, found := slices.BinarySearchFunc(file.Decls, pos, func(decl ast.Decl, pos token.Pos) int {
		return cmp.Compare(decl.Pos(), pos)
	})
	if !found {
		idx--
	}
	if idx < 0 {
		return nil
	}

	// Descend only into the nodes that contain the source.
	path := make([]ast.Node, 0, 8)
	ast.Inspect(file.Decls[idx], func(node ast.Node) bool {
		if node == nil || node.Pos() > pos || node.End() <= pos || node.End() < end {
			return false
		}
		path = append(path, node)
		return true
	})
	slices.Reverse(path)
	return path
}

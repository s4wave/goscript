package file

import (
	"sync"

	"github.com/s4wave/goscript/tests/tests/unsafe_indirect_package_field/stamp"
)

// File holds a struct of the stamp package.
type File struct {
	Mu    sync.Mutex
	Saved stamp.Stamp
	Names []string
}

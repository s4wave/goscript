package main

import (
	"io/fs"
	"testing/fstest"
)

type openOnlyFS struct {
	fsys fstest.MapFS
}

func (o openOnlyFS) Open(name string) (fs.File, error) {
	return o.fsys.Open(name)
}

func main() {
	fsys := fstest.MapFS{
		"b.txt":          {Data: []byte("b")},
		"a.txt":          {Data: []byte("a")},
		"dir/nested.txt": {Data: []byte("nested")},
	}

	entries, err := fs.ReadDir(openOnlyFS{fsys: fsys}, ".")
	if err != nil {
		println("err:", err.Error())
		return
	}
	for _, entry := range entries {
		println(entry.Name(), entry.IsDir())
	}
	// The file info of the root is a pointer to a field of the open directory.
	err = fs.WalkDir(fsys, ".", func(path string, d fs.DirEntry, err error) error {
		println(path, d.Name(), d.IsDir(), d.Type().IsDir())
		return err
	})
	println("walk err:", err == nil)
	info, err := fs.Stat(fsys, "b.txt")
	println(fs.FormatFileInfo(info), err == nil)
	matches, err := fs.Glob(fsys, "*.txt")
	println(len(matches), err == nil)
}

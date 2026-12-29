// The functions of package os return the errors of Go, which hold a system call's
// error number, and a file can be read and written from any position.
package main

import (
	"bufio"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"strings"
	"syscall"
)

func show(dir, n string, err error) {
	var pe *fs.PathError
	var en syscall.Errno
	a, e := errors.As(err, &pe), errors.As(err, &en)
	fmt.Printf("%s: %s | %T %t %t | ne=%t nd=%t inv=%t\n", n, strings.ReplaceAll(fmt.Sprint(err), dir, "$DIR"), err, a, e, errors.Is(err, fs.ErrNotExist), errors.Is(err, syscall.ENOTDIR), errors.Is(err, os.ErrInvalid))
	if a {
		fmt.Println("  ", pe.Op, strings.ReplaceAll(pe.Path, dir, "$DIR"), pe.Err, pe.Err == syscall.ENOENT)
	}
}

// testReadErrors reads files that are missing or not of the right kind.
func testReadErrors(dir, file string) {
	no := dir + "/no"
	f, err := os.Open(no)
	show(dir, "open", err)
	fmt.Println(f == nil)
	_, err = os.ReadFile(no)
	show(dir, "readfile", err)
	_, err = os.Stat(no)
	show(dir, "stat", err)
	_, err = os.Lstat(no)
	show(dir, "lstat", err)
	_, err = os.Stat(file + "/x")
	show(dir, "statnd", err)
	_, err = os.Readlink(file)
	show(dir, "readlink", err)
	_, err = os.ReadDir(no)
	show(dir, "readdir", err)
	_, err = os.ReadDir(file)
	show(dir, "readdirf", err)
	_, err = os.ReadFile(dir)
	show(dir, "readfiledir", err)
	_, err = os.DirFS(dir).Open("nope")
	show(dir, "dirfs", err)
	_, err = os.DirFS(dir).Open("../x")
	show(dir, "dirfs2", err)
	fmt.Println(syscall.ENOENT, syscall.EACCES, syscall.EINVAL)
	fmt.Println(os.NewSyscallError("x", nil), os.NewSyscallError("x", syscall.EINVAL))
}

func testErrno(dir, file string) {
	_, err := os.Stat(dir + "/no")
	var en syscall.Errno
	fmt.Println(errors.As(err, &en), en == syscall.ENOENT, int(en), uintptr(syscall.EACCES), en)
	switch en {
	case syscall.EACCES:
		fmt.Println("acces")
	case syscall.ENOENT:
		fmt.Println("noent")
	}
	var e2 error = syscall.ENOENT
	fmt.Println(e2 == error(en), errors.Is(e2, fs.ErrNotExist), errors.Is(e2, fs.ErrExist), errors.Is(syscall.EPERM, os.ErrPermission), errors.Is(syscall.ENOSYS, errors.ErrUnsupported))
	fmt.Printf("%T %v %d %x %#v %q\n", e2, e2, e2, syscall.EINVAL, e2, e2)
	to, ok := e2.(interface{ Timeout() bool })
	fmt.Println(ok && to.Timeout(), syscall.EINTR.Temporary(), syscall.ETIMEDOUT.Timeout(), syscall.Errno(0), syscall.Errno(9999))
	m := map[error]int{syscall.ENOENT: 5}
	fmt.Println(m[en])
	fmt.Println(os.IsNotExist(syscall.ENOENT), os.IsPermission(err), os.IsTimeout(syscall.ETIMEDOUT))
	pe := &fs.PathError{Op: "a", Path: "b", Err: syscall.EEXIST}
	fmt.Println(pe, os.IsExist(pe), pe.Timeout(), errors.Is(pe, syscall.EEXIST))
	le := &os.LinkError{Op: "l", Old: "o", New: "n", Err: syscall.ENOENT}
	fmt.Printf("%v %T %v\n", le, le, errors.Is(le, syscall.ENOENT))
	se := os.NewSyscallError("s", syscall.EINVAL)
	fmt.Printf("%v %T %v\n", se, se, errors.Unwrap(se))
	f, _ := os.Open(file)
	fmt.Println(f.Name() == file)
	_, err = f.ReadAt(make([]byte, 2), -1)
	show(dir, "readat", err)
	fmt.Println(f.Close())
	show(dir, "close2", f.Close())
	_, err = f.Read(make([]byte, 1))
	show(dir, "readclosed", err)
	_, err = f.Seek(0, 0)
	show(dir, "seekclosed", err)
	_, err = f.Stat()
	show(dir, "statclosed", err)
	_, err = os.Open("")
	show(dir, "empty", err)
	var nf *os.File
	show(dir, "nil", nf.Close())
}

func testSeek(dir string) {
	name := dir + "/seek"
	f, err := os.Create(name)
	fmt.Println(err)
	fmt.Println(f.WriteString("0123456789"))
	fmt.Println(f.Seek(0, 1))
	fmt.Println(f.Seek(2, 0))
	b := make([]byte, 4)
	fmt.Println(f.Read(b))
	fmt.Println(string(b))
	fmt.Println(f.Seek(1, 1))
	fmt.Println(f.WriteString("ab"))
	fmt.Println(f.Seek(-3, 2))
	fmt.Println(f.Read(b))
	fmt.Println(string(b))
	fmt.Println(f.Read(b))
	_, err = f.Seek(-1, 0)
	fmt.Println(err != nil, errors.Is(err, syscall.EINVAL))
	fmt.Println(f.WriteAt([]byte("Z"), 0))
	fmt.Println(f.ReadAt(b, 8))
	fmt.Println(f.ReadAt(b, 0))
	fmt.Println(string(b))
	fmt.Println(f.Seek(0, 0))
	all, err := io.ReadAll(f)
	fmt.Println(string(all), err)
	fi, err := f.Stat()
	fmt.Println(fi.Size(), fi.Name(), fi.Mode().IsRegular(), err)
	fmt.Println(f.Truncate(3), f.Close())
	f, err = os.OpenFile(name, os.O_APPEND|os.O_RDWR, 0)
	fmt.Println(err)
	fmt.Println(f.Seek(1, 0))
	fmt.Println(f.WriteString("end"))
	fmt.Println(f.Seek(0, 0))
	all, err = io.ReadAll(f)
	fmt.Println(string(all), err)
	fmt.Println(f.Seek(2, 0))
	var x int
	fmt.Println(fmt.Fscan(bufio.NewReader(strings.NewReader(" 42 ")), &x))
	s := bufio.NewScanner(f)
	for s.Scan() {
		fmt.Println(s.Text())
	}
	fmt.Println(f.Close())
	_, err = os.OpenFile(name, os.O_CREATE|os.O_EXCL, 0o600)
	fmt.Println(os.IsExist(err), errors.Is(err, fs.ErrExist))
}

func testAll() {
	dir, err := os.MkdirTemp("", "goscript")
	if err != nil {
		fmt.Println(err)
		return
	}
	defer os.RemoveAll(dir)
	file := dir + "/file"
	fmt.Println(os.WriteFile(file, []byte("hello"), 0o600))
	testReadErrors(dir, file)
	testErrno(dir, file)
	testSeek(dir)
}

func main() {
	testAll()
}

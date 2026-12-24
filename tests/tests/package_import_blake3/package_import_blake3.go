package main

import (
	"bytes"
	"encoding/hex"
	"hash"
	"io"

	"github.com/zeebo/blake3"
)

// main hashes inputs on each side of BLAKE3's block (64 byte), chunk (1024
// byte) and bulk (8192 byte) boundaries.
func main() {
	for _, n := range []int{0, 64, 65, 1024, 1025, 8192, 8193, 20000} {
		in := make([]byte, n)
		for i := range in {
			in[i] = byte(i*7 + 3)
		}
		sum := blake3.Sum256(in)
		key := make([]byte, 32)
		blake3.DeriveKey("goscript blake3 compliance context that is longer than one block", in, key)
		println(n, hex.EncodeToString(sum[:]), hex.EncodeToString(key))
	}

	// Streaming writes cross the same boundaries as one-shot sums.
	h := blake3.New()
	chunk := make([]byte, 1000)
	for i := 0; i < 20; i++ {
		chunk[0] = byte(i)
		h.Write(chunk)
	}
	println("stream", hex.EncodeToString(h.Sum(nil)))

	// A digest reads and seeks past the default size, unmoved by later writes.
	d := h.Digest()
	h.WriteString("more")
	out := make([]byte, 40)
	pos, err := d.Seek(100, io.SeekStart)
	d.Read(out)
	println("seek", pos, err == nil, hex.EncodeToString(out))
	pos, err = d.Seek(-140, io.SeekCurrent)
	d.Read(out)
	println("back", pos, err == nil, hex.EncodeToString(out))

	// A Hasher works as a hash.Hash, and a keyed one keeps its key on Reset.
	keyed, err := blake3.NewKeyed(make([]byte, 32))
	println("keyed", err == nil)
	var std hash.Hash = keyed
	std.Write([]byte("abc"))
	first := std.Sum(nil)
	std.Reset()
	std.Write([]byte("abc"))
	println("reset", bytes.Equal(first, std.Sum(nil)), std.Size(), std.BlockSize())
	_, err = blake3.NewKeyed(make([]byte, 31))
	println("short key", err != nil)
}

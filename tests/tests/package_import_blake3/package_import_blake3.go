package main

import (
	"encoding/hex"

	"github.com/zeebo/blake3"
)

// main hashes inputs on each side of BLAKE3's block (64 byte), chunk (1024
// byte) and bulk (8192 byte) boundaries, where zeebo/blake3 switches between
// its unsafe chain-vector and string-header paths.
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
}

// Ed25519 signs with contexts and hashes, and ecdh refuses points of low order
// and wrong keys, as in Go.
package main

import (
	"bytes"
	"crypto"
	"crypto/ecdh"
	"crypto/ed25519"
	"crypto/sha512"
	"encoding/hex"
	"fmt"
)

func testEd25519() {
	key := ed25519.NewKeyFromSeed([]byte("0123456789abcdef0123456789abcdef"))
	pub := key.Public().(ed25519.PublicKey)
	msg := []byte("message")
	sum := sha512.Sum512(msg)
	fmt.Printf("%x\n%x\n", []byte(pub), ed25519.Sign(key, msg))
	for _, o := range []*ed25519.Options{{}, {Context: "ctx"}, {Hash: crypto.SHA512}, {Hash: crypto.SHA512, Context: "ctx"}, {Hash: crypto.SHA256}, {Context: string(make([]byte, 256))}} {
		in := msg
		if o.Hash != 0 {
			in = sum[:]
		}
		sig, err := key.Sign(nil, in, o)
		fmt.Printf("%x %v\n", sig, err)
		if err != nil {
			fmt.Println(ed25519.VerifyWithOptions(pub, in, make([]byte, 64), o))
			continue
		}
		fmt.Println(ed25519.VerifyWithOptions(pub, in, sig, o), ed25519.Verify(pub, msg, sig))
		fmt.Println(ed25519.VerifyWithOptions(pub, in, sig, &ed25519.Options{Hash: o.Hash, Context: "other"}))
		sig[3] ^= 1
		fmt.Println(ed25519.VerifyWithOptions(pub, in, sig, o))
	}
	_, err := key.Sign(nil, msg, crypto.SHA512)
	fmt.Println(err)
}

func testX25519() {
	c := ecdh.X25519()
	a, _ := c.NewPrivateKey(bytes.Repeat([]byte{7}, 32))
	b, _ := c.NewPrivateKey(bytes.Repeat([]byte{9}, 32))
	s1, err1 := a.ECDH(b.PublicKey())
	s2, err2 := b.ECDH(a.PublicKey())
	fmt.Printf("%x %v %v %v\n", s1, bytes.Equal(s1, s2), err1, err2)
	for _, h := range []string{
		"0000000000000000000000000000000000000000000000000000000000000000",
		"0100000000000000000000000000000000000000000000000000000000000000",
		"e0eb7a7c3b41b8ae1656e3faf19fc46ada098deb9c32b1fd866205165f49b800",
		"5f9c95bca3508c24b1d0b1559c83ef5b04445cc4581c8e86d8224eddd09f1157",
		"ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f",
		"edffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f",
		"eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f",
	} {
		raw, _ := hex.DecodeString(h)
		p, err := c.NewPublicKey(raw)
		if err != nil {
			fmt.Println(err)
			continue
		}
		s, err := a.ECDH(p)
		fmt.Println(s, err)
	}
	p256, err := ecdh.P256().NewPrivateKey(bytes.Repeat([]byte{7}, 32))
	fmt.Println(err)
	_, err = a.ECDH(p256.PublicKey())
	fmt.Println(err)
	_, err = c.NewPublicKey(make([]byte, 31))
	fmt.Println(err)
	_, err = ecdh.P256().NewPrivateKey(make([]byte, 32))
	fmt.Println(err)
}

func main() {
	testEd25519()
	testX25519()
}

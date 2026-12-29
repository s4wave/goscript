// The CBC, CTR, OFB, CFB and GCM modes of crypto/cipher work with any block
// cipher, stream in pieces, and refuse wrong sizes and tags, as in Go.
package main

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/des"
	"fmt"
)

// wrapped is a block cipher of the program.
type wrapped struct{ cipher.Block }

func (w wrapped) Encrypt(dst, src []byte) { w.Block.Encrypt(dst, src) }

func must(b cipher.Block, err error) cipher.Block {
	if err != nil {
		panic(err)
	}
	return b
}

func try(name string, f func()) {
	defer func() { fmt.Println(name, recover()) }()
	f()
}

func testModes() {
	key := []byte("0123456789abcdef")
	text := []byte("exactly 48 bytes of text, for three AES blocks..")
	for name, b := range map[string]cipher.Block{"aes": must(aes.NewCipher(key))} {
		for _, b := range []cipher.Block{b, wrapped{b}, must(des.NewTripleDESCipher(append(key, key[:8]...)))} {
			iv := []byte("fedcba9876543210")[:b.BlockSize()]
			out := make([]byte, len(text))
			cipher.NewCBCEncrypter(b, iv).CryptBlocks(out, text)
			fmt.Printf("%s cbc %x\n", name, out)
			cipher.NewCBCDecrypter(b, iv).CryptBlocks(out, out)
			fmt.Println(bytes.Equal(out, text))
			for i, s := range []cipher.Stream{cipher.NewCTR(b, iv), cipher.NewOFB(b, iv), cipher.NewCFBEncrypter(b, iv)} {
				s.XORKeyStream(out[:5], text[:5])
				s.XORKeyStream(out[5:39], text[5:39])
				s.XORKeyStream(out[39:], text[39:])
				fmt.Printf("%d %x\n", i, out)
			}
			cipher.NewCFBDecrypter(b, iv).XORKeyStream(out, out)
			fmt.Println(bytes.Equal(out, text))
		}
	}
}

func testGCM() {
	b := must(aes.NewCipher([]byte("0123456789abcdef01234567")))
	text, data := []byte("some text to seal"), []byte("more data")
	show := func(a cipher.AEAD, err error) {
		if err != nil {
			fmt.Println(err)
			return
		}
		nonce := make([]byte, a.NonceSize())
		for i := range nonce {
			nonce[i] = byte(i)
		}
		sealed := a.Seal([]byte("head"), nonce, text, data)
		fmt.Printf("%d %d %x\n", a.NonceSize(), a.Overhead(), sealed)
		out, err := a.Open(nil, nonce, sealed[4:], data)
		fmt.Printf("%q %v\n", out, err)
		sealed[6] ^= 1
		out, err = a.Open(nil, nonce, sealed[4:], data)
		fmt.Println(out, err)
		_, err = a.Open(nil, nonce, sealed[4:8], data)
		fmt.Println(err)
		try("nonce", func() { a.Seal(nil, nonce[1:], text, nil) })
	}
	show(cipher.NewGCM(b))
	show(cipher.NewGCM(wrapped{b}))
	show(cipher.NewGCMWithNonceSize(b, 16))
	show(cipher.NewGCMWithTagSize(b, 13))
	show(cipher.NewGCMWithTagSize(b, 3))
	show(cipher.NewGCM(must(des.NewCipher([]byte("8 bytes!")))))
	r, err := cipher.NewGCMWithRandomNonce(b)
	sealed := r.Seal(nil, nil, text, data)
	out, openErr := r.Open(nil, nil, sealed, data)
	fmt.Printf("%d %d %d %v %q %v\n", r.NonceSize(), r.Overhead(), len(sealed), err, out, openErr)
}

func testSizes() {
	b := must(aes.NewCipher(make([]byte, 16)))
	buf := make([]byte, 64)
	try("iv cbc", func() { cipher.NewCBCEncrypter(b, buf[:15]) })
	try("iv ctr", func() { cipher.NewCTR(b, buf[:17]) })
	try("iv cfb", func() { cipher.NewCFBDecrypter(b, nil) })
	try("blocks", func() { cipher.NewCBCEncrypter(b, buf[:16]).CryptBlocks(buf, buf[:17]) })
	try("short", func() { cipher.NewCBCDecrypter(b, buf[:16]).CryptBlocks(buf[:16], buf[:32]) })
	try("overlap", func() { cipher.NewCBCEncrypter(b, buf[:16]).CryptBlocks(buf[1:], buf[:32]) })
	try("stream", func() { cipher.NewCTR(b, buf[:16]).XORKeyStream(buf[:3], buf[:4]) })
	try("stream overlap", func() { cipher.NewOFB(b, buf[:16]).XORKeyStream(buf[1:], buf[:32]) })
	try("block", func() { b.Encrypt(buf, buf[:15]) })
	_, err := aes.NewCipher(buf[:15])
	_, ok := err.(aes.KeySizeError)
	fmt.Println(err, ok)
	_, err = des.NewCipher(buf[:7])
	fmt.Println(err)
}

func main() {
	testModes()
	testGCM()
	testSizes()
}

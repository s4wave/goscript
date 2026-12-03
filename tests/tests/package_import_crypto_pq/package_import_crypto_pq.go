package main

import (
	"bytes"
	"crypto/mldsa"
	"crypto/mlkem"
	"crypto/sha3"
)

func main() {
	// Verify SHA3-256 and SHAKE128/256 one-shot and streaming behavior.
	s256 := sha3.Sum256([]byte("abc"))
	println("sha3-256 len", len(s256), "first", s256[0], "last", s256[31])

	h := sha3.New256()
	h.Write([]byte("a"))
	h.Write([]byte("bc"))
	println("sha3-256 stream eq", bytes.Equal(h.Sum(nil), s256[:]))

	shake := sha3.NewSHAKE128()
	shake.Write([]byte("pq-test"))
	part1 := make([]byte, 16)
	part2 := make([]byte, 16)
	shake.Read(part1)
	shake.Read(part2)
	full := sha3.SumSHAKE128([]byte("pq-test"), 32)
	combined := append(part1, part2...)
	println("shake128 eq", bytes.Equal(combined, full))

	// Verify ML-KEM-768 deterministic keygen + encapsulate/decapsulate round-trip.
	var kemSeed [mlkem.SeedSize]byte
	for i := range kemSeed {
		kemSeed[i] = byte(i + 1)
	}
	dk, err := mlkem.NewDecapsulationKey768(kemSeed[:])
	println("mlkem768 keygen ok", err == nil)
	ekBytes := dk.EncapsulationKey().Bytes()
	println("mlkem768 ek len", len(ekBytes), "first", ekBytes[0], "last", ekBytes[len(ekBytes)-1])
	ek, err := mlkem.NewEncapsulationKey768(ekBytes)
	println("mlkem768 parse ek ok", err == nil)
	ss1, ct := ek.Encapsulate()
	ss2, err := dk.Decapsulate(ct)
	println("mlkem768 decap ok", err == nil, "ss eq", bytes.Equal(ss1, ss2), "ct len", len(ct))

	// Verify ML-DSA-65 deterministic keygen + sign/verify round-trip.
	var dsaSeed [mldsa.PrivateKeySize]byte
	for i := range dsaSeed {
		dsaSeed[i] = byte(i + 42)
	}
	sk, err := mldsa.NewPrivateKey(mldsa.MLDSA65(), dsaSeed[:])
	println("mldsa65 keygen ok", err == nil)
	pkBytes := sk.PublicKey().Bytes()
	println("mldsa65 pk len", len(pkBytes), "first", pkBytes[0], "last", pkBytes[len(pkBytes)-1])
	msg := []byte("spacewave post-quantum signature")
	sig, err := sk.Sign(nil, msg, nil)
	println("mldsa65 sign ok", err == nil, "sig len", len(sig))
	pk, err := mldsa.NewPublicKey(mldsa.MLDSA65(), pkBytes)
	println("mldsa65 parse pk ok", err == nil)
	println("mldsa65 verify ok", mldsa.Verify(pk, msg, sig, nil) == nil)
	println("mldsa65 tamper rejected", mldsa.Verify(pk, []byte("tampered"), sig, nil) != nil)
}

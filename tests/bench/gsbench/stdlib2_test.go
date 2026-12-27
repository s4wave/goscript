package gsbench

import (
	"bufio"
	"bytes"
	"encoding/base64"
	"encoding/hex"
	"io"
	"math/big"
	"path"
	"path/filepath"
	"sort"
	"strings"
	"testing"
)

// These benchmarks measure small operations of the packages that programs
// call often, and streams that pass their data on in pieces.

var (
	stdPaths = []string{
		"a/b/c", "/usr/local/lib/../bin/./tool", "a//b/../c/", "../../x/y.txt",
		"/", "", "github.com/s4wave/goscript/gs/path/path.ts",
	}
	stdSorted = func() []int {
		ints := make([]int, 1000)
		for i := range ints {
			ints[i] = i * 3
		}
		return ints
	}()

	stdBigA, _ = new(big.Int).SetString(strings.Repeat("123456789", 12), 10)
	stdBigB, _ = new(big.Int).SetString(strings.Repeat("987654321", 7), 10)
	stdBigP, _ = new(big.Int).SetString("fffffffffffffffffffffffffffffffeffffffffffffffff", 16)
)

func BenchmarkStdHexEncodeShort(b *testing.B) {
	id := stdBytes[:16]
	for range b.N {
		stdSinkString = hex.EncodeToString(id)
	}
}

func BenchmarkStdHexDecodeShort(b *testing.B) {
	text := hex.EncodeToString(stdBytes[:16])
	for range b.N {
		stdSinkBytes, _ = hex.DecodeString(text)
	}
}

func BenchmarkStdHexDumper(b *testing.B) {
	for range b.N {
		stdSinkString = hex.Dump(stdBytes[:256])
	}
}

func BenchmarkStdBase64EncodeShort(b *testing.B) {
	id := stdBytes[:16]
	for range b.N {
		stdSinkString = base64.RawURLEncoding.EncodeToString(id)
	}
}

func BenchmarkStdBase64DecodeShort(b *testing.B) {
	text := base64.RawURLEncoding.EncodeToString(stdBytes[:16])
	for range b.N {
		stdSinkBytes, _ = base64.RawURLEncoding.DecodeString(text)
	}
}

func BenchmarkStdBase64Stream(b *testing.B) {
	for range b.N {
		var buf bytes.Buffer
		w := base64.NewEncoder(base64.StdEncoding, &buf)
		_, _ = w.Write(stdBytes)
		_ = w.Close()
		data, _ := io.ReadAll(base64.NewDecoder(base64.StdEncoding, &buf))
		stdSinkInt = len(data)
	}
}

func BenchmarkStdPathClean(b *testing.B) {
	for range b.N {
		for _, p := range stdPaths {
			stdSinkString = path.Clean(p)
		}
	}
}

func BenchmarkStdPathJoin(b *testing.B) {
	for range b.N {
		stdSinkString = path.Join("a/b", "../c", "", "d.txt")
	}
}

func BenchmarkStdPathParts(b *testing.B) {
	for range b.N {
		for _, p := range stdPaths {
			stdSinkInt = len(path.Base(p)) + len(path.Dir(p)) + len(path.Ext(p))
		}
	}
}

func BenchmarkStdPathMatch(b *testing.B) {
	for range b.N {
		stdSinkBool, _ = path.Match("*/[a-m]*/?s4*/*.go", "github.com/bbs/xs4wave/main.go")
	}
}

func BenchmarkStdFilepathClean(b *testing.B) {
	for range b.N {
		for _, p := range stdPaths {
			stdSinkString = filepath.Clean(p)
		}
	}
}

func BenchmarkStdFilepathJoin(b *testing.B) {
	for range b.N {
		stdSinkString = filepath.Join("a/b", "../c", "", "d.txt")
	}
}

func BenchmarkStdSortSearch(b *testing.B) {
	for i := range b.N {
		x := i % 3000
		stdSinkInt = sort.Search(len(stdSorted), func(i int) bool { return stdSorted[i] >= x })
	}
}

func BenchmarkStdSortSearchInts(b *testing.B) {
	for i := range b.N {
		stdSinkInt = sort.SearchInts(stdSorted, i%3000)
	}
}

func BenchmarkStdSortFind(b *testing.B) {
	for i := range b.N {
		x := i % 3000
		stdSinkInt, stdSinkBool = sort.Find(len(stdSorted), func(i int) int { return x - stdSorted[i] })
	}
}

func BenchmarkStdSortIntsAreSorted(b *testing.B) {
	for range b.N {
		stdSinkBool = sort.IntsAreSorted(stdSorted)
	}
}

func BenchmarkStdSortReverse(b *testing.B) {
	ints := make([]int, len(stdInts))
	for range b.N {
		copy(ints, stdInts)
		sort.Sort(sort.Reverse(sort.IntSlice(ints)))
	}
}

func BenchmarkStdSortSliceStable(b *testing.B) {
	type item struct{ key, seq int }
	items := make([]item, len(stdInts))
	for range b.N {
		for i, v := range stdInts {
			items[i] = item{v % 100, i}
		}
		sort.SliceStable(items, func(i, j int) bool { return items[i].key < items[j].key })
	}
}

func BenchmarkStdIOCopy(b *testing.B) {
	for range b.N {
		n, _ := io.Copy(io.Discard, io.LimitReader(bytes.NewReader(stdBytes), 4000))
		stdSinkBool = n == 0
	}
}

func BenchmarkStdIOReadAllLarge(b *testing.B) {
	data := bytes.Repeat(stdBytes, 60)
	b.ResetTimer()
	for range b.N {
		out, _ := io.ReadAll(bytes.NewReader(data))
		stdSinkInt = len(out)
	}
}

func BenchmarkStdIOSectionRead(b *testing.B) {
	chunk := make([]byte, 64)
	for range b.N {
		r := io.NewSectionReader(bytes.NewReader(stdBytes), 100, 4000)
		n := 0
		for {
			m, err := r.Read(chunk)
			n += m
			if err != nil {
				break
			}
		}
		stdSinkInt = n
	}
}

func BenchmarkStdIOMultiTee(b *testing.B) {
	chunk := make([]byte, 64)
	for range b.N {
		r := io.TeeReader(io.MultiReader(strings.NewReader(stdText), bytes.NewReader(stdBytes)), io.MultiWriter(io.Discard, io.Discard))
		n := 0
		for {
			m, err := r.Read(chunk)
			n += m
			if err != nil {
				break
			}
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioWriteBytes(b *testing.B) {
	word := []byte("hello world ")
	for range b.N {
		w := bufio.NewWriter(io.Discard)
		for range 200 {
			_, _ = w.Write(word)
		}
		_ = w.Flush()
	}
}

func BenchmarkStdBufioScannerRunes(b *testing.B) {
	for range b.N {
		s := bufio.NewScanner(strings.NewReader(stdUTF8[:1000]))
		s.Split(bufio.ScanRunes)
		n := 0
		for s.Scan() {
			n++
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBigArith(b *testing.B) {
	var x, y, q, r big.Int
	for range b.N {
		x.Mul(stdBigA, stdBigB)
		y.Add(&x, stdBigA)
		q.QuoRem(&y, stdBigB, &r)
		stdSinkInt = r.Cmp(&q)
	}
}

func BenchmarkStdBigSmallArith(b *testing.B) {
	x, one, m := big.NewInt(1), big.NewInt(1), big.NewInt(1000003)
	for range b.N {
		x.Add(x, one)
		x.Mul(x, x)
		x.Mod(x, m)
	}
	stdSinkInt = x.Sign()
}

func BenchmarkStdBigExpMod(b *testing.B) {
	e := new(big.Int).Sub(stdBigP, big.NewInt(2))
	var z big.Int
	for range b.N {
		z.Exp(stdBigA, e, stdBigP)
	}
	stdSinkInt = z.BitLen()
}

func BenchmarkStdBigText(b *testing.B) {
	for range b.N {
		stdSinkString = stdBigA.String()
	}
}

func BenchmarkStdBigText62(b *testing.B) {
	for range b.N {
		stdSinkString = stdBigA.Text(62)
	}
}

func BenchmarkStdBigSetString(b *testing.B) {
	text := stdBigA.String()
	var z big.Int
	for range b.N {
		_, stdSinkBool = z.SetString(text, 10)
	}
}

func BenchmarkStdBigSetStringHex(b *testing.B) {
	text := stdBigA.Text(16)
	var z big.Int
	for range b.N {
		_, stdSinkBool = z.SetString(text, 16)
	}
}

func BenchmarkStdBigBytes(b *testing.B) {
	var z big.Int
	for range b.N {
		stdSinkBytes = stdBigP.Bytes()
		z.SetBytes(stdSinkBytes)
	}
}

func BenchmarkStdBigFillBytes(b *testing.B) {
	buf := make([]byte, 32)
	for range b.N {
		stdBigP.FillBytes(buf)
	}
}

func BenchmarkStdBigBits(b *testing.B) {
	for range b.N {
		z := new(big.Int).Set(stdBigA)
		stdSinkInt = len(z.Bits()) + z.BitLen()
	}
}

func BenchmarkStdBigSqrt(b *testing.B) {
	var z big.Int
	for range b.N {
		z.Sqrt(stdBigA)
	}
}

func BenchmarkStdBigModInverse(b *testing.B) {
	var z big.Int
	for range b.N {
		z.ModInverse(stdBigA, stdBigP)
	}
}

func BenchmarkStdBigProbablyPrime(b *testing.B) {
	for range b.N {
		stdSinkBool = stdBigP.ProbablyPrime(5)
	}
}

func BenchmarkStdBigRat(b *testing.B) {
	x, y := big.NewRat(355, 113), big.NewRat(22, 7)
	var z big.Rat
	for range b.N {
		z.Add(x, y)
		z.Mul(&z, y)
		stdSinkString = z.FloatString(10)
	}
}

func BenchmarkStdBigFloat(b *testing.B) {
	x, y := big.NewFloat(1.5), big.NewFloat(2.25)
	var z big.Float
	for range b.N {
		z.Mul(x, y)
		z.Quo(&z, x)
		stdSinkString = z.Text('g', 20)
	}
}

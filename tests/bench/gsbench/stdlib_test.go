package gsbench

import (
	"bufio"
	"bytes"
	"encoding/base64"
	"encoding/binary"
	"encoding/csv"
	"encoding/hex"
	"hash/crc32"
	"hash/fnv"
	"io"
	"maps"
	"regexp"
	"slices"
	"sort"
	"strconv"
	"strings"
	"sync"
	"testing"
	"unicode/utf8"
)

// The Std benchmarks call the packages of the standard library that programs
// use most, on inputs of a few kilobytes.

var (
	stdText  = strings.Repeat("The quick brown fox, jumps over 13 lazy dogs.\n", 100)
	stdBytes = []byte(stdText)
	stdUTF8  = strings.Repeat("naïve café 世界 ", 200)
	stdInts  = func() []int {
		ints := make([]int, 1000)
		for i := range ints {
			ints[i] = i * 7919 % 1009
		}
		return ints
	}()

	// The numbers vary so that an engine cannot fold a conversion of one.
	stdFloats = func() []float64 {
		floats := make([]float64, 100)
		for i := range floats {
			floats[i] = float64(i*7919%1009) / 64
		}
		return floats
	}()
	stdFloatTexts = stdFloatStrings('g', -1)
	stdExpTexts   = stdFloatStrings('e', 8)
	stdIntTexts   = func() []string {
		texts := make([]string, 100)
		for i := range texts {
			texts[i] = strconv.Itoa((i - 50) * 7919)
		}
		return texts
	}()
	stdLongTexts = func() []string {
		texts := make([]string, 100)
		for i := range texts {
			texts[i] = strconv.Itoa((i - 50) * 123456789012345678)
		}
		return texts
	}()

	stdSinkInt    int
	stdSinkBool   bool
	stdSinkString string
	stdSinkBytes  []byte
)

// stdFloatStrings formats stdFloats.
func stdFloatStrings(format byte, prec int) []string {
	texts := make([]string, len(stdFloats))
	for i, f := range stdFloats {
		texts[i] = strconv.FormatFloat(f, format, prec, 64)
	}
	return texts
}

func BenchmarkStdBytesIndexByte(b *testing.B) {
	for range b.N {
		rest, n := stdBytes, 0
		for {
			i := bytes.IndexByte(rest, '\n')
			if i < 0 {
				break
			}
			rest = rest[i+1:]
			n++
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBytesIndex(b *testing.B) {
	sep := []byte("missing word")
	for range b.N {
		stdSinkInt = bytes.Index(stdBytes, sep)
	}
}

func BenchmarkStdBytesEqual(b *testing.B) {
	other := bytes.Clone(stdBytes)
	for range b.N {
		stdSinkBool = bytes.Equal(stdBytes, other)
	}
}

func BenchmarkStdBytesCompare(b *testing.B) {
	other := bytes.Clone(stdBytes)
	for range b.N {
		stdSinkInt = bytes.Compare(stdBytes, other)
	}
}

func BenchmarkStdBytesSplit(b *testing.B) {
	sep := []byte("\n")
	for range b.N {
		stdSinkInt = len(bytes.Split(stdBytes, sep))
	}
}

func BenchmarkStdBytesFields(b *testing.B) {
	for range b.N {
		stdSinkInt = len(bytes.Fields(stdBytes))
	}
}

func BenchmarkStdBytesTrimSpace(b *testing.B) {
	line := []byte("   some words   ")
	for range b.N {
		stdSinkInt = len(bytes.TrimSpace(line))
	}
}

func BenchmarkStdBytesToUpper(b *testing.B) {
	for range b.N {
		stdSinkBytes = bytes.ToUpper(stdBytes)
	}
}

func BenchmarkStdBytesReplaceAll(b *testing.B) {
	from, to := []byte("fox"), []byte("wolf")
	for range b.N {
		stdSinkBytes = bytes.ReplaceAll(stdBytes, from, to)
	}
}

func BenchmarkStdBytesBufferWriteByte(b *testing.B) {
	var buf bytes.Buffer
	for range b.N {
		buf.Reset()
		for i := range 1000 {
			buf.WriteByte(byte(i))
		}
		stdSinkInt = buf.Len()
	}
}

func BenchmarkStdBytesBufferWrite(b *testing.B) {
	var buf bytes.Buffer
	word := []byte("hello ")
	for range b.N {
		buf.Reset()
		for range 200 {
			buf.Write(word)
			buf.WriteString("world ")
			buf.WriteRune('世')
		}
		stdSinkInt = buf.Len()
	}
}

func BenchmarkStdBytesBufferReadString(b *testing.B) {
	for range b.N {
		buf := bytes.NewBuffer(stdBytes)
		n := 0
		for {
			line, err := buf.ReadString('\n')
			n += len(line)
			if err != nil {
				break
			}
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBytesBufferReadRune(b *testing.B) {
	text := []byte(stdUTF8)
	for range b.N {
		buf := bytes.NewBuffer(text)
		n := 0
		for {
			c, _, err := buf.ReadRune()
			if err != nil {
				break
			}
			n += int(c)
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBytesBufferRead(b *testing.B) {
	chunk := make([]byte, 16)
	for range b.N {
		buf := bytes.NewBuffer(stdBytes)
		n := 0
		for {
			m, err := buf.Read(chunk)
			if err != nil {
				break
			}
			n += m
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBytesReaderReadByte(b *testing.B) {
	for range b.N {
		r := bytes.NewReader(stdBytes)
		n := 0
		for {
			c, err := r.ReadByte()
			if err != nil {
				break
			}
			n += int(c)
		}
		stdSinkInt = n
	}
}

func BenchmarkStdStringsSplit(b *testing.B) {
	for range b.N {
		stdSinkInt = len(strings.Split(stdText, " "))
	}
}

func BenchmarkStdStringsFields(b *testing.B) {
	for range b.N {
		stdSinkInt = len(strings.Fields(stdText))
	}
}

func BenchmarkStdStringsContains(b *testing.B) {
	for range b.N {
		stdSinkBool = strings.Contains(stdText, "missing word")
	}
}

func BenchmarkStdStringsToUpper(b *testing.B) {
	for range b.N {
		stdSinkString = strings.ToUpper(stdText)
	}
}

func BenchmarkStdStringsToLowerUTF8(b *testing.B) {
	for range b.N {
		stdSinkString = strings.ToLower(stdUTF8)
	}
}

func BenchmarkStdStringsEqualFold(b *testing.B) {
	upper := strings.ToUpper(stdText)
	for range b.N {
		stdSinkBool = strings.EqualFold(stdText, upper)
	}
}

func BenchmarkStdStringsReplacer(b *testing.B) {
	r := strings.NewReplacer("<", "&lt;", ">", "&gt;", "fox", "cat")
	for range b.N {
		stdSinkString = r.Replace(stdText)
	}
}

func BenchmarkStdStringsReplaceAll(b *testing.B) {
	for range b.N {
		stdSinkString = strings.ReplaceAll(stdText, "fox", "wolf")
	}
}

func BenchmarkStdStringsMap(b *testing.B) {
	rot := func(r rune) rune {
		if r >= 'a' && r <= 'z' {
			return 'a' + (r-'a'+13)%26
		}
		return r
	}
	for range b.N {
		stdSinkString = strings.Map(rot, stdText)
	}
}

func BenchmarkStdStringsTrimSpace(b *testing.B) {
	for range b.N {
		stdSinkString = strings.TrimSpace("   some words   ")
	}
}

func BenchmarkStdStringsTrim(b *testing.B) {
	for range b.N {
		stdSinkString = strings.Trim("\"'some words'\"", "\"'")
	}
}

func BenchmarkStdStringsIndexAny(b *testing.B) {
	for range b.N {
		stdSinkInt = strings.IndexAny(stdText, "<>&")
	}
}

func BenchmarkStdStringsReaderReadRune(b *testing.B) {
	for range b.N {
		r := strings.NewReader(stdUTF8)
		n := 0
		for {
			c, _, err := r.ReadRune()
			if err != nil {
				break
			}
			n += int(c)
		}
		stdSinkInt = n
	}
}

func BenchmarkStdStringsBuilderWriteByte(b *testing.B) {
	for range b.N {
		var sb strings.Builder
		for i := range 1000 {
			sb.WriteByte(byte('a' + i%26))
		}
		stdSinkString = sb.String()
	}
}

func BenchmarkStdBufioScannerLines(b *testing.B) {
	for range b.N {
		s := bufio.NewScanner(strings.NewReader(stdText))
		n := 0
		for s.Scan() {
			n += len(s.Text())
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioScannerWords(b *testing.B) {
	for range b.N {
		s := bufio.NewScanner(bytes.NewReader(stdBytes))
		s.Split(bufio.ScanWords)
		n := 0
		for s.Scan() {
			n++
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioReadString(b *testing.B) {
	for range b.N {
		r := bufio.NewReader(strings.NewReader(stdText))
		n := 0
		for {
			line, err := r.ReadString('\n')
			n += len(line)
			if err != nil {
				break
			}
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioReadByte(b *testing.B) {
	for range b.N {
		r := bufio.NewReader(bytes.NewReader(stdBytes))
		n := 0
		for {
			c, err := r.ReadByte()
			if err != nil {
				break
			}
			n += int(c)
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioReadRune(b *testing.B) {
	for range b.N {
		r := bufio.NewReader(strings.NewReader(stdUTF8))
		n := 0
		for {
			c, _, err := r.ReadRune()
			if err != nil {
				break
			}
			n += int(c)
		}
		stdSinkInt = n
	}
}

func BenchmarkStdBufioWriter(b *testing.B) {
	for range b.N {
		w := bufio.NewWriter(io.Discard)
		for range 200 {
			w.WriteString("hello ")
			w.WriteByte('x')
			w.WriteRune('世')
		}
		w.Flush()
	}
}

func BenchmarkStdIOReadAll(b *testing.B) {
	for range b.N {
		data, _ := io.ReadAll(strings.NewReader(stdText))
		stdSinkInt = len(data)
	}
}

func BenchmarkStdIOReadFull(b *testing.B) {
	chunk := make([]byte, 64)
	for range b.N {
		r := bytes.NewReader(stdBytes)
		n := 0
		for {
			m, err := io.ReadFull(r, chunk)
			n += m
			if err != nil {
				break
			}
		}
		stdSinkInt = n
	}
}

func BenchmarkStdIOLimitedRead(b *testing.B) {
	chunk := make([]byte, 64)
	for range b.N {
		r := io.LimitReader(bytes.NewReader(stdBytes), 4000)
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

func BenchmarkStdHexEncode(b *testing.B) {
	for range b.N {
		stdSinkString = hex.EncodeToString(stdBytes)
	}
}

func BenchmarkStdHexDecode(b *testing.B) {
	text := hex.EncodeToString(stdBytes)
	for range b.N {
		stdSinkBytes, _ = hex.DecodeString(text)
	}
}

func BenchmarkStdBase64Encode(b *testing.B) {
	for range b.N {
		stdSinkString = base64.StdEncoding.EncodeToString(stdBytes)
	}
}

func BenchmarkStdBase64Decode(b *testing.B) {
	text := base64.StdEncoding.EncodeToString(stdBytes)
	for range b.N {
		stdSinkBytes, _ = base64.StdEncoding.DecodeString(text)
	}
}

func BenchmarkStdBinaryLittleEndian(b *testing.B) {
	buf := make([]byte, 8*128)
	for range b.N {
		for i := range 128 {
			binary.LittleEndian.PutUint64(buf[i*8:], uint64(i)*0x0102030405060708)
		}
		var sum uint64
		for i := range 128 {
			sum += binary.LittleEndian.Uint64(buf[i*8:])
		}
		stdSinkBool = sum == 0
	}
}

func BenchmarkStdBinaryUvarint(b *testing.B) {
	var buf []byte
	for range b.N {
		buf = buf[:0]
		for i := range 256 {
			buf = binary.AppendUvarint(buf, uint64(i)*uint64(i)*12345)
		}
		n := 0
		for rest := buf; len(rest) != 0; {
			_, size := binary.Uvarint(rest)
			rest = rest[size:]
			n++
		}
		stdSinkInt = n
	}
}

func BenchmarkStdCSVRead(b *testing.B) {
	text := strings.Repeat("one,two,\"three, four\",5\n", 100)
	for range b.N {
		records, _ := csv.NewReader(strings.NewReader(text)).ReadAll()
		stdSinkInt = len(records)
	}
}

func BenchmarkStdCRC32(b *testing.B) {
	for range b.N {
		stdSinkInt = int(crc32.ChecksumIEEE(stdBytes))
	}
}

func BenchmarkStdFNV64a(b *testing.B) {
	for range b.N {
		h := fnv.New64a()
		h.Write(stdBytes)
		stdSinkBool = h.Sum64() == 0
	}
}

func BenchmarkStdRegexpMatch(b *testing.B) {
	re := regexp.MustCompile(`[a-z]+ing\d+`)
	for range b.N {
		stdSinkBool = re.MatchString(stdText)
	}
}

func BenchmarkStdRegexpFindAll(b *testing.B) {
	re := regexp.MustCompile(`\b\w+o\w*\b`)
	for range b.N {
		stdSinkInt = len(re.FindAllString(stdText, -1))
	}
}

func BenchmarkStdRegexpReplace(b *testing.B) {
	re := regexp.MustCompile(`(\w+) (\d+)`)
	for range b.N {
		stdSinkString = re.ReplaceAllString(stdText, "$2 $1")
	}
}

func BenchmarkStdRegexpFindBytes(b *testing.B) {
	re := regexp.MustCompile(`\d+`)
	for range b.N {
		stdSinkInt = len(re.FindAllIndex(stdBytes, -1))
	}
}

func BenchmarkStdStrconvItoa(b *testing.B) {
	for range b.N {
		for i := range 100 {
			stdSinkString = strconv.Itoa(i * 12345)
		}
	}
}

func BenchmarkStdStrconvAtoi(b *testing.B) {
	for range b.N {
		stdSinkInt, _ = strconv.Atoi("1234567")
	}
}

func BenchmarkStdStrconvParseFloat(b *testing.B) {
	for range b.N {
		f, _ := strconv.ParseFloat("3.14159265", 64)
		stdSinkBool = f == 0
	}
}

func BenchmarkStdStrconvParseFloats(b *testing.B) {
	for range b.N {
		for _, v := range stdFloatTexts {
			f, _ := strconv.ParseFloat(v, 64)
			stdSinkBool = f == 0
		}
	}
}

func BenchmarkStdStrconvParseFloatExp(b *testing.B) {
	for range b.N {
		for _, v := range stdExpTexts {
			f, _ := strconv.ParseFloat(v, 64)
			stdSinkBool = f == 0
		}
	}
}

func BenchmarkStdStrconvParseInt(b *testing.B) {
	for range b.N {
		for _, v := range stdIntTexts {
			n, _ := strconv.ParseInt(v, 10, 64)
			stdSinkBool = n == 0
		}
	}
}

func BenchmarkStdStrconvParseIntLong(b *testing.B) {
	for range b.N {
		for _, v := range stdLongTexts {
			n, _ := strconv.ParseInt(v, 10, 64)
			stdSinkBool = n == 0
		}
	}
}

func BenchmarkStdStrconvParseUintHex(b *testing.B) {
	for range b.N {
		n, _ := strconv.ParseUint("0xdeadbeef", 0, 64)
		stdSinkBool = n == 0
	}
}

func BenchmarkStdStrconvFormatFloat(b *testing.B) {
	for range b.N {
		for _, v := range stdFloats {
			stdSinkString = strconv.FormatFloat(v, 'g', -1, 64)
		}
	}
}

func BenchmarkStdStrconvFormatFloatFixed(b *testing.B) {
	for range b.N {
		for _, v := range stdFloats {
			stdSinkString = strconv.FormatFloat(v, 'f', 2, 64)
		}
	}
}

func BenchmarkStdStrconvAppendFloat(b *testing.B) {
	buf := make([]byte, 0, 32)
	for range b.N {
		for _, v := range stdFloats {
			stdSinkBytes = strconv.AppendFloat(buf[:0], v, 'g', -1, 64)
		}
	}
}

func BenchmarkStdStrconvAppendQuote(b *testing.B) {
	buf := make([]byte, 0, 64)
	for range b.N {
		stdSinkBytes = strconv.AppendQuote(buf[:0], "hello world and more text here")
	}
}

func BenchmarkStdStrconvUnquote(b *testing.B) {
	for range b.N {
		stdSinkString, _ = strconv.Unquote(`"hello \"world\" and\nmore text here"`)
	}
}

func BenchmarkStdStrconvAppendInt(b *testing.B) {
	buf := make([]byte, 0, 32)
	for range b.N {
		stdSinkBytes = strconv.AppendInt(buf[:0], 1234567, 10)
	}
}

func BenchmarkStdStrconvQuote(b *testing.B) {
	for range b.N {
		stdSinkString = strconv.Quote("hello \"world\" and\nmore text here")
	}
}

func BenchmarkStdSortInts(b *testing.B) {
	ints := make([]int, len(stdInts))
	for range b.N {
		copy(ints, stdInts)
		sort.Ints(ints)
	}
}

// stdPairs is a sort.Interface.
type stdPairs [][2]int

func (p stdPairs) Len() int           { return len(p) }
func (p stdPairs) Less(i, j int) bool { return p[i][0] < p[j][0] }
func (p stdPairs) Swap(i, j int)      { p[i], p[j] = p[j], p[i] }

func BenchmarkStdSortSort(b *testing.B) {
	pairs := make(stdPairs, len(stdInts))
	for range b.N {
		for i, v := range stdInts {
			pairs[i] = [2]int{v, i}
		}
		sort.Sort(pairs)
	}
}

func BenchmarkStdSortSlice(b *testing.B) {
	ints := make([]int, len(stdInts))
	for range b.N {
		copy(ints, stdInts)
		sort.Slice(ints, func(i, j int) bool { return ints[i] < ints[j] })
	}
}

func BenchmarkStdSortStrings(b *testing.B) {
	words := strings.Fields(stdText)
	sorted := make([]string, len(words))
	for range b.N {
		copy(sorted, words)
		sort.Strings(sorted)
	}
}

func BenchmarkStdSlicesSort(b *testing.B) {
	ints := make([]int, len(stdInts))
	for range b.N {
		copy(ints, stdInts)
		slices.Sort(ints)
	}
}

func BenchmarkStdSlicesSortFunc(b *testing.B) {
	ints := make([]int, len(stdInts))
	for range b.N {
		copy(ints, stdInts)
		slices.SortFunc(ints, func(x, y int) int { return y - x })
	}
}

func BenchmarkStdSlicesBinarySearch(b *testing.B) {
	ints := slices.Sorted(slices.Values(stdInts))
	for range b.N {
		stdSinkInt, stdSinkBool = slices.BinarySearch(ints, 500)
	}
}

func BenchmarkStdSlicesContains(b *testing.B) {
	for range b.N {
		stdSinkBool = slices.Contains(stdInts, -1)
	}
}

func BenchmarkStdMapsSortedKeys(b *testing.B) {
	m := make(map[string]int)
	for i := range 200 {
		m[strconv.Itoa(i)] = i
	}
	for range b.N {
		stdSinkInt = len(slices.Sorted(maps.Keys(m)))
	}
}

func BenchmarkStdSyncMutex(b *testing.B) {
	var mu sync.Mutex
	for range b.N {
		mu.Lock()
		stdSinkInt++
		mu.Unlock()
	}
}

func BenchmarkStdSyncMap(b *testing.B) {
	var m sync.Map
	for i := range 100 {
		m.Store(i, i)
	}
	for range b.N {
		_, stdSinkBool = m.Load(50)
	}
}

func BenchmarkStdSyncPool(b *testing.B) {
	pool := sync.Pool{New: func() any { return new(bytes.Buffer) }}
	for range b.N {
		buf := pool.Get().(*bytes.Buffer)
		pool.Put(buf)
	}
}

func BenchmarkStdSyncOnce(b *testing.B) {
	var once sync.Once
	for range b.N {
		once.Do(func() { stdSinkInt = 1 })
	}
}

func BenchmarkStdUTF8DecodeRune(b *testing.B) {
	text := []byte(stdUTF8)
	for range b.N {
		n := 0
		for rest := text; len(rest) != 0; {
			_, size := utf8.DecodeRune(rest)
			rest = rest[size:]
			n++
		}
		stdSinkInt = n
	}
}

func BenchmarkStdUTF8Valid(b *testing.B) {
	text := []byte(stdUTF8)
	for range b.N {
		stdSinkBool = utf8.Valid(text)
	}
}

func BenchmarkStdUTF8RuneCount(b *testing.B) {
	for range b.N {
		stdSinkInt = utf8.RuneCountInString(stdUTF8)
	}
}

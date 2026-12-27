package main

import (
	"bufio"
	"bytes"
	"errors"
	"io"
	"strings"
)

// shortReader hands out at most limit bytes per Read, so a bufio.Reader refills
// several times and its buffer boundaries fall in the middle of the input.
type shortReader struct {
	data  []byte
	limit int
	pos   int
}

func (r *shortReader) Read(p []byte) (int, error) {
	if r.pos >= len(r.data) {
		return 0, io.EOF
	}
	n := len(p)
	if n > r.limit {
		n = r.limit
	}
	if rest := len(r.data) - r.pos; n > rest {
		n = rest
	}
	copy(p, r.data[r.pos:r.pos+n])
	r.pos += n
	return n, nil
}

// failWriter accepts limit bytes, then fails every write with err.
type failWriter struct {
	limit int
	buf   bytes.Buffer
	err   error
}

func (w *failWriter) Write(p []byte) (int, error) {
	if w.buf.Len() >= w.limit {
		return 0, w.err
	}
	n := len(p)
	if room := w.limit - w.buf.Len(); n > room {
		n = room
	}
	w.buf.Write(p[:n])
	if n < len(p) {
		return n, w.err
	}
	return n, nil
}

func main() {
	reader := bufio.NewReader(strings.NewReader("alpha beta\ngamma delta\n"))
	println("Size:", reader.Size())
	println("Buffered:", reader.Buffered())

	// Peek fills the buffer once and reports the bytes without consuming them.
	head, err := reader.Peek(5)
	println("Peek:", string(head), err == nil)
	println("Buffered after Peek:", reader.Buffered())
	_, err = reader.Peek(reader.Size() + 1)
	println("Peek too large:", err == bufio.ErrBufferFull)

	// ReadRune and UnreadRune step over runes; UnreadRune refuses twice.
	r, size, err := reader.ReadRune()
	println("ReadRune:", string(r), size, err == nil)
	println("UnreadRune:", reader.UnreadRune() == nil, reader.UnreadRune() == bufio.ErrInvalidUnreadRune)
	r, size, err = reader.ReadRune()
	println("ReadRune again:", string(r), size, err == nil)

	// ReadByte and UnreadByte.
	c, err := reader.ReadByte()
	println("ReadByte:", string(c), err == nil)
	println("UnreadByte:", reader.UnreadByte() == nil)
	c, err = reader.ReadByte()
	println("ReadByte twice:", string(c), err == nil, reader.UnreadByte() == nil)
	c, err = reader.ReadByte()
	println("UnreadByte twice:", string(c), err == nil, reader.UnreadByte() == bufio.ErrInvalidUnreadByte)

	// ReadSlice returns a partial buffer with ErrBufferFull at the boundary.
	line, err := reader.ReadSlice('\n')
	println("ReadSlice:", string(line), err == nil)
	full := bufio.NewReaderSize(strings.NewReader(strings.Repeat("x", 8)+"end"), 8)
	part, err := full.ReadSlice('e')
	println("ReadSlice full:", string(part), err == bufio.ErrBufferFull)

	// ReadBytes and ReadString return new data up to and including the delimiter.
	rest, err := reader.ReadBytes('\n')
	println("ReadBytes:", string(rest), err == nil)
	tail, err := reader.ReadString(0x15)
	println("ReadString missing:", len(tail), err == io.EOF)

	// Discard counts the bytes it skips, including a negative request.
	buffered := bufio.NewReader(strings.NewReader("0123456789"))
	skipped, err := buffered.Discard(4)
	println("Discard:", skipped, err == nil)
	skipped, err = buffered.Discard(-1)
	println("Discard negative:", skipped, err == bufio.ErrNegativeCount)
	skipped, err = buffered.Discard(100)
	println("Discard past end:", skipped, err == io.EOF)

	// A writer buffers writes until it fills or flushes.
	var out bytes.Buffer
	writer := bufio.NewWriterSize(&out, 8)
	println("Writer Size/Available/Buffered:", writer.Size(), writer.Available(), writer.Buffered())
	n, err := writer.WriteString("ab")
	println("WriteString:", n, err == nil, writer.Buffered(), writer.Available())
	err = writer.WriteByte('c')
	println("WriteByte:", err == nil, writer.Buffered())
	n, err = writer.WriteRune('\u00e9')
	println("WriteRune:", n, err == nil, writer.Buffered())
	count, err := writer.Write([]byte("defghij"))
	println("Write:", count, err == nil, out.String(), writer.Buffered())
	println("Flush:", writer.Flush() == nil, out.String(), writer.Buffered())

	// WriteRune reports the byte width of the rune it wrote.
	var wide bytes.Buffer
	wideW := bufio.NewWriterSize(&wide, 8)
	n, err = wideW.WriteRune(0x4e16)
	println("WriteRune width:", n, err == nil)
	n, err = wideW.WriteRune(-1)
	println("WriteRune invalid:", n, err == nil, wideW.Flush() == nil, wide.String())

	// ReadFrom drains a reader into the writer.
	var copied bytes.Buffer
	drain := bufio.NewWriter(&copied)
	from, err := drain.ReadFrom(strings.NewReader("streamed text"))
	println("ReadFrom:", from, err == nil, copied.String())
	println("ReadFrom flush:", drain.Flush() == nil)

	// A writer that fails stops a write and reports the error.
	broken := &failWriter{limit: 2, err: errors.New("disk full")}
	bw := bufio.NewWriterSize(broken, 16)
	n, err = bw.Write([]byte("abcdef"))
	println("Write to failing writer:", n, err != nil, err != nil && err.Error() == "disk full")

	// A short reader surfaces its data through the buffered reader.
	short := bufio.NewReaderSize(&shortReader{data: []byte("abcdefghij"), limit: 3}, 4)
	all, err := io.ReadAll(short)
	println("ReadAll short:", string(all), err == nil)

	// Scanner tokens split on words, lines, runes and bytes.
	scanner := bufio.NewScanner(strings.NewReader("one two\nthree\n"))
	scanner.Split(bufio.ScanWords)
	words := 0
	for scanner.Scan() {
		words++
	}
	println("ScanWords:", words, scanner.Err() == nil)
	scanner = bufio.NewScanner(strings.NewReader("a\nb\n"))
	lines := 0
	for scanner.Scan() {
		lines++
	}
	println("ScanLines:", lines)
	scanner = bufio.NewScanner(strings.NewReader("\u4e16\u754c"))
	scanner.Split(bufio.ScanRunes)
	runes := 0
	for scanner.Scan() {
		runes++
	}
	println("ScanRunes:", runes)
	scanner = bufio.NewScanner(strings.NewReader("abc"))
	scanner.Split(bufio.ScanBytes)
	nbytes := 0
	for scanner.Scan() {
		nbytes++
	}
	println("ScanBytes:", nbytes)
	big := bufio.NewScanner(strings.NewReader(strings.Repeat("z", 20)))
	big.Buffer(make([]byte, 4), 8)
	println("Scan too long:", big.Scan(), big.Err() == bufio.ErrTooLong)
	println("MaxScanTokenSize:", bufio.MaxScanTokenSize)

	// Scanner stops at the first error a split function returns.
	stop := bufio.NewScanner(strings.NewReader("xxxx"))
	stop.Split(func(data []byte, atEOF bool) (int, []byte, error) {
		return 0, nil, errors.New("stop here")
	})
	println("Scan error:", stop.Scan(), stop.Err() != nil && stop.Err().Error() == "stop here")

	// ReadWriter reads through its Reader and writes through its Writer.
	var rwOut bytes.Buffer
	rw := bufio.NewReadWriter(bufio.NewReader(strings.NewReader("in")), bufio.NewWriter(&rwOut))
	got, err := rw.ReadByte()
	println("ReadWriter read:", string(got), err == nil)
	_, err = rw.WriteString("out")
	println("ReadWriter write:", err == nil, rw.Flush() == nil, rwOut.String())

	// Errors a reader reports reach the caller.
	failing := bufio.NewReader(strings.NewReader(""))
	_, err = failing.ReadByte()
	println("ReadByte at EOF:", err == io.EOF)
	_, err = failing.ReadBytes('x')
	println("ReadBytes at EOF:", err == io.EOF)

	println("test finished")
}

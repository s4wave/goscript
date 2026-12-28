// Package ioerr defines the error values of package io. The fmt scanner
// reports io.EOF and io.ErrUnexpectedEOF out of the scan, as Go does, so it
// reads them from here: the values are then the same objects the io package
// exports.

import * as $ from '@goscript/builtin/index.js'

// EOF marks normal completion of a reader.
export const EOF = $.newError('EOF')

// ErrUnexpectedEOF reports a reader that failed mid value.
export const ErrUnexpectedEOF = $.newError('unexpected EOF')

// Package ioerr defines the error values of package io. The fmt scanner
// reports io.EOF and io.ErrUnexpectedEOF out of the scan, as Go does, so it
// reads them from here: the values are then the same objects the io package
// exports.

import * as $ from '@goscript/builtin/index.js'

// IOError carries an io sentinel message.
export class IOError {
  constructor(private message: string) {}

  Error(): string {
    return this.message
  }

  toString(): string {
    return this.message
  }
}

// NewError returns an io error with the given message.
export function NewError(message: string): $.GoError {
  return new IOError(message)
}

// EOF marks normal completion of a reader.
export const EOF = NewError('EOF')

// ErrUnexpectedEOF reports a reader that failed mid value.
export const ErrUnexpectedEOF = NewError('unexpected EOF')

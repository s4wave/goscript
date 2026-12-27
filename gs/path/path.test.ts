import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'

import { Base, Clean, Dir, Ext, IsAbs, Join, Split } from './index.js'

// The expected values are the results of the Go library.
describe('path', () => {
  it('cleans paths', () => {
    const cases = {
      '': '.',
      abc: 'abc',
      'abc/def': 'abc/def',
      'a/b/c.txt': 'a/b/c.txt',
      '.': '.',
      '..': '..',
      '../..': '../..',
      '../../abc': '../../abc',
      '/abc': '/abc',
      '/': '/',
      '//': '/',
      '/../a': '/a',
      '/../../': '/',
      'abc/': 'abc',
      'abc//def//ghi': 'abc/def/ghi',
      'abc/./def': 'abc/def',
      '/./abc/def': '/abc/def',
      './abc': 'abc',
      'abc/..': '.',
      'abc/def/../../..': '..',
      '/abc/def/../../..': '/',
      'abc/def/../../../ghi/jkl/../../../mno': '../../mno',
      '../a/../../b': '../../b',
      '.hidden/...': '.hidden/...',
      'a/.b/..c/': 'a/.b/..c',
      '/a/..b/..': '/a',
    }
    for (const [path, want] of Object.entries(cases)) {
      expect(Clean(path), path).toBe(want)
      expect(Clean(want), want).toBe(want)
    }
  })

  it('joins strings and slices of them', () => {
    expect(Join()).toBe('')
    expect(Join('', '')).toBe('')
    expect(Join('', 'a', '', 'b')).toBe('a/b')
    expect(Join('/', 'a')).toBe('/a')
    expect(Join('a', '')).toBe('a')
    expect(Join('a/', '../../b')).toBe('../b')
    expect(Join($.arrayToSlice(['x', 'a', 'b', 'y']))).toBe('x/a/b/y')
    const window = $.goSlice($.arrayToSlice(['x', 'a', 'b', 'y']), 1, 3)
    expect(Join(window)).toBe('a/b')
    expect(Join(null)).toBe('')
  })

  it('takes paths apart', () => {
    const cases = {
      '': ['', '', '.', '.', ''],
      '/': ['/', '', '/', '/', ''],
      '///': ['///', '', '/', '/', ''],
      a: ['', 'a', 'a', '.', ''],
      'a/': ['a/', '', 'a', 'a', ''],
      '/a//': ['/a//', '', 'a', '/a', ''],
      'a.b/c': ['a.b/', 'c', 'c', 'a.b', ''],
      '/a/b.tar.gz': ['/a/', 'b.tar.gz', 'b.tar.gz', '/a', '.gz'],
      'a/..': ['a/', '..', '..', 'a', '.'],
      '.a': ['', '.a', '.a', '.', '.a'],
    }
    for (const [path, [dir, file, base, parent, ext]] of Object.entries(
      cases,
    )) {
      expect(Split(path), path).toEqual([dir, file])
      expect(Base(path), path).toBe(base)
      expect(Dir(path), path).toBe(parent)
      expect(Ext(path), path).toBe(ext)
      expect(IsAbs(path), path).toBe(path[0] === '/')
    }
  })
})

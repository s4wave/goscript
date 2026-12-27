import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import * as re from '@goscript/regexp/index.js'

// Expected values are the results of the Go 1.27.5 regexp package.
const G = (s: string) => $.goString(s)
const J = (s: string) => $.jsString(s)
const compile = async (pattern: string) => {
  const [r, err] = await re.Compile(G(pattern))
  expect(err, pattern).toBeNull()
  return $.pointerValue(r!)
}
const strs = (s: any) =>
  s == null ? null : Array.from($.asArray(s) as any[]).map((x: string) => J(x))
const ints = (s: any) =>
  s == null ? null : (
    Array.from($.asArray(s) as any[]).map((x: any) => Number(x))
  )

describe('regexp parity with go 1.27.5', () => {
  it('matches and finds the first match', async () => {
    const r = await compile('a+b?')
    expect(await r.MatchString(G('aaab'))).toBe(true)
    expect(await r.MatchString(G('aab'))).toBe(true)
    expect(await r.MatchString(G('b'))).toBe(false)
    expect(J(await r.FindString(G('xxaaabyy')))).toBe('aaab')
    expect(ints(await r.FindStringIndex(G('xxaaabyy')))).toEqual([2, 6])
  })

  it('finds every match and honors the count limit', async () => {
    const r = await compile('a+b?')
    expect(strs(await r.FindAllString(G('aaab aab b'), -1))).toEqual([
      'aaab',
      'aab',
    ])
    expect(strs(await r.FindAllString(G('aaab aab b'), 1))).toEqual(['aaab'])
    expect(strs(await r.FindAllString(G('aaab aab b'), 2))).toEqual([
      'aaab',
      'aab',
    ])
    // Go returns a nil slice when nothing matches.
    expect(await r.FindAllString(G(''), -1)).toBeNull()
  })

  it('returns nil slices for no match and empty submatches for a match', async () => {
    const r = await compile('zzz')
    expect(await r.FindStringIndex(G('abc'))).toBeNull()
    expect(await r.FindAllStringSubmatch(G('abc'), -1)).toBeNull()
    expect(await r.FindStringSubmatchIndex(G('abc'))).toBeNull()
  })

  it('reports submatches and named groups', async () => {
    const sub = await compile('(a+)(b+)')
    expect(strs(await sub.FindStringSubmatch(G('xxaabbb')))).toEqual([
      'aabbb',
      'aa',
      'bbb',
    ])
    expect(ints(await sub.FindStringSubmatchIndex(G('xxaabbb')))).toEqual([
      2, 7, 2, 4, 4, 7,
    ])
    expect(strs(sub.SubexpNames())).toEqual(['', '', ''])
    expect(sub.SubexpIndex(G('a'))).toBe(-1)

    const named = await compile('(?P<word>[a-z]+)-(?P<num>[0-9]+)')
    expect(strs(await named.FindStringSubmatch(G('foo-42')))).toEqual([
      'foo-42',
      'foo',
      '42',
    ])
    expect(strs(named.SubexpNames())).toEqual(['', 'word', 'num'])
    expect(named.SubexpIndex(G('word'))).toBe(1)
    expect(named.SubexpIndex(G('z'))).toBe(-1)
  })

  it('splits and replaces like Go', async () => {
    const r = await compile('a+b?')
    expect(strs(await r.Split(G('xaaaby'), -1))).toEqual(['x', 'y'])
    expect(strs(await r.Split(G('xaaaby'), 2))).toEqual(['x', 'y'])
    expect(J(await r.ReplaceAllString(G('aaab'), G('<$0>')))).toBe('<aaab>')
    expect(J(await r.ReplaceAllLiteralString(G('aaab'), G('$0')))).toBe('$0')
  })

  it('advances one character past an empty match, as Go does', async () => {
    const empty = await compile('')
    // Go: regexp.MustCompile("").FindAllStringIndex("ab", -1)
    const idx = (await empty.FindAllStringIndex(G('ab'), -1)) as any
    expect(
      Array.from($.asArray(idx) as any[]).map((p: any) =>
        Array.from($.asArray(p) as any[]).map((x: any) => Number(x)),
      ),
    ).toEqual([
      [0, 0],
      [1, 1],
      [2, 2],
    ])
    expect(strs(await empty.Split(G('ab'), -1))).toEqual(['a', 'b'])
  })

  it('reads literals, classes, folding and unicode', async () => {
    const r = await compile('a+b?')
    expect(r.NumSubexp()).toBe(0)
    expect(r.LiteralPrefix()).toEqual([G('a'), false])
    expect(J(r.String())).toBe('a+b?')

    const cls = await compile('[a-z]+')
    expect(strs(await cls.FindAllString(G('abc123def'), -1))).toEqual([
      'abc',
      'def',
    ])

    const fold = await compile('(?i)GO')
    expect(await fold.MatchString(G('go'))).toBe(true)

    const anchored = await compile('^b$')
    expect(await anchored.MatchString(G('a\nb'))).toBe(false)
    expect(await anchored.MatchString(G('b'))).toBe(true)

    const accent = await compile('é+')
    expect(await accent.MatchString(G('éé'))).toBe(true)
    expect(J(await accent.FindString(G('éé')))).toBe('éé')
  })

  it('reports Go syntax errors from Compile', async () => {
    for (const [pattern, want] of [
      ['[', 'error parsing regexp: missing closing ]: `[`'],
      ['a**', 'error parsing regexp: invalid nested repetition operator: `**`'],
      ['a{1001}', 'error parsing regexp: invalid repeat count: `{1001}`'],
    ] as const) {
      const [r, err] = await re.Compile(G(pattern))
      expect(r, pattern).toBeNull()
      expect(await (err as any).Error(), pattern).toBe(want)
    }
  })

  it('matches strings and quotes meta characters as the package functions do', async () => {
    const [ok, err] = await re.MatchString(G('^a+$'), G('aaa'))
    expect(err).toBeNull()
    expect(ok).toBe(true)
    expect(J(re.QuoteMeta(G('a.b+c*é')))).toBe('a\\.b\\+c\\*é')
  })
})

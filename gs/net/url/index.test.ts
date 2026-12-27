import { describe, expect, it } from 'vitest'

import * as $ from '@goscript/builtin/index.js'
import * as url from '@goscript/net/url/index.js'

// Expected values are the results of the Go 1.27.5 net/url package.
const G = (s: string) => $.goString(s)
const J = (s: string) => $.jsString(s)

describe('net/url parity with go 1.27.5', () => {
  it('parses the parts of a full URL', () => {
    const [parsed, err] = url.Parse(
      G('http://user:pass@example.com:8080/a/b?x=y&x=z#f'),
    )
    expect(err).toBeNull()
    const u = $.pointerValue(parsed!)
    const user = $.pointerValue(u.User!)
    expect(J(u.Scheme)).toBe('http')
    expect(J(u.Opaque)).toBe('')
    expect(J(user.String())).toBe('user:pass')
    expect(J(u.Host)).toBe('example.com:8080')
    expect(J(u.Path)).toBe('/a/b')
    expect(J(u.RawPath)).toBe('')
    expect(J(u.RawQuery)).toBe('x=y&x=z')
    expect(J(u.Fragment)).toBe('f')
    expect(J(u.String())).toBe(
      'http://user:pass@example.com:8080/a/b?x=y&x=z#f',
    )
    expect(J(u.Redacted())).toBe(
      'http://user:xxxxx@example.com:8080/a/b?x=y&x=z#f',
    )
    expect(J(u.Hostname())).toBe('example.com')
    expect(J(u.Port())).toBe('8080')
    expect(u.IsAbs()).toBe(true)
    expect(J(u.EscapedPath())).toBe('/a/b')
    expect(J(u.RequestURI())).toBe('/a/b?x=y&x=z')
    expect(J(url.Values_Encode(u.Query()))).toBe('x=y&x=z')
    expect(J(url.Values_Get(u.Query(), G('x')))).toBe('y')
  })

  it('reports parse errors with Go text', async () => {
    for (const [raw, want] of [
      [
        'http://exa mple.com/',
        'parse "http://exa mple.com/": invalid character " " in host name',
      ],
      [
        'http://example.com/%zz',
        'parse "http://example.com/%zz": invalid URL escape "%zz"',
      ],
      [
        'http://example.com:port/',
        'parse "http://example.com:port/": invalid port ":port" after host',
      ],
    ] as const) {
      const [, err] = url.Parse(G(raw))
      expect(err, raw).not.toBeNull()
      expect(await (err as any).Error(), raw).toBe(want)
    }
  })

  it('escapes and unescapes path and query text', () => {
    expect(J(url.PathEscape(G('a b')))).toBe('a%20b')
    expect(J(url.PathEscape(G('a+b')))).toBe('a+b')
    expect(J(url.PathEscape(G('/a?b')))).toBe('%2Fa%3Fb')
    expect(J(url.PathEscape(G("!*'()")))).toBe('%21%2A%27%28%29')
    expect(J(url.PathEscape(G('~')))).toBe('~')
    expect(J(url.PathEscape(G('é')))).toBe('%C3%A9')
    expect(J(url.QueryEscape(G('a b')))).toBe('a+b')
    expect(J(url.QueryEscape(G('a+b')))).toBe('a%2Bb')
    expect(J(url.QueryEscape(G('é')))).toBe('%C3%A9')
    expect(url.PathUnescape(G('a%2Fb+c'))).toEqual([G('a/b+c'), null])
    expect(url.QueryUnescape(G('a%2Fb+c'))).toEqual([G('a/b c'), null])
    expect(url.PathUnescape(G('%zz'))[1]).not.toBeNull()
    expect(url.QueryUnescape(G('%zz'))[1]).not.toBeNull()
  })

  it('parses queries and reports Go errors', async () => {
    const [v, err] = url.ParseQuery(G('a=1&a=2&b=x+y&c=%2B'))
    expect(err).toBeNull()
    expect(J(url.Values_Encode(v))).toBe('a=1&a=2&b=x+y&c=%2B')
    expect(J(url.Values_Get(v, G('a')))).toBe('1')
    expect(J(url.Values_Get(v, G('b')))).toBe('x y')
    expect(J(url.Values_Get(v, G('c')))).toBe('+')

    // Go returns the valid pairs with the error.
    const [semi, semiErr] = url.ParseQuery(G('a=1;b=2'))
    expect(J(url.Values_Encode(semi))).toBe('')
    expect(await (semiErr as any).Error()).toBe(
      'invalid semicolon separator in query',
    )
    const [bad, badErr] = url.ParseQuery(G('a=%zz&b=2'))
    expect(J(url.Values_Encode(bad))).toBe('b=2')
    expect(await (badErr as any).Error()).toBe('invalid URL escape "%zz"')
  })

  it('resolves references and joins paths', () => {
    const [base] = url.Parse(G('http://a/b/c'))
    const [ref] = url.Parse(G('../d?q=1#f'))
    const resolved = $.pointerValue(base!).ResolveReference(ref!)
    expect(J($.pointerValue(resolved).String())).toBe('http://a/d?q=1#f')
    expect(
      J(
        $.pointerValue(
          $.pointerValue(base!).JoinPath($.arrayToSlice([G('d'), G('e')])),
        ).String(),
      ),
    ).toBe('http://a/b/c/d/e')
    expect(
      J(
        $.pointerValue(
          $.pointerValue(base!).JoinPath($.arrayToSlice([G('../d')])),
        ).String(),
      ),
    ).toBe('http://a/b/d')
  })

  it('joins path elements as JoinPath does', () => {
    const [joined, err] = url.JoinPath(
      G('http://a'),
      $.arrayToSlice([G('b c'), G('..'), G('d')]),
    )
    expect(err).toBeNull()
    expect(J(joined)).toBe('http://a/d')
  })
})

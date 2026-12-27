import { describe, it, expect } from 'vitest'
import * as $ from '../builtin/index.js'
import * as unicode from '../unicode/unicode.js'
import {
  Clone,
  Compare,
  Contains,
  ContainsAny,
  ContainsFunc,
  ContainsRune,
  Count,
  Cut,
  CutLast,
  CutPrefix,
  CutSuffix,
  EqualFold,
  Fields,
  FieldsFunc,
  HasPrefix,
  HasSuffix,
  Index,
  IndexAny,
  IndexByte,
  IndexFunc,
  IndexRune,
  Join,
  LastIndex,
  LastIndexAny,
  LastIndexByte,
  LastIndexFunc,
  Map,
  Repeat,
  Replace,
  ReplaceAll,
  Split,
  SplitAfter,
  SplitAfterN,
  SplitN,
  Title,
  ToLower,
  ToLowerSpecial,
  ToTitle,
  ToTitleSpecial,
  ToUpper,
  ToUpperSpecial,
  ToValidUTF8,
  Trim,
  TrimFunc,
  TrimLeft,
  TrimLeftFunc,
  TrimPrefix,
  TrimRight,
  TrimRightFunc,
  TrimSpace,
  TrimSuffix,
} from './strings.js'

describe('strings', () => {
  describe('Clone', () => {
    it('should return a copy of the string', () => {
      expect(Clone('hello')).toBe('hello')
      expect(Clone('')).toBe('')
      expect(Clone($.goString('unicode: 🌟'))).toBe($.goString('unicode: 🌟'))
    })
  })

  describe('Compare', () => {
    it('should compare strings lexicographically', () => {
      expect(Compare('a', 'b')).toBe(-1)
      expect(Compare('b', 'a')).toBe(1)
      expect(Compare('hello', 'hello')).toBe(0)
      expect(Compare('', '')).toBe(0)
      expect(Compare('abc', 'abcd')).toBe(-1)
    })
  })

  describe('Contains', () => {
    it('should check if substr is within s', () => {
      expect(Contains('hello world', 'world')).toBe(true)
      expect(Contains('hello world', 'xyz')).toBe(false)
      expect(Contains('', '')).toBe(true)
      expect(Contains('abc', '')).toBe(true)
      expect(Contains('', 'a')).toBe(false)
    })
  })

  describe('ContainsAny', () => {
    it('should check if any chars are within s', () => {
      expect(ContainsAny('hello', 'aeiou')).toBe(true)
      expect(ContainsAny('hello', 'xyz')).toBe(false)
      expect(ContainsAny('', 'abc')).toBe(false)
      expect(ContainsAny('abc', '')).toBe(false)
    })
  })

  describe('ContainsFunc', () => {
    it('should check if any rune satisfies predicate', () => {
      expect(ContainsFunc('hello', (r) => r === 101)).toBe(true) // 'e'
      expect(ContainsFunc('hello', (r) => r === 120)).toBe(false) // 'x'
      expect(ContainsFunc('', () => true)).toBe(false)
      expect(ContainsFunc('abc', null)).toBe(false)
    })
  })

  describe('ContainsRune', () => {
    it('should check if rune is within s', () => {
      expect(ContainsRune('hello', 101)).toBe(true) // 'e'
      expect(ContainsRune('hello', 120)).toBe(false) // 'x'
      expect(ContainsRune('', 97)).toBe(false) // 'a'
    })
  })

  describe('Count', () => {
    it('should count non-overlapping instances', () => {
      expect(Count('hello', 'l')).toBe(2)
      expect(Count('hello', 'll')).toBe(1)
      expect(Count('hello', 'x')).toBe(0)
      expect(Count('', '')).toBe(1)
      expect(Count('abc', '')).toBe(4)
    })
  })

  describe('Cut', () => {
    it('should cut string around first instance of sep', () => {
      expect(Cut('hello-world', '-')).toEqual(['hello', 'world', true])
      expect(Cut('hello', '-')).toEqual(['hello', '', false])
      expect(Cut('', '-')).toEqual(['', '', false])
      expect(Cut('a-b-c', '-')).toEqual(['a', 'b-c', true])
    })
  })

  describe('CutLast', () => {
    it('should cut around the last separator', () => {
      expect(CutLast('a-b-c', '-')).toEqual(['a-b', 'c', true])
      expect(CutLast('hello', '-')).toEqual(['hello', '', false])
      expect(CutLast('', '-')).toEqual(['', '', false])
      expect(CutLast('a--b', '--')).toEqual(['a', 'b', true])
      expect(CutLast('abc', '')).toEqual(['abc', '', true])
    })
  })

  describe('CutPrefix', () => {
    it('should cut prefix and report if found', () => {
      expect(CutPrefix('hello world', 'hello ')).toEqual(['world', true])
      expect(CutPrefix('hello world', 'hi ')).toEqual(['hello world', false])
      expect(CutPrefix('', '')).toEqual(['', true])
      expect(CutPrefix('abc', '')).toEqual(['abc', true])
    })
  })

  describe('CutSuffix', () => {
    it('should cut suffix and report if found', () => {
      expect(CutSuffix('hello world', ' world')).toEqual(['hello', true])
      expect(CutSuffix('hello world', ' universe')).toEqual([
        'hello world',
        false,
      ])
      expect(CutSuffix('', '')).toEqual(['', true])
      expect(CutSuffix('abc', '')).toEqual(['abc', true])
    })
  })

  describe('EqualFold', () => {
    it('should compare strings case-insensitively', () => {
      expect(EqualFold('hello', 'HELLO')).toBe(true)
      expect(EqualFold('Hello', 'hello')).toBe(true)
      expect(EqualFold('hello', 'world')).toBe(false)
      expect(EqualFold('', '')).toBe(true)
    })
  })

  describe('Fields', () => {
    it('should split around whitespace', () => {
      const result = Fields('  hello   world  ')
      expect($.asArray(result)).toEqual(['hello', 'world'])

      const empty = Fields('   ')
      expect($.asArray(empty)).toEqual([])

      const single = Fields('hello')
      expect($.asArray(single)).toEqual(['hello'])
    })
  })

  describe('FieldsFunc', () => {
    it('should split around runes satisfying predicate', () => {
      const result = FieldsFunc('a,b,c', (r) => r === 44) // comma
      expect($.asArray(result)).toEqual(['a', 'b', 'c'])

      const empty = FieldsFunc('', () => true)
      expect($.asArray(empty)).toEqual([])

      const noSplit = FieldsFunc('abc', null)
      expect($.asArray(noSplit)).toEqual(['abc'])
    })
  })

  describe('HasPrefix', () => {
    it('should check if string begins with prefix', () => {
      expect(HasPrefix('hello world', 'hello')).toBe(true)
      expect(HasPrefix('hello world', 'world')).toBe(false)
      expect(HasPrefix('', '')).toBe(true)
      expect(HasPrefix('abc', '')).toBe(true)
    })
  })

  describe('HasSuffix', () => {
    it('should check if string ends with suffix', () => {
      expect(HasSuffix('hello world', 'world')).toBe(true)
      expect(HasSuffix('hello world', 'hello')).toBe(false)
      expect(HasSuffix('', '')).toBe(true)
      expect(HasSuffix('abc', '')).toBe(true)
    })
  })

  describe('Index', () => {
    it('should find first index of substr', () => {
      expect(Index('hello world', 'world')).toBe(6)
      expect(Index('hello world', 'xyz')).toBe(-1)
      expect(Index('hello', 'hello')).toBe(0)
      expect(Index('', '')).toBe(0)
      expect(Index($.goString('世界,你好'), ',')).toBe(6)
    })
  })

  describe('IndexAny', () => {
    it('should find first index of any char from chars', () => {
      expect(IndexAny('hello', 'aeiou')).toBe(1) // 'e'
      expect(IndexAny('hello', 'xyz')).toBe(-1)
      expect(IndexAny('', 'abc')).toBe(-1)
    })
  })

  describe('IndexByte', () => {
    it('should find first index of byte', () => {
      expect(IndexByte('hello', 101)).toBe(1) // 'e'
      expect(IndexByte('hello', 120)).toBe(-1) // 'x'
      expect(IndexByte('', 97)).toBe(-1) // 'a'
      expect(IndexByte($.goString('世界,你好'), 44)).toBe(6)
    })
  })

  describe('IndexFunc', () => {
    it('should find first index where predicate is true', () => {
      expect(IndexFunc('hello', (r) => r === 101)).toBe(1) // 'e'
      expect(IndexFunc('hello', (r) => r === 120)).toBe(-1) // 'x'
      expect(IndexFunc('', () => true)).toBe(-1)
      expect(IndexFunc('abc', null)).toBe(-1)
    })
  })

  describe('IndexRune', () => {
    it('should find first index of rune', () => {
      expect(IndexRune('hello', 101)).toBe(1) // 'e'
      expect(IndexRune('hello', 120)).toBe(-1) // 'x'
      expect(IndexRune('', 97)).toBe(-1) // 'a'
    })
  })

  describe('Join', () => {
    it('should join slice elements with separator', () => {
      const slice = $.arrayToSlice(['hello', 'world'])
      expect(Join(slice, ' ')).toBe('hello world')

      const empty = $.arrayToSlice([])
      expect(Join(empty, ',')).toBe('')

      const single = $.arrayToSlice(['hello'])
      expect(Join(single, ',')).toBe('hello')
    })
  })

  describe('LastIndex', () => {
    it('should find last index of substr', () => {
      expect(LastIndex('hello world hello', 'hello')).toBe(12)
      expect(LastIndex('hello world', 'xyz')).toBe(-1)
      expect(LastIndex('hello', 'hello')).toBe(0)
      expect(LastIndex($.goString('世界,你好'), $.goString('你好'))).toBe(7)
    })
  })

  describe('LastIndexAny', () => {
    it('should find last index of any char from chars', () => {
      expect(LastIndexAny('hello', 'aeiou')).toBe(4) // 'o'
      expect(LastIndexAny('hello', 'xyz')).toBe(-1)
      expect(LastIndexAny('', 'abc')).toBe(-1)
    })
  })

  describe('LastIndexByte', () => {
    it('should find last index of byte', () => {
      expect(LastIndexByte('hello', 108)).toBe(3) // 'l'
      expect(LastIndexByte('hello', 120)).toBe(-1) // 'x'
      expect(LastIndexByte('', 97)).toBe(-1) // 'a'
      expect(LastIndexByte($.goString('世界,你好'), 44)).toBe(6)
    })
  })

  describe('LastIndexFunc', () => {
    it('should find last index where predicate is true', () => {
      expect(LastIndexFunc('hello', (r) => r === 108)).toBe(3) // 'l'
      expect(LastIndexFunc('hello', (r) => r === 120)).toBe(-1) // 'x'
      expect(LastIndexFunc('', () => true)).toBe(-1)
      expect(LastIndexFunc('abc', null)).toBe(-1)
    })
  })

  describe('Map', () => {
    it('should apply mapping function to each rune', () => {
      expect(Map((r) => r + 1, 'abc')).toBe('bcd')
      expect(Map(() => 65, 'hello')).toBe('AAAAA') // all to 'A'
      expect(Map(null, 'hello')).toBe('hello')
      expect(Map((r) => r, '')).toBe('')
    })
  })

  describe('Repeat', () => {
    it('should repeat string count times', () => {
      expect(Repeat('abc', 3)).toBe('abcabcabc')
      expect(Repeat('hello', 0)).toBe('')
      expect(Repeat('', 5)).toBe('')
      expect(() => Repeat('abc', -1)).toThrow()
    })
  })

  describe('Replace', () => {
    it('should replace first n instances of old with new', () => {
      expect(Replace('hello world hello', 'hello', 'hi', 1)).toBe(
        'hi world hello',
      )
      expect(Replace('hello world hello', 'hello', 'hi', 2)).toBe('hi world hi')
      expect(Replace('hello world', 'xyz', 'abc', 1)).toBe('hello world')
    })

    it('matches Go for empty old, negative n, and remainder', () => {
      // Empty old inserts at the start and after each rune, then appends the
      // untouched remainder once the insertion limit is reached.
      expect(Replace('abc', '', '-', 2)).toBe('-a-bc')
      expect(Replace('abc', '', '-', -1)).toBe('-a-b-c-')
      expect(Replace('hello', '', 'x', 1)).toBe('xhello')
      // n < 0 replaces every occurrence, not none.
      expect(Replace('aaa', 'a', 'b', -1)).toBe('bbb')
      expect(Replace('a,b,c', ',', ';', -1)).toBe('a;b;c')
    })
  })

  describe('ReplaceAll', () => {
    it('should replace all instances of old with new', () => {
      expect(ReplaceAll('hello world hello', 'hello', 'hi')).toBe('hi world hi')
      expect(ReplaceAll('hello world', 'xyz', 'abc')).toBe('hello world')
      expect(ReplaceAll('hello', '', 'x')).toBe('xhxexlxlxox')
    })
  })

  describe('Split', () => {
    it('should split string by separator', () => {
      const result = Split('a,b,c', ',')
      expect($.asArray(result)).toEqual(['a', 'b', 'c'])

      const empty = Split('', ',')
      expect($.asArray(empty)).toEqual([''])

      const explode = Split('abc', '')
      expect($.asArray(explode)).toEqual(['a', 'b', 'c'])
    })
  })

  describe('SplitAfter', () => {
    it('should split after each instance of sep', () => {
      const result = SplitAfter('a,b,c', ',')
      expect($.asArray(result)).toEqual(['a,', 'b,', 'c'])

      const noSep = SplitAfter('abc', ',')
      expect($.asArray(noSep)).toEqual(['abc'])
    })
  })

  describe('SplitAfterN', () => {
    it('should split after each instance of sep up to n times', () => {
      const result = SplitAfterN('a,b,c,d', ',', 2)
      expect($.asArray(result)).toEqual(['a,', 'b,c,d'])

      const zero = SplitAfterN('a,b,c', ',', 0)
      expect($.asArray(zero)).toEqual([])
    })
  })

  describe('SplitN', () => {
    it('should split string by separator up to n times', () => {
      const result = SplitN('a,b,c,d', ',', 2)
      expect($.asArray(result)).toEqual(['a', 'b,c,d'])

      const zero = SplitN('a,b,c', ',', 0)
      expect($.asArray(zero)).toEqual([])

      const one = SplitN('a,b,c', ',', 1)
      expect($.asArray(one)).toEqual(['a,b,c'])
    })
  })

  describe('Title', () => {
    it('should convert to title case', () => {
      expect(Title('hello world')).toBe('Hello World')
      // Go's Title only title-cases word-initial letters; the rest is unchanged.
      expect(Title('HELLO WORLD')).toBe('HELLO WORLD')
      expect(Title('')).toBe('')
    })
  })

  describe('ToLower', () => {
    it('should convert to lowercase', () => {
      expect(ToLower('HELLO WORLD')).toBe('hello world')
      expect(ToLower('Hello World')).toBe('hello world')
      expect(ToLower('')).toBe('')
    })
  })

  describe('ToTitle', () => {
    it('should convert to title case', () => {
      expect(ToTitle('hello world')).toBe('HELLO WORLD')
      expect(ToTitle('HELLO WORLD')).toBe('HELLO WORLD')
      expect(ToTitle('')).toBe('')
    })
  })

  describe('ToUpper', () => {
    it('should convert to uppercase', () => {
      expect(ToUpper('hello world')).toBe('HELLO WORLD')
      expect(ToUpper('Hello World')).toBe('HELLO WORLD')
      expect(ToUpper('')).toBe('')
    })
  })

  describe('special casing and UTF-8 cleanup', () => {
    it('should expose special-case string helpers', () => {
      expect(ToUpperSpecial(new unicode.SpecialCase(), 'hello')).toBe('HELLO')
      expect(ToLowerSpecial(new unicode.SpecialCase(), 'HELLO')).toBe('hello')
      expect(ToTitleSpecial(new unicode.SpecialCase(), 'hello world')).toBe(
        'HELLO WORLD',
      )
      expect(ToUpperSpecial(unicode.TurkishCase, 'iki')).toBe($.goString('İKİ'))
      expect(ToLowerSpecial(unicode.TurkishCase, $.goString('Iİ'))).toBe(
        $.goString('ıi'),
      )
      expect(ToTitleSpecial(unicode.TurkishCase, 'iki')).toBe($.goString('İKİ'))
    })

    it('should preserve valid replacement runes', () => {
      expect(ToValidUTF8($.goString('a\uFFFDb'), '?')).toBe(
        $.goString('a\uFFFDb'),
      )
    })

    it('should replace each run of invalid bytes once', () => {
      expect(ToValidUTF8('a\xff\xfeb\xc3', '?')).toBe('a?b?')
      expect(ToValidUTF8('\xffa', '')).toBe('a')
    })
  })

  describe('Trim', () => {
    it('should trim cutset from both ends', () => {
      expect(Trim('!hello!', '!')).toBe('hello')
      expect(Trim('   hello   ', ' ')).toBe('hello')
      expect(Trim('hello', 'x')).toBe('hello')
      expect(Trim('', 'x')).toBe('')
    })

    it('should trim any runes of the cutset, matching invalid bytes', () => {
      // Expected results are those of Go.
      expect(Trim("\"'a'b'\"", '"\'')).toBe("a'b")
      expect(Trim('xyx', 'yx')).toBe('')
      expect(Trim(' a ', '')).toBe(' a ')
      expect(Trim('\xc3\xa9a\xc3\xa9', '\xc3\xa9')).toBe('a')
      expect(Trim('a\xc3\xa9a', 'a')).toBe('\xc3\xa9')
      expect(Trim('\xffa\xff', '\xff')).toBe('a')
    })
  })

  describe('TrimFunc', () => {
    it('should trim runes satisfying predicate from both ends', () => {
      expect(TrimFunc('   hello   ', (r) => r === 32)).toBe('hello') // space
      expect(TrimFunc('hello', (r) => r === 120)).toBe('hello') // 'x'
      expect(TrimFunc('', () => true)).toBe('')
      expect(TrimFunc('abc', null)).toBe('abc')
    })
  })

  describe('TrimLeft', () => {
    it('should trim cutset from left end', () => {
      expect(TrimLeft('!hello!', '!')).toBe('hello!')
      expect(TrimLeft('   hello   ', ' ')).toBe('hello   ')
      expect(TrimLeft('hello', 'x')).toBe('hello')
    })
  })

  describe('TrimLeftFunc', () => {
    it('should trim runes satisfying predicate from left end', () => {
      expect(TrimLeftFunc('   hello   ', (r) => r === 32)).toBe('hello   ') // space
      expect(TrimLeftFunc('hello', (r) => r === 120)).toBe('hello') // 'x'
      expect(TrimLeftFunc('abc', null)).toBe('abc')
    })
  })

  describe('TrimPrefix', () => {
    it('should remove prefix if present', () => {
      expect(TrimPrefix('hello world', 'hello ')).toBe('world')
      expect(TrimPrefix('hello world', 'hi ')).toBe('hello world')
      expect(TrimPrefix('', '')).toBe('')
    })
  })

  describe('TrimRight', () => {
    it('should trim cutset from right end', () => {
      expect(TrimRight('!hello!', '!')).toBe('!hello')
      expect(TrimRight('   hello   ', ' ')).toBe('   hello')
      expect(TrimRight('hello', 'x')).toBe('hello')
    })
  })

  describe('TrimRightFunc', () => {
    it('should trim runes satisfying predicate from right end', () => {
      expect(TrimRightFunc('   hello   ', (r) => r === 32)).toBe('   hello') // space
      expect(TrimRightFunc('hello', (r) => r === 120)).toBe('hello') // 'x'
      expect(TrimRightFunc('abc', null)).toBe('abc')
    })
  })

  describe('TrimSpace', () => {
    it('should trim whitespace from both ends', () => {
      expect(TrimSpace('   hello   ')).toBe('hello')
      expect(TrimSpace('\t\nhello\r\n')).toBe('hello')
      expect(TrimSpace('hello')).toBe('hello')
      expect(TrimSpace('')).toBe('')
    })
  })

  describe('TrimSuffix', () => {
    it('should remove suffix if present', () => {
      expect(TrimSuffix('hello world', ' world')).toBe('hello')
      expect(TrimSuffix('hello world', ' universe')).toBe('hello world')
      expect(TrimSuffix('', '')).toBe('')
    })
  })
  describe('Go edge cases', () => {
    it('splits with an empty separator around runes, including invalid bytes', () => {
      // Go: SplitN("abc", "", 1) = ["abc"], SplitN("abc", "", 2) = ["a", "bc"],
      // SplitN("abc", "", 0) = nil, SplitN("", "", 1) = [] and Split("", "") = [].
      expect($.asArray(SplitN('abc', '', 1))).toEqual(['abc'])
      expect($.asArray(SplitN('abc', '', 2))).toEqual(['a', 'bc'])
      expect(SplitN('abc', '', 0)).toBeNull()
      expect($.asArray(SplitN('', '', 1))).toEqual([])
      expect($.asArray(SplitN('', '', -1))).toEqual([])
      expect($.asArray(SplitAfterN('', '', -1))).toEqual([])
      // Go: an invalid byte is one rune, so it splits alone.
      expect($.asArray(SplitN('a\xffb', '', -1))).toEqual(['a', '\xff', 'b'])
      expect($.asArray(Split('a\xffb', ''))).toEqual(['a', '\xff', 'b'])
    })

    it('returns nil for a zero limit and keeps the separators Go keeps', () => {
      // Go: SplitN and SplitAfterN return nil for n == 0.
      expect(SplitN('a,b,c', ',', 0)).toBeNull()
      expect(SplitAfterN('a,b,c', ',', 0)).toBeNull()
      expect($.asArray(SplitAfterN('a,b,c', ',', 1))).toEqual(['a,b,c'])
      expect($.asArray(SplitAfterN('a,b,c', ',', 4))).toEqual(['a,', 'b,', 'c'])
      expect($.asArray(SplitN(',a,', ',', -1))).toEqual(['', 'a', ''])
      expect($.asArray(SplitAfterN(',a,', ',', -1))).toEqual([',', 'a,', ''])
      // Go: a one-byte separator splits bytes, invalid ones included.
      expect($.asArray(SplitN('a\xffb', '\xff', -1))).toEqual(['a', 'b'])
    })

    it('splits fields on unicode white space and keeps invalid bytes', () => {
      // Go: Fields splits on runes of unicode.IsSpace, so NBSP, NEL and the em
      // space separate fields, and an invalid byte stays in its field.
      expect($.asArray(Fields($.goString('a\u00a0b')))).toEqual(['a', 'b'])
      expect($.asArray(Fields($.goString('\u2003a\u2003b\t')))).toEqual([
        'a',
        'b',
      ])
      expect($.asArray(Fields($.goString('\u0085x')))).toEqual(['x'])
      expect($.asArray(Fields('a\xffb'))).toEqual(['a\xffb'])
      expect($.asArray(Fields('  a\tb\nc  '))).toEqual(['a', 'b', 'c'])
      // Go: FieldsFunc sees RuneError for an invalid byte, as range does.
      expect($.asArray(FieldsFunc('a\xffb', (r) => r === 0xfffd))).toEqual([
        'a',
        'b',
      ])
    })

    it('folds the special case runes as unicode.SimpleFold does', () => {
      // Go: EqualFold compares simple-fold orbits, so K KELVIN SIGN and long s
      // fold to k and s, sharp s folds to its capital, and dotted I does not
      // fold to i.
      const kelvin = $.goString('\u212a')
      const longS = $.goString('\u017f')
      expect(EqualFold('k', kelvin)).toBe(true)
      expect(EqualFold('s', longS)).toBe(true)
      expect(EqualFold('K', kelvin)).toBe(true)
      expect(EqualFold($.goString('\u00df'), $.goString('\u1e9e'))).toBe(true)
      expect(EqualFold('i', $.goString('\u0130'))).toBe(false)
      expect(EqualFold('ss', $.goString('\u00df'))).toBe(false)
      expect(EqualFold($.goString('\u00e9'), $.goString('\u00c9'))).toBe(true)
      // Go folds simple case only, so two invalid bytes match each other.
      expect(EqualFold('\xff', '\xfe')).toBe(true)
    })

    it('maps case one rune at a time, as Map does', () => {
      // Go: sharp s has no single-rune upper case, so ToUpper leaves it alone,
      // and lower casing dotted I yields plain i.
      expect(ToUpper($.goString('Stra\u00dfe'))).toBe($.goString('STRA\u00dfE'))
      expect(ToLower($.goString('\u0130stanbul'))).toBe('istanbul')
      // Go: the digraph letters map to their upper and title forms.
      expect(ToUpper($.goString('\u01c6'))).toBe($.goString('\u01c4'))
      expect(ToLower($.goString('\u0130'))).toBe('i')
      expect(ToTitle($.goString('\u01c6ungla'))).toBe($.goString('\u01c5UNGLA'))
      // Go: Title title-cases only the letters that begin words.
      expect(Title('hello-world foo_bar')).toBe('Hello-World Foo_bar')
    })

    it('trims unicode white space and cutsets one rune at a time', () => {
      expect(TrimSpace($.goString('\u00a0abc\u2003'))).toBe('abc')
      expect(TrimSpace($.goString('\u3000a\u3000'))).toBe('a')
      // Go: TrimSpace keeps an invalid byte, which is not white space.
      expect(TrimSpace('a\xff')).toBe('a\xff')
      expect(Trim('a\xffb\xff', '\xff')).toBe('a\xffb')
      expect(TrimRight('a\xffb\xff', '\xff')).toBe('a\xffb')
      expect(TrimLeft('a\xffb\xff', '\xff')).toBe('a\xffb\xff')
      expect(Trim($.goString('a\u00a0'), $.goString(' \u00a0'))).toBe('a')
      expect(Trim(' a ', '')).toBe(' a ')
    })

    it('replaces around runes when old is empty', () => {
      // Go: Replace with an empty old inserts before each rune and at the end,
      // up to n times, and copies the rest of s unchanged.
      expect(Replace('abc', '', '-', 1)).toBe('-abc')
      expect(Replace('abc', '', '-', 3)).toBe('-a-b-c')
      expect(Replace('abc', '', '-', 4)).toBe('-a-b-c-')
      expect(Replace('abc', '', '-', 5)).toBe('-a-b-c-')
      expect(Replace('', '', '-', -1)).toBe('-')
      expect(Replace('', '', '-', 2)).toBe('-')
      // Go: an invalid byte is one rune to Replace.
      expect(Replace('a\xffb', '', '-', -1)).toBe('-a-\xff-b-')
      expect(Replace('aaa', 'a', 'b', 0)).toBe('aaa')
      expect(Replace('aaa', 'a', 'b', 1)).toBe('baa')
    })

    it('indexes runes and bytes with invalid UTF-8 present', () => {
      const s = 'a\xffb' + $.goString('\u00e9')
      // Go: IndexRune(U+FFFD) finds the first invalid byte, an invalid or
      // surrogate rune is absent, and the rune after it has its byte index.
      expect(IndexRune(s, 0xfffd)).toBe(1)
      expect(IndexRune(s, 0xe9)).toBe(3)
      expect(IndexRune(s, -1)).toBe(-1)
      expect(IndexRune(s, 0xd800)).toBe(-1)
      expect(IndexAny(s, $.goString('\u00e9'))).toBe(3)
      expect(LastIndexAny(s, $.goString('\u00e9'))).toBe(3)
      expect(LastIndexAny(s, '\xffb')).toBe(2)
      expect(IndexByte(s, 0xff)).toBe(1)
      expect(LastIndexByte(s, 0xff)).toBe(1)
      expect(Index(s, $.goString('\u00e9'))).toBe(3)
      // Go: an invalid byte counts as one rune.
      expect(Count('a\xffb', '')).toBe(4)
      expect(Count('hello', '')).toBe(6)
      expect(Count('aaa', 'aa')).toBe(1)
    })

    it('replaces each run of invalid UTF-8 once and keeps a valid RuneError', () => {
      // Go: a valid U+FFFD is kept; each run of invalid bytes becomes one copy
      // of the replacement.
      expect(ToValidUTF8($.goString('a\ufffdb'), '?')).toBe(
        $.goString('a\ufffdb'),
      )
      expect(ToValidUTF8('a\xffb\xfec', '?')).toBe('a?b?c')
      expect(ToValidUTF8('\xe4\xb8', '')).toBe('')
      // Go: Map drops a rune mapped to a negative value and maps an invalid
      // byte as RuneError.
      expect(Map((r) => (r === 0x62 ? -1 : r), 'abc')).toBe('ac')
      expect(Map((r) => (r === 0xfffd ? 0x3f : r), 'a\xffb')).toBe('a?b')
    })

    it('cuts at the first and last separator, including an empty one', () => {
      // Go: Cut(s, "") splits before the first rune and CutLast after the last.
      expect(Cut('abc', '')).toEqual(['', 'abc', true])
      expect(CutLast('abc', '')).toEqual(['abc', '', true])
      expect(Cut('a\xffb', '\xff')).toEqual(['a', 'b', true])
      expect(CutLast('a\xffb', '\xff')).toEqual(['a', 'b', true])
      expect(CutPrefix('abc', '')).toEqual(['abc', true])
      expect(CutSuffix('abc', '')).toEqual(['abc', true])
      expect(TrimPrefix('abc', '')).toBe('abc')
      expect(TrimPrefix('abc', 'abc')).toBe('')
      expect(TrimSuffix('abc', '')).toBe('abc')
      expect(TrimSuffix('abc', 'abc')).toBe('')
    })
  })
})

import { Map, Value, reflectHooks } from './type.js'
import { ValueError, type ReflectValue } from './types.js'

export { MapOf } from './type.js'

/**
 * MapIter is an iterator for ranging over a map, as in Go's reflect.MapIter.
 * It starts before the first entry; each call to Next advances it.
 * Key and Value return reflect.Values of the map's key and element types.
 * They are read only if the map value ranged over is.
 */
export class MapIter {
  // iterator ranges over the map from the first call to Next on, and current is
  // the entry that it is at.
  private iterator?: Iterator<[unknown, unknown]>
  private current?: IteratorResult<[unknown, unknown]>

  constructor(private source: Value = new Value()) {}

  // Next advances the iterator and reports whether there is another entry. It
  // panics when it was false before.
  public Next(): boolean {
    if (!this.source.IsValid()) {
      throw new Error(
        'MapIter.Next called on an iterator that does not have an associated map Value',
      )
    }
    if (this.exhausted()) {
      throw new Error('MapIter.Next called on exhausted iterator')
    }
    this.iterator ??= mapEntries(this.source)
    this.current = this.iterator.next()
    return !this.current.done
  }

  // started reports whether Next was called.
  public started(): boolean {
    return this.current !== undefined
  }

  // exhausted reports whether the last call to Next returned false.
  public exhausted(): boolean {
    return this.current?.done === true
  }

  // Key returns the key of the current entry.
  public Key(): Value {
    return this.entryValue('Key', 0)
  }

  // Value returns the value of the current entry.
  public Value(): Value {
    return this.entryValue('Value', 1)
  }

  // entryValue returns the key or value of the current entry, for the given
  // method, with the access of the map value ranged over.
  private entryValue(method: 'Key' | 'Value', part: 0 | 1): Value {
    if (this.current === undefined) {
      throw new Error(`MapIter.${method} called before Next`)
    }
    if (this.current.done) {
      throw new Error(`MapIter.${method} called on exhausted iterator`)
    }
    const typ = this.source.Type()
    return this.source.derive(
      new Value(
        this.current.value[part] as ReflectValue,
        part === 0 ? typ.Key() : typ.Elem(),
      ),
    )
  }

  // Reset modifies iter to iterate over v, which must be a map value, or the
  // zero Value to drop the map that it referred to.
  public Reset(v: Value): void {
    if (v.IsValid() && v.Kind() !== Map) {
      throw new ValueError({ Kind: v.Kind(), Method: 'unknown method' })
    }
    this.source = v
    this.iterator = undefined
    this.current = undefined
  }
}

// mapEntries returns an iterator over the entries of the map that v holds.
function mapEntries(v: Value): Iterator<[unknown, unknown]> {
  return (v.mapValue() ?? new globalThis.Map()).entries()
}

reflectHooks.mapRange = (source) => new MapIter(source)

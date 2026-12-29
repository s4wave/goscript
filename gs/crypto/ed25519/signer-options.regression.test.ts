import { describe, expect, it } from 'vitest'
import * as $ from '@goscript/builtin/index.js'
import {
  NewKeyFromSeed,
  Options,
  PrivateKey_Sign,
  Sign,
  Verify,
  VerifyWithOptions,
} from './index.js'

const message = new TextEncoder().encode(
  'context must not be silently discarded',
)
async function privateKey(): Promise<$.Bytes> {
  return NewKeyFromSeed(new Uint8Array(32).fill(7))
}

describe('Ed25519 signer option enforcement', () => {
  it('signs with the Context, and not with pure Ed25519', async () => {
    const key = await privateKey()
    const options = new Options({ Context: 'protocol A' })
    const [sig, err] = await PrivateKey_Sign(key, null, message, options)
    expect(err).toBeNull()

    const pub = $.goSlice(key, 32)
    expect(await VerifyWithOptions(pub, message, sig, options)).toBeNull()
    expect(await Verify(pub, message, sig)).toBe(false)
    const other = new Options({ Context: 'protocol B' })
    expect((await VerifyWithOptions(pub, message, sig, other))?.Error()).toBe(
      'ed25519: invalid signature',
    )
  })

  it('checks the length of the key, the context and the hash', async () => {
    const key = await privateKey()
    for (const [priv, options, want] of [
      [null, { Context: 'a' }, 'ed25519: bad private key length: 0'],
      [
        key,
        { Context: 'a'.repeat(256) },
        'ed25519: bad Ed25519ctx context length: 256',
      ],
      [
        key,
        { Hash: 7 },
        `ed25519: bad Ed25519ph message hash length: ${message.length}`,
      ],
    ] as const) {
      const opts = new Options(options)
      const [sig, err] = await PrivateKey_Sign(priv, null, message, opts)
      expect(sig).toBeNull()
      expect(err?.Error()).toBe(want)
    }
  })

  it('uses Options behind a Go variable reference or interface box', async () => {
    const key = await privateKey()
    const options = new Options({ Context: 'protocol B' })
    const [want] = await PrivateKey_Sign(key, null, message, options)
    for (const opts of [
      $.varRef(options),
      $.interfaceValue<Options>(
        new Options({ Context: 'protocol B' }),
        '*ed25519.Options',
      ),
      {
        __goType: '*ed25519.Options',
        __goValue: $.varRef(options),
        HashFunc: () => 0,
      },
    ]) {
      const [sig, err] = await PrivateKey_Sign(key, null, message, opts)
      expect(err).toBeNull()
      expect(sig).toEqual(want)
    }
  })

  it('preserves pure signing for nil, plain, reference, and custom hash-zero options', async () => {
    const key = await privateKey()
    const expected = Array.from($.bytesToUint8Array(await Sign(key, message)))
    for (const opts of [
      null,
      new Options(),
      $.varRef(new Options()),
      { HashFunc: () => 0 },
    ]) {
      const [sig, err] = await PrivateKey_Sign(key, null, message, opts)
      expect(err).toBeNull()
      expect(Array.from($.bytesToUint8Array(sig))).toEqual(expected)
      expect(await Verify($.goSlice(key, 32), message, sig)).toBe(true)
    }
  })

  it('continues rejecting unsupported prehash options', async () => {
    const [sig, err] = await PrivateKey_Sign(
      await privateKey(),
      null,
      message,
      new Options({ Hash: 5 }),
    )
    expect(sig).toBeNull()
    expect(err?.Error()).toBe(
      'ed25519: expected opts.HashFunc() zero (unhashed message, for standard Ed25519) or SHA-512 (for Ed25519ph)',
    )
  })
})

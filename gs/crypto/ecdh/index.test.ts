import { describe, expect, it } from 'vitest'

import {
  P256,
  P384,
  P521,
  X25519,
  type Curve,
  PrivateKey,
  PublicKey,
} from './index.js'

describe('crypto/ecdh override', () => {
  it('matches the RFC 7748 X25519 test vector', () => {
    const curve = X25519()
    const [alice, aliceErr] = curve.NewPrivateKey(
      hex('77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a'),
    )
    const [bobPub, bobPubErr] = curve.NewPublicKey(
      hex('de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f'),
    )

    expect(aliceErr).toBeNull()
    expect(bobPubErr).toBeNull()
    expect(toHex(alice!.PublicKey().Bytes())).toBe(
      '8520f0098930a754748b7ddcb43ef75a0dbf3a0d26381af4eba4a98eaa9b4e6a',
    )

    const [shared, sharedErr] = alice!.ECDH(bobPub)
    expect(sharedErr).toBeNull()
    expect(toHex(shared)).toBe(
      '4a5d9d5ba4ce2de1728e3bf480350f25e07e21c947d19e3376f09b3c1e161742',
    )
  })

  it('rejects low-order remote points', () => {
    const [priv] = X25519().NewPrivateKey(new Uint8Array(32).fill(7))
    for (const point of [
      '00'.repeat(32),
      '01' + '00'.repeat(31),
      'e0eb7a7c3b41b8ae1656e3faf19fc46ada098deb9c32b1fd866205165f49b800',
      '5f9c95bca3508c24b1d0b1559c83ef5b04445cc4581c8e86d8224eddd09f1157',
      'ec' + 'ff'.repeat(30) + '7f',
      'ed' + 'ff'.repeat(30) + '7f',
      'ee' + 'ff'.repeat(30) + '7f',
    ]) {
      const [remote] = X25519().NewPublicKey(hex(point))
      const [shared, err] = priv!.ECDH(remote)
      expect(shared).toBeNull()
      expect(err?.Error()).toBe(
        'crypto/ecdh: bad X25519 remote ECDH input: low order point',
      )
    }
  })

  it('tells apart keys of two curves with the same bytes', () => {
    const scalar = '11'.repeat(32)
    const nist = newPrivateKey(P256(), scalar)
    const montgomery = newPrivateKey(X25519(), scalar)
    expect(nist.Bytes()).toEqual(montgomery.Bytes())
    expect(nist.Equal(montgomery)).toBe(false)
    expect(montgomery.Equal(nist)).toBe(false)

    // Public keys of the two curves differ in length, so build one with the
    // bytes of the other to compare the curve alone.
    const bytes = montgomery.PublicKey().Bytes()
    const relabeled = new PublicKey({ curve: P256(), publicKey: bytes })
    expect(relabeled.Equal(montgomery.PublicKey())).toBe(false)
    expect(montgomery.PublicKey().Equal(relabeled)).toBe(false)
  })

  describe.each([
    {
      name: 'P-256',
      curve: P256(),
      size: 32,
      first: '11',
      order: 'ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551',
      prime: 'ffffffff00000001000000000000000000000000ffffffffffffffffffffffff',
      zeroY: '66485c780e2f83d72433bd5d84a06bb6541c2af31dae871728bf856a174f93f4',
      publicKey:
        '0217e617f0b6443928278f96999e69a23a4f2c152bdf6d6cdf66e5b80282d4ed194a7debcb97712d2dda3ca85aa8765a56f45fc758599652f2897c65306e5794',
      shared:
        'ccfc261f58193c98ca4ad4a53bbac6f0ee29bc4d48438090446908622ca79af6',
    },
    {
      name: 'P-384',
      curve: P384(),
      size: 48,
      first: '11',
      order:
        'ffffffffffffffffffffffffffffffffffffffffffffffffc7634d81f4372ddf581a0db248b0a77aecec196accc52973',
      prime:
        'fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffeffffffff0000000000000000ffffffff',
      zeroY:
        '3cf99ef04f51a5ea630ba3f9f960dd593a14c9be39fd2bd215d3b4b08aaaf86bbf927f2c46e52ab06fb742b8850e521e',
      publicKey:
        '386e767ea5cb716c9cd620ff7342129c892a6fccefe612140c80bff59e943468019dda16e5079b0c1d9001d23a624b6dd088d0c3826394194787403e8a7d07e5e22f7e9c0b8e80fa1faff5d28b4bb597b267f0b87023ca61fc8454bddefd2e0e',
      shared:
        '2ac3da23c114b5b1f3aa200cf3c57bebd1b3b880a0e68066ab5d00dda50dcfe6cd03410292346187a84b1f12d53569c0',
    },
    {
      name: 'P-521',
      curve: P521(),
      size: 66,
      first: '01',
      order:
        '01fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffa51868783bf2f966b7fcc0148f709a5d03bb5c9b8899c47aebb6fb71e91386409',
      prime:
        '01ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff',
      zeroY:
        '012df13601594a883ef2d935e44bb90bf4d6619b74e52af7552f97769011c0719eb439cfab2a88d40fe59a2bed1f43557169a2d0a2ccd280c607b92bbf51ffe0b078',
      publicKey:
        '01f17c0111ebe63872f40a45aeeddec7ca8946aa5b2e798487ddec42f579edf7c5b5d780199bb7cea72401def9ced4475e538e61bfa6e9cd7bbfafc8e47051a6fad301527f7dbcf2ec7dd744f72998138bd4907950ae2bf7aaa83810f9b08be6ae4e00ce606dd875a849187e7235735df2a9256ff662e096cfc19273c208f0f3d93ee1a1',
      shared:
        '011feb6c7d6b1bbe1d4cb373e65b17993e4f1fe7f8b6ff3ee6f16279efb54de8c8ed08e4832de4c5c6d0f7067729164beb87ed72711d5a7ee08a0da98a3c3206d693',
    },
  ])(
    '$name',
    ({ curve, size, first, order, prime, zeroY, publicKey, shared }) => {
      // Go's crypto/ecdh gave publicKey for the scalar of 0x11 bytes, and shared
      // for that key with the one of 0x22 bytes. A P-521 scalar starts with 1.
      const alice = () => newPrivateKey(curve, first + '11'.repeat(size - 1))
      const bob = () =>
        newPrivateKey(
          curve,
          (first === '11' ? '22' : first) + '22'.repeat(size - 1),
        )

      it('matches the keys and shared secret of Go', () => {
        expect(toHex(alice().PublicKey().Bytes())).toBe('04' + publicKey)
        const [bobPublic, err] = curve.NewPublicKey(bob().PublicKey().Bytes())
        expect(err).toBeNull()

        expect(alice().ECDH(bobPublic)).toEqual([hex(shared), null])
        expect(bob().ECDH(alice().PublicKey())).toEqual([hex(shared), null])
      })

      it('generates keys that agree on a secret', async () => {
        const [local, localErr] = await curve.GenerateKey(null)
        const [remote, remoteErr] = await curve.GenerateKey(null)
        expect([localErr, remoteErr]).toEqual([null, null])
        expect(local!.Bytes()).toHaveLength(size)
        expect(local!.Equal(remote)).toBe(false)

        const [secret, err] = local!.ECDH(remote!.PublicKey())
        expect(err).toBeNull()
        expect(secret).toHaveLength(size)
        expect(remote!.ECDH(local!.PublicKey())).toEqual([secret, null])
      })

      it('rejects private keys outside the range of scalars', () => {
        const scalars = [
          '',
          '00'.repeat(size),
          order,
          'ff'.repeat(size),
          '11'.repeat(size - 1),
          '00' + '11'.repeat(size),
        ]
        for (const scalar of scalars) {
          const [key, err] = curve.NewPrivateKey(hex(scalar))
          expect(key).toBeNull()
          expect(err?.Error()).toBe('crypto/ecdh: invalid private key')
        }
      })

      it('rejects public keys that are not uncompressed points', () => {
        const x = publicKey.slice(0, 2 * size)
        const points = [
          '',
          '00',
          '02' + x,
          '03' + x,
          '04' + x,
          '04' + '11'.repeat(2 * size),
          '04' + publicKey + '00',
          '04' + '00'.repeat(2 * size),
        ]
        for (const point of points) {
          const [key, err] = curve.NewPublicKey(hex(point))
          expect(key).toBeNull()
          expect(err?.Error()).toBe('crypto/ecdh: invalid public key')
        }
      })

      it('rejects a coordinate that is not below the prime', () => {
        // The curve has a point at x = 0. Its x written as the prime is the same
        // number modulo the prime, but not its canonical encoding.
        const [, zeroErr] = curve.NewPublicKey(
          hex('04' + '00'.repeat(size) + zeroY),
        )
        expect(zeroErr).toBeNull()

        const [key, err] = curve.NewPublicKey(hex('04' + prime + zeroY))
        expect(key).toBeNull()
        expect(err?.Error()).toBe('crypto/ecdh: invalid public key')
      })

      it('compares the curve and the bytes of keys', () => {
        const key = alice()
        expect(key.Equal(alice())).toBe(true)
        expect(key.PublicKey().Equal(alice().PublicKey())).toBe(true)
        expect(key.Equal(bob())).toBe(false)
        expect(key.PublicKey().Equal(bob().PublicKey())).toBe(false)
      })

      it('returns copies of the bytes of keys', () => {
        const key = alice()
        key.Bytes()!.fill(0)
        key.PublicKey().Bytes()!.fill(0)
        expect(key.Equal(alice())).toBe(true)
        expect(key.PublicKey().Equal(alice().PublicKey())).toBe(true)
      })

      it('rejects a key of another curve', () => {
        const [remote] = X25519().NewPublicKey(new Uint8Array(32).fill(9))
        const [, err] = alice().ECDH(remote)
        expect(err?.Error()).toBe(
          'crypto/ecdh: private key and public key curves do not match',
        )
      })
    },
  )
})

// newPrivateKey returns the key of a hex scalar, which must be valid.
function newPrivateKey(curve: Curve, scalar: string): PrivateKey {
  const [key, err] = curve.NewPrivateKey(hex(scalar))
  expect(err).toBeNull()
  return key!
}

function hex(value: string): Uint8Array {
  return new Uint8Array(
    (value.match(/../g) ?? []).map((byte) => Number.parseInt(byte, 16)),
  )
}

function toHex(value: Uint8Array | null): string {
  return Array.from(value ?? [], (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

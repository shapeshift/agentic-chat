import { describe, expect, test } from 'bun:test'

import { toChecksumAddress } from '../index'

const CHECKSUMMED = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed'

describe('toChecksumAddress', () => {
  test('checksums a lowercase address', () => {
    expect(toChecksumAddress(CHECKSUMMED.toLowerCase())).toBe(CHECKSUMMED)
  })

  test('returns a checksummed address unchanged', () => {
    expect(toChecksumAddress(CHECKSUMMED)).toBe(CHECKSUMMED)
  })

  test('re-checksums a mixed-case or uppercase address regardless of its checksum', () => {
    expect(toChecksumAddress('0x5AAeb6053F3E94C9b9A09f33669435E7Ef1BeAed')).toBe(CHECKSUMMED)
    expect(toChecksumAddress('0x5AAEB6053F3E94C9B9A09F33669435E7EF1BEAED')).toBe(CHECKSUMMED)
  })

  test('throws on a malformed address', () => {
    expect(() => toChecksumAddress('0x1234')).toThrow()
    expect(() => toChecksumAddress('5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed')).toThrow()
  })
})

import { describe, expect, test } from 'bun:test'

import { portfolioRequestSchema } from '../portfolio'

const isAccepted = (body: Record<string, unknown>) => portfolioRequestSchema.safeParse(body).success

describe('portfolioRequestSchema addresses', () => {
  test('validates the EVM address', () => {
    expect(isAccepted({ evmAddress: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed' })).toBe(true)
    expect(isAccepted({ evmAddress: '0x5AAeb6053F3E94C9b9A09f33669435E7Ef1BeAed' })).toBe(false)
  })

  test('validates the Solana address', () => {
    expect(isAccepted({ solanaAddress: 'So11111111111111111111111111111111111111112' })).toBe(true)
    expect(isAccepted({ solanaAddress: 'z'.repeat(44) })).toBe(false)
  })

  test('requires at least one address', () => {
    expect(isAccepted({})).toBe(false)
  })
})

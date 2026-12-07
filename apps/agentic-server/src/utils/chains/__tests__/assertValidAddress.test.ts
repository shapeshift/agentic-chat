import { btcChainId, ethChainId, solanaChainId, tronChainId } from '@shapeshiftoss/caip'
import { describe, expect, test } from 'bun:test'

import { assertValidAddress } from '../helpers'

const CHECKSUMMED_EVM = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed'
const WRAPPED_SOL_MINT = 'So11111111111111111111111111111111111111112'
const SOLANA_DEVNET_CHAIN_ID = 'solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1'

describe('assertValidAddress', () => {
  test('accepts lowercase and checksummed EVM addresses', () => {
    expect(() => assertValidAddress(CHECKSUMMED_EVM, ethChainId)).not.toThrow()
    expect(() => assertValidAddress(CHECKSUMMED_EVM.toLowerCase(), ethChainId)).not.toThrow()
  })

  test('rejects EVM addresses with a wrong checksum or length', () => {
    const wrongChecksum = '0x5AAeb6053F3E94C9b9A09f33669435E7Ef1BeAed'
    expect(() => assertValidAddress(wrongChecksum, ethChainId)).toThrow(`Invalid EVM address: ${wrongChecksum}`)
    expect(() => assertValidAddress('0x1234', ethChainId)).toThrow('Invalid EVM address: 0x1234')
  })

  test('accepts a Solana address that decodes to 32 bytes', () => {
    expect(() => assertValidAddress(WRAPPED_SOL_MINT, solanaChainId)).not.toThrow()
  })

  test('rejects Solana addresses that do not decode to 32 bytes', () => {
    const shortKey = '1'.repeat(31)
    const longKey = '1'.repeat(33)
    expect(() => assertValidAddress(shortKey, solanaChainId)).toThrow(`Invalid Solana address: ${shortKey}`)
    expect(() => assertValidAddress(longKey, solanaChainId)).toThrow(`Invalid Solana address: ${longKey}`)
    expect(() => assertValidAddress(CHECKSUMMED_EVM, solanaChainId)).toThrow('Invalid Solana address')
  })

  test('rejects Solana addresses on a non-mainnet Solana chain', () => {
    expect(() => assertValidAddress(WRAPPED_SOL_MINT, SOLANA_DEVNET_CHAIN_ID)).toThrow(
      `Invalid Solana address: ${WRAPPED_SOL_MINT}`
    )
  })

  test('rejects chains without transaction support even when the address is valid there', () => {
    expect(() => assertValidAddress('bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq', btcChainId)).toThrow(
      `Unsupported chain: ${btcChainId}`
    )
    expect(() => assertValidAddress('TLa2f6VPqDgRE67v1736s7bJ8Ray5wYjU7', tronChainId)).toThrow(
      `Unsupported chain: ${tronChainId}`
    )
  })
})

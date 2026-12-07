import { normalizeEvmAddress } from '@shapeshiftoss/address-validation'

// Ignores letter case like viem's getAddress: callers format trusted addresses, user input is validated strictly upstream
export const toChecksumAddress = (address: string): `0x${string}` =>
  normalizeEvmAddress(address.toLowerCase()) as `0x${string}`

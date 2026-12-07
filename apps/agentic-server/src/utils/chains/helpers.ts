import { isValidAddress } from '@shapeshiftoss/address-validation'
import { CHAIN_NAMESPACE, fromChainId } from '@shapeshiftoss/caip'

export const isEvmChain = (chainId: string): boolean => {
  const { chainNamespace } = fromChainId(chainId)
  return chainNamespace === CHAIN_NAMESPACE.Evm
}

export const isSolanaChain = (chainId: string): boolean => {
  const { chainNamespace } = fromChainId(chainId)
  return chainNamespace === CHAIN_NAMESPACE.Solana
}

/**
 * Check if chain supports transaction operations (send, swap, etc.)
 * Currently only EVM and Solana chains are supported
 */
export const supportsTxOperations = (chainId: string): boolean => {
  return isEvmChain(chainId) || isSolanaChain(chainId)
}

export const assertValidAddress = (address: string, chainId: string): void => {
  if (!supportsTxOperations(chainId)) throw new Error(`Unsupported chain: ${chainId}`)
  if (!isValidAddress(chainId, address)) {
    throw new Error(`Invalid ${isEvmChain(chainId) ? 'EVM' : 'Solana'} address: ${address}`)
  }
}

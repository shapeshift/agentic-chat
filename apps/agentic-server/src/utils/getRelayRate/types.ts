type AppFee = {
  recipient: string
  fee: string
}

type RelayToken = {
  chainId: number
  address: string
  symbol: string
  name: string
  decimals: number
}

type RelayCurrencyData = {
  currency: RelayToken
  amount: string
  amountFormatted: string
  amountUsd: string | null
  minimumAmount: string
}

type QuoteDetails = {
  currencyOut: RelayCurrencyData
  rate: string
  slippageTolerance: {
    origin: {
      percent: string
    }
    destination: {
      percent: string
    }
  }
  timeEstimate: number
}

type RelayEvmStepData = {
  to?: string
  data?: string
  value?: string
  gas?: string
}

export type RelaySolanaInstruction = {
  keys: {
    pubkey: string
    isSigner: boolean
    isWritable: boolean
  }[]
  data: string
  programId: string
}

type RelaySolanaStepData = {
  instructions: RelaySolanaInstruction[]
  addressLookupTableAddresses: string[]
}

type RelayStepData = RelayEvmStepData | RelaySolanaStepData

type RelayQuoteStep = {
  id: string
  data?: RelayStepData
}

export type RelayFetchQuoteParams = {
  user: string
  originChainId: number
  destinationChainId: number
  originCurrency: string
  destinationCurrency: string
  tradeType: 'EXACT_INPUT' | 'EXACT_OUTPUT' | 'EXPECTED_OUTPUT'
  recipient?: string
  amount?: string
  referrer?: string
  refundOnOrigin?: boolean
  refundTo?: string
  slippageTolerance?: string
  appFees?: AppFee[]
}

export type RelayQuote = {
  requestId: string
  originGas?: RelayCurrencyData
  details: QuoteDetails
  steps: RelayQuoteStep[]
}

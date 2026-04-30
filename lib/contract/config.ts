import { http, createConfig } from 'wagmi'
import { arbitrumSepolia, sepolia } from 'wagmi/chains'
import { getDefaultWallets } from '@rainbow-me/rainbowkit'
import { metaMask } from 'wagmi/connectors'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'demo'

const { connectors: defaultConnectors } = getDefaultWallets({
  appName: 'Smart Supply Chain',
  projectId,
})

export const chains = [arbitrumSepolia, sepolia] as const

// Combine default connectors with explicit MetaMask
export const config = createConfig({
  chains,
  connectors: [
    metaMask(), // Explicitly add MetaMask first
    ...defaultConnectors, // Then add the rest (WalletConnect, Coinbase, etc.)
  ],
  transports: {
    [arbitrumSepolia.id]: http(),
    [sepolia.id]: http(),
  },
})

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}` || '0x0000000000000000000000000000000000000000'

// Export ABI for contract interactions
export const SMART_SUPPLY_CHAIN_ABI = [
  {
    inputs: [
      { name: "_merkleRoot", type: "bytes32" },
      { name: "_ipfsCid", type: "string" },
      { name: "_productCount", type: "uint256" }
    ],
    name: "createBatch",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [{ name: "_batchId", type: "uint256" }],
    name: "getBatchDetails",
    outputs: [
      { name: "merkleRoot", type: "bytes32" },
      { name: "ipfsCid", type: "string" },
      { name: "manufacturer", type: "address" },
      { name: "status", type: "uint8" },
      { name: "productCount", type: "uint256" },
      { name: "totalTransfers", type: "uint256" },
      { name: "timestamp", type: "uint256" }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "batchCounter",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function"
  }
] as const
import { http, createConfig } from 'wagmi'
import { arbitrumSepolia, sepolia } from 'wagmi/chains'
import { getDefaultWallets } from '@rainbow-me/rainbowkit'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || ''

const { connectors } = getDefaultWallets({
    appName: 'Smart Supply Chain',
    projectId,
})

export const chains = [arbitrumSepolia, sepolia] as const

export const config = createConfig({
    chains,
    connectors,
    transports: {
        [arbitrumSepolia.id]: http(process.env.NEXT_PUBLIC_ARBITRUM_RPC),
        [sepolia.id]: http(),
    },
})

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`
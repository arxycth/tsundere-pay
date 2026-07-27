import { http, createConfig, createStorage, cookieStorage } from "wagmi"
import {
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
  bsc,
  avalanche,
  sepolia,
  polygonAmoy,
  baseSepolia,
} from "wagmi/chains"
import { injected } from "wagmi/connectors"

export const supportedChains = [
  mainnet,
  bsc,
  avalanche,
  polygon,
  optimism,
  arbitrum,
  base,
  sepolia,
  polygonAmoy,
  baseSepolia,
] as const

export const config = createConfig({
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
  chains: supportedChains,
  connectors: [injected()],
  transports: {
    [mainnet.id]: http(),
    [bsc.id]: http(),
    [avalanche.id]: http(),
    [polygon.id]: http(),
    [optimism.id]: http(),
    [arbitrum.id]: http(),
    [base.id]: http(),
    [sepolia.id]: http(),
    [polygonAmoy.id]: http(
      "https://polygon-amoy-bor-rpc.publicnode.com"
    ),
    [baseSepolia.id]: http(),
  },
})
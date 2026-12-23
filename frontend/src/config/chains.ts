import { hardhat, mainnet, sepolia } from "wagmi/chains";
import type { Chain } from "viem";

export const SUPPORTED_CHAINS: readonly [Chain, ...Chain[]] = [
  sepolia,
  mainnet,
  hardhat,
];

export function isSupportedChain(chainId?: number): boolean {
  if (!chainId) return false;
  return SUPPORTED_CHAINS.some((chain) => chain.id === chainId);
}

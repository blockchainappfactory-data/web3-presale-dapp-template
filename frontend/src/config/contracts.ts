import { hardhat, mainnet, sepolia } from "wagmi/chains";
import type { ContractAddresses } from "@/types";
import { env } from "./env";

/**
 * Chain-indexed contract address registry.
 * TODO: Populate mainnet/sepolia addresses after running `contracts/deploy`.
 */
export const CONTRACT_ADDRESSES: Record<number, ContractAddresses> = {
  [sepolia.id]: {
    presale: env.presaleAddress,
    saleToken: env.tokenAddress,
    usdt: env.usdtAddress,
    usdc: env.usdcAddress,
  },
  [mainnet.id]: {
    presale: env.presaleAddress,
    saleToken: env.tokenAddress,
    usdt: env.usdtAddress,
    usdc: env.usdcAddress,
  },
  [hardhat.id]: {
    presale: env.presaleAddress,
    saleToken: env.tokenAddress,
    usdt: env.usdtAddress,
    usdc: env.usdcAddress,
  },
};

export function getContractAddresses(chainId?: number): ContractAddresses {
  if (chainId && CONTRACT_ADDRESSES[chainId]) {
    return CONTRACT_ADDRESSES[chainId];
  }
  return CONTRACT_ADDRESSES[env.defaultChainId] ?? CONTRACT_ADDRESSES[sepolia.id];
}

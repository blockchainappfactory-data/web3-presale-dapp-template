import type { Address } from "viem";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000" as Address;

/**
 * Typed environment configuration for the frontend starter.
 */
export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Web3 Presale DApp",
  walletConnectProjectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "DEMO_PROJECT_ID",
  defaultChainId: Number(process.env.NEXT_PUBLIC_DEFAULT_CHAIN_ID || 11155111),
  presaleAddress: (process.env.NEXT_PUBLIC_PRESALE_CONTRACT_ADDRESS || ZERO_ADDRESS) as Address,
  tokenAddress: (process.env.NEXT_PUBLIC_TOKEN_CONTRACT_ADDRESS || ZERO_ADDRESS) as Address,
  usdtAddress: (process.env.NEXT_PUBLIC_USDT_CONTRACT_ADDRESS || ZERO_ADDRESS) as Address,
  usdcAddress: (process.env.NEXT_PUBLIC_USDC_CONTRACT_ADDRESS || ZERO_ADDRESS) as Address,
  adminAddress: (process.env.NEXT_PUBLIC_ADMIN_ADDRESS || ZERO_ADDRESS) as Address,
} as const;

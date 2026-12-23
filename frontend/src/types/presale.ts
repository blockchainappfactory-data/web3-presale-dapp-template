import type { Address } from "viem";

export type PaymentSymbol = "ETH" | "USDT" | "USDC";

export interface PaymentMethod {
  symbol: PaymentSymbol;
  name: string;
  decimals: number;
  isNative: boolean;
  tokenAddress?: Address;
}

export interface PresaleStage {
  id: number;
  label: string;
  tokenPriceUsd: number;
  hardCapTokens: bigint;
  tokensSold: bigint;
  startTime: number;
  endTime: number;
  active: boolean;
}

export interface UserContribution {
  totalPurchasedTokens: bigint;
  totalClaimedTokens: bigint;
  usdContributed: bigint;
}

export interface PurchaseRecord {
  txHash: `0x${string}`;
  timestamp: number;
  paymentSymbol: PaymentSymbol;
  paymentAmount: string;
  tokensAllocated: string;
  stageId: number;
}

export interface VestingMilestone {
  id: string;
  label: string;
  unlockDate: string;
  percentage: number;
  unlocked: boolean;
}

export interface PresaleStats {
  currentStageId: number;
  totalUsdRaised: bigint;
  totalTokensSold: bigint;
  claimEnabled: boolean;
  isPaused: boolean;
}

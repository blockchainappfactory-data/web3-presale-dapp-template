import type { PaymentMethod, VestingMilestone } from "@/types";
import { env } from "./env";

export const TOKEN_METADATA = {
  name: "Presale Token",
  symbol: "PRE",
  decimals: 18,
  totalSupply: "1,000,000,000",
} as const;

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    decimals: 18,
    isNative: true,
  },
  {
    symbol: "USDT",
    name: "Tether USD",
    decimals: 6,
    isNative: false,
    tokenAddress: env.usdtAddress,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    isNative: false,
    tokenAddress: env.usdcAddress,
  },
];

export const TOKENOMICS_ALLOCATION = [
  { label: "Public Presale", percentage: 40 },
  { label: "Liquidity & CEX", percentage: 25 },
  { label: "Ecosystem & Rewards", percentage: 20 },
  { label: "Team & Advisors (Vested)", percentage: 15 },
] as const;

export const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    title: "Architecture & Audits",
    items: ["Smart contract design", "Security audit", "Presale launch"],
  },
  {
    phase: "Phase 2",
    title: "Token Generation & Listing",
    items: ["Claim portal activation", "DEX liquidity pool", "CMC / CG listing"],
  },
  {
    phase: "Phase 3",
    title: "Ecosystem Expansion",
    items: ["Staking & governance", "Cross-chain bridge", "Partner integrations"],
  },
] as const;

export const DEFAULT_VESTING_SCHEDULE: VestingMilestone[] = [
  { id: "tge", label: "TGE Unlock", unlockDate: "TBD", percentage: 25, unlocked: false },
  { id: "m1", label: "Month 1", unlockDate: "TBD", percentage: 25, unlocked: false },
  { id: "m2", label: "Month 2", unlockDate: "TBD", percentage: 25, unlocked: false },
  { id: "m3", label: "Month 3", unlockDate: "TBD", percentage: 25, unlocked: false },
];

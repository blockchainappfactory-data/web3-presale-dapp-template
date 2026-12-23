"use client";

import { useAccount, useChainId, useReadContract } from "wagmi";
import { tokenPresaleAbi } from "@/abi";
import { getContractAddresses } from "@/config/contracts";
import type { PresaleStage, PresaleStats, UserContribution } from "@/types";

/**
 * Starter hook for reading presale stage, global stats, and user contribution.
 * TODO: Wire multicall (`useReadContracts`) for single-RPC batched reads.
 */
export function usePresaleData() {
  const chainId = useChainId();
  const { address } = useAccount();
  const { presale } = getContractAddresses(chainId);

  const { data: currentStageId } = useReadContract({
    address: presale,
    abi: tokenPresaleAbi,
    functionName: "currentStageId",
  });

  const stageQuery = useReadContract({
    address: presale,
    abi: tokenPresaleAbi,
    functionName: "getStage",
    args: [currentStageId ?? 0n],
  });

  const contributionQuery = useReadContract({
    address: presale,
    abi: tokenPresaleAbi,
    functionName: "getUserContribution",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  });

  const placeholderStats: PresaleStats = {
    currentStageId: Number(currentStageId ?? 0n),
    totalUsdRaised: 0n,
    totalTokensSold: 0n,
    claimEnabled: false,
    isPaused: false,
  };

  const placeholderStage: PresaleStage = {
    id: Number(currentStageId ?? 0n),
    label: `Stage ${Number(currentStageId ?? 0n) + 1}`,
    tokenPriceUsd: 0.05,
    hardCapTokens: stageQuery.data?.hardCapTokens ?? 0n,
    tokensSold: stageQuery.data?.tokensSold ?? 0n,
    startTime: Number(stageQuery.data?.startTime ?? 0n),
    endTime: Number(stageQuery.data?.endTime ?? 0n),
    active: stageQuery.data?.active ?? false,
  };

  const userContribution: UserContribution | undefined = contributionQuery.data
    ? {
        totalPurchasedTokens: contributionQuery.data.totalPurchasedTokens,
        totalClaimedTokens: contributionQuery.data.totalClaimedTokens,
        usdContributed: contributionQuery.data.usdContributed,
      }
    : undefined;

  return {
    stats: placeholderStats,
    stage: placeholderStage,
    userContribution,
    isLoading: stageQuery.isLoading || contributionQuery.isLoading,
  };
}

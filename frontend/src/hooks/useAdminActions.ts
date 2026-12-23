"use client";

import { useChainId, useWriteContract } from "wagmi";
import { tokenPresaleAbi } from "@/abi";
import { getContractAddresses } from "@/config/contracts";

/**
 * Starter hook for owner/admin actions (toggle claim, pause/unpause, stage updates).
 * TODO: Add `configureStage`, `withdrawNative`, and `withdrawERC20` calls.
 */
export function useAdminActions() {
  const chainId = useChainId();
  const { presale } = getContractAddresses(chainId);
  const { writeContractAsync, isPending } = useWriteContract();

  async function setClaimEnabled(enabled: boolean) {
    return writeContractAsync({
      address: presale,
      abi: tokenPresaleAbi,
      functionName: "setClaimEnabled",
      args: [enabled],
    });
  }

  async function setPaused(paused: boolean) {
    return writeContractAsync({
      address: presale,
      abi: tokenPresaleAbi,
      functionName: paused ? "pause" : "unpause",
    });
  }

  return {
    setClaimEnabled,
    setPaused,
    isSubmitting: isPending,
  };
}

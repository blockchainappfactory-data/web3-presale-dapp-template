"use client";

import { useChainId, useWriteContract } from "wagmi";
import { tokenPresaleAbi } from "@/abi";
import { getContractAddresses } from "@/config/contracts";
import { parseWeb3Error } from "@/lib/errors";
import { usePresaleStore } from "@/store/usePresaleStore";

/**
 * Starter hook for claiming vested tokens once `claimEnabled` is true.
 */
export function useClaimTokens() {
  const chainId = useChainId();
  const { presale } = getContractAddresses(chainId);
  const { setTxState } = usePresaleStore();
  const { writeContractAsync, isPending } = useWriteContract();

  async function claimTokens() {
    setTxState({ status: "confirming" });
    try {
      const hash = await writeContractAsync({
        address: presale,
        abi: tokenPresaleAbi,
        functionName: "claimTokens",
      });
      setTxState({ status: "success", hash });
      return hash;
    } catch (error) {
      setTxState({ status: "error", errorMessage: parseWeb3Error(error) });
      throw error;
    }
  }

  return {
    claimTokens,
    isClaiming: isPending,
  };
}

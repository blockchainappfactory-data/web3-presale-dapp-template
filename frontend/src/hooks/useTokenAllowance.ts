"use client";

import type { Address } from "viem";
import { useAccount, useChainId, useReadContract, useWriteContract } from "wagmi";
import { erc20Abi } from "@/abi";
import { getContractAddresses } from "@/config/contracts";

/**
 * Starter hook for checking and approving ERC-20 allowance (USDT/USDC -> TokenPresale).
 */
export function useTokenAllowance(tokenAddress?: Address) {
  const chainId = useChainId();
  const { address } = useAccount();
  const { presale } = getContractAddresses(chainId);

  const allowanceQuery = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: "allowance",
    args: address ? [address, presale] : undefined,
    query: { enabled: Boolean(address && tokenAddress) },
  });

  const { writeContractAsync, isPending } = useWriteContract();

  async function approve(amount: bigint) {
    if (!tokenAddress) throw new Error("No payment token selected");
    // TODO: Wait for transaction receipt via `waitForTransactionReceipt`
    return writeContractAsync({
      address: tokenAddress,
      abi: erc20Abi,
      functionName: "approve",
      args: [presale, amount],
    });
  }

  return {
    allowance: allowanceQuery.data ?? 0n,
    isApproving: isPending,
    approve,
    refetchAllowance: allowanceQuery.refetch,
  };
}

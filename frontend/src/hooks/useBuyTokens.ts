"use client";

import { parseEther, parseUnits, zeroAddress, type Address } from "viem";
import { useChainId, useWriteContract } from "wagmi";
import { tokenPresaleAbi } from "@/abi";
import { getContractAddresses } from "@/config/contracts";
import { PAYMENT_METHODS } from "@/config/presale";
import { parseWeb3Error } from "@/lib/errors";
import { usePresaleStore } from "@/store/usePresaleStore";
import type { PaymentSymbol } from "@/types";

/**
 * Starter hook for executing native (`buyWithNative`) and ERC-20 (`buyWithToken`) purchases.
 * TODO: Integrate allowance check/approval and receipt confirmation before updating UI state.
 */
export function useBuyTokens() {
  const chainId = useChainId();
  const { presale } = getContractAddresses(chainId);
  const { setTxState } = usePresaleStore();
  const { writeContractAsync, isPending } = useWriteContract();

  async function buyTokens(
    paymentSymbol: PaymentSymbol,
    amountInput: string,
    referrer?: Address
  ) {
    const method = PAYMENT_METHODS.find((m) => m.symbol === paymentSymbol);
    if (!method) throw new Error("Unsupported payment method");

    const ref = referrer || zeroAddress;
    setTxState({ status: "confirming" });

    try {
      const hash = method.isNative
        ? await writeContractAsync({
            address: presale,
            abi: tokenPresaleAbi,
            functionName: "buyWithNative",
            args: [ref],
            value: parseEther(amountInput || "0"),
          })
        : await writeContractAsync({
            address: presale,
            abi: tokenPresaleAbi,
            functionName: "buyWithToken",
            args: [
              method.tokenAddress ?? zeroAddress,
              parseUnits(amountInput || "0", method.decimals),
              ref,
            ],
          });

      setTxState({ status: "success", hash });
      return hash;
    } catch (error) {
      setTxState({ status: "error", errorMessage: parseWeb3Error(error) });
      throw error;
    }
  }

  return {
    buyTokens,
    isBuying: isPending,
  };
}

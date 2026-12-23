"use client";

import { usePresaleStore } from "@/store/usePresaleStore";
import { shortenAddress } from "@/lib/utils";

/**
 * Starter transaction status toast/banner reflecting `usePresaleStore().txState`.
 */
export function TransactionToast() {
  const { txState, resetTxState } = usePresaleStore();

  if (txState.status === "idle") return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-gray-700 bg-surface p-4 shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm">
          <p className="font-semibold capitalize">Transaction: {txState.status}</p>
          {txState.hash && (
            <p className="mt-1 text-xs text-gray-400">
              Tx: {shortenAddress(txState.hash, 6)}
            </p>
          )}
          {txState.errorMessage && (
            <p className="mt-1 text-xs text-red-400">{txState.errorMessage}</p>
          )}
        </div>
        <button
          type="button"
          onClick={resetTxState}
          className="text-xs text-gray-400 hover:text-white"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

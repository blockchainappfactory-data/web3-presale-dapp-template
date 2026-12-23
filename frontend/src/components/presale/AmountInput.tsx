"use client";

import { Input } from "@/components/ui/Input";
import { TOKEN_METADATA } from "@/config/presale";
import { calculateTokensForPayment } from "@/lib/calculations";
import { usePresaleStore } from "@/store/usePresaleStore";

export function AmountInput({ tokenPriceUsd }: { tokenPriceUsd: number }) {
  const { selectedPayment, payAmount, setPayAmount } = usePresaleStore();
  const parsedAmount = Number(payAmount) || 0;

  // TODO: Replace placeholder paymentUsdPrice with Chainlink oracle quote for ETH
  const placeholderUsdPrice = selectedPayment === "ETH" ? 3000 : 1;
  const estimatedTokens = calculateTokensForPayment(
    parsedAmount,
    placeholderUsdPrice,
    tokenPriceUsd
  );

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs text-gray-400">
          You Pay ({selectedPayment})
        </label>
        <Input
          type="number"
          min="0"
          step="any"
          placeholder="0.0"
          value={payAmount}
          onChange={(e) => setPayAmount(e.target.value)}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-gray-400">
          You Receive ({TOKEN_METADATA.symbol})
        </label>
        <Input
          readOnly
          value={estimatedTokens > 0 ? estimatedTokens.toFixed(2) : "0.00"}
        />
      </div>
    </div>
  );
}

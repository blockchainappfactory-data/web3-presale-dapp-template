"use client";

import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useBuyTokens } from "@/hooks/useBuyTokens";
import { usePresaleData } from "@/hooks/usePresaleData";
import { usePresaleStore } from "@/store/usePresaleStore";
import { AmountInput } from "./AmountInput";
import { CountdownTimer } from "./CountdownTimer";
import { PaymentMethodSelector } from "./PaymentMethodSelector";
import { StageProgress } from "./StageProgress";

export function PresaleCard() {
  const { isConnected } = useAccount();
  const { stage } = usePresaleData();
  const { selectedPayment, payAmount } = usePresaleStore();
  const { buyTokens, isBuying } = useBuyTokens();

  async function handleBuy() {
    // TODO: If ERC-20 payment selected, check allowance via useTokenAllowance and approve first
    await buyTokens(selectedPayment, payAmount);
  }

  return (
    <Card className="space-y-5">
      <div>
        <h2 className="text-xl font-bold">Buy {stage.label} Tokens</h2>
        <p className="text-xs text-gray-400">
          Starter presale widget — connect your wallet to test contract wiring.
        </p>
      </div>

      <CountdownTimer endTime={stage.endTime} />
      <StageProgress stage={stage} />
      <PaymentMethodSelector />
      <AmountInput tokenPriceUsd={stage.tokenPriceUsd} />

      <Button
        size="lg"
        className="w-full"
        disabled={!isConnected || isBuying || !payAmount}
        onClick={handleBuy}
      >
        {!isConnected
          ? "Connect Wallet to Buy"
          : isBuying
            ? "Confirming..."
            : `Buy with ${selectedPayment}`}
      </Button>
    </Card>
  );
}

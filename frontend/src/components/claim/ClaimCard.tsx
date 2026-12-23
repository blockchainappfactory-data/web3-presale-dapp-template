"use client";

import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useClaimTokens } from "@/hooks/useClaimTokens";
import { usePresaleData } from "@/hooks/usePresaleData";
import { formatTokenAmount } from "@/lib/utils";

export function ClaimCard() {
  const { isConnected } = useAccount();
  const { stats, userContribution } = usePresaleData();
  const { claimTokens, isClaiming } = useClaimTokens();

  const purchased = userContribution?.totalPurchasedTokens ?? 0n;
  const claimed = userContribution?.totalClaimedTokens ?? 0n;
  const remaining = purchased > claimed ? purchased - claimed : 0n;

  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-bold">Claim Your Tokens</h2>
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-gray-800 bg-gray-900 p-4 text-sm">
        <div>
          <p className="text-xs text-gray-400">Purchased</p>
          <p className="text-lg font-semibold">{formatTokenAmount(purchased)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Remaining to Claim</p>
          <p className="text-lg font-semibold">{formatTokenAmount(remaining)}</p>
        </div>
      </div>

      <Button
        size="lg"
        className="w-full"
        disabled={!isConnected || !stats.claimEnabled || isClaiming || remaining === 0n}
        onClick={() => claimTokens()}
      >
        {!stats.claimEnabled
          ? "Claiming Not Enabled Yet"
          : isClaiming
            ? "Claiming..."
            : "Claim Tokens"}
      </Button>
    </Card>
  );
}

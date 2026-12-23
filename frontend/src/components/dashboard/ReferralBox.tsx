"use client";

import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export function ReferralBox() {
  const { address } = useAccount();
  const referralUrl = address ? `?ref=${address}` : "Connect wallet to generate link";

  return (
    <Card className="space-y-3">
      <h2 className="text-xl font-bold">Referral Link</h2>
      <p className="text-xs text-gray-400">
        TODO: Parse `?ref=` query param on presale page and pass to `buyWithNative` / `buyWithToken`.
      </p>
      <div className="flex gap-2">
        <Input readOnly value={referralUrl} />
        <Button
          variant="secondary"
          disabled={!address}
          onClick={() => address && navigator.clipboard.writeText(referralUrl)}
        >
          Copy
        </Button>
      </div>
    </Card>
  );
}

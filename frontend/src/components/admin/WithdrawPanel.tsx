"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

/**
 * Starter treasury withdrawal panel for raised ETH and ERC-20 funds.
 * TODO: Wire `withdrawNative` and `withdrawERC20` via `useAdminActions`.
 */
export function WithdrawPanel() {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-bold">Withdraw Raised Funds</h2>
      <div className="space-y-3">
        <Input placeholder="Recipient address (0x...)" />
        <div className="flex gap-3">
          <Button variant="secondary" disabled>
            Withdraw Native (TODO)
          </Button>
          <Button variant="outline" disabled>
            Withdraw ERC-20 (TODO)
          </Button>
        </div>
      </div>
    </Card>
  );
}

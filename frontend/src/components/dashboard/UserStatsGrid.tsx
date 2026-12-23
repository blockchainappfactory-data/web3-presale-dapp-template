"use client";

import { Card } from "@/components/ui/Card";
import { usePresaleData } from "@/hooks/usePresaleData";
import { formatTokenAmount } from "@/lib/utils";

export function UserStatsGrid() {
  const { userContribution } = usePresaleData();

  const items = [
    {
      label: "Total Purchased",
      value: formatTokenAmount(userContribution?.totalPurchasedTokens),
    },
    {
      label: "Total Claimed",
      value: formatTokenAmount(userContribution?.totalClaimedTokens),
    },
    {
      label: "USD Contributed",
      value: `$${formatTokenAmount(userContribution?.usdContributed, 18, 2)}`,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Card key={item.label} className="space-y-1">
          <p className="text-xs text-gray-400">{item.label}</p>
          <p className="text-2xl font-bold">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}

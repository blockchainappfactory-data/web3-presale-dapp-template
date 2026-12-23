"use client";

import type { ReactNode } from "react";
import { useAccount } from "wagmi";
import { Card } from "@/components/ui/Card";
import { env } from "@/config/env";

/**
 * Starter guard restricting admin UI to the configured owner address.
 * TODO: Read `owner()` directly from `TokenPresale.sol` on-chain.
 */
export function AdminGuard({ children }: { children: ReactNode }) {
  const { address, isConnected } = useAccount();
  const isAdmin =
    isConnected &&
    address &&
    address.toLowerCase() === env.adminAddress.toLowerCase();

  if (!isAdmin) {
    return (
      <Card className="space-y-2">
        <h2 className="text-lg font-semibold">Admin Access Required</h2>
        <p className="text-sm text-gray-400">
          Connect with the configured owner wallet (`NEXT_PUBLIC_ADMIN_ADDRESS`) to manage
          presale stages and withdrawals.
        </p>
      </Card>
    );
  }

  return <>{children}</>;
}

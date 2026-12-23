"use client";

import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { isSupportedChain, SUPPORTED_CHAINS } from "@/config/chains";
import { Button } from "@/components/ui/Button";

export function NetworkBanner() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  if (!isConnected || isSupportedChain(chainId)) {
    return null;
  }

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-center text-xs text-amber-200">
      <span>Unsupported network detected. </span>
      <Button
        size="sm"
        variant="outline"
        className="ml-2 border-amber-400/40 text-amber-200"
        onClick={() => switchChain({ chainId: SUPPORTED_CHAINS[0].id })}
      >
        Switch to {SUPPORTED_CHAINS[0].name}
      </Button>
    </div>
  );
}

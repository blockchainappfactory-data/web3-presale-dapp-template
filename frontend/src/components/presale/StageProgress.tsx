import { Badge } from "@/components/ui/Badge";
import { calculateStageProgress } from "@/lib/calculations";
import { formatTokenAmount } from "@/lib/utils";
import type { PresaleStage } from "@/types";

export function StageProgress({ stage }: { stage: PresaleStage }) {
  const progress = calculateStageProgress(stage.tokensSold, stage.hardCapTokens);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <Badge>{stage.label}</Badge>
        <span className="text-gray-400">1 PRE = ${stage.tokenPriceUsd.toFixed(4)}</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>Sold: {formatTokenAmount(stage.tokensSold)}</span>
        <span>Cap: {formatTokenAmount(stage.hardCapTokens)}</span>
      </div>
    </div>
  );
}

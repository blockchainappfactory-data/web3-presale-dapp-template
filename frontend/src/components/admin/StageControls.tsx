"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAdminActions } from "@/hooks/useAdminActions";

export function StageControls() {
  const { setClaimEnabled, setPaused, isSubmitting } = useAdminActions();

  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-bold">Stage & State Controls</h2>
      <div className="flex flex-wrap gap-3">
        <Button disabled={isSubmitting} onClick={() => setClaimEnabled(true)}>
          Enable Claiming
        </Button>
        <Button
          variant="secondary"
          disabled={isSubmitting}
          onClick={() => setPaused(true)}
        >
          Pause Presale
        </Button>
        <Button
          variant="outline"
          disabled={isSubmitting}
          onClick={() => setPaused(false)}
        >
          Unpause Presale
        </Button>
      </div>
      {/* TODO: Add form inputs for `configureStage` and `setCurrentStage` */}
    </Card>
  );
}

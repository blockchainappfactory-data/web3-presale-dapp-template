import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DEFAULT_VESTING_SCHEDULE } from "@/config/presale";

export function VestingSchedule() {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-bold">Vesting Schedule</h2>
      <div className="space-y-3">
        {DEFAULT_VESTING_SCHEDULE.map((milestone) => (
          <div
            key={milestone.id}
            className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 px-4 py-3 text-sm"
          >
            <div>
              <p className="font-medium">{milestone.label}</p>
              <p className="text-xs text-gray-400">Unlock: {milestone.unlockDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold">{milestone.percentage}%</span>
              <Badge tone={milestone.unlocked ? "success" : "warning"}>
                {milestone.unlocked ? "Unlocked" : "Locked"}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

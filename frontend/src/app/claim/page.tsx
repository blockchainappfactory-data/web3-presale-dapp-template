import { ClaimCard } from "@/components/claim/ClaimCard";
import { VestingSchedule } from "@/components/claim/VestingSchedule";

export default function ClaimPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Token Claim &amp; Vesting</h1>
        <p className="text-sm text-gray-400">
          Claim unlocked presale allocations once TGE and vesting milestones activate.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <ClaimCard />
        <VestingSchedule />
      </div>
    </div>
  );
}

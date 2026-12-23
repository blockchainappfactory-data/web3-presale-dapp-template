import { PurchaseHistoryTable } from "@/components/dashboard/PurchaseHistoryTable";
import { ReferralBox } from "@/components/dashboard/ReferralBox";
import { UserStatsGrid } from "@/components/dashboard/UserStatsGrid";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Investor Dashboard</h1>
        <p className="text-sm text-gray-400">
          Track purchased tokens, USD contributions, referrals, and transaction history.
        </p>
      </div>
      <UserStatsGrid />
      <ReferralBox />
      <PurchaseHistoryTable />
    </div>
  );
}

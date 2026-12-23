import { AdminGuard } from "@/components/admin/AdminGuard";
import { StageControls } from "@/components/admin/StageControls";
import { WithdrawPanel } from "@/components/admin/WithdrawPanel";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Presale Admin</h1>
        <p className="text-sm text-gray-400">
          Owner-restricted controls for stages, claiming state, pause state, and withdrawals.
        </p>
      </div>
      <AdminGuard>
        <div className="grid gap-6 lg:grid-cols-2">
          <StageControls />
          <WithdrawPanel />
        </div>
      </AdminGuard>
    </div>
  );
}

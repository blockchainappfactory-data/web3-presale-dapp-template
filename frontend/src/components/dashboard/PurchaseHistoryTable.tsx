import { Card } from "@/components/ui/Card";
import type { PurchaseRecord } from "@/types";

/**
 * Starter purchase history table.
 * TODO: Populate from `TokensPurchased` event logs or an indexer/subgraph.
 */
export function PurchaseHistoryTable({ records = [] }: { records?: PurchaseRecord[] }) {
  return (
    <Card className="space-y-4">
      <h2 className="text-xl font-bold">Purchase History</h2>
      {records.length === 0 ? (
        <p className="text-sm text-gray-400">
          No purchases indexed yet. Wire event log fetching (`usePublicClient().getLogs`) here.
        </p>
      ) : (
        <div className="overflow-x-auto text-sm">
          <table className="w-full text-left">
            <thead className="border-b border-gray-800 text-xs text-gray-400">
              <tr>
                <th className="py-2">Stage</th>
                <th className="py-2">Paid</th>
                <th className="py-2">Tokens</th>
                <th className="py-2">Tx Hash</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr key={rec.txHash} className="border-b border-gray-900">
                  <td className="py-2">{rec.stageId}</td>
                  <td className="py-2">
                    {rec.paymentAmount} {rec.paymentSymbol}
                  </td>
                  <td className="py-2">{rec.tokensAllocated}</td>
                  <td className="py-2">{rec.txHash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

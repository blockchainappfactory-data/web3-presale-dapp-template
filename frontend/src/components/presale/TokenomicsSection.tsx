import { Card } from "@/components/ui/Card";
import { TOKENOMICS_ALLOCATION, TOKEN_METADATA } from "@/config/presale";

export function TokenomicsSection() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Tokenomics</h2>
        <p className="text-sm text-gray-400">
          Total Supply: {TOKEN_METADATA.totalSupply} {TOKEN_METADATA.symbol}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOKENOMICS_ALLOCATION.map((item) => (
          <Card key={item.label} className="space-y-1">
            <p className="text-sm text-gray-400">{item.label}</p>
            <p className="text-2xl font-bold">{item.percentage}%</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

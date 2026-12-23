import { Card } from "@/components/ui/Card";

const STARTER_FAQS = [
  {
    q: "How do I participate in the presale?",
    a: "Connect your Web3 wallet, select ETH/USDT/USDC, enter an amount, and confirm the transaction.",
  },
  {
    q: "When can I claim my purchased tokens?",
    a: "Tokens become claimable on the Claim page once the presale concludes and vesting unlocks.",
  },
  {
    q: "Where are the smart contract addresses configured?",
    a: "Set contract addresses in frontend/.env.local and contracts/.env after deployment.",
  },
];

export function FaqSection() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {STARTER_FAQS.map((item) => (
          <Card key={item.q} className="space-y-1 p-5">
            <h3 className="font-semibold">{item.q}</h3>
            <p className="text-sm text-gray-400">{item.a}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

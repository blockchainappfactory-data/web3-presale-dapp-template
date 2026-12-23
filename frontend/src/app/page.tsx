import { FaqSection } from "@/components/presale/FaqSection";
import { PresaleCard } from "@/components/presale/PresaleCard";
import { RoadmapSection } from "@/components/presale/RoadmapSection";
import { TokenomicsSection } from "@/components/presale/TokenomicsSection";
import { Badge } from "@/components/ui/Badge";
import { TOKEN_METADATA } from "@/config/presale";

export default function PresaleHomePage() {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <Badge>Starter Template</Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {TOKEN_METADATA.name} ({TOKEN_METADATA.symbol}) Presale
          </h1>
          <p className="text-base text-gray-400">
            Complete starter architecture for multi-stage token sales, stablecoin &amp; native
            purchases, vesting claims, user dashboard, and owner controls.
          </p>
        </div>
        <PresaleCard />
      </section>

      <TokenomicsSection />
      <RoadmapSection />
      <FaqSection />
    </div>
  );
}

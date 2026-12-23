import { Card } from "@/components/ui/Card";
import { ROADMAP_PHASES } from "@/config/presale";

export function RoadmapSection() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Roadmap</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {ROADMAP_PHASES.map((phase) => (
          <Card key={phase.phase} className="space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">{phase.phase}</p>
              <h3 className="text-lg font-semibold">{phase.title}</h3>
            </div>
            <ul className="list-disc space-y-1 pl-4 text-sm text-gray-400">
              {phase.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}

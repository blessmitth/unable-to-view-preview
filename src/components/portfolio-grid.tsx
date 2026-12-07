import { CheckCircle2 } from "lucide-react";
import { portfolio } from "@/lib/site-data";

export function PortfolioGrid({ limit, detailed }: { limit?: number; detailed?: boolean }) {
  const items = limit ? portfolio.slice(0, limit) : portfolio;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {items.map((p) => (
        <article key={p.name} className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-xl">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img src={p.image} alt={`${p.name} sample project`} width={1472} height={1104} loading="lazy"
              className="size-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute left-4 top-4 rounded-full bg-navy px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-foreground">
              Sample project
            </span>
          </div>
          <div className="p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-full bg-secondary px-3 py-1 text-primary">{p.category}</span>
              <span className="text-muted-foreground">Service: {p.work}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold">{p.name}</h3>
            <p className="mt-3 text-muted-foreground">{p.text}</p>
            {detailed && (
              <>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider text-primary">Key deliverables</p>
                <ul className="mt-3 grid gap-2">
                  {p.deliverables.map((d) => (
                    <li key={d} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{d}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

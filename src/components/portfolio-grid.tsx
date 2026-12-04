import { portfolio } from "@/lib/site-data";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const items = limit ? portfolio.slice(0, limit) : portfolio;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {items.map((p) => (
        <article key={p.name} className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-xl">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={p.image}
              alt={`${p.name} project`}
              width={1472}
              height={1104}
              loading="lazy"
              className="size-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-full bg-secondary px-3 py-1 text-primary">{p.category}</span>
              <span className="text-muted-foreground">{p.work}</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold">{p.name}</h3>
            <p className="mt-1 text-lg font-bold text-primary">{p.result}</p>
            <p className="mt-3 text-muted-foreground">{p.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

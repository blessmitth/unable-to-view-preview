import { faqs } from "@/lib/site-data";

export function FaqList() {
  return (
    <div className="grid gap-4">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-2xl border bg-card p-6 open:border-primary">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
            {f.q}
            <span className="text-2xl text-accent transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

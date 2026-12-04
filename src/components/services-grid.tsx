import { Store, Tags, Megaphone, Settings } from "lucide-react";
import { services } from "@/lib/site-data";

const icons = [Store, Tags, Megaphone, Settings];

export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => {
        const Icon = icons[i] ?? Store;
        return (
          <div key={s.title} className="rounded-2xl border bg-card p-7 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.text}</p>
          </div>
        );
      })}
    </div>
  );
}

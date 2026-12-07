import { Link } from "@tanstack/react-router";
import { Store, Tags, Megaphone, Settings, ArrowRight } from "lucide-react";
import { services } from "@/lib/site-data";

export const serviceIcons = [Store, Tags, Megaphone, Settings];

export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => {
        const Icon = serviceIcons[i] ?? Store;
        return (
          <Link key={s.title} to="/services" hash={s.slug}
            className="group flex flex-col rounded-2xl border bg-card p-7 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
            <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
            <p className="mt-2 grow text-muted-foreground">{s.text}</p>
            <span className="mt-5 inline-flex items-center gap-1 font-bold text-primary">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
          </Link>
        );
      })}
    </div>
  );
}

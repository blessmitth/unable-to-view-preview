import { createFileRoute } from "@tanstack/react-router";
import { Search, ClipboardList, Hammer, TrendingUp, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { steps } from "@/lib/site-data";

const icons = [Search, ClipboardList, Hammer, TrendingUp];

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — Ecom Sales Hub" },
      { name: "description", content: "How Ecom Sales Hub works: discover, plan, build and grow, explained step by step." },
      { property: "og:title", content: "Our Process — Ecom Sales Hub" },
      { property: "og:description", content: "How Ecom Sales Hub works: discover, plan, build and grow, explained step by step." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Process,
});

function Process() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="Simple steps. Serious growth."
        text="Every project follows the same four stages. You always know what is happening, what we need from you and how each stage moves your store forward."
      />
      <section className="px-5 py-12">
        <ol className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3">
          {steps.map((s, i) => {
            const Icon = icons[i] ?? Search;
            return (
              <li key={s.title}>
                <a href={`#step-${i + 1}`} className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 font-bold transition hover:border-primary">
                  <Icon className="size-4 text-accent" /> 0{i + 1} {s.title}
                </a>
              </li>
            );
          })}
        </ol>
      </section>
      <section className="px-5 pb-20">
        <div className="relative mx-auto max-w-5xl">
          <div className="absolute bottom-0 left-7 top-0 hidden w-0.5 bg-border md:block" />
          <ol className="grid gap-10">
            {steps.map((s, i) => {
              const Icon = icons[i] ?? Search;
              return (
                <li key={s.title} id={`step-${i + 1}`} className="relative scroll-mt-24 md:pl-24">
                  <span className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg md:absolute md:left-0 md:top-0 md:mb-0">
                    <Icon className="size-6" />
                  </span>
                  <div className="rounded-3xl border bg-card p-8 shadow-sm">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Step 0{i + 1}</p>
                    <h2 className="mt-2 font-display text-3xl font-extrabold text-primary">{s.title}</h2>
                    <p className="mt-2 text-lg font-medium">{s.text}</p>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <div>
                        <h3 className="font-display font-bold">What happens</h3>
                        <p className="mt-2 text-muted-foreground">{s.happens}</p>
                        <h3 className="mt-5 font-display font-bold">What you can expect</h3>
                        <p className="mt-2 text-muted-foreground">{s.expect}</p>
                      </div>
                      <div>
                        <h3 className="font-display font-bold">Work we carry out</h3>
                        <ul className="mt-2 grid gap-2">
                          {s.work.map((w) => <li key={w} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{w}</li>)}
                        </ul>
                        <div className="mt-5 rounded-xl bg-secondary p-4">
                          <h3 className="font-display text-sm font-bold">Why it matters</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{s.contributes}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

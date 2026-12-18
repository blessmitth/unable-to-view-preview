import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, AlertTriangle, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ServicesGrid, serviceIcons } from "@/components/services-grid";
import { CtaBanner } from "@/components/cta-banner";
import { services } from "@/lib/site-data";
import p1 from "@/assets/photo-hero-laptop.jpg.asset.json";
import p2 from "@/assets/photo-hero-packing.jpg.asset.json";
import p3 from "@/assets/photo-hero-phone.jpg.asset.json";
import p4 from "@/assets/photo-hero-working.jpg.asset.json";

const photos = [p1.url, p2.url, p3.url, p4.url];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Ecom Sales Hub" },
      { name: "description", content: "Store setup and design, product listings, ads and marketing, and store management from Ecom Sales Hub." },
      { property: "og:title", content: "Our Services — Ecom Sales Hub" },
      { property: "og:description", content: "Store setup and design, product listings, ads and marketing, and store management from Ecom Sales Hub." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Four services. One goal: more sales."
        text="Each service solves a specific problem that holds online stores back. Choose the one you need most, or combine them into a complete growth plan handled by one team."
      />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-7xl"><ServicesGrid /></div>
      </section>
      {services.map((s, i) => {
        const Icon = serviceIcons[i] ?? CheckCircle2;
        return (
          <section key={s.slug} id={s.slug} className={`scroll-mt-20 px-5 py-20 ${i % 2 ? "" : "bg-muted"}`}>
            <div className="mx-auto max-w-7xl">
              <div className="grid items-start gap-12 lg:grid-cols-2">
                <div className={i % 2 ? "lg:order-2" : ""}>
                  <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><Icon className="size-7" /></span>
                  <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-primary">Service 0{i + 1}</p>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-primary md:text-5xl">{s.title}</h2>
                  <p className="mt-5 text-lg text-muted-foreground">{s.detail}</p>
                  <div className="mt-8 rounded-2xl border-l-4 border-accent bg-card p-6">
                    <p className="flex items-center gap-2 font-display font-bold"><AlertTriangle className="size-5 text-accent" /> The problem it solves</p>
                    <p className="mt-2 text-muted-foreground">{s.problem}</p>
                  </div>
                </div>
                <img src={photos[i]} alt={s.title} loading="lazy" width={960} height={640} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl border bg-card p-7">
                  <h3 className="font-display text-lg font-bold">What's included</h3>
                  <ul className="mt-4 grid gap-2">
                    {s.includes.map((x) => <li key={x} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{x}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border bg-card p-7">
                  <h3 className="font-display text-lg font-bold">Benefits</h3>
                  <ul className="mt-4 grid gap-2">
                    {s.benefits.map((x) => <li key={x} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{x}</li>)}
                  </ul>
                </div>
                <div className="flex flex-col rounded-2xl bg-navy p-7 text-navy-foreground">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Users className="size-5 text-accent" /> Who it's for</h3>
                  <p className="mt-4 grow text-sm opacity-85">{s.who}</p>
                  <Link to="/contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground transition hover:brightness-110">
                    Ask about {s.title.toLowerCase()} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
      <CtaBanner />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSlider } from "@/components/hero-slider";
import { ServicesGrid } from "@/components/services-grid";
import { ProcessSteps } from "@/components/process-steps";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CtaBanner } from "@/components/cta-banner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ecom Sales Hub — We help eCommerce businesses grow" },
      { name: "description", content: "Ecom Sales Hub is an eCommerce growth company. Our team builds, markets and manages online stores that sell." },
      { property: "og:title", content: "Ecom Sales Hub — We help eCommerce businesses grow" },
      { property: "og:description", content: "Ecom Sales Hub is an eCommerce growth company. Our team builds, markets and manages online stores that sell." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "50+", label: "Stores grown" },
  { value: "3x", label: "Average sales lift" },
  { value: "4", label: "Core growth services" },
  { value: "7 days", label: "To launch a new store" },
];

function Index() {
  return (
    <>
      <HeroSlider />
      <section className="border-b bg-background px-5 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-extrabold text-primary">{s.value}</p>
              <p className="mt-1 font-medium text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Our services" title="Everything your store needs to sell more." />
          <ServicesGrid />
        </div>
      </section>
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Our process" title="A clear path from first call to steady growth." />
          <ProcessSteps />
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Portfolio" title="Real stores. Real results." />
            <Link to="/portfolio" className="mb-12 font-bold text-primary hover:underline">View all projects →</Link>
          </div>
          <PortfolioGrid limit={2} />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">{title}</h2>
    </div>
  );
}

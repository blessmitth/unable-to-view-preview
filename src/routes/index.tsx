import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSlider } from "@/components/hero-slider";
import { ServicesGrid } from "@/components/services-grid";
import { ProcessSteps } from "@/components/process-steps";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import { FaqList } from "@/components/faq-list";
import { CheckCircle2 } from "lucide-react";
import { reasons, services } from "@/lib/site-data";
import hero1 from "@/assets/photo-hero-laptop.jpg.asset.json";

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

const benefits = [
  "A professional store that builds trust with new shoppers",
  "Product pages that answer questions and make buying easy",
  "Marketing focused on customers, not empty clicks",
  "More time for you, with daily store work handled",
  "Clear reports so you always know where things stand",
  "One team that understands your whole business",
];

function Index() {
  return (
    <>
      <HeroSlider />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Welcome to Ecom Sales Hub</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-primary md:text-5xl">An eCommerce growth company that does the work with you.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Ecom Sales Hub helps online businesses build stores that look professional, attract the right customers and sell consistently. Founded by Blessing, our team brings store design, product listings, marketing and day-to-day store management together in one place.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you are launching your first store or trying to get more from one that already exists, we start by understanding your products and customers, then build a practical plan and carry it out step by step.
            </p>
            <Link to="/about" className="mt-8 inline-flex font-bold text-primary hover:underline">More about us →</Link>
          </div>
          <img src={hero1.url} alt="Ecom Sales Hub team planning an online store" loading="lazy" width={1792} height={1008} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
        </div>
      </section>
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Our services" title="Everything your store needs to sell more."
            text="Four connected services cover the full life of an online store, from the first design to daily running. Choose one, or let our team bring them together into one growth plan." />
          <ServicesGrid />
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Why Ecom Sales Hub" title="Why businesses work with us."
            text="Most sellers juggle several freelancers and tools that never quite fit together. We give you one accountable team." />
          <div className="grid gap-6 md:grid-cols-2">
            {reasons.map((r, i) => (
              <div key={r.title} className="flex gap-5 rounded-2xl border-l-4 border-accent bg-secondary p-7">
                <span className="font-display text-3xl font-extrabold text-accent">0{i + 1}</span>
                <div><h3 className="font-display text-xl font-bold">{r.title}</h3><p className="mt-2 text-muted-foreground">{r.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-navy px-5 py-20 text-navy-foreground">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Service highlights</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">What each service solves.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.slug} className="rounded-2xl border border-navy-foreground/15 p-7">
                <h3 className="font-display text-xl font-bold text-accent">{s.title}</h3>
                <p className="mt-3 opacity-85">{s.problem}</p>
                <Link to="/services" hash={s.slug} className="mt-4 inline-flex font-bold text-accent hover:underline">How we fix it →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionTitle eyebrow="Our process" title="A clear path from first call to steady growth."
            text="Every project follows the same four stages, so you always know what is happening and what comes next." />
          <ProcessSteps />
          <Link to="/process" className="mt-8 inline-flex font-bold text-primary hover:underline">See the full process →</Link>
        </div>
      </section>
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Portfolio" title="Sample projects that show how we work."
              text="These concept projects show the kind of work each service involves. Verified client case studies will be added here." />
            <Link to="/portfolio" className="mb-12 font-bold text-primary hover:underline">View all projects →</Link>
          </div>
          <PortfolioGrid limit={2} />
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <SectionTitle eyebrow="What you gain" title="The value of having one growth team."
            text="Working with Ecom Sales Hub means your store, your products and your marketing finally pull in the same direction." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl border bg-card p-5 font-medium"><CheckCircle2 className="size-5 shrink-0 text-accent" />{b}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionTitle eyebrow="FAQ" title="Questions we are often asked." />
          <FaqList />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

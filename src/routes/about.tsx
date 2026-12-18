import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Compass, AlertTriangle, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import { reasons } from "@/lib/site-data";
import hero4 from "@/assets/photo-hero-working.jpg.asset.json";
import hero2 from "@/assets/photo-hero-phone.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ecom Sales Hub" },
      { name: "description", content: "Ecom Sales Hub is an eCommerce growth company founded by Blessing. Learn about our mission, vision and approach." },
      { property: "og:title", content: "About Ecom Sales Hub" },
      { property: "og:description", content: "Ecom Sales Hub is an eCommerce growth company founded by Blessing. Learn about our mission, vision and approach." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const problems = [
  "A store that looks unprofessional or confusing, so visitors leave without buying",
  "Product pages with thin descriptions and inconsistent images",
  "Ad spend that brings clicks but no clear return",
  "No reliable tracking, so decisions are based on guesswork",
  "Owners overwhelmed by orders, stock and customer messages",
  "Several freelancers and tools that never work together",
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Ecom Sales Hub"
        title="We help eCommerce businesses grow."
        text="Ecom Sales Hub is an eCommerce growth company. Founded by Blessing, we bring store design, product listings, marketing and store management together under one roof."
      />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Who we are" title="One team for every part of your online store." />
            <p className="text-lg text-muted-foreground">
              Founded by Blessing, Ecom Sales Hub brings together the services an online business needs to build a stronger store. We help address common challenges such as pages that do not build trust, listings that do not explain the product, and marketing without a clear direction.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Today Ecom Sales Hub works as a growth partner for online businesses. Rather than offering one isolated service, we look at the whole store, from the first impression to the checkout and the follow-up email, and improve the parts that hold sales back.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              We combine strategy with hands-on execution. That means you get a clear plan and a team that carries it out, keeps you informed and stays focused on results that matter to your business.
            </p>
          </div>
          <img src={hero4.url} alt="Online store operations" loading="lazy" width={960} height={640} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
        </div>
      </section>
      <section className="bg-muted px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "Our mission", text: "To help online businesses build stores that customers trust and return to, through practical strategy, careful execution and honest reporting." },
            { icon: Eye, title: "Our vision", text: "A world where great products are not held back by weak online stores, and where small and growing brands can compete with confidence." },
            { icon: Compass, title: "Our approach", text: "Understand first, then plan, build and improve. Every recommendation is based on your products, your customers and your numbers." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl bg-card p-8 shadow-sm">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"><c.icon className="size-6" /></span>
              <h3 className="mt-5 font-display text-2xl font-bold text-primary">{c.title}</h3>
              <p className="mt-3 text-muted-foreground">{c.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Our approach to growth" title="Sustainable growth, not quick tricks."
              text="Short-term spikes rarely last. We focus on the foundations that keep a store selling month after month." />
            <ol className="grid gap-4">
              {["Build a store that earns trust at first glance", "Present every product clearly and honestly", "Bring in the right customers with tracked marketing", "Keep the store running smoothly every day", "Measure, learn and improve continuously"].map((t, i) => (
                <li key={t} className="flex items-center gap-4 rounded-xl bg-secondary p-4 font-medium">
                  <span className="font-display text-xl font-extrabold text-accent">0{i + 1}</span>{t}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <img src={hero2.url} alt="Mobile phone used in an eCommerce workspace" loading="lazy" width={960} height={640} className="aspect-video w-full rounded-3xl object-cover shadow-xl" />
            <h3 className="mt-10 font-display text-2xl font-bold">Problems we help solve</h3>
            <ul className="mt-5 grid gap-3">
              {problems.map((p) => (
                <li key={p} className="flex gap-3 text-muted-foreground"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-accent" />{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-navy px-5 py-20 text-navy-foreground">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Why choose us</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">A partner committed to your store's long-term success.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-4 rounded-2xl border border-navy-foreground/15 p-7">
                <CheckCircle2 className="size-6 shrink-0 text-accent" />
                <div><h3 className="font-display text-xl font-bold">{r.title}</h3><p className="mt-2 opacity-80">{r.text}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-3xl text-lg opacity-85">
            Our commitment is simple: treat your store as if it were our own, tell you the truth about what is and is not working, and keep improving until your online business stands on solid ground.
          </p>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

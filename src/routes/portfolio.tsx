import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CtaBanner } from "@/components/cta-banner";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Ecom Sales Hub" },
      { name: "description", content: "Sample eCommerce projects showing how Ecom Sales Hub approaches store design, listings, marketing and store management." },
      { property: "og:title", content: "Portfolio — Ecom Sales Hub" },
      { property: "og:description", content: "Sample eCommerce projects showing how Ecom Sales Hub approaches store design, listings, marketing and store management." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="How we approach every kind of store."
        text="Each project below shows one of our four services in practice: the starting problem, the work involved and what the client receives at the end."
      />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex gap-3 rounded-2xl border-l-4 border-accent bg-secondary p-5">
            <Info className="size-5 shrink-0 text-primary" />
            <p className="text-muted-foreground">
              These are sample concept projects that illustrate our services. They are not real client results. Verified client case studies will be added as they are approved for publication.
            </p>
          </div>
          <PortfolioGrid detailed />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

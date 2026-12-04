import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { CtaBanner } from "@/components/cta-banner";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Ecom Sales Hub" },
      { name: "description", content: "Online stores Ecom Sales Hub has built, marketed and grown." },
      { property: "og:title", content: "Portfolio — Ecom Sales Hub" },
      { property: "og:description", content: "Online stores Ecom Sales Hub has built, marketed and grown." },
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
        title="Stores we've built and grown."
        text="A look at the brands our team has helped sell more online."
      />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl"><PortfolioGrid /></div>
      </section>
      <CtaBanner />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ServicesGrid } from "@/components/services-grid";
import { CtaBanner } from "@/components/cta-banner";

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
        text="Pick one service or let our team handle everything. Each one is built to grow your revenue."
      />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl"><ServicesGrid /></div>
      </section>
      <CtaBanner />
    </>
  );
}

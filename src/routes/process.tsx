import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import { CtaBanner } from "@/components/cta-banner";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — Ecom Sales Hub" },
      { name: "description", content: "How Ecom Sales Hub works: discover, plan, build and grow." },
      { property: "og:title", content: "Our Process — Ecom Sales Hub" },
      { property: "og:description", content: "How Ecom Sales Hub works: discover, plan, build and grow." },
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
        text="A proven four-step process that takes your store from where it is today to where it should be."
      />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl"><ProcessSteps /></div>
      </section>
      <CtaBanner />
    </>
  );
}

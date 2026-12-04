import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { CtaBanner } from "@/components/cta-banner";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ecom Sales Hub" },
      { name: "description", content: "Ecom Sales Hub is a team-based eCommerce growth company founded by Blessing." },
      { property: "og:title", content: "About Ecom Sales Hub" },
      { property: "og:description", content: "Ecom Sales Hub is a team-based eCommerce growth company founded by Blessing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { title: "Strategy and execution", text: "Our team doesn't just advise. We plan it, build it and run it with you." },
  { title: "Results you can measure", text: "Every project is tied to clear numbers: sales, conversions and return on spend." },
  { title: "A true partner", text: "We work as an extension of your business, with honest updates every step of the way." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About Ecom Sales Hub"
        title="We help eCommerce businesses grow."
        text="Ecom Sales Hub is a team of eCommerce specialists. Founded by Blessing, we bring store design, product listings, marketing and store management together under one roof."
      />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Our story</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Blessing founded Ecom Sales Hub after seeing too many great products held back by weak online stores.
              Today our team helps brands of every size build stores that look professional, attract the right buyers
              and sell consistently.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our team combines strategy and execution, so you get one partner for everything that drives your online sales.
            </p>
          </div>
          <div className="grid gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border-l-4 border-accent bg-secondary p-6">
                <h3 className="font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

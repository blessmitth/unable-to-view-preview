import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-br from-primary via-primary to-accent p-10 text-primary-foreground shadow-2xl md:p-16">
        <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-90">Ready to grow?</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
          Your store should be making more money. Let's fix that.
        </h2>
        <p className="mt-5 max-w-2xl text-lg font-medium opacity-90">
          Book a free strategy call. We'll show you exactly where your store is losing sales and how our team will win them back.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 text-lg font-bold text-navy-foreground transition hover:scale-[1.03]"
          >
            Book your free strategy call <ArrowRight className="size-5" />
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex items-center rounded-full border-2 border-primary-foreground px-8 py-4 text-lg font-bold transition hover:bg-primary-foreground hover:text-primary"
          >
            See sample projects
          </Link>
        </div>
      </div>
    </section>
  );
}

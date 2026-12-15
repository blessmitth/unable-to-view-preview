import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, LifeBuoy, CalendarCheck, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CONTACT_EMAIL, SUPPORT_EMAIL, budgets, services } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ecom Sales Hub" },
      { name: "description", content: "Talk to the Ecom Sales Hub team and book a free strategy call." },
      { property: "og:title", content: "Contact — Ecom Sales Hub" },
      { property: "og:description", content: "Talk to the Ecom Sales Hub team and book a free strategy call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const reasonsToContact = [
  "You are launching a new online store",
  "Your store gets visitors but not enough sales",
  "Your product pages need rewriting or organising",
  "Your ads are costing money without clear results",
  "You need help running the store day to day",
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: services[0]?.title ?? "", budget: budgets[0] ?? "", message: "" });
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget: ${form.budget}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("New enquiry from " + form.name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const field = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-normal focus:outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build a stronger online business."
        text="Whether you have a clear project in mind or just know your store could do better, we would like to hear from you. Tell us about your business and our team will reply with clear next steps."
      />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-primary">Talk to our team</h2>
            <p className="mt-4 text-muted-foreground">Good reasons to get in touch:</p>
            <ul className="mt-4 grid gap-2">
              {reasonsToContact.map((r) => <li key={r} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />{r}</li>)}
            </ul>
            <div className="mt-8 grid gap-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary">
                <Mail className="size-6 shrink-0 text-primary" />
                <span className="min-w-0"><span className="block text-sm text-muted-foreground">New projects and enquiries</span><span className="block break-all font-bold">{CONTACT_EMAIL}</span></span>
              </a>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center gap-4 rounded-2xl border bg-card p-5 transition hover:border-primary">
                <LifeBuoy className="size-6 shrink-0 text-primary" />
                <span className="min-w-0"><span className="block text-sm text-muted-foreground">Customer support</span><span className="block break-all font-bold">{SUPPORT_EMAIL}</span></span>
              </a>
            </div>
            <div className="mt-8 rounded-2xl bg-navy p-7 text-navy-foreground">
              <CalendarCheck className="size-8 text-accent" />
              <h3 className="mt-3 font-display text-xl font-bold">Book a free strategy call</h3>
              <p className="mt-2 text-sm opacity-85">Mention "strategy call" in your message and we will suggest times for a short call to review your store and goals.</p>
            </div>
          </div>
          <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border bg-card p-8 shadow-sm">
            <label className="font-semibold">Your name
              <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="font-semibold">Email
              <input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="font-semibold">Service of interest
                <select className={field} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="font-semibold">Budget range
                <select className={field} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>
            <label className="font-semibold">Tell us about your project
              <textarea required rows={6} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button type="submit" className="rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition hover:brightness-110">
              Send my enquiry
            </button>
            {sent ? (
              <p role="status" className="rounded-xl bg-secondary p-4 text-sm">
                Your email app should now be open with your message ready. Press send there to deliver it. If nothing opened, email us at {CONTACT_EMAIL}.
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">This opens your email app with your message ready to send.</p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

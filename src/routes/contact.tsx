import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CONTACT_EMAIL, services } from "@/lib/site-data";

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

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: services[0]?.title ?? "", message: "" });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("New enquiry from " + form.name)}&body=${encodeURIComponent(body)}`;
  };
  const field = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build a stronger online business."
        text="Tell us about your store and goals. Our team will reply with clear next steps."
      />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl font-extrabold">Talk to our team</h2>
            <p className="mt-4 text-muted-foreground">Prefer email? Write to us directly.</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex items-center gap-3 text-lg font-bold text-primary hover:underline">
              <Mail className="size-5" /> {CONTACT_EMAIL}
            </a>
          </div>
          <form onSubmit={onSubmit} className="grid gap-5 rounded-2xl border bg-card p-8 shadow-sm">
            <label className="font-semibold">Your name
              <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="font-semibold">Email
              <input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="font-semibold">Service you need
              <select className={field} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                {services.map((s) => <option key={s.title}>{s.title}</option>)}
              </select>
            </label>
            <label className="font-semibold">Message
              <textarea required rows={5} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <button type="submit" className="rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground transition hover:brightness-110">
              Send my enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

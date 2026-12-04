export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-navy px-5 py-20 text-navy-foreground md:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg opacity-85">{text}</p>
      </div>
    </section>
  );
}

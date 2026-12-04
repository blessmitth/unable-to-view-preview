import { steps } from "@/lib/site-data";

export function ProcessSteps() {
  return (
    <ol className="grid gap-6 md:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-2xl bg-secondary p-7">
          <span className="font-display text-5xl font-extrabold text-accent">0{i + 1}</span>
          <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
          <p className="mt-2 text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

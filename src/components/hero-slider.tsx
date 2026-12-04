import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/site-data";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(id);
  }, [playing]);

  const slide = heroSlides[index];

  return (
    <section
      aria-label="Highlights"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-navy text-navy-foreground"
    >
      {heroSlides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          width={1792}
          height={1008}
          fetchPriority={i === 0 ? "high" : "low"}
          className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${
            i === index ? "animate-kenburns opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/80 to-navy/20" />

      <div className="mx-auto w-full max-w-7xl px-5 py-24">
        {slide && (
          <div key={index} className="max-w-3xl">
            <p className="animate-rise text-sm font-bold uppercase tracking-[0.25em] text-accent">
              {slide.eyebrow}
            </p>
            <h1
              className="animate-rise mt-5 font-display text-5xl font-extrabold leading-[1.05] md:text-7xl"
              style={{ animationDelay: "120ms" }}
            >
              {slide.title}
            </h1>
            <p
              className="animate-rise mt-6 max-w-xl text-lg font-medium opacity-90 md:text-xl"
              style={{ animationDelay: "240ms" }}
            >
              {slide.text}
            </p>
            <div className="animate-rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-lg font-bold text-accent-foreground shadow-xl transition hover:scale-[1.03]"
              >
                Grow my store now <ArrowRight className="size-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center rounded-full border-2 border-navy-foreground/70 px-8 py-4 text-lg font-bold transition hover:bg-navy-foreground hover:text-navy"
              >
                Our services
              </Link>
            </div>
          </div>
        )}

        <div className="mt-16 flex items-center gap-4">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className="relative h-1.5 w-14 overflow-hidden rounded-full bg-navy-foreground/30"
            >
              {i === index && (
                <span
                  key={`${index}-${playing}`}
                  className={`absolute inset-0 bg-accent ${playing ? "animate-progress" : ""}`}
                />
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="ml-2 inline-flex items-center gap-2 rounded-full border border-navy-foreground/40 px-3 py-1.5 text-xs font-semibold"
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            {playing ? "Pause slideshow" : "Play slideshow"}
          </button>
        </div>
      </div>
    </section>
  );
}

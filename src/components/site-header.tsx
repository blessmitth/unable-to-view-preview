import logo from "@/assets/ecom-sales-hub-logo.png.asset.json";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Our Services" },
  { to: "/process", label: "Our Process" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-navy-foreground/10 bg-navy text-navy-foreground">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-3 font-display text-xl font-extrabold tracking-tight">
          <img src={logo.url} alt="Ecom Sales Hub" className="size-12 rounded-full bg-white object-contain p-1 ring-2 ring-accent" />
          <span>
          Ecom<span className="text-accent">Sales</span>Hub</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="opacity-80 transition hover:opacity-100 data-[status=active]:text-accent data-[status=active]:opacity-100"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="rounded-full bg-accent px-5 py-2.5 font-bold text-accent-foreground transition hover:brightness-110"
          >
            Get started
          </Link>
        </nav>
        <button
          type="button"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-navy-foreground/10 px-5 pb-5 lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 font-medium">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

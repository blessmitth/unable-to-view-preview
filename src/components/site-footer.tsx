import logo from "@/assets/ecom-sales-hub-logo.png.asset.json";
import { Link } from "@tanstack/react-router";
import { CONTACT_EMAIL, SUPPORT_EMAIL } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Ecom Sales Hub logo" className="size-28 rounded-full bg-white object-contain p-2 ring-4 ring-accent" />
          <p className="mt-4 font-display text-xl font-extrabold">
            Ecom<span className="text-accent">Sales</span>Hub
          </p>
          <p className="mt-3 max-w-xs text-sm opacity-70">
            We help eCommerce businesses grow. Founded by Blessing.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/about" className="opacity-80 hover:opacity-100">About</Link>
          <Link to="/services" className="opacity-80 hover:opacity-100">Our Services</Link>
          <Link to="/process" className="opacity-80 hover:opacity-100">Our Process</Link>
          <Link to="/portfolio" className="opacity-80 hover:opacity-100">Portfolio</Link>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Let's build a stronger online business.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-block text-accent hover:underline">
            {CONTACT_EMAIL}
          </a>
          <p className="mt-3 opacity-70">Customer support</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-block text-accent hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </div>
      </div>
      <p className="border-t border-navy-foreground/10 py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} Ecom Sales Hub. All rights reserved.
      </p>
    </footer>
  );
}

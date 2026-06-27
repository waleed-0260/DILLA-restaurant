import Link from "next/link";
import { MapPin, Clock, Phone, Globe, ExternalLink } from "lucide-react";

const QUICK_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/reserve", label: "Reserve a Table" },
  { href: "/about", label: "About Dilla" },
] as const;

export default function Footer() {
  return (
    <footer className="bg-dilla-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <Link href="/" className="font-heading text-3xl font-extrabold tracking-tight text-white">
            DILLA<span className="text-dilla-yellow">.</span>
          </Link>
          <p className="mt-3 text-sm text-white/60 leading-relaxed max-w-xs">
            Honest Malaysian eats in the heart of KL Chinatown. Warm, fast, and
            open when you need us most.
          </p>
          <p className="mt-4 font-heading font-bold text-dilla-yellow tracking-wide text-sm uppercase">
            Open Late, Every Day
          </p>
          {/* Socials */}
          <div className="mt-4 flex items-center gap-3">
            {/* TODO: replace with real social URLs */}
            {/* TODO: replace href with real social URLs */}
            <a
              href="#"
              aria-label="Dilla Restaurant on social media"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-dilla-yellow hover:text-dilla-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
            >
              <Globe className="size-4" />
            </a>
            <a
              href="#"
              aria-label="Dilla Restaurant website"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-dilla-yellow hover:text-dilla-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
            >
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>

        {/* Info */}
        <div>
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-dilla-yellow mb-4">
            Visit Us
          </h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="size-4 mt-0.5 shrink-0 text-dilla-yellow" />
              <span>
                32, Jalan Tun Tan Cheng Lock<br />
                City Centre, 50000<br />
                Kuala Lumpur, Malaysia
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="size-4 mt-0.5 shrink-0 text-dilla-yellow" />
              <span>
                Daily: 10:00 AM – 2:00 AM<br />
                <span className="text-dilla-yellow/80 text-xs">Busiest from ~4 PM</span>
              </span>
            </li>
            <li className="flex gap-3">
              {/* TODO: replace with real phone number */}
              <Phone className="size-4 mt-0.5 shrink-0 text-dilla-yellow" />
              <a href="tel:+60123456789" className="hover:text-white transition-colors">
                +60 12-345 6789
              </a>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-dilla-yellow mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {QUICK_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/60 leading-relaxed">
              <span className="block font-semibold text-white/90 mb-1">
                Halal Status
              </span>
              {/* TODO: confirm halal certification with restaurant */}
              All our food is prepared without pork or lard. Halal
              certification — confirm directly with us.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Dilla Restaurant. All rights reserved.</span>
          <span>KL Chinatown / Kota Raya</span>
        </div>
      </div>
    </footer>
  );
}

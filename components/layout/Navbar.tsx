"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/components/order/CartProvider";
import { CartDrawer } from "@/components/order/CartDrawer";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/reserve", label: "Reserve" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-dilla-charcoal/10 bg-dilla-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-heading text-2xl font-extrabold tracking-tight text-dilla-charcoal hover:text-dilla-red transition-colors"
            aria-label="Dilla Restaurant — home"
          >
            DILLA<span className="text-dilla-yellow">.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
                  pathname === href
                    ? "bg-dilla-yellow text-dilla-charcoal"
                    : "text-dilla-charcoal-light hover:text-dilla-charcoal hover:bg-dilla-yellow/20"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <button
              onClick={openCart}
              aria-label={`Open cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-dilla-charcoal hover:bg-dilla-yellow/20 transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
            >
              <ShoppingCart className="size-5" />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-dilla-red text-[10px] font-bold text-white"
                >
                  {totalItems > 9 ? "9+" : totalItems}
                </motion.span>
              )}
            </button>

            {/* Order CTA */}
            <Link
              href="/order"
              className="hidden sm:inline-flex items-center rounded-xl bg-dilla-red px-5 py-2 text-sm font-bold text-white hover:bg-dilla-red-dark transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-red/50"
            >
              Order Now
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl text-dilla-charcoal hover:bg-dilla-yellow/20 transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-hidden border-t border-dilla-charcoal/10 bg-dilla-cream md:hidden"
            >
              <nav
                className="flex flex-col gap-1 px-4 py-3"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                      pathname === href
                        ? "bg-dilla-yellow text-dilla-charcoal"
                        : "text-dilla-charcoal hover:bg-dilla-yellow/20"
                    )}
                  >
                    {label}
                  </Link>
                ))}
                <Link
                  href="/order"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-xl bg-dilla-red px-4 py-3 text-center text-base font-bold text-white hover:bg-dilla-red-dark transition-colors"
                >
                  Order Now
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart drawer — lives outside the header so it renders full-height */}
      <CartDrawer />
    </>
  );
}

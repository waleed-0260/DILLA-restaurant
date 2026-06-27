import Link from "next/link";
import { ArrowRight, Utensils } from "lucide-react";
import { PopInWhenVisible } from "@/components/motion/PopInWhenVisible";

export function CtaBanner() {
  return (
    <section className="py-16 bg-dilla-yellow">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <PopInWhenVisible>
          <Utensils className="mx-auto mb-5 size-10 text-dilla-charcoal/40" />
          <h2 className="font-heading text-4xl font-extrabold text-dilla-charcoal leading-tight mb-4">
            Hungry? We&apos;re Open Now.
          </h2>
          <p className="text-dilla-charcoal/70 text-lg mb-8 max-w-xl mx-auto">
            Skip the queue — order online for pickup or delivery, or walk in
            any time between 10 AM and 2 AM.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-2xl bg-dilla-charcoal px-8 py-4 text-base font-bold text-white hover:bg-dilla-red transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-dilla-charcoal"
            >
              Order Now
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/reserve"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-dilla-charcoal px-8 py-4 text-base font-bold text-dilla-charcoal hover:bg-dilla-charcoal hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-charcoal"
            >
              Reserve a Table
            </Link>
          </div>
        </PopInWhenVisible>
      </div>
    </section>
  );
}

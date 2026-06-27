import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { PopInWhenVisible } from "@/components/motion/PopInWhenVisible";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";

export const metadata: Metadata = {
  title: "About — Dilla Restaurant",
  description:
    "A family-run Malaysian eatery in KL Chinatown. Fast service, generous portions, and real kampung flavours since day one.",
};

// Placeholder practical info — confirm all details with the restaurant
const PRACTICAL_INFO = [
  { label: "Seating Style", value: "Casual open-air kedai" },
  { label: "Payment", value: "Cash · Touch 'n Go · Maybank QR · DuitNow" }, // TODO: confirm
  { label: "Halal", value: "No pork, no lard — see footer note" }, // TODO: confirm certification
  { label: "Service Style", value: "Order at counter, food brought to table" },
  { label: "Average Spend", value: "RM5–20 per person" },
  { label: "Parking", value: "Street + nearby paid carparks" },
] as const;

const PHOTO_GRID = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop",
    alt: "Food spread at Dilla",
    className: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80&auto=format&fit=crop",
    alt: "Malaysian dishes",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80&auto=format&fit=crop",
    alt: "Roti canai",
    className: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop",
    alt: "Restaurant atmosphere",
    className: "col-span-2 row-span-1",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-dilla-charcoal py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal mb-5">
              Our Story
            </span>
            <h1 className="font-heading text-5xl font-extrabold text-white leading-tight mb-5">
              Dilla — A Neighbourhood<br />
              <span className="text-dilla-yellow">Institution</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Family-run. Fast service. Generous portions. Open when you need us.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-dilla-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Narrative — placeholder text, replace with real story */}
            <PopInWhenVisible>
              <div className="prose prose-sm max-w-none text-dilla-charcoal-light leading-relaxed space-y-4">
                <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal not-prose mb-6">
                  More Than Just a Meal
                </h2>
                <p>
                  Dilla Restaurant started as a modest corner spot along Jalan
                  Tun Tan Cheng Lock, right in the bustling stretch of KL
                  Chinatown and Kota Raya that never really sleeps. The idea
                  was simple: serve honest Malaysian food, fast, at prices that
                  everyone in the neighbourhood — the shopkeepers, the office
                  workers, the night owls — could afford every single day.
                </p>
                <p>
                  Nothing about Dilla is pretentious. You&apos;ll hear Bahasa,
                  Mandarin, Tamil, and English at the same table. The chairs
                  are plastic, the fans work overtime, and the nasi lemak
                  arrives before you&apos;ve even put your phone down. That&apos;s by
                  design.
                </p>
                <p>
                  Our menu hasn&apos;t changed much because it doesn&apos;t need to. The
                  roti canai is still the same — flaky, buttery, served with
                  thick dhal and a hit of sambal. The Maggi goreng is still the
                  thing regulars text each other about at midnight. The teh
                  tarik is still pulled by hand.
                </p>
                <p>
                  We&apos;re a part of the food scene that Chinatown was built on —
                  stalls and kedais that serve the city from morning to the small
                  hours without fuss. If you&apos;re new, welcome. If you&apos;re a
                  regular, you already know. See you soon.
                </p>
              </div>
            </PopInWhenVisible>

            {/* Photo grid */}
            <PopInWhenVisible delay={0.1}>
              <div className="grid grid-cols-3 grid-rows-3 gap-3 h-[480px]">
                {PHOTO_GRID.map(({ src, alt, className }) => (
                  <div
                    key={alt}
                    className={`relative rounded-2xl overflow-hidden ${className}`}
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                ))}
              </div>
            </PopInWhenVisible>
          </div>
        </div>
      </section>

      {/* Practical info */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PopInWhenVisible>
            <div className="max-w-xl mb-10">
              <span className="inline-block rounded-full bg-dilla-green-light text-dilla-green px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-3">
                Good to Know
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal">
                Practical Info
              </h2>
            </div>
          </PopInWhenVisible>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRACTICAL_INFO.map(({ label, value }) => (
              <StaggerItem key={label}>
                <div className="rounded-2xl border border-dilla-charcoal/10 bg-dilla-cream p-5">
                  <div className="flex gap-3 items-start">
                    <CheckCircle className="size-5 text-dilla-green shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-dilla-charcoal/40 mb-1">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-dilla-charcoal">
                        {value}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-dilla-yellow">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal mb-4">
            Ready to Eat?
          </h2>
          <p className="text-dilla-charcoal/70 mb-6">
            Browse the menu or order now — we&apos;re open daily 10AM to 2AM.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-xl bg-dilla-charcoal px-7 py-3.5 text-sm font-bold text-white hover:bg-dilla-red transition-colors"
            >
              See the Menu
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/reserve"
              className="inline-flex items-center rounded-xl border-2 border-dilla-charcoal px-7 py-3.5 text-sm font-bold text-dilla-charcoal hover:bg-dilla-charcoal hover:text-white transition-colors"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

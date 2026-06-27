import type { Metadata } from "next";
import { ReserveForm } from "@/components/reserve/ReserveForm";
import { MapPin, Clock, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Reserve a Table — Dilla Restaurant",
  description:
    "Book a table at Dilla Restaurant in KL Chinatown. Walk-ins welcome — reservations recommended for groups of 5+. Open 10AM–2AM daily.",
};

const QUICK_FACTS = [
  {
    icon: Clock,
    label: "Opening Hours",
    value: "10:00 AM – 2:00 AM daily",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "32, Jln Tun Tan Cheng Lock, 50000 KL",
  },
  {
    icon: Phone,
    label: "Call Instead",
    value: "+60 12-345 6789", // TODO: replace with real phone number
  },
] as const;

export default function ReservePage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dilla-charcoal py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal mb-4">
            Book a Spot
          </span>
          <h1 className="font-heading text-4xl font-extrabold text-white leading-tight mb-2">
            Reserve a Table
          </h1>
          <p className="text-white/60 max-w-lg">
            Primarily for groups — walk-ins are always welcome. Fill in the
            form and we&apos;ll hold a spot for you.
          </p>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="py-16 bg-dilla-cream min-h-[70vh]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <ReserveForm />
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              <div className="rounded-2xl bg-white border border-dilla-charcoal/10 p-6">
                <h3 className="font-heading font-bold text-dilla-charcoal mb-4">
                  Visit Info
                </h3>
                <ul className="space-y-4">
                  {QUICK_FACTS.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-dilla-yellow">
                        <Icon className="size-4 text-dilla-charcoal" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-dilla-charcoal/40 mb-0.5">
                          {label}
                        </p>
                        <p className="text-sm font-semibold text-dilla-charcoal">
                          {value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-dilla-yellow/15 border border-dilla-yellow/30 p-5">
                <p className="text-sm font-semibold text-dilla-charcoal mb-1">
                  No reservation needed
                </p>
                <p className="text-xs text-dilla-charcoal/60 leading-relaxed">
                  For 1–4 people, just show up! We&apos;ll seat you as soon as
                  a table is free. Reservations are mainly useful for groups
                  of 5 or more.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

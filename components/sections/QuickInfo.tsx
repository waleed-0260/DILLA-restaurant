import { MapPin, Clock, Car } from "lucide-react";
import { PopInWhenVisible } from "@/components/motion/PopInWhenVisible";

const INFO_ITEMS = [
  {
    icon: MapPin,
    title: "Find Us",
    color: "bg-dilla-red",
    lines: [
      "32, Jalan Tun Tan Cheng Lock",
      "City Centre, 50000",
      "Kuala Lumpur, Malaysia",
    ],
    note: "In the heart of KL Chinatown / Kota Raya",
  },
  {
    icon: Clock,
    title: "Hours",
    color: "bg-dilla-yellow",
    lines: [
      "Open: 10:00 AM",
      "Close: 2:00 AM",
      "Open every day of the week",
    ],
    note: "Busiest around 4 PM — come early or late to beat the crowd",
  },
  {
    icon: Car,
    title: "Parking",
    color: "bg-dilla-green",
    lines: [
      "Street parking available",
      "Paid carparks nearby",
    ],
    note: "Petaling Street and Central Market parking within walking distance",
  },
] as const;

export function QuickInfo() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block rounded-full bg-dilla-green-light text-dilla-green px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-3">
            Getting Here
          </span>
          <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal">
            Come Find Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INFO_ITEMS.map(({ icon: Icon, title, color, lines, note }, i) => (
            <PopInWhenVisible key={title} delay={i * 0.1}>
              <div className="rounded-2xl border border-dilla-charcoal/10 bg-dilla-cream p-6">
                <div className={`${color} mb-4 flex h-11 w-11 items-center justify-center rounded-xl`}>
                  <Icon className="size-5 text-white" />
                </div>
                <h3 className="font-heading font-bold text-dilla-charcoal text-lg mb-2">
                  {title}
                </h3>
                <ul className="space-y-0.5 mb-3">
                  {lines.map((line) => (
                    <li key={line} className="text-sm text-dilla-charcoal-light">
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-dilla-charcoal/50 border-t border-dilla-charcoal/10 pt-3">
                  {note}
                </p>
              </div>
            </PopInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

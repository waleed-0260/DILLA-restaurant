"use client";

import { motion } from "framer-motion";
import { Clock, DollarSign, Star } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Clock,
    label: "Open till 2AM",
    sub: "Every single day",
    color: "bg-dilla-red",
  },
  {
    icon: DollarSign,
    label: "RM1–20 / person",
    sub: "Wallet-friendly always",
    color: "bg-dilla-yellow",
  },
  {
    icon: Star,
    label: "4.6★ Rating",
    sub: "104 reviews",
    color: "bg-dilla-green",
  },
] as const;

export function HighlightStrip() {
  return (
    <section className="bg-dilla-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {HIGHLIGHTS.map(({ icon: Icon, label, sub, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 280, damping: 22 }}
              className="flex items-center gap-4 px-6 py-6 sm:py-7"
            >
              <div className={`${color} flex h-11 w-11 shrink-0 items-center justify-center rounded-xl`}>
                <Icon className="size-5 text-dilla-charcoal" />
              </div>
              <div>
                <p className="font-heading font-extrabold text-white text-lg leading-tight">
                  {label}
                </p>
                <p className="text-sm text-white/50 mt-0.5">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

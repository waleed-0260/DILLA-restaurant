"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80&auto=format&fit=crop"
          alt="Warm Malaysian restaurant interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Warm gradient overlay — bright, not dark */}
        <div className="absolute inset-0 bg-gradient-to-br from-dilla-yellow/75 via-dilla-cream/60 to-dilla-red/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-dilla-cream/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal shadow-sm">
              🍜 Open Daily · 10AM – 2AM
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mt-5 font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-dilla-charcoal sm:text-6xl lg:text-7xl"
          >
            Honest Malaysian<br />
            <span className="text-dilla-red">Eats, Open Late.</span>
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-lg text-lg text-dilla-charcoal/80 leading-relaxed"
          >
            Real kampung flavours at kedai prices — nasi, mee, roti canai, and
            teh tarik in the heart of KL Chinatown, any time you need us.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-2xl bg-dilla-charcoal px-7 py-3.5 text-base font-bold text-white hover:bg-dilla-red transition-colors shadow-lg hover:shadow-dilla-red/25 focus:outline-none focus:ring-2 focus:ring-dilla-charcoal"
            >
              View Menu
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-2xl bg-dilla-yellow px-7 py-3.5 text-base font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors shadow-lg hover:shadow-dilla-yellow/30 focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
            >
              Order Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="h-8 w-5 rounded-full border-2 border-dilla-charcoal/40 flex items-start justify-center pt-1.5"
        >
          <div className="h-1.5 w-1 rounded-full bg-dilla-charcoal/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PopInWhenVisible } from "@/components/motion/PopInWhenVisible";

export function AboutTeaser() {
  return (
    <section className="py-20 bg-dilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image grid */}
          <PopInWhenVisible>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80&auto=format&fit=crop"
                  alt="Dilla Restaurant food"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="flex flex-col gap-3 pt-6">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80&auto=format&fit=crop"
                    alt="Malaysian food spread"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80&auto=format&fit=crop"
                    alt="Kopitiam dishes"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </PopInWhenVisible>

          {/* Text */}
          <PopInWhenVisible delay={0.1}>
            <div>
              <span className="inline-block rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal mb-5">
                Our Story
              </span>
              <h2 className="font-heading text-4xl font-extrabold text-dilla-charcoal leading-tight mb-5">
                A Family Kitchen in the Heart of Chinatown
              </h2>
              {/* Placeholder narrative — replace with real story from restaurant */}
              <p className="text-dilla-charcoal-light leading-relaxed mb-4">
                Dilla has been feeding Chinatown and Kota Raya for years — a
                humble spot tucked along Jalan Tun Tan Cheng Lock where the
                flavours are bold, the portions are generous, and the prices
                haven&apos;t changed much since the beginning.
              </p>
              <p className="text-dilla-charcoal-light leading-relaxed mb-8">
                We&apos;re not fine dining. We&apos;re your mamak when you finish work late,
                your roti canai spot before the morning rush, and your cendol
                reward on a sweltering KL afternoon. Fast, honest, and here for
                you all day and most of the night.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-dilla-charcoal px-6 py-3 text-sm font-bold text-white hover:bg-dilla-red transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-charcoal"
              >
                Read Our Story
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </PopInWhenVisible>
        </div>
      </div>
    </section>
  );
}

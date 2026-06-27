import { Star } from "lucide-react";
import { PopInWhenVisible } from "@/components/motion/PopInWhenVisible";

// Placeholder reviews — replace with real testimonials when available
const REVIEWS = [
  {
    name: "Amirul H.",
    date: "March 2025",
    rating: 5,
    text: "Maggi goreng at midnight hits different here. Fast service, generous portions, and the sambal is absolutely legit. My regular late-night spot after work.",
  },
  {
    name: "Sarah T.",
    date: "January 2025",
    rating: 5,
    text: "Best roti canai in the area — so flaky and the dhal is thick and flavourful. We come every weekend. Very affordable for a family of four.",
  },
  {
    name: "Kevin L.",
    date: "April 2025",
    rating: 4,
    text: "Solid nasi lemak and teh tarik combo. Gets busy around dinner but the food comes out quick. Great value for the Chinatown location.",
  },
] as const;

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-3.5 ${i < count ? "fill-dilla-yellow text-dilla-yellow" : "text-dilla-charcoal/20"}`}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="py-16 bg-dilla-charcoal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Aggregate */}
        <div className="text-center mb-12">
          <span className="inline-block rounded-full bg-white/10 text-white/60 px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-4">
            What Guests Say
          </span>
          <div className="flex items-center justify-center gap-3">
            <span className="font-heading text-6xl font-extrabold text-white">
              4.6
            </span>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-5 ${i < 4 ? "fill-dilla-yellow text-dilla-yellow" : i === 4 ? "fill-dilla-yellow/60 text-dilla-yellow/60" : "text-white/20"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-white/50">104 reviews</p>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review, i) => (
            <PopInWhenVisible key={review.name} delay={i * 0.1}>
              <blockquote className="rounded-2xl bg-white/8 border border-white/10 p-6 flex flex-col gap-4">
                <Stars count={review.rating} />
                <p className="text-sm text-white/80 leading-relaxed flex-1">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="flex items-center gap-3 pt-1 border-t border-white/10">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-dilla-yellow text-dilla-charcoal font-bold text-sm shrink-0">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-white/40">{review.date}</p>
                  </div>
                </footer>
              </blockquote>
            </PopInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  );
}

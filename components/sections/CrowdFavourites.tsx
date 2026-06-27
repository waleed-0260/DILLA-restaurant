"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { Badge, tagVariant } from "@/components/ui/badge";
import { useCart } from "@/components/order/CartProvider";
import { getCrowdFavourites } from "@/lib/data/menu";
import type { MenuItem } from "@/lib/data/menu";

function FavouriteCard({ item }: { item: MenuItem }) {
  const { addItem, openCart } = useCart();

  function handleAdd() {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image });
    openCart();
  }

  return (
    <article className="group relative flex flex-col rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow">
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dilla-cream-dark">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Tags overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {item.tags
            .filter((t) => t === "Best Seller" || t === "Chef's Pick" || t === "Signature")
            .slice(0, 2)
            .map((tag) => (
              <Badge key={tag} variant={tagVariant(tag)}>
                {tag}
              </Badge>
            ))}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading font-bold text-dilla-charcoal leading-tight text-base">
          {item.name}
        </h3>
        <p className="mt-1.5 text-xs text-dilla-charcoal-light line-clamp-2 leading-relaxed flex-1">
          {item.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-heading font-extrabold text-dilla-red text-lg">
            RM{item.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="rounded-xl bg-dilla-yellow px-4 py-1.5 text-xs font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export function CrowdFavourites() {
  const favourites = getCrowdFavourites();

  return (
    <section className="py-20 bg-dilla-cream-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block rounded-full bg-dilla-red px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white mb-3">
              🔥 Most Ordered
            </span>
            <h2 className="font-heading text-4xl font-extrabold text-dilla-charcoal leading-tight">
              Crowd Favourites
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-dilla-red hover:text-dilla-red-dark transition-colors shrink-0"
          >
            Full Menu
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Grid */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favourites.map((item) => (
            <StaggerItem key={item.id}>
              <FavouriteCard item={item} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

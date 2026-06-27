"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Badge, tagVariant } from "@/components/ui/badge";
import { useCart } from "@/components/order/CartProvider";
import type { MenuItem } from "@/lib/data/menu";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const { addItem, openCart } = useCart();

  function handleAdd() {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image });
    openCart();
  }

  return (
    <motion.article
      whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(42,34,32,0.12)" }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className="flex flex-col rounded-2xl overflow-hidden bg-white border border-dilla-charcoal/8 shadow-sm"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-dilla-cream-dark shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Tag strip */}
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1 p-2.5 bg-gradient-to-t from-black/40 to-transparent">
          {item.tags
            .filter((t) => t !== "Halal")
            .slice(0, 2)
            .map((tag) => (
              <Badge key={tag} variant={tagVariant(tag)} className="text-[10px]">
                {tag}
              </Badge>
            ))}
          {item.tags.includes("Halal") && (
            <Badge variant="green" className="text-[10px]">
              Halal
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading font-bold text-dilla-charcoal leading-tight text-sm mb-1">
          {item.name}
          {item.nameMy && (
            <span className="ml-2 text-xs text-dilla-charcoal/40 font-normal">
              {item.nameMy}
            </span>
          )}
        </h3>
        <p className="text-xs text-dilla-charcoal-light leading-relaxed line-clamp-2 flex-1">
          {item.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-heading font-extrabold text-dilla-red text-lg">
            RM{item.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            aria-label={`Add ${item.name} to cart`}
            className="flex items-center gap-1 rounded-xl bg-dilla-yellow px-3.5 py-1.5 text-xs font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-dilla-yellow"
          >
            <Plus className="size-3.5" />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}

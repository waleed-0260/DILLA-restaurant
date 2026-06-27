"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { useCart } from "@/components/order/CartProvider";
import type { CartItem } from "@/components/order/CartProvider";

function CartItemRow({ item }: { item: CartItem }) {
  const { incrementItem, decrementItem, removeItem } = useCart();

  return (
    <div className="flex items-start gap-3 py-3.5 border-b border-dilla-charcoal/8 last:border-0">
      {/* Thumb */}
      <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden bg-dilla-cream-dark">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="56px"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-dilla-charcoal leading-tight truncate">
          {item.name}
        </p>
        <p className="text-xs text-dilla-charcoal-light mt-0.5">
          RM{item.price.toFixed(2)} ea
        </p>

        {/* Stepper */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => decrementItem(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="flex h-6 w-6 items-center justify-center rounded-lg bg-dilla-cream-dark hover:bg-dilla-yellow/30 transition-colors"
          >
            <Minus className="size-3" />
          </button>
          <span className="w-5 text-center text-sm font-bold text-dilla-charcoal">
            {item.quantity}
          </span>
          <button
            onClick={() => incrementItem(item.id)}
            aria-label={`Increase quantity of ${item.name}`}
            className="flex h-6 w-6 items-center justify-center rounded-lg bg-dilla-cream-dark hover:bg-dilla-yellow/30 transition-colors"
          >
            <Plus className="size-3" />
          </button>
        </div>
      </div>

      {/* Subtotal + remove */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <span className="font-bold text-dilla-red text-sm">
          RM{(item.price * item.quantity).toFixed(2)}
        </span>
        <button
          onClick={() => removeItem(item.id)}
          aria-label={`Remove ${item.name} from cart`}
          className="text-dilla-charcoal/30 hover:text-dilla-red transition-colors"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { items, totalPrice, totalItems, isCartOpen, closeCart, clearCart } =
    useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="flex flex-col p-0 w-full max-w-sm">
        <SheetHeader className="px-5 pt-5 pb-4 border-b border-dilla-charcoal/10">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="size-5 text-dilla-yellow" />
            Your Order
          </SheetTitle>
          <SheetDescription>
            {totalItems > 0
              ? `${totalItems} item${totalItems !== 1 ? "s" : ""} — RM${totalPrice.toFixed(2)}`
              : "Your cart is empty"}
          </SheetDescription>
        </SheetHeader>

        {/* Items or empty state */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-dilla-cream-dark">
                <ShoppingCart className="size-7 text-dilla-charcoal/30" />
              </div>
              <div>
                <p className="font-semibold text-dilla-charcoal mb-1">Nothing here yet</p>
                <p className="text-sm text-dilla-charcoal-light">
                  Head to the menu and add something delicious.
                </p>
              </div>
              <Link
                href="/menu"
                onClick={closeCart}
                className="inline-flex items-center gap-1.5 rounded-xl bg-dilla-yellow px-5 py-2.5 text-sm font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors"
              >
                Browse Menu
                <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <div className="py-2">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
              <button
                onClick={clearCart}
                className="mt-3 w-full text-center text-xs text-dilla-charcoal/40 hover:text-dilla-red transition-colors"
              >
                Clear cart
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-dilla-charcoal/10 px-5 py-5 space-y-4 bg-white">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-dilla-charcoal-light">Subtotal</span>
              <span className="font-heading font-extrabold text-dilla-charcoal text-lg">
                RM{totalPrice.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-dilla-charcoal/40">
              Delivery fee, if applicable, calculated at checkout.
            </p>
            <Link
              href="/order"
              onClick={closeCart}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-dilla-red px-6 py-3.5 text-base font-bold text-white hover:bg-dilla-red-dark transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-red/40"
            >
              Checkout
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/menu"
              onClick={closeCart}
              className="block text-center text-sm font-semibold text-dilla-charcoal-light hover:text-dilla-charcoal transition-colors"
            >
              + Add more items
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

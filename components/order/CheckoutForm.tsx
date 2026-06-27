"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Bike, Store, Minus, Plus, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "@/components/ui/label";
import { useCart } from "@/components/order/CartProvider";

type FulfilmentType = "pickup" | "delivery";

interface OrderFormData {
  name: string;
  phone: string;
  fulfilment: FulfilmentType;
  address: string;
  notes: string;
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <FormLabel htmlFor={htmlFor}>{label}</FormLabel>
      {children}
    </div>
  );
}

export function CheckoutForm() {
  const { items, totalPrice, totalItems, incrementItem, decrementItem, clearCart } =
    useCart();

  const [form, setForm] = useState<OrderFormData>({
    name: "",
    phone: "",
    fulfilment: "pickup",
    address: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // TODO: wire up to real backend / payment provider
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate API call
    setSubmitted(true);
    clearCart();
    setLoading(false);
  }

  if (items.length === 0 && !submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center gap-5">
        <div className="text-5xl">🍽️</div>
        <h2 className="font-heading text-2xl font-extrabold text-dilla-charcoal">
          Your cart is empty
        </h2>
        <p className="text-dilla-charcoal-light max-w-sm">
          Browse the menu and add something delicious before checking out.
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-xl bg-dilla-yellow px-7 py-3 text-sm font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors"
        >
          Browse Menu
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        // ── Success ──────────────────────────────────────────────────────────
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="flex flex-col items-center justify-center py-20 text-center gap-6 max-w-md mx-auto"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-dilla-green/10">
            <CheckCircle className="size-10 text-dilla-green" />
          </div>
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-dilla-charcoal mb-2">
              Order Placed!
            </h2>
            <p className="text-dilla-charcoal-light">
              Thanks {form.name || "there"}! Your order is confirmed.
            </p>
          </div>
          <div className="w-full rounded-2xl bg-dilla-cream-dark border border-dilla-charcoal/10 p-6 text-left space-y-2">
            <p className="text-sm text-dilla-charcoal-light">
              <span className="font-semibold text-dilla-charcoal">Type: </span>
              {form.fulfilment === "pickup" ? "Pickup" : "Delivery"}
            </p>
            <p className="text-sm text-dilla-charcoal-light">
              <span className="font-semibold text-dilla-charcoal">
                Estimated time:{" "}
              </span>
              15–25 minutes
            </p>
            {form.fulfilment === "delivery" && form.address && (
              <p className="text-sm text-dilla-charcoal-light">
                <span className="font-semibold text-dilla-charcoal">To: </span>
                {form.address}
              </p>
            )}
          </div>
          <p className="text-xs text-dilla-charcoal/40">
            {/* TODO: wire up to real backend / payment provider */}
            This is a simulated confirmation. No payment was processed.
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-dilla-yellow px-7 py-3 text-sm font-bold text-dilla-charcoal hover:bg-dilla-yellow-dark transition-colors"
          >
            Order More
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      ) : (
        // ── Checkout form ────────────────────────────────────────────────────
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-10"
        >
          {/* Form — 3 cols */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-5"
            noValidate
          >
            <h2 className="font-heading text-2xl font-extrabold text-dilla-charcoal">
              Your Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" htmlFor="name">
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ahmad Ridhwan"
                  required
                  autoComplete="name"
                />
              </Field>
              <Field label="Phone Number" htmlFor="phone">
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+60 12-345 6789"
                  required
                  autoComplete="tel"
                />
              </Field>
            </div>

            {/* Fulfilment toggle */}
            <div>
              <p className="block text-sm font-semibold text-dilla-charcoal mb-2">
                How would you like to receive your order?
              </p>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { value: "pickup", label: "Pickup", Icon: Store },
                    { value: "delivery", label: "Delivery", Icon: Bike },
                  ] as const
                ).map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() =>
                      setForm((p) => ({ ...p, fulfilment: value }))
                    }
                    className={`flex items-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-yellow ${
                      form.fulfilment === value
                        ? "border-dilla-yellow bg-dilla-yellow text-dilla-charcoal"
                        : "border-dilla-charcoal/15 text-dilla-charcoal-light hover:border-dilla-yellow/60"
                    }`}
                  >
                    <Icon className="size-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery address — conditional */}
            <AnimatePresence>
              {form.fulfilment === "delivery" && (
                <motion.div
                  key="address"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <Field label="Delivery Address" htmlFor="address">
                    <Input
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Unit / block, street, postcode, city"
                      required={form.fulfilment === "delivery"}
                      autoComplete="street-address"
                    />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>

            <Field label="Special Instructions (optional)" htmlFor="notes">
              <Textarea
                id="notes"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Less spicy, no onions, extra sambal…"
              />
            </Field>

            <button
              type="submit"
              disabled={loading || !form.name || !form.phone}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-dilla-red px-8 py-4 text-base font-bold text-white hover:bg-dilla-red-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-dilla-red/40"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="block h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                  />
                  Placing Order…
                </span>
              ) : (
                <>
                  Place Order — RM{totalPrice.toFixed(2)}
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
            <p className="text-xs text-center text-dilla-charcoal/40">
              {/* TODO: wire up to real backend / payment provider */}
              No payment is processed — this is a simulated order flow.
            </p>
          </form>

          {/* Order summary — 2 cols */}
          <aside className="lg:col-span-2">
            <div className="sticky top-20 rounded-2xl border border-dilla-charcoal/10 bg-white p-5">
              <h3 className="font-heading font-bold text-dilla-charcoal mb-4">
                Order Summary
                <span className="ml-2 text-xs font-normal text-dilla-charcoal-light">
                  ({totalItems} item{totalItems !== 1 ? "s" : ""})
                </span>
              </h3>

              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 rounded-lg overflow-hidden bg-dilla-cream-dark">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-dilla-charcoal truncate">
                        {item.name}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <button
                          onClick={() => decrementItem(item.id)}
                          className="h-5 w-5 flex items-center justify-center rounded bg-dilla-cream-dark text-dilla-charcoal hover:bg-dilla-yellow/30 transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus className="size-2.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-dilla-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => incrementItem(item.id)}
                          className="h-5 w-5 flex items-center justify-center rounded bg-dilla-cream-dark text-dilla-charcoal hover:bg-dilla-yellow/30 transition-colors"
                          aria-label="Increase"
                        >
                          <Plus className="size-2.5" />
                        </button>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-dilla-red shrink-0">
                      RM{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-dilla-charcoal/10 pt-3 flex justify-between">
                <span className="text-sm text-dilla-charcoal-light">Total</span>
                <span className="font-heading font-extrabold text-dilla-charcoal text-lg">
                  RM{totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

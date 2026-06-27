import type { Metadata } from "next";
import { CheckoutForm } from "@/components/order/CheckoutForm";

export const metadata: Metadata = {
  title: "Order Online — Dilla Restaurant",
  description:
    "Order nasi lemak, mee goreng, roti canai and more for pickup or delivery from Dilla Restaurant in KL Chinatown.",
};

export default function OrderPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dilla-charcoal py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal mb-4">
            Order Online
          </span>
          <h1 className="font-heading text-4xl font-extrabold text-white">
            Checkout
          </h1>
          <p className="mt-2 text-white/60">
            Pickup or delivery — ready in 15–25 minutes.
          </p>
        </div>
      </section>

      <section className="py-12 bg-dilla-cream min-h-[60vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CheckoutForm />
        </div>
      </section>
    </>
  );
}

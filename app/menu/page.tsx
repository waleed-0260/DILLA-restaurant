import type { Metadata } from "next";
import { MenuTabs } from "@/components/menu/MenuTabs";

export const metadata: Metadata = {
  title: "Menu — Dilla Restaurant",
  description:
    "Nasi lemak, mee goreng, roti canai, teh tarik and more. Halal Malaysian food from RM1.80. Open daily 10AM–2AM in KL Chinatown.",
};

export default function MenuPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dilla-charcoal py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-dilla-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-dilla-charcoal mb-4">
            {/* Placeholder menu — Dilla Restaurant has no published menu online. Replace with real data when available. */}
            Our Menu
          </span>
          <h1 className="font-heading text-4xl font-extrabold text-white leading-tight max-w-xl">
            Real Kampung Flavours,<br />
            <span className="text-dilla-yellow">Kedai Prices.</span>
          </h1>
          <p className="mt-3 text-white/60 text-base max-w-md">
            From RM1.80 roti canai to hearty nasi campur. Add items to your
            cart and order for pickup or delivery.
          </p>
        </div>
      </section>

      {/* Menu */}
      <section className="py-12 bg-dilla-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MenuTabs />
        </div>
      </section>
    </>
  );
}

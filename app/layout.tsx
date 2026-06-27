import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/order/CartProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dilla Restaurant — Honest Malaysian Eats, Open Late",
  description:
    "Casual Malaysian eatery in KL Chinatown/Kota Raya. Nasi lemak, mee goreng, roti canai, teh tarik and more. Open daily 10AM–2AM. RM1–20/person.",
  keywords: [
    "Malaysian food",
    "Chinatown KL",
    "mamak",
    "kopitiam",
    "nasi lemak",
    "mee goreng",
    "roti canai",
    "Kuala Lumpur",
    "halal",
    "late night food",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dilla-cream">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

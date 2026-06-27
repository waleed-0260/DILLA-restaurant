import { Hero } from "@/components/sections/Hero";
import { HighlightStrip } from "@/components/sections/HighlightStrip";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { CrowdFavourites } from "@/components/sections/CrowdFavourites";
import { QuickInfo } from "@/components/sections/QuickInfo";
import { Reviews } from "@/components/sections/Reviews";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HighlightStrip />
      <AboutTeaser />
      <CrowdFavourites />
      <QuickInfo />
      <Reviews />
      <CtaBanner />
    </>
  );
}

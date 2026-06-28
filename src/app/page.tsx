import React from "react";
import FeaturedProducts from "@/components/homepage/FeaturedProducts";
import HeroSection from "@/components/homepage/HeroSection";
import IntroSection from "@/components/homepage/IntroSection";
import OurProcess from "@/components/homepage/OurProcess";
import OurServices from "@/components/homepage/OurServices";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import Testimonials from "@/components/homepage/Testimonials";

// Always render server-side so featured products are always live from the DB.
// ISR is not used here: this is a self-hosted VPS (no edge CDN), so the
// benefit of static caching is negligible vs. the complexity it introduces.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/*
        H1 is visually hidden — the hero SVG logo serves as the brand identity,
        but search engines require a text H1. Screen readers also benefit.
      */}
      <h1 className="sr-only">
        Interior Designers &amp; Construction Specialists in Nairobi, Kenya
      </h1>
      <HeroSection />
      <IntroSection />
      <OurServices />
      <FeaturedProducts />
      <OurProcess />
      <Testimonials />
      <WhyChooseUs />
    </main>
  );
}

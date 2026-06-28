"use client";

import React, { useState } from "react";
import { EmblaOptionsType } from "embla-carousel";
import Fade from "embla-carousel-fade";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { cdnLoader } from "@/lib/imageLoader";

// Keep to 5 slides — each is a full-viewport image. More slides = more network
// requests on initial load. The custom loader (cloudinaryLoader.ts) will request
// the exact breakpoint width from Unsplash's Imgix CDN, so drop the hardcoded
// ?q= and ?w= params; they're overridden by the loader anyway.
const slidesData = [
  {
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    title: "We're No",
    subtitle: "Strangers to love",
  },
  {
    img: "https://images.unsplash.com/photo-1664711942326-2c3351e215e6",
    title: "You Know",
    subtitle: "The rules and so do I",
  },
  {
    img: "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3",
    title: "Full commitment",
    subtitle: "Is what I'm thinking of",
  },
  {
    img: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe",
    title: "Gotta Make",
    subtitle: "You understand",
  },
  {
    img: "https://images.unsplash.com/photo-1616137303871-05ce745f9cdb",
    title: "Never Gonna",
    subtitle: "Let you down",
  },
];

const HeroSlide = ({ slide, priority }: { slide: (typeof slidesData)[number]; priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative flex-[0_0_100%] min-w-0 h-dvh overflow-hidden group">
      <Image
        src={slide.img}
        alt={slide.title}
        fill
        priority={priority}
        // Non-priority slides: explicitly lazy so the browser defers fetching
        // until the carousel scrolls near them. priority=true overrides this.
        loading={priority ? "eager" : "lazy"}
        quality={70}
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMyMDI1MzAiLz48L3N2Zz4="
        loader={cdnLoader}
        className={`object-cover animate-camera-pan transition-opacity duration-1000 brightness-[0.45] ${isLoaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setIsLoaded(true)}
        sizes="100vw"
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-full max-w-[200px] md:max-w-[300px] mb-8 animate-in fade-in zoom-in duration-1000">
          <svg
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 292.2 80"
          >
            <style>{`.st0{fill:#fff}`}</style>
            <path
              className="st0"
              d="M50.5 28.1h8c1.2 0 1.8.7 1.8 1.8v47.3c0 1.2-.7 1.8-1.8 1.8h-8c-1.2 0-1.8-.7-1.8-1.8V30c0-1.2.7-1.9 1.8-1.9"
            ></path>
            <path
              className="st0"
              d="M94.7 77.5L79.9 30.2c-.4-1.2.2-2 1.5-2h8.9c1 0 1.7.4 2 1.5l10.1 35.9 10.1-35.9c.3-1.1 1-1.5 2-1.5h8.9c1.3 0 1.9.8 1.5 2l-14.8 47.3c-.3 1-1 1.5-2 1.5H96.7c-1 0-1.7-.5-2-1.5"
            ></path>
            <path
              className="st0"
              d="M146.5 28.1h8c1.2 0 1.8.7 1.8 1.8v47.3c0 1.2-.7 1.8-1.8 1.8h-8c-1.2 0-1.8-.7-1.8-1.8V30c0-1.2.7-1.9 1.8-1.9"
            ></path>
            <path
              className="st0"
              d="M208.3 28.1h8c1.2 0 1.8.7 1.8 1.8v47.3c0 1.2-.7 1.8-1.8 1.8h-5.5c-.9 0-1.7-.4-2.3-1.2l-17.4-27.2v26.5c0 1.2-.7 1.8-1.8 1.8h-8c-1.2 0-1.8-.7-1.8-1.8V30c0-1.2.7-1.8 1.8-1.8h5.5c.9 0 1.7.4 2.3 1.2l17.4 27.2V30c0-1.2.7-1.9 1.8-1.9"
            ></path>
            <path
              className="st0"
              d="M2.4 7.5h3.8C8 7.5 9.5 6 9.5 4.2 9.5 2.4 8 .9 6.2.9H2.4v6.6zm9.4 6.1c.1.1.1.2-.1.2h-.4c-.1 0-.2 0-.2-.1l-5-5.6H2.4v5.5c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h4.3c2.2 0 4 1.8 4 4 0 1.9-1.4 3.6-3.3 3.9l4.9 5.5z"
            ></path>
            <path
              className="st0"
              d="M42 13.4v.3c0 .1-.1.2-.2.2h-7c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h6.9c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2h-6.4v5.8h5.9c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2h-5.9v5.9h6.5c.1-.1.2 0 .2.1"
            ></path>
            <path
              className="st0"
              d="M76.5 7c0-3.4-2.3-6.2-5.7-6.2h-4.7v12.3h4.7c3.4.1 5.7-2.7 5.7-6.1m.7 0c0 3.8-2.7 6.8-6.4 6.8H65.6c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h5.2c3.7 0 6.4 3.1 6.4 6.8"
            ></path>
            <path
              className="st0"
              d="M108.2 13.4v.3c0 .1-.1.2-.2.2h-7c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h6.9c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2h-6.4v5.8h5.9c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2h-5.9v5.9h6.5c.1-.1.2 0 .2.1"
            ></path>
            <path
              className="st0"
              d="M138.9.4v.3c0 .1-.1.2-.2.2h-6.4v6.3h6.2c.1 0 .2.1.2.2v.3c0 .1-.1.2-.2.2h-6.2v5.9c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h6.9c.1 0 .2.1.2.2"
            ></path>
            <path
              className="st0"
              d="M162.4.2h.3c.1 0 .2.1.2.2v13.3c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2"
            ></path>
            <path
              className="st0"
              d="M195.3.2h.3c.1 0 .2.1.2.2v13.3c0 .1-.1.2-.2.2h-.3c-.1 0-.2 0-.2-.1l-7.2-12.1v12.1c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h.3c.1 0 .2 0 .2.1l7.2 12.1V.4c.1-.1.1-.2.2-.2"
            ></path>
            <path
              className="st0"
              d="M220.4.2h.3c.1 0 .2.1.2.2v13.3c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2"
            ></path>
            <path
              className="st0"
              d="M253.4.2h.3c.1 0 .2.1.2.2v13.3c0 .1-.1.2-.2.2h-.3c-.1 0-.2 0-.2-.1L246 1.7v12.1c0 .1-.1.2-.2.2h-.3c-.1 0-.2-.1-.2-.2V.4c0-.1.1-.2.2-.2h.3c.1 0 .2 0 .2.1l7.2 12.1V.4c0-.1 0-.2.2-.2"
            ></path>
            <path
              className="st0"
              d="M11.4 49v-.1c0-.5-.1-1-.1-1.4V30.3c0-1.2-1-2.1-2.1-2.1H2.1c-1.2 0-2.1 1-2.1 2.1v16.9C0 63.1 11.6 76.4 26.7 79c.7.1 1.4-.4 1.4-1.2v-8c0-.8-.5-1.5-1.3-1.7-8.4-2.5-14.7-10-15.4-19.1"
            ></path>
            <path
              className="st0"
              d="M292.1 52.8c0-.7-.6-1.3-1.4-1.3h-23.6c-.8 0-1.5.7-1.5 1.5v6.9c0 .8.7 1.5 1.5 1.5h12.4c-3 5.4-9 8.8-15.8 8-7.3-.8-13.2-6.7-14-14-1.1-9.6 6.5-17.8 15.9-17.8 5.5 0 10.4 2.8 13.3 7.1.2.4.6.6 1.1.6h8.9c.9 0 1.5-.9 1.2-1.8-4.1-10-14.1-16.9-25.6-16.4-13.4.6-24.4 11.4-25.3 24.7-1 15.4 11.2 28.2 26.4 28.2 14.6 0 26.5-11.9 26.5-26.5.1-.2.1-.5 0-.7"
            ></path>
            <path
              className="st0"
              d="M291.3 7.3h-6.4c-.1 0-.2.1-.2.2v.2c0 .1.1.2.2.2h5.8c-.5 3.5-3.8 6.1-7.6 5.3-2.5-.5-4.5-2.5-4.9-5-.8-4.1 2.3-7.6 6.2-7.6 2.3 0 4.3 1.2 5.4 3.1.1.1.1.2.2.4 0 .1.1.1.2.1h.4c.1 0 .2-.1.2-.2s-.1-.1-.1-.2v-.1s0-.1-.1-.1c-1.4-2.6-4.4-4.2-7.7-3.5-2.6.6-4.7 2.6-5.3 5.2-1.1 4.6 2.4 8.7 6.8 8.7 3.7 0 6.8-2.9 7-6.6.1 0 0-.1-.1-.1"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default function HeroSection() {
  const OPTIONS: EmblaOptionsType = { loop: true, duration: 20 };
  const [emblaRef] = useEmblaCarousel(OPTIONS, [
    Autoplay({ stopOnInteraction: false }),
    Fade(),
  ]);

  return (
    <section className="h-dvh w-full overflow-hidden">
      <div className="h-full w-full" ref={emblaRef}>
        <div className="flex h-full">
          {slidesData.map((slide, index) => (
            <HeroSlide key={index} slide={slide} priority={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

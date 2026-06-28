"use client";

import React, { useCallback } from "react";
import { EmblaOptionsType, EmblaCarouselType } from "embla-carousel";
import {
  PrevButton,
  NextButton,
  usePrevNextButtons,
} from "./EmblaCarouselArrowButtons";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

const SlideData = [
  {
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=50&w=1600",
    title: "3D & 2D Visualisation",
    subtitle:
      "Detailed designs and realistic walkthroughs to help you see your space before construction begins.",
  },
  {
    img: "https://images.unsplash.com/photo-1664711942326-2c3351e215e6?q=50&w=1600",
    title: "Interior Design",
    subtitle:
      " Stylish and functional spaces for homes and offices, from concept to completion.",
  },
  {
    img: "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?q=50&w=1600",
    title: "Interior Face-Lifting",
    subtitle: "Quick, modern upgrades without major construction.",
  },
  {
    img: "https://images.unsplash.com/photo-1738485051795-26dbc5547739?q=50&w=1600",
    title: "Painting & Special Effects",
    subtitle: "High-quality finishes and unique wall textures.",
  },
  {
    img: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=50&w=1600",
    title: "Kitchen & Cabinet Fitting",
    subtitle: "Custom designs for beauty, durability, and storage efficiency.",
  },
  {
    img: "https://images.unsplash.com/photo-1534134368327-3d2bd764f1ac?q=50&w=1600",
    title: "Gypsum Ceiling Designs",
    subtitle: "Elegant ceiling solutions to enhance lighting and style.",
  },
  {
    img: "https://images.unsplash.com/photo-1616137303871-05ce745f9cdb?q=50&w=1600",
    title: "Office Partitioning",
    subtitle: "Smart layouts to improve space use and privacy.",
  },
  {
    img: "https://images.unsplash.com/photo-1616137303871-05ce745f9cdb?q=50&w=1600",
    title: "Luxury Renovations",
    subtitle: "Premium upgrades with top-tier finishes and detailin",
  },
];

const ServicesCarousel = () => {
  const OPTIONS: EmblaOptionsType = {
    duration: 40,
    align: "start", // Changed to start for better visual flow
    loop: true,
  };

  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [
    Autoplay({ delay: 4000, stopOnInteraction: true }),
  ]);

  const onNavButtonClick = useCallback((emblaApi: EmblaCarouselType) => {
    const autoplay = emblaApi?.plugins()?.autoplay;
    if (!autoplay) return;
    autoplay.stop();
  }, []);

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi, onNavButtonClick);

  return (
    <div className="relative w-full">
      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing"
        ref={emblaRef}
      >
        <div className="flex gap-6 py-4">
          {SlideData.map((item, index) => (
            <div
              className="relative flex-none basis-[85%] md:basis-[45%] lg:basis-[40%] min-w-0 group"
              key={index}
            >
              {/* Card Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 transition-all duration-700 ease-out">
                {/* Image Component */}
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                  sizes="(max-width: 768px) 85vw, 40vw"
                />

                {/* Glassmorphism Overlay (Bottom up) */}
                <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 pt-20 text-white transition-transform duration-500 group-hover:translate-y-0">
                  <span className="mb-2 inline-block text-[10px] uppercase tracking-widest text-amber-500 font-bold">
                    {"Interior"}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold font-author mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200 line-clamp-2 lg:opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Controls - Positioned Absolute for luxury feel */}
      <div className="absolute bottom-5 left-0 flex items-center gap-4">
        <div className="flex gap-2">
          <PrevButton
            onClick={onPrevButtonClick}
            disabled={prevBtnDisabled}
            className="hover:text-amber-600 transition-colors"
          />
          <NextButton
            onClick={onNextButtonClick}
            disabled={nextBtnDisabled}
            className="hover:text-amber-600 transition-colors"
          />
        </div>
      </div>
    </div>
  );
};

export default ServicesCarousel;

"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import SectionHeading from "../ui/section-heading";

const FeatureCards = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Cinematic reveal helper
  const revealStyle = (
    delay = "delay-0",
    direction: "up" | "right" | "left" = "up",
  ) => {
    const translate = {
      up: "translate-y-16",
      down: "-translate-y-16",
      left: "translate-x-16",
      right: "-translate-x-16",
    };
    return `transition-all duration-[1400ms] cubic-bezier(0.25, 1, 0.5, 1) ${delay} 
      ${isVisible ? "opacity-100 translate-y-0 translate-x-0 blur-0" : `opacity-0 ${translate[direction]} blur-lg`}`;
  };

  return (
    <section
      ref={sectionRef}
      className="bg-highlight py-24 md:py-40 overflow-hidden"
    >
      <div className="container px-4 mx-auto">
        {/* Header Section */}

        <SectionHeading
          eyebrow="decorate with soul"
          title="Design with"
          highlight="purpose"
          description=" Creating a space that reflects your true self, where every element
              serves a functional and emotional purpose."
        />

        {/* The Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-y-0">
          {/* Main Image Column */}
          <div
            className={`md:col-span-7 relative group ${revealStyle("delay-[400ms]", "up")}`}
          >
            <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?q=80&w=1600"
                alt="Interior"
                fill
                quality={80}
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent transition-colors duration-700"></div>
            </div>

            {/* The 'Anchor' Stat - Revealed with a slight extra delay */}
            <div
              className={`absolute border-2 border-amber-600 -bottom-12 md:-bottom-20 -right-4 md:right-12 bg-gray-900 text-white p-10 z-10 
              transition-all duration-[1200ms] delay-[800ms] shadow-[30px_30px_60px_rgba(0,0,0,0.3)]
              ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
            >
              <h2 className="text-8xl md:text-[10rem] font-light font-author tracking-tighter leading-none">
                500
                <span className="text-amber-500 text-4xl md:text-6xl self-start ml-2">
                  +
                </span>
              </h2>
              <p className="text-stone-400 font-medium uppercase tracking-[0.25em] text-[10px] mt-6 border-t border-stone-800 pt-6">
                Curated Interior Products
              </p>
            </div>
          </div>

          {/* Supporting Data Column */}
          <div className="md:col-span-4 md:col-start-9 flex flex-col justify-between pt-12 md:pt-40">
            {/* Quality Metric */}
            <div className={revealStyle("delay-[1000ms]", "left")}>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-light text-stone-900">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">
                  Execution
                </span>
              </div>
              <p className="text-stone-500 leading-relaxed font-serif italic text-xl md:text-2xl opacity-80">
                "Ensuring every project is completed to the highest standard,
                from concept to reality."
              </p>
            </div>

            {/* Social Proof Metric */}
            <div
              className={`flex flex-col items-start mt-auto ${revealStyle("delay-[1200ms]", "up")}`}
            >
              <div className="group relative cursor-pointer">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border border-stone-200 grayscale group-hover:grayscale-0 transition-all duration-700 mb-6">
                  <Image
                    src="https://images.unsplash.com/photo-1562124638-724e13052daf?q=50&w=400"
                    alt="Client"
                    fill
                    quality={75}
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <h2 className="text-5xl font-light font-author text-stone-900">
                  100+
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-bold mt-2 group-hover:text-amber-700 transition-colors">
                  Loyal Clients Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;

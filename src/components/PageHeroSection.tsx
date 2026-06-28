"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { cdnLoader } from "@/lib/imageLoader";

interface HeroProps {
  title: string;
  description?: string;
  url: string;
}

const PageHeroSection = ({ title, description, url }: HeroProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="relative w-full h-[55vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-slate-900 group cursor-default">
      {/* Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={url}
          alt={title}
          fill
          loader={cdnLoader}
          priority
          quality={80}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxNjIwMmEiLz48L3N2Zz4="
          className={`object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
            scale-105 group-hover:scale-100
            brightness-[0.38] group-hover:brightness-[0.45]
            ${isLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setIsLoaded(true)}
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full container mx-auto px-6">
        <div className="max-w-4xl space-y-5">
          {description && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-amber-500" />
              <p className="text-amber-400 text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase">
                {description}
              </p>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight"
          >
            {title}
          </motion.h1>
        </div>
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 z-[2] pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.45)]" />
    </section>
  );
};

export default PageHeroSection;

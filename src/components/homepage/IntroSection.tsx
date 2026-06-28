"use client";

import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { cdnLoader } from "@/lib/imageLoader";
import Button from "../Button";
import SectionHeading from "../ui/section-heading";

const FEATURES = [
  { id: 1, title: "Pro Design Consultations" },
  { id: 2, title: "Commercial Office Fit-outs" },
  { id: 3, title: "Modern Interior Styling" },
  { id: 4, title: "Premium Gypsum & Wall Finishes" },
];

// Reusable Image Component with Blur-to-Clear and Scale effect
interface FadeInImageProps {
  src: string;
  alt: string;
  sizes: string;
  quality?: number;
  priority?: boolean;
  delay?: string;
}

const FadeInImage = ({
  src,
  alt,
  sizes,
  quality = 75,
  priority = false,
  delay = "delay-0",
}: FadeInImageProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-all duration-1000 ease-out ${delay} ${loaded ? "opacity-100 shadow-xl" : "opacity-0 shadow-none"}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        loader={cdnLoader}
        sizes={sizes}
        quality={quality}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={`object-cover transition-all duration-[1.5s] ease-out ${loaded ? "scale-100 blur-0" : "scale-110 blur-xl"}`}
      />
    </div>
  );
};

function IntroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Only trigger once
        }
      },
      { threshold: 0.15 }, // Trigger when 15% of the section is visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Shared classes for reveal animation
  const revealClasses = (delay: any) => `
    transition-all duration-700 ease-out ${delay}
    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
  `;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-slate-50/50 py-24 lg:py-40"
    >
      <div className="container mx-auto px-4">
        <div className={revealClasses("delay-300")}>
          <SectionHeading
            eyebrow="Welcome to Nganda Cribs"
            title="Leading Interior Designers in"
            highlight="Kenya"
          />
        </div>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
          {/* LEFT SIDE: Images */}
          <div
            className={`grid w-full grid-cols-2 gap-3 md:gap-4 lg:w-1/2 ${revealClasses("delay-0")}`}
          >
            <div className="col-span-1 row-span-2 relative min-h-[400px]">
              <FadeInImage
                src="https://images.unsplash.com/photo-1679862342541-e408d4f3ab80"
                alt="a living room with a couch and a coffee table inspiration"
                sizes="(max-width: 768px) 50vw, 33vw"
                quality={75}
                priority
              />
            </div>
            <div className="relative h-48 md:h-72 lg:h-56">
              <FadeInImage
                src="https://images.unsplash.com/photo-1746517757473-7c88850e539b"
                alt="Stylish and modern interior design with light colors inspiration"
                sizes="(max-width: 768px) 50vw, 25vw"
                quality={70}
                delay="delay-150"
              />
            </div>
            <div className="relative h-48 md:h-72 lg:h-56">
              <FadeInImage
                src="https://images.unsplash.com/photo-1654506012740-09321c969dc2"
                alt="a living room with a couch a table and chairs inspiration"
                sizes="(max-width: 768px) 50vw, 25vw"
                quality={70}
                delay="delay-300"
              />
            </div>
          </div>

          {/* RIGHT SIDE: Content */}
          <div className="flex w-full flex-col gap-6 lg:w-1/2 cursor-default">
            <p
              className={`font-montbook text-lg leading-relaxed text-slate-600 ${revealClasses("delay-500")}`}
            >
              Nganda Cribs is transforming Kenyan spaces with architectural
              precision. We specialize in{" "}
              <span className="font-semibold text-slate-800">
                professional gypsum ceiling designs, interior painting, and
                decorative wall works
              </span>
              . Whether you need{" "}
              <span className="font-semibold text-slate-800">
                durable aluminum partitions
              </span>{" "}
              for your Nairobi office or a full residential renovation, we
              deliver functional, stylish environments that inspire country
              wide.
            </p>

            {/* Feature Grid with Staggered Items */}
            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.id}
                  style={{ transitionDelay: `${700 + index * 100}ms` }}
                  className={`flex items-center gap-4 rounded-sm border border-slate-200 bg-white p-2 transition-all duration-700
                    ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-600">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-tight text-slate-800">
                    {feature.title}
                  </h4>
                </div>
              ))}
            </div>

            {/* Bottom Button Area */}
            <div
              className={`mt-4 flex flex-wrap items-center gap-6 ${revealClasses("delay-[1100ms]")}`}
            >
              <Button
                text="Explore Services"
                className="px-8 py-4 active:scale-95"
                url="/services"
              />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">100+</span>
                <span className="text-xs uppercase text-slate-500 font-semibold">
                  Projects Done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroSection;

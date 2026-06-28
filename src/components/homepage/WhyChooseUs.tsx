"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import SectionHeading from "../ui/section-heading";

const FEATURES = [
  {
    id: "01",
    title: "Certified Excellence",
    description:
      "Licensed construction standards ensuring safety and quality in every Kenyan build.",
  },
  {
    id: "02",
    title: "Turnkey Office Fit-outs",
    description:
      "Seamless transitions for corporate spaces, including aluminum partitioning and electrical layout.",
  },
  {
    id: "03",
    title: "Precision Gypsum Works",
    description:
      "Crafting intricate bulkheads and acoustic ceiling solutions for modern interiors.",
  },
  {
    id: "04",
    title: "Premium Material Sourcing",
    description:
      "We use high-grade finishes and sustainable woods to ensure your investment lasts decades.",
  },
];

function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const [mainImgLoaded, setMainImgLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // 150ms delay ensures the browser has finished its "scroll to top/refresh position"
    const timer = setTimeout(() => {
      const currentRef = sectionRef.current;
      if (!currentRef) return;

      // checkVisibility helper: detects if component is already on screen on refresh
      const checkVisibility = () => {
        const rect = currentRef.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom >= 0;
      };

      if (checkVisibility()) {
        setIsVisible(true);
      } else {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible(true);
              observer.unobserve(entry.target);
            }
          },
          { threshold: 0.01, rootMargin: "0px 0px -100px 0px" },
        );
        observer.observe(currentRef);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  // Reveal Helper with improved easing for high-end feel
  const revealClass = (
    delay = "delay-0",
    direction: "up" | "right" | "left" = "up",
  ) => {
    const translate = {
      up: "translate-y-12",
      right: "translate-x-12",
      left: "-translate-x-12",
    };
    return `transition-all duration-[1400ms] cubic-bezier(0.2, 1, 0.3, 1) ${delay} 
      ${isVisible ? "opacity-100 translate-y-0 translate-x-0 blur-0" : `opacity-0 ${translate[direction]} blur-lg`}`;
  };

  return (
    <section
      ref={sectionRef}
      className="bg-surface py-24 lg:py-40 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header Section */}

        <div className={` ${revealClass("delay-0")}`}>
          <SectionHeading
            eyebrow="The Standard of Excellence"
            title="Where Vision"
            highlight=" Meets Precision"
            description=" We curate environments that transcend trends, focusing on timeless
              elegance and the art of living well."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* LEFT: Image & Stats */}
          <div
            className={`lg:col-span-7 order-2 lg:order-1 ${revealClass("delay-[400ms]")}`}
          >
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden shadow-2xl transition-all duration-1000`}
            >
              <Image
                src="https://images.unsplash.com/photo-1606744888344-493238951221?q=80&w=1600"
                alt="Luxury Interior Detail"
                fill
                quality={80}
                sizes="(max-width: 1024px) 100vw, 50vw"
                onLoad={() => setMainImgLoaded(true)}
                className={`object-cover transition-all duration-[2.5s] ease-out hover:scale-105
                  ${mainImgLoaded ? "scale-100 blur-0" : "scale-110 blur-2xl"}`}
              />
            </div>

            {/* Stats reveal after image */}
            <div className="mt-12 grid grid-cols-2 gap-8 md:gap-16">
              {[
                {
                  val: "100%",
                  label: "Bespoke Materials",
                  delay: "delay-[800ms]",
                },
                {
                  val: "Global",
                  label: "Design Standards",
                  delay: "delay-[1000ms]",
                },
              ].map((stat, i) => (
                <div key={i} className={`space-y-2 ${revealClass(stat.delay)}`}>
                  <p className="text-4xl font-serif italic text-slate-800 tracking-tighter">
                    {stat.val}
                  </p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Feature List */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center">
            <div className="divide-y divide-slate-200">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.id}
                  style={{ transitionDelay: `${600 + index * 150}ms` }}
                  className={`group py-10 first:pt-0 last:pb-0 transition-all duration-1000
                    ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
                >
                  <div className="flex items-baseline gap-6">
                    <span className="text-xs font-bold text-amber-600 group-hover:text-amber-700 transition-colors">
                      {feature.id}
                    </span>
                    <div className="space-y-3">
                      <h3 className="text-xl font-medium tracking-tight text-slate-900 group-hover:translate-x-2 transition-transform duration-500">
                        {feature.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;

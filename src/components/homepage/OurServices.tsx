"use client";

import React, { useState, useEffect, useRef } from "react";
import Button from "../Button";
import ServicesCarousel from "../carousels/ServicesCarousel";
import SectionHeading from "../ui/section-heading";

function OurServices() {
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
      { threshold: 0.15 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Helper function for scroll-reveal classes
  const getRevealClass = (
    delay = "delay-0",
    direction: "up" | "right" | "left" = "up",
  ) => {
    const directions = {
      up: "translate-y-12",
      right: "translate-x-12",
      left: "-translate-x-12",
    };

    return `
      transition-all duration-[1000ms] cubic-bezier(0.22, 1, 0.36, 1) ${delay}
      ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 blur-0"
          : `opacity-0 ${directions[direction]} blur-sm`
      }
    `;
  };

  return (
    <section
      ref={sectionRef}
      className='relative py-24 lg:py-40 bg-[url("/assets/images/NgandacribBackground.jpg")] bg-contain bg-center bg-no-repeat bg-highlight bg-blend-soft-light overflow-hidden'
    >
      {/* Overlay - Smoother fade in for the backdrop */}
      <div
        className={`absolute inset-0 bg-highlight/40 backdrop-blur-[2px] transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
      />
      <div className="container px-4 mx-auto">
        <div className={`${getRevealClass("delay-0")}`}>
          <SectionHeading
            eyebrow=" Our Services"
            title="Elevate Your Space"
            highlight=" With Elegance"
          />
        </div>
        <div className=" relative z-10  flex flex-col lg:flex-row items-center gap-4 lg:gap-20">
          {/* Left Column: Content */}
          <div className="w-full lg:w-[35%] flex flex-col gap-8 lg:text-left">
            <div className="space-y-4">
              {/* Tagline Reveal */}

              {/* Paragraph Reveal */}
              <p
                className={`text-gray-600 text-lg leading-relaxed max-w-md ${getRevealClass("delay-300")}`}
              >
                We blend architectural precision with artistic vision to create
                interiors that resonate with your lifestyle.
              </p>
            </div>

            {/* Action Area Reveal */}
            <div
              className={`flex flex-wrap items-center gap-8 ${getRevealClass("delay-500")}`}
            >
              <Button
                url="/contact"
                text="Get Started"
                className="active:scale-95 transition-transform"
              />

              <div className="flex items-center gap-4 border-l border-slate-300 pl-6">
                <span className="text-6xl font-author font-light text-slate-900 tabular-nums">
                  5<span className="text-amber-600">+</span>
                </span>
                <p className="text-[10px] leading-tight uppercase tracking-widest font-bold text-slate-500">
                  Years of <br /> Excellence
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Carousel - Slides in from the right */}
          <div
            className={`w-full lg:w-[65%] scale-105 lg:scale-110 ${getRevealClass("delay-700", "right")}`}
          >
            <div
              className={`${isVisible ? "pointer-events-auto" : "pointer-events-none"}`}
            >
              <ServicesCarousel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurServices;

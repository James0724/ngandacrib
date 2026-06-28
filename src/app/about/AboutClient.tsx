"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import FeatureCards from "@/components/aboutpage/FeatureCards";
import TeamSection from "@/components/aboutpage/TeamSection";
import Button from "@/components/Button";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import SectionHeading from "@/components/ui/section-heading";
import PageHeroSection from "@/components/PageHeroSection";

function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // We unobserve so the animation doesn't "re-play" every time you scroll up/down
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px", // Triggers slightly before the element is fully in view
      },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // HIGH-END REVEAL LOGIC
  const getRevealStyles = (
    delay = "delay-0",
    direction: "up" | "right" | "left" = "up",
  ) => {
    const directions = {
      up: "translate-y-12",
      left: "-translate-x-12",
      right: "translate-x-12",
    };

    return `
      transition-all duration-[1400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${delay}
      ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 blur-0"
          : `opacity-0 ${directions[direction]} blur-md`
      }
    `;
  };

  return (
    <main className="">
      <PageHeroSection
        title="About Us"
        description="Exclusive Preview"
        url="/assets/images/aboutpage.jpg"
      />

      {/* Trigger Section */}
      <section ref={sectionRef} className="py-24 lg:py-40">
        <div className="container mx-auto px-4 ">
          <div className={` ${getRevealStyles("delay-0")}`}>
            <SectionHeading
              eyebrow="Welcome to Nganda Cribs"
              title="About us"
              highlight="Nganda Crib"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* IMAGE BLOCK */}
            <div
              className={`col-span-1 relative order-1 lg:order-2 h-[400px] md:h-[500px] lg:h-[650px] overflow-hidden rounded-sm transition-all duration-[1500ms] 
            ${isVisible ? "shadow-2xl opacity-100 translate-y-0" : "shadow-none opacity-0 translate-y-12"}`}
            >
              <Image
                src="https://images.unsplash.com/photo-1648881806148-e5c51179c826?q=80&w=1600"
                alt="Nganda Crib Interior Design"
                fill
                priority
                quality={80}
                sizes="(max-width: 1024px) 100vw, 45vw"
                onLoad={() => setImgLoaded(true)}
                className={`object-cover transition-all duration-[2.5s] ease-out 
                ${imgLoaded ? "scale-100 blur-0" : "scale-115 blur-2xl"}`}
              />
              <div
                className={`absolute inset-0 bg-slate-900/5 transition-opacity duration-1000 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </div>

            {/* TEXT BLOCK */}
            <div className="col-span-1 flex flex-col gap-8 lg:pr-12">
              <div className="flex flex-col gap-6 text-slate-600 leading-relaxed text-lg">
                <p className={getRevealStyles("delay-[200ms]")}>
                  Nganda Cribs is a premier{" "}
                  <span className="text-slate-900 font-semibold">
                    registered construction and interior design firm in Kenya
                  </span>
                  . We specialize in delivering high-end architectural finishes
                  and lifestyle-centric designs. Our expertise spans{" "}
                  <span className="text-slate-900 font-medium italic">
                    comprehensive space planning, structural renovations and
                    installations, and turnkey project management
                  </span>{" "}
                  for luxury or modern residential homes and corporate
                  commercial offices across Kenya.
                </p>

                <p className={getRevealStyles("delay-[400ms]")}>
                  By merging technical construction standards with artistic
                  interior styling, we ensure every project is both structurally
                  sound and visually breathtaking. From{" "}
                  <span className="font-semibold text-slate-800">
                    bespoke cabinetry
                  </span>{" "}
                  to
                  <span className="font-semibold text-slate-800">
                    {" "}
                    advanced lighting systems
                  </span>
                  , we curate environments that elevate how you live and work.
                </p>

                <div className={getRevealStyles("delay-[600ms]")}>
                  <p className="text-pretty italic border-l-2 border-amber-600 pl-6 py-2 text-slate-800 font-serif">
                    "Transform your space with Nganda Crib — where style meets
                    sophistication."
                  </p>
                </div>

                <div className={`mt-4 ${getRevealStyles("delay-[800ms]")}`}>
                  <Button url="/contact" text="Plan Your Space" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureCards />
      <TeamSection />
      <WhyChooseUs />
    </main>
  );
}

export default AboutPage;

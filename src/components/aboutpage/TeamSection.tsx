"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import SectionHeading from "../ui/section-heading";

const TEAM = [
  {
    id: 1,
    name: "Victor Nganda",
    role: "Principal Interior Architect & Project Management Lead",
    img: "/assets/images/Victor.png",
  },
  {
    id: 2,
    name: "David Wanyonyi",
    role: "Electrical Systems Designer",
    img: "/assets/images/David.png",
  },
  {
    id: 3,
    name: "Papa Cordiller",
    role: "Videography and Photography",
    img: "/assets/images/Squishy.png",
  },
  {
    id: 4,
    name: "Gerald Mbithi",
    role: "Custom Joinery & Furniture Fabrication Expert",
    img: "/assets/images/Gerald.png",
  },
  {
    id: 5,
    name: "Daniel Mutunga",
    role: "Surface Finishing Artist",
    img: "/assets/images/Daniel.png",
  },
  {
    id: 6,
    name: "Moses Makari",
    role: "Lead Gypsum & Ceiling Specialist",
    img: "/assets/images/Moses.png",
  },
];

const teamSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Nganda Cribs",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  employee: TEAM.map((member) => ({
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
  })),
  description:
    "Expert interior design and construction team in Nairobi specializing in gypsum, office fit-outs, and luxury residential renovations.",
};

const TeamMember = ({ member, index, isVisible }: any) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      style={{
        transitionDelay: `${isVisible ? index * 550 : 0}ms`,

        animation: isVisible ? `floatWave 6s ease-in-out infinite` : "none",
        animationDelay: `${index * 1}s`,
      }}
      className={`group flex flex-col transition-all duration-[1400ms] cubic-bezier(0.2, 1, 0.3, 1)
        ${isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-20 blur-xl"}`}
    >
      {/* Wave CSS (Can also be added to globals.css)
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes floatWave {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `,
        }}
      /> */}

      <div className="relative overflow-hidden bg-highlight aspect-[4/5] rounded-sm shadow-sm">
        <Image
          className={`object-cover transition-all duration-[2.5s] cubic-bezier(0.2, 1, 0.3, 1) group-hover:scale-110
            ${isLoaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-2xl scale-110"}`}
          src={
            member.img ||
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w"
          }
          alt={`${member.name} - ${member.role} at Nganda Cribs Nairobi`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          onLoad={() => setIsLoaded(true)}
        />
        {/* Animated Overlay */}
        <div className="absolute inset-0 bg-amber-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      </div>

      <div
        className={`pt-8 transition-all duration-1000 delay-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <p className="text-[14px] font-author text-slate-900 tracking-[0.4em] font-bold uppercase mb-2">
          {member.name}
        </p>

        <div className="inline-flex flex-col items-start group-hover:translate-x-1 transition-transform duration-500">
          <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-slate-500 group-hover:text-amber-800 transition-colors duration-300">
            {member.role}
          </span>
          <span className="h-[1px] w-full bg-slate-200 mt-2 relative overflow-hidden">
            <span className="absolute inset-0 bg-amber-800 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out" />
          </span>
        </div>
      </div>
    </div>
  );
};

function TeamSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentRef = sectionRef.current;
      if (!currentRef) return;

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
          { threshold: 0.05, rootMargin: "0px 0px -100px 0px" },
        );
        observer.observe(currentRef);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  const revealClass = (delay = "delay-0") => {
    return `transition-all duration-[1400ms] cubic-bezier(0.2, 1, 0.3, 1) ${delay} 
      ${isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-12 blur-lg"}`;
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white py-24 lg:py-40 overflow-hidden"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }}
      />
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className={`mb-20 ${revealClass("delay-0")}`}>
          <SectionHeading
            eyebrow="Our Experts"
            title="Experience"
            highlight=" You Can Trust"
            description="Our team brings years of hands-on experience, combining creativity, technical skill, and attention to detail."
          />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {TEAM.map((member, index) => (
            <TeamMember
              key={member.id}
              member={member}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;

"use client";

import React, { useState } from "react";
import Image from "next/image";
import PageHeroSection from "@/components/PageHeroSection";
import SectionHeading from "@/components/ui/section-heading";
import { motion, Variants } from "motion/react";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  index: number;
}

const ServiceCard = ({ title, description, image, tags, index }: ServiceCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      custom={index}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative aspect-[3/4] overflow-hidden bg-slate-200 rounded-sm"
    >
      {/* Skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-100 animate-pulse" />
      )}

      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className={`object-cover transition-all duration-[1.4s] ease-[cubic-bezier(0.2,1,0.3,1)]
          group-hover:scale-110 brightness-[0.78] group-hover:brightness-[0.38]
          ${isLoaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setIsLoaded(true)}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
        <h3 className="text-xl md:text-2xl font-bold font-author mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-400 ease-out">
          {title}
        </h3>
        <p className="text-sm text-slate-300 opacity-0 group-hover:opacity-100 transition-all duration-400 mb-5 line-clamp-3 translate-y-2 group-hover:translate-y-0 delay-50">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 translate-y-2 group-hover:translate-y-0">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] uppercase tracking-[0.2em] border border-white/20 px-2 py-1 bg-white/5 backdrop-blur-sm font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const mainServices = [
  {
    title: "Interior Design & Fit-Out",
    description:
      "Functional, modern interiors tailored to your space and budget. From concept to full execution.",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1200",
    tags: ["Residential", "Commercial", "Space Planning"],
  },
  {
    title: "3D Design & Visualization",
    description:
      "Detailed designs and realistic walkthroughs to help you see your space before a single nail is driven.",
    image: "https://images.unsplash.com/photo-1738168279272-c08d6dd22002?q=80&w=1200",
    tags: ["Architectural 3D", "Walkthroughs", "Renderings"],
  },
  {
    title: "Interior Face-Lifting",
    description:
      "Fast, non-structural upgrades that refresh your space without major renovations.",
    image: "https://images.unsplash.com/photo-1658071623028-76dda8523b82?q=80&w=1200",
    tags: ["TV Units", "Wall Paneling", "Wallpaper"],
  },
  {
    title: "Kitchens & Cabinetry",
    description:
      "Custom-built solutions designed for durability, smart storage, and timeless aesthetics.",
    image: "https://images.unsplash.com/photo-1707299231603-6c0a93e0f7fa?q=80&w=1200",
    tags: ["Kitchens", "Wardrobes", "Custom Fitting"],
  },
  {
    title: "Ceilings & Partitions",
    description:
      "Professional gypsum ceiling and partition solutions for homes and offices.",
    image: "https://images.unsplash.com/photo-1724582586470-85422853ad61?q=80&w=1200",
    tags: ["Gypsum", "Bulkheads", "Office Partitioning"],
  },
  {
    title: "Painting & Decorative Finishes",
    description:
      "High-quality finishes and unique textures that transform every wall and surface.",
    image: "https://plus.unsplash.com/premium_photo-1676321046535-848a104819ca?q=80&w=1200",
    tags: ["Special Effects", "Surface Prep", "Exterior"],
  },
];

const technicalItems = [
  {
    title: "Interior Face-Lifting",
    text: "Fast, non-structural upgrades that refresh your space — TV wall units, paneling, and wallpaper.",
    tags: ["TV Wall Units", "Wall Paneling", "Wallpaper"],
  },
  {
    title: "Ceilings & Partitions",
    text: "Professional gypsum solutions and modern office partitions designed for function and aesthetics.",
    tags: ["Gypsum Features", "Bulkheads", "Partitioning"],
  },
  {
    title: "Decorative Finishes",
    text: "High-quality paints and unique wall textures applied with precision.",
    tags: ["Special Effects", "Surface Prep", "Exterior"],
  },
];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeroSection
        title="Our Services"
        description="Trusted Solutions"
        url="/assets/images/aboutpage.jpg"
      />

      {/* 1. SERVICES GRID */}
      <section className="py-24 md:py-40 overflow-hidden">
        <div className="container mx-auto px-4 max-w-[1400px]">
          <SectionHeading
            eyebrow="What We Offer"
            title="Comprehensive Interior"
            highlight="Solutions"
            description="Transforming spaces across Kenya with precision. We combine creative 3D design with professional execution to deliver stylish, functional environments."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {mainServices.map((service, index) => (
              <ServiceCard key={index} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. TECHNICAL & DECORATIVE */}
      <section className="bg-highlight py-24 md:py-40 overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Specialized Execution"
            title="The Art of Technical"
            highlight="Finishing"
          />
          <div className="grid lg:grid-cols-2 gap-16 items-center mt-4">
            {/* Left: list */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-10 mt-8"
            >
              {technicalItems.map((item, i) => (
                <div
                  key={i}
                  className="group border-l-2 border-amber-300/50 pl-8 hover:border-amber-500 transition-all duration-400"
                >
                  <h4 className="text-xl font-bold mb-2 font-author">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-sm mb-3 leading-relaxed">
                    {item.text}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[10px] text-amber-700 font-bold uppercase tracking-widest">
                    {item.tags.map((tag) => (
                      <li key={tag}>· {tag}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            {/* Right: image with stat */}
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.15 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-sm overflow-hidden shadow-[40px_40px_80px_rgba(0,0,0,0.08)] group">
                <Image
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200"
                  alt="Technical finishing work"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
              </div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-6 -left-6 bg-slate-900 p-8 text-white hidden md:block"
              >
                <span className="text-4xl font-black block text-amber-500">100+</span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                  Projects Delivered
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CTA */}
      <section className="py-24 md:py-40 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative bg-highlight p-8 md:p-20 flex flex-col lg:flex-row gap-16 items-center border border-slate-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)]"
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-amber-300/50 m-4 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-amber-300/50 m-4 pointer-events-none" />

            {/* Text */}
            <div className="lg:w-3/5 relative z-10">
              <span className="text-amber-700 font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
                Bespoke Services
              </span>
              <h2 className="text-4xl md:text-6xl font-light text-slate-900 mb-8 font-author leading-tight">
                Renovation{" "}
                <span className="italic font-serif">&amp;</span>
                <br />
                Project Support
              </h2>
              <p className="text-slate-500 text-base md:text-lg mb-10 font-montbook leading-relaxed max-w-xl">
                Complete interior upgrades for residential and commercial spaces.
                We provide expert guidance from concept to execution with
                uncompromising attention to detail.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="group relative inline-block overflow-hidden bg-slate-900 text-white px-10 py-5 font-bold uppercase text-[11px] tracking-[0.2em]"
                >
                  <span className="relative z-10">Book a Site Visit</span>
                  <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
                <Link
                  href="/projects"
                  className="group relative inline-block overflow-hidden border border-slate-300 text-slate-700 px-10 py-5 font-bold uppercase text-[11px] tracking-[0.2em] hover:border-amber-500 hover:text-amber-700 transition-colors duration-300"
                >
                  View Our Projects
                </Link>
              </div>
            </div>

            {/* Bento Grid */}
            <div className="lg:w-2/5 w-full">
              <div className="grid grid-cols-12 gap-3 h-[340px] md:h-[440px]">
                <div className="col-span-8 row-span-2 bg-slate-200 rounded-sm overflow-hidden group">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1642018929733-577b1d74979c?auto=format&fit=crop&q=80')",
                    }}
                  />
                </div>
                <div className="col-span-4 row-span-1 relative rounded-sm overflow-hidden bg-slate-100">
                  <Image
                    src="https://images.unsplash.com/photo-1739787968125-780534084522?q=80&w=400"
                    alt="Interior detail"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                    sizes="20vw"
                  />
                </div>
                <div className="col-span-4 row-span-1 border border-amber-100 flex items-center justify-center rounded-sm">
                  <span className="text-amber-800/20 text-5xl select-none">✧</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

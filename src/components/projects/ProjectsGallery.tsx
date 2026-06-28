"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import SectionHeading from "@/components/ui/section-heading";
import { cdnLoader } from "@/lib/imageLoader";
import { projectSlug } from "@/lib/slugUtils";
import type { Project } from "@/types";

interface Props {
  projects: Project[];
}

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y:       0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function ProjectsGallery({ projects }: Props) {
  if (projects.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-slate-400 text-sm italic">
          No projects published yet — check back soon.
        </p>
      </div>
    );
  }

  return (
    <>
      <SectionHeading
        eyebrow="Portfolio"
        title="From Vision to"
        highlight="Spatial Reality"
        description="A curated selection of completed projects — each one a collaboration built on trust, creativity, and uncompromising execution."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20 mt-4">
        {projects.map((item, index) => (
          <motion.div
            key={item.id}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Each card is a full Link — no modal state needed */}
            <Link href={`/projects/${projectSlug(item)}`} className="group block">
              <div className="relative overflow-hidden aspect-[16/10] bg-slate-100 mb-6 rounded-sm shadow-sm">
                <Image
                  src={item.coverImage.url}
                  alt={item.title}
                  fill
                  loader={cdnLoader}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/15 transition-colors duration-500" />
                {item.year && (
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-sm">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-600">
                      {item.year}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[9px] text-amber-600 uppercase tracking-[0.25em] mb-1.5 font-bold">
                    {item.category}
                  </p>
                  <h4 className="text-xl md:text-2xl font-author text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                </div>
                <div className="text-slate-300 text-[10px] uppercase tracking-widest font-bold group-hover:text-amber-600 transition-colors duration-300 shrink-0 ml-4">
                  <span className="relative inline-block">
                    View Project
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-600 transition-all duration-300 group-hover:w-full" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
}

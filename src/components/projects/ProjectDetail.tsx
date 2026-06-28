"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Layout,
  MapPin,
  Play,
  Tag,
  X,
  ZoomIn,
} from "lucide-react";
import { cdnLoader } from "@/lib/imageLoader";
import { projectSlug } from "@/lib/slugUtils";
import type { Project, ProjectResource } from "@/types";

type MediaFilter = "all" | "image" | "video";

interface Props {
  project: Project;
  prev: { title: string; category: string } | null;
  next: { title: string; category: string } | null;
}

// ── Resource card ─────────────────────────────────────────────────────────────

function ResourceItem({
  res,
  index,
  onImageClick,
}: {
  res: ProjectResource;
  index: number;
  onImageClick: () => void;
}) {
  const [loaded,   setLoaded]   = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ── Video ── */}
      {res.type === "video" ? (
        <div className="w-full rounded-sm overflow-hidden bg-slate-950 shadow-lg">
          <video
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[80vh] object-contain"
          >
            <source src={res.src} />
            Your browser does not support HTML5 video.
          </video>
        </div>
      ) : imgError ? (
        /* ── Broken image fallback ── */
        <div className="w-full aspect-video bg-slate-100 flex flex-col items-center justify-center rounded-sm text-slate-400">
          <ImageIcon size={36} className="opacity-25 mb-3" />
          <p className="text-xs uppercase tracking-widest">Image unavailable</p>
        </div>
      ) : (
        /* ── Image ── */
        <div
          className="relative w-full aspect-[4/3] md:aspect-video bg-slate-100 rounded-sm overflow-hidden cursor-zoom-in group shadow-sm"
          onClick={onImageClick}
          role="button"
          tabIndex={0}
          aria-label={`View ${res.title} fullscreen`}
          onKeyDown={(e) => e.key === "Enter" && onImageClick()}
        >
          {/* Skeleton shimmer */}
          {!loaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 animate-pulse" />
          )}

          <Image
            src={res.src}
            alt={res.title}
            fill
            loader={cdnLoader}
            quality={85}
            sizes="(max-width: 768px) 100vw, 90vw"
            className={`object-cover transition-all duration-700 group-hover:scale-[1.02] ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setLoaded(true)}
            onError={() => setImgError(true)}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-colors duration-300 flex items-center justify-center">
            <ZoomIn
              size={30}
              className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
            />
          </div>

          {/* Category badge */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-sm shadow-sm">
            <p className="text-[9px] font-bold text-amber-700 uppercase tracking-widest">
              {res.category}
            </p>
          </div>
        </div>
      )}

      {/* Caption */}
      <div className="mt-4 flex items-center justify-between px-1">
        <h3 className="text-base font-author text-slate-800 italic">{res.title}</h3>
        <div className="flex items-center gap-2 text-slate-400">
          {res.type === "video" ? <Play size={12} /> : <ImageIcon size={12} />}
          <span className="text-[9px] uppercase tracking-widest">{res.type}</span>
        </div>
      </div>
    </motion.article>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function ProjectDetail({ project, prev, next }: Props) {
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Resources shown in the grid (respects filter, already stripped of bad srcs by server)
  const filteredResources = useMemo<ProjectResource[]>(() => {
    if (mediaFilter === "all") return project.resources;
    return project.resources.filter((r) => r.type === mediaFilter);
  }, [project.resources, mediaFilter]);

  // Only images go into the lightbox
  const lightboxImages = useMemo(
    () => filteredResources.filter((r) => r.type === "image"),
    [filteredResources],
  );

  const openLightbox = useCallback(
    (res: ProjectResource) => {
      const idx = lightboxImages.findIndex((r) => r.src === res.src);
      if (idx !== -1) setLightboxIdx(idx);
    },
    [lightboxImages],
  );

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const goPrev = useCallback(
    () => setLightboxIdx((i) => (i !== null ? (i - 1 + lightboxImages.length) % lightboxImages.length : null)),
    [lightboxImages.length],
  );
  const goNext = useCallback(
    () => setLightboxIdx((i) => (i !== null ? (i + 1) % lightboxImages.length : null)),
    [lightboxImages.length],
  );

  // Keyboard nav + ESC
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "Escape")     closeLightbox();
      if (e.key === "ArrowLeft")  goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [lightboxIdx, closeLightbox, goPrev, goNext]);

  // Lock body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxIdx !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIdx]);

  return (
    <>
      {/* ── Project meta + filter ─────────────────────────────────────────── */}
      <section className="border-b border-slate-100">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            {/* Meta */}
            <div className="lg:w-1/3 space-y-6">
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] uppercase tracking-[0.2em] font-bold">
                <span className="flex items-center gap-2 text-amber-600">
                  <Tag size={11} /> {project.category}
                </span>
                {project.year && (
                  <span className="flex items-center gap-2 text-slate-500">
                    <Calendar size={11} /> {project.year}
                  </span>
                )}
                <span className="flex items-center gap-2 text-slate-500">
                  <MapPin size={11} /> {project.siteLocation}
                </span>
              </div>
              {project.description && (
                <p className="text-slate-600 leading-relaxed border-l-2 border-amber-300 pl-4 text-sm">
                  {project.description}
                </p>
              )}
            </div>

            {/* Filter + count */}
            <div className="lg:flex-1 flex flex-col justify-between gap-8">
              <div>
                <p className="text-[9px] uppercase text-amber-500 font-bold tracking-widest mb-4">
                  Filter Content
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["all", "image", "video"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setMediaFilter(t)}
                      className={`px-5 py-2.5 text-[9px] uppercase tracking-wider font-bold border transition-all duration-200 rounded-sm ${
                        mediaFilter === t
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-500 border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {t === "all" ? "All Work" : t === "image" ? "Photography" : "Video"}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                {filteredResources.length} item{filteredResources.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Media gallery ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <AnimatePresence mode="wait">
            {filteredResources.length > 0 ? (
              <motion.div
                key={mediaFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-12"
              >
                {filteredResources.map((res, i) => (
                  <ResourceItem
                    key={`${res.src}-${i}`}
                    res={res}
                    index={i}
                    onImageClick={() => openLightbox(res)}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="py-32 flex flex-col items-center text-slate-300">
                <Layout size={40} className="mb-4" />
                <p className="text-sm italic uppercase tracking-widest">
                  No {mediaFilter === "all" ? "media" : mediaFilter + "s"} for this project.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Prev / Next navigation ────────────────────────────────────────── */}
      <section className="border-t border-slate-100 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            {prev ? (
              <Link
                href={`/projects/${projectSlug(prev)}`}
                className="group flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors"
              >
                <ChevronLeft
                  size={16}
                  className="shrink-0 group-hover:-translate-x-1 transition-transform duration-200"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold mb-0.5 text-slate-400">
                    Previous
                  </p>
                  <p className="text-sm font-medium leading-snug">{prev.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            <Link
              href="/projects"
              className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400 hover:text-amber-600 transition-colors shrink-0"
            >
              All Projects
            </Link>

            {next ? (
              <Link
                href={`/projects/${projectSlug(next)}`}
                className="group flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-colors text-right"
              >
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold mb-0.5 text-slate-400">
                    Next
                  </p>
                  <p className="text-sm font-medium leading-snug">{next.title}</p>
                </div>
                <ChevronRight
                  size={16}
                  className="shrink-0 group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* ── Fullscreen lightbox ───────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIdx !== null && lightboxImages[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
              aria-label="Close fullscreen (Esc)"
            >
              <X size={20} />
            </button>

            {/* Counter */}
            <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/40 text-[11px] uppercase tracking-widest font-bold select-none">
              {lightboxIdx + 1} / {lightboxImages.length}
            </p>

            {/* Image — stop propagation so clicking the image doesn't close */}
            <motion.div
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full max-w-7xl max-h-[88vh] mx-16 md:mx-20"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImages[lightboxIdx].src}
                alt={lightboxImages[lightboxIdx].title}
                fill
                loader={cdnLoader}
                quality={90}
                priority
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            {/* Caption */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
              <p className="text-white/70 text-sm font-medium">
                {lightboxImages[lightboxIdx].title}
              </p>
              {lightboxImages[lightboxIdx].category && (
                <p className="text-white/35 text-[10px] uppercase tracking-widest mt-1">
                  {lightboxImages[lightboxIdx].category}
                </p>
              )}
            </div>

            {/* Prev / Next arrows */}
            {lightboxImages.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  className="absolute left-3 md:left-5 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
                  aria-label="Previous image (←)"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                  className="absolute right-3 md:right-5 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
                  aria-label="Next image (→)"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

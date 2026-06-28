"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

interface LoadingScreenProps {
  /** Show as full-viewport overlay */
  fullPage?: boolean;
  /** Optional status message */
  message?: string;
  /** Controlled visibility — when false the screen fades out */
  visible?: boolean;
}

/**
 * Nganda Crib branded loading screen.
 * Uses the logo, amber accent line, and the brand's dark-slate palette.
 */
export default function LoadingScreen({
  fullPage = true,
  message,
  visible = true,
}: LoadingScreenProps) {
  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-0 ${
        fullPage ? "min-h-screen bg-slate-950" : "py-32 bg-slate-950 rounded-sm"
      }`}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-10"
      >
        <Image
          src="/assets/ngandalogo.png"
          alt="Nganda Crib Interiors"
          width={140}
          height={50}
          className="brightness-0 invert"
          priority
        />
        {/* Glow ring */}
        <motion.div
          className="absolute -inset-6 rounded-full bg-amber-500/5"
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Animated horizontal rule — the "design line" */}
      <div className="relative w-48 h-px overflow-hidden mb-8">
        <div className="absolute inset-0 bg-slate-800" />
        <motion.div
          className="absolute inset-y-0 left-0 bg-amber-500"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 1.4,
            ease:     [0.22, 1, 0.36, 1],
            delay:    0.3,
            repeat:   Infinity,
            repeatType: "reverse",
            repeatDelay: 0.6,
          }}
        />
      </div>

      {/* Tag line */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="flex flex-col items-center gap-2"
      >
        {message ? (
          <p className="text-slate-400 text-[10px] uppercase tracking-[0.4em] font-bold">
            {message}
          </p>
        ) : (
          <>
            <p className="text-slate-500 text-[9px] uppercase tracking-[0.5em] font-bold">
              Nganda Crib Interiors
            </p>
            <LoadingDots />
          </>
        )}
      </motion.div>

      {/* Decorative corner lines — architectural motif */}
      <div className="fixed top-0 left-0 w-16 h-16 pointer-events-none">
        <div className="absolute top-6 left-6 w-6 h-px bg-amber-600/30" />
        <div className="absolute top-6 left-6 w-px h-6 bg-amber-600/30" />
      </div>
      <div className="fixed bottom-0 right-0 w-16 h-16 pointer-events-none">
        <div className="absolute bottom-6 right-6 w-6 h-px bg-amber-600/30" />
        <div className="absolute bottom-6 right-6 w-px h-6 bg-amber-600/30" />
      </div>
    </div>
  );

  if (!fullPage) return content;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-[9999]"
        >
          {content}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Three amber dots that pulse in a staggered sequence */
function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5 mt-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1 h-1 rounded-full bg-amber-500"
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.1, 0.8] }}
          transition={{
            duration:   1.2,
            repeat:     Infinity,
            ease:       "easeInOut",
            delay:      i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

/** Inline skeleton for use inside content sections while fetching */
export function SectionLoader({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4 py-16 flex flex-col items-center">
      <motion.div
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-3"
      >
        <div className="relative w-32 h-px overflow-hidden">
          <div className="absolute inset-0 bg-slate-100" />
          <motion.div
            className="absolute inset-y-0 left-0 bg-amber-400"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: "reverse", repeatDelay: 0.3 }}
          />
        </div>
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="h-3 bg-slate-100 rounded animate-pulse"
            style={{ width: `${60 + (i % 3) * 15}%` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

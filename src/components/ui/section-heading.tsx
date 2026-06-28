"use client";

import { motion, Variants } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  description?: string;
}

const SectionHeading = ({
  eyebrow = "Welcome",
  title = "We Provide Quality",
  highlight = "Interior",
  description,
}: SectionHeadingProps) => {
  const textReveal: Variants = {
    initial: { y: "100%", opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="relative w-full mx-auto pb-6 border-b border-amber-300/50 mb-6">
      {/* 1. Consistent Eyebrow */}
      <div className="flex items-center gap-4 mb-4">
        <motion.span
          initial={{ width: 0 }}
          whileInView={{ width: "3rem" }}
          viewport={{ once: true }}
          className="h-px bg-amber-600 "
        />
        <motion.p
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-amber-600"
        >
          {eyebrow}
        </motion.p>
      </div>

      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6">
        {/* 2. Main Heading */}
        <h2 className="relative flex flex-col items-start">
          {/* Title Part */}
          <div className=" pb-2">
            <motion.span
              variants={textReveal}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="block text-5xl md:text-7xl font-author font-bold text-slate-900 tracking-tight"
            >
              {title}
            </motion.span>
          </div>

          {/* Highlight Part with Animated Underline */}
          <div className="w-fit relative">
            <motion.span
              variants={textReveal}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="relative z-10 block text-nowrap text-5xl md:text-7xl italic font-serif font-light text-amber-700 pr-4"
            >
              {highlight}
            </motion.span>

            {/* The Underline Styling */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8, ease: "circOut" }}
              className="absolute bottom-4 left-0 h-[15%] w-full bg-amber-200/50 origin-left z-0"
            />
          </div>
        </h2>

        {/* 3. Animated Description */}
        {description && (
          <div className="lg:max-w-2xl overflow-hidden">
            <motion.p
              initial={{ y: "40%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.3, // Starts shortly after the title begins
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-slate-500 text-xs uppercase leading-relaxed border-l border-slate-300 pl-6"
            >
              {description}
            </motion.p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionHeading;

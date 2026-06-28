"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingBag, X } from "lucide-react";
import { cdnLoader } from "@/lib/imageLoader";
import type { Product } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ product, onClose }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const allImages = product?.images?.length
    ? [...product.images].sort((a) => (a.isCover ? -1 : 1)).map((i) => i.url)
    : product
      ? [product.img]
      : [];

  useEffect(() => {
    setActiveIdx(0);
  }, [product?.id]);

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  if (!product) return null;

  const hasMultiple = allImages.length > 1;

  const prev = () =>
    setActiveIdx((i) => (i - 1 + allImages.length) % allImages.length);
  const next = () => setActiveIdx((i) => (i + 1) % allImages.length);

  const outOfStock = (product.quantity ?? (product.inStock === false ? 0 : 1)) === 0;

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="product-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-950/90 backdrop-blur-md min-h-screen"
          onClick={onClose}
        >
          <motion.div
            key="product-modal"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white w-full max-w-4xl max-h-[92vh] overflow-hidden rounded-sm flex flex-col md:flex-row relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-white/95 backdrop-blur rounded-full hover:bg-slate-100 shadow-sm transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-slate-700" />
            </button>

            {/* ── Image Panel — exactly half ── */}
            <div
              className="relative w-full md:w-1/2 shrink-0 bg-neutral-100 overflow-hidden group/img"
              style={{ minHeight: "320px" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={allImages[activeIdx]}
                    alt={`${product.name} — image ${activeIdx + 1}`}
                    fill
                    loader={cdnLoader}
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Category badge */}
              <div className="absolute bottom-4 left-4 z-10">
                <span className="bg-white/95 backdrop-blur text-amber-700 text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm shadow-sm">
                  {product.category}
                </span>
              </div>

              {/* Carousel controls */}
              {hasMultiple && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 hover:bg-black/50 backdrop-blur-sm"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 hover:bg-black/50 backdrop-blur-sm"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>

                  {/* Dot indicators */}
                  <div className="absolute bottom-4 right-4 z-10 flex gap-1.5">
                    {allImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIdx(i)}
                        aria-label={`View image ${i + 1}`}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          i === activeIdx
                            ? "bg-amber-500 scale-125"
                            : "bg-white/60 hover:bg-white/90"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* ── Info Panel — exactly half ── */}
            <div className="w-full md:w-1/2 flex flex-col overflow-y-auto no-scrollbar">
              <div className="flex-1 p-7 md:p-9">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-amber-700 mb-3">
                  {product.category}
                </p>
                <h2 className="text-2xl md:text-3xl font-author text-slate-900 leading-tight">
                  {product.name}
                </h2>
                <div className="h-px w-10 bg-amber-400 my-5" />

                <div className="mb-6">
                  <p className="text-2xl font-black text-slate-900 font-mono tracking-tight">
                    KES {product.price.toLocaleString()}
                  </p>
                  <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] mt-1">
                    {product.description}
                  </p>
                </div>

                {/* Description
                {product.description && (
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 border-l-2 border-amber-200 pl-4">
                    {product.description}
                  </p>
                )} */}

                {/* Dynamic properties from schema */}
                {product.properties && product.properties.length > 0 && (
                  <div className="mb-6">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-4">
                      Specifications
                    </p>
                    <div className="space-y-2.5">
                      {product.properties.map((prop, i) => (
                        <div key={i} className="flex gap-3 items-baseline">
                          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 w-28 shrink-0">
                            {prop.key}
                          </span>
                          <span className="text-sm text-slate-700 flex-1">
                            {prop.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Thumbnail strip */}
                {hasMultiple && (
                  <div className="flex gap-2">
                    {allImages.map((url, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveIdx(i)}
                        aria-label={`View image ${i + 1}`}
                        className={`relative w-12 h-12 rounded-sm overflow-hidden shrink-0 bg-neutral-100 transition-all duration-200 ${
                          i === activeIdx
                            ? "ring-2 ring-amber-500 ring-offset-1"
                            : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={url}
                          alt={`${product.name} thumbnail ${i + 1}`}
                          fill
                          loader={cdnLoader}
                          className="object-contain p-0.5"
                          sizes="48px"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-7 md:p-9 pt-0 space-y-3 shrink-0">
                <motion.button
                  onClick={handleAddToCart}
                  disabled={outOfStock}
                  whileTap={outOfStock ? {} : { scale: 0.98 }}
                  className={`group relative w-full flex items-center justify-center gap-3 py-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 overflow-hidden ${
                    outOfStock
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : added
                        ? "bg-green-700 text-white"
                        : "bg-slate-900 text-white hover:bg-amber-700"
                  }`}
                >
                  <ShoppingBag size={15} strokeWidth={1.5} />
                  {outOfStock ? "Out of Stock" : added ? "Added to Cart!" : "Add to Cart"}
                </motion.button>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="block w-full text-center py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 border border-slate-200 hover:border-amber-400 hover:text-amber-700 transition-all duration-300"
                >
                  Enquire Directly
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

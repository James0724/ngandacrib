"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Star } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { ProductCard } from "@/components/ProductCard";
import ProductDetailModal from "@/components/shop/ProductDetailModal";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import type { Product, Review } from "@/types";

// ── Review section ────────────────────────────────────────────────────────────

interface ReviewSectionProps {
  initialReviews: Review[];
}

function ReviewSection({ initialReviews }: ReviewSectionProps) {
  const { user }                        = useAuth();
  const [reviews, setReviews]           = useState<Review[]>(initialReviews);
  const [rating, setRating]             = useState(5);
  const [comment, setComment]           = useState("");
  const [submitting, setSubmitting]     = useState(false);
  const [submitted, setSubmitted]       = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !comment.trim()) return;
    setSubmitting(true);

    try {
      const token = localStorage.getItem("nganda-token");
      const res   = await fetch("/api/reviews", {
        method:  "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ rating, comment, userName: user.name }),
      });

      if (res.ok) {
        setSubmitted(true);
        setComment("");
        setRating(5);
        // Optimistically re-fetch the approved list after a short delay
        setTimeout(async () => {
          try {
            const r    = await fetch("/api/reviews");
            const data = await r.json();
            if (Array.isArray(data)) {
              setReviews(
                data.map((d: { id: string; userName: string; rating: number; comment: string; createdAt?: string; date?: string; approved: boolean }) => ({
                  id:       d.id,
                  userName: d.userName,
                  rating:   d.rating,
                  comment:  d.comment,
                  date:     d.createdAt ?? d.date ?? new Date().toISOString(),
                })),
              );
            }
          } catch {}
          setSubmitted(false);
        }, 4000);
      }
    } catch {}

    setSubmitting(false);
  };

  return (
    <section className="py-24 md:py-32 bg-highlight">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Client Reviews" title="What Our" highlight="Clients Say" />

        {/* Review form */}
        {user ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 mb-16 border border-slate-100 max-w-2xl"
          >
            <h3 className="font-bold text-slate-900 mb-6 uppercase tracking-[0.2em] text-[11px]">
              Leave a Review
            </h3>

            {submitted ? (
              <div className="py-8 text-center">
                <p className="text-green-700 font-bold text-sm uppercase tracking-widest">
                  Thank you for your review!
                </p>
                <p className="text-slate-400 text-xs mt-2">
                  It will appear after admin approval.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                    Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110 active:scale-95"
                        aria-label={`Rate ${star} star${star !== 1 ? "s" : ""}`}
                      >
                        <Star
                          size={22}
                          className={star <= rating ? "fill-amber-500 text-amber-500" : "text-slate-300"}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                    Your Review
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    placeholder="Share your experience with Nganda Crib..."
                    required
                    className="w-full border border-slate-200 p-4 text-sm text-slate-700 placeholder:text-slate-300 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || !comment.trim()}
                  className="bg-slate-900 text-white py-3.5 px-8 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-700 transition-colors duration-300 disabled:opacity-50"
                >
                  {submitting ? "Submitting…" : "Submit Review"}
                </button>
              </form>
            )}
          </motion.div>
        ) : (
          <div className="bg-white border border-dashed border-slate-200 p-8 mb-16 max-w-2xl text-center">
            <p className="text-slate-500 text-sm mb-4">
              Sign in to leave a review for our products and services.
            </p>
            <a
              href="/auth/login"
              className="inline-block bg-slate-900 text-white py-3 px-8 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-700 transition-colors"
            >
              Sign In to Review
            </a>
          </div>
        )}

        {/* Review list */}
        {reviews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-7 border border-slate-100">
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className={star <= review.rating ? "fill-amber-500 text-amber-500" : "text-slate-200"}
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="font-bold text-slate-900 text-sm">{review.userName}</p>
                  <p className="text-slate-400 text-[10px]">
                    {new Date(review.date).toLocaleDateString("en-KE", {
                      month: "short",
                      year:  "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-sm italic text-center py-8">
            No reviews yet — be the first to share your experience.
          </p>
        )}
      </div>
    </section>
  );
}

// ── Main shop client ──────────────────────────────────────────────────────────

interface Props {
  products:       Product[];
  initialReviews: Review[];
}

export function ShopClient({ products, initialReviews }: Props) {
  const [filter, setFilter]               = useState("All");
  const [isVisible, setIsVisible]         = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const sectionRef                        = useRef<HTMLDivElement>(null);
  const { totalItems, openCart }          = useCart();

  // Intersection observer for entrance animation
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category))).sort()];
  const filtered   = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <section
        ref={sectionRef}
        className="container py-24 lg:py-40 mx-auto px-4 max-w-7xl"
      >
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <SectionHeading
            eyebrow="The Standard of Excellence"
            title="Where Vision"
            highlight=" Meets Precision"
            description="A curated selection of architectural materials defined by precision and timeless aesthetic."
          />
          <div className="flex items-center gap-6 justify-end">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
              {filtered.length} Result{filtered.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={openCart}
              className="relative p-3 bg-slate-900 text-white hover:bg-amber-700 transition-colors duration-300 rounded-sm"
              aria-label="Open cart"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </motion.header>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar filter */}
          <motion.aside
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:w-44 shrink-0 lg:sticky lg:top-32 h-fit"
          >
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-5 h-px bg-amber-600" />
              Filter
            </h3>
            <nav className="flex flex-wrap lg:flex-col gap-y-5 gap-x-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`group flex items-center text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${
                    filter === cat ? "text-slate-950" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <span
                    className={`h-px bg-amber-600 transition-all duration-400 ease-out ${
                      filter === cat ? "w-5 mr-3" : "w-0 mr-0"
                    }`}
                  />
                  {cat}
                </button>
              ))}
            </nav>
          </motion.aside>

          {/* Product grid */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16"
              >
                {filtered.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    isVisible={isVisible}
                    onViewDetails={setSelectedProduct}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="py-32 text-center">
                <p className="text-slate-400 text-sm uppercase tracking-widest italic">
                  {products.length === 0
                    ? "No products listed yet — check back soon."
                    : "No items found in this category."}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <ReviewSection initialReviews={initialReviews} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}

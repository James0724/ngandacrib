"use client";

import { useWishlist, type WishlistItem } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ShoppingBag, ArrowLeft, X, Sparkles } from "lucide-react";

function WishlistCard({ item, index }: { item: WishlistItem; index: number }) {
  const { remove } = useWishlist();
  const { addItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -8 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-white"
    >
      {/* Remove button */}
      <button
        onClick={() => remove(item.id)}
        className="absolute top-3 right-3 z-20 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 text-slate-400 hover:text-red-500 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200"
        aria-label="Remove from wishlist"
      >
        <X size={12} strokeWidth={2.5} />
      </button>

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 cursor-default">
        <Image
          src={item.img}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

        {/* Wishlist indicator */}
        <div className="absolute top-3 left-3 w-7 h-7 flex items-center justify-center rounded-full bg-red-500 text-white shadow-sm">
          <Heart size={12} fill="currentColor" strokeWidth={0} />
        </div>

        {/* Add to cart hover button */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <button
            onClick={() => addItem(item)}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3.5 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-amber-700 transition-colors"
          >
            <ShoppingBag size={12} /> Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="px-1 pt-4 pb-2 space-y-1.5">
        <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-amber-700/80">
          {item.category}
        </p>
        <h4 className="text-sm font-medium text-slate-900 leading-snug tracking-tight group-hover:text-amber-800 transition-colors duration-300">
          {item.name}
        </h4>
        <p className="text-[11px] font-mono text-slate-500">
          KES {item.price.toLocaleString()}
        </p>
      </div>
    </motion.div>
  );
}

export default function WishlistPage() {
  const { items, clear } = useWishlist();
  const { addItem } = useCart();

  const handleAddAll = () => {
    items.forEach((item) => addItem(item));
  };

  return (
    <main className="min-h-screen bg-surface">
      {/* Hero */}
      <section className="relative h-[42vh] min-h-[320px] flex items-end overflow-hidden bg-slate-900">
        <Image
          src="/assets/images/Ngandacrib3.jpg"
          alt="My Wishlist"
          fill
          priority
          quality={75}
          className="object-cover brightness-[0.28]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />

        {/* Wishlist count badge floating */}
        {items.length > 0 && (
          <div className="absolute top-8 right-8 hidden md:flex flex-col items-center justify-center w-24 h-24 rounded-full border border-amber-600/30 bg-white/5 backdrop-blur-sm">
            <Heart size={20} className="text-red-400 mb-1" fill="currentColor" />
            <p className="text-2xl font-black text-white leading-none">{items.length}</p>
            <p className="text-[8px] uppercase tracking-widest text-white/40 mt-0.5">saved</p>
          </div>
        )}

        <div className="relative z-10 container mx-auto px-6 pb-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-amber-400 transition-colors mb-5"
          >
            <ArrowLeft size={11} /> Back to Shop
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-amber-500" />
            <p className="text-amber-400 text-[10px] font-bold tracking-[0.25em] uppercase">
              Account
            </p>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
            My Wishlist
          </h1>
        </div>
      </section>

      {/* Action bar */}
      {items.length > 0 && (
        <div className="bg-white border-b border-slate-100 shadow-sm">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              <span className="font-bold text-slate-900">{items.length}</span> saved item{items.length !== 1 ? "s" : ""}
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={handleAddAll}
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-amber-700 transition-colors"
              >
                <ShoppingBag size={11} /> Add All to Cart
              </button>
              <button
                onClick={clear}
                className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-500 text-[9px] uppercase tracking-[0.2em] font-bold hover:border-red-300 hover:text-red-500 transition-colors"
              >
                <X size={11} /> Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <section className="container mx-auto px-4 sm:px-6 py-12">
        {items.length === 0 ? (
          /* Empty state */
          <div className="relative overflow-hidden bg-slate-900 py-28 flex flex-col items-center text-center">
            <Image
              src="/assets/images/Ngandacrib4.jpg"
              alt=""
              fill
              className="object-cover opacity-10"
              sizes="100vw"
            />
            <div className="relative z-10 flex flex-col items-center gap-6">
              {/* Animated heart */}
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Heart size={36} className="text-red-400/60" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center">
                  <Sparkles size={11} className="text-white" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-light text-white mb-2">Your wishlist is empty</h3>
                <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
                  Save pieces you love by clicking the heart icon on any product. Come back and order
                  them whenever you&apos;re ready.
                </p>
              </div>

              <Link
                href="/shop"
                className="flex items-center gap-2 bg-amber-600 text-white px-10 py-4 text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-amber-700 transition-colors"
              >
                <ShoppingBag size={13} /> Browse Products
              </Link>

              <p className="text-[9px] uppercase tracking-widest text-white/20 font-bold">
                Premium Interior Pieces
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Product grid */}
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {items.map((item, i) => (
                  <WishlistCard key={item.id} item={item} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Bottom CTA strip */}
            <div className="mt-16 relative overflow-hidden bg-slate-900 px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <Image
                src="/assets/images/NgandacribBackground.jpg"
                alt=""
                fill
                className="object-cover opacity-[0.08]"
                sizes="100vw"
              />
              <div className="relative z-10 text-center sm:text-left">
                <p className="text-amber-400 text-[9px] uppercase tracking-[0.3em] font-bold mb-1">
                  Curated For You
                </p>
                <h3 className="text-xl font-light text-white">Ready to transform your space?</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Add your saved items to cart and let us bring your vision to life.
                </p>
              </div>
              <div className="relative z-10 flex gap-3 shrink-0">
                <button
                  onClick={handleAddAll}
                  className="flex items-center gap-2 px-8 py-4 bg-amber-600 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-amber-700 transition-colors"
                >
                  <ShoppingBag size={13} /> Add All to Cart
                </button>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:border-amber-500 hover:text-amber-400 transition-colors"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

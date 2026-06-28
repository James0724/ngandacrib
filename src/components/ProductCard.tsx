"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, ChevronRight, Heart } from "lucide-react";
import { cdnLoader } from "@/lib/imageLoader";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import type { Product, ProductImage, ProductProperty } from "@/types";

// Re-export for any existing imports that use this file as the source
export type { Product, ProductImage, ProductProperty };

interface ProductCardProps {
  product: Product;
  index: number;
  isVisible: boolean;
  onViewDetails?: (product: Product) => void;
}

export const ProductCard = ({
  product,
  index,
  isVisible,
  onViewDetails,
}: ProductCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const outOfStock = (product.quantity ?? (product.inStock === false ? 0 : 1)) === 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggle({ id: product.id, name: product.name, price: product.price, img: product.img, category: product.category });
  };

  return (
    <div
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`group relative flex flex-col transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        ${outOfStock ? "opacity-60" : ""}`}
    >
      {/* Image Container */}
      <div
        className={`relative aspect-[4/5] overflow-hidden bg-highlight mb-5 rounded-sm ${outOfStock ? "cursor-default" : "cursor-pointer"}`}
        onClick={() => !outOfStock && onViewDetails?.(product)}
      >
        {!isLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-highlight via-slate-100 to-highlight animate-pulse" />
        )}

        <Image
          src={product.img}
          alt={product.name}
          fill
          loader={cdnLoader}
          quality={82}
          // Grid is 2-col on mobile, 3-col on sm, 4-col on md, 5-col on lg (featured).
          // Shop grid is 1-col mobile, 2-col sm, 3-col xl.
          // This covers both contexts: always err on the side of the larger column count.
          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
          className={`object-cover transition-all duration-[1.6s] ease-[cubic-bezier(0.2,1,0.3,1)]
            ${!outOfStock ? "group-hover:scale-107" : "grayscale"}
            ${isLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setIsLoaded(true)}
        />

        {/* Out of stock overlay */}
        {outOfStock && (
          <div className="absolute inset-0 bg-white/40 flex items-center justify-center">
            <span className="bg-slate-900/80 text-white text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm">
              Out of Stock
            </span>
          </div>
        )}

        {!outOfStock && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/8 transition-colors duration-500" />
        )}

        <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
          <button
            onClick={handleWishlist}
            className={`w-10 h-10 flex items-center justify-center rounded-full shadow-lg
              translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
              transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
              ${wishlisted
                ? "bg-red-500 text-white scale-100"
                : "bg-white text-slate-400 hover:text-red-500 hover:scale-110"
              }`}
            style={{ transitionDelay: "60ms" }}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={15} strokeWidth={2} fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className={`w-10 h-10 flex items-center justify-center rounded-full shadow-lg
              translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
              transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
              ${outOfStock
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-white text-slate-900 hover:bg-slate-900 hover:text-white hover:scale-110"
              }`}
            style={{ transitionDelay: "0ms" }}
            aria-label={outOfStock ? "Out of stock" : `Add ${product.name} to cart`}
          >
            <ShoppingBag size={15} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div
        className={`space-y-2 transition-all duration-500 delay-200 ${isLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <div className="flex justify-between items-baseline">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-amber-700/80">
            {product.category}
          </p>
          <p className="text-[11px] font-medium text-slate-500 font-mono tabular-nums">
            KES {product.price.toLocaleString()}
          </p>
        </div>

        <h4 className="text-base font-medium text-slate-900 leading-snug tracking-tight group-hover:text-amber-800 transition-colors duration-300">
          {product.name}
        </h4>

        {outOfStock ? (
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-400 pt-1">
            Out of Stock
          </p>
        ) : onViewDetails ? (
          <button
            onClick={() => onViewDetails(product)}
            className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-700 group-hover:pl-2 transition-all duration-400 cursor-pointer pt-1"
          >
            View Details
            <ChevronRight
              size={11}
              className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </button>
        ) : (
          <Link
            href="/shop"
            className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-slate-700 hover:pl-2 transition-all duration-400 pt-1"
          >
            Shop Now
            <ChevronRight
              size={11}
              className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </Link>
        )}
      </div>
    </div>
  );
};

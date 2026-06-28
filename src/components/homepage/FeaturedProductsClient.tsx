"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import SectionHeading from "../ui/section-heading";
import { ProductCard } from "../ProductCard";
import ProductDetailModal from "../shop/ProductDetailModal";
import type { Product } from "@/types";

interface Props {
  products: Product[];
}

export function FeaturedProductsClient({ products }: Props) {
  const [isVisible, setIsVisible]             = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const sectionRef                            = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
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
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section ref={sectionRef} className="py-24 lg:py-40 overflow-hidden">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <SectionHeading
              eyebrow="Curated Collection"
              title="Shop Our Interior"
              highlight="Products"
            />
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                isVisible={isVisible}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>

          <div
            className={`flex mt-20 justify-center text-center transition-all duration-700 delay-700 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <Link href="/shop" className="group inline-flex flex-col items-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-slate-500 group-hover:text-amber-800 transition-colors duration-300">
                View Shop
              </span>
              <span className="h-px w-full bg-slate-200 mt-2 relative overflow-hidden">
                <span className="absolute inset-0 bg-amber-800 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}

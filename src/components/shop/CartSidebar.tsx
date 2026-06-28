"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { cdnLoader } from "@/lib/imageLoader";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import CheckoutModal from "./CheckoutModal";

export default function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Prevent body scroll when cart or checkout is open
  useEffect(() => {
    document.body.style.overflow = isOpen || checkoutOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen, checkoutOpen]);

  return (
    <>
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          <motion.aside
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[101] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} strokeWidth={1.5} className="text-slate-700" />
                <h2 className="font-bold text-slate-900 uppercase tracking-[0.2em] text-[11px]">
                  Your Cart
                  {totalItems > 0 && (
                    <span className="ml-2 bg-amber-600 text-white text-[9px] px-2 py-0.5 rounded-full font-black">
                      {totalItems}
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X size={16} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 no-scrollbar">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                  <ShoppingBag
                    size={52}
                    className="mb-5 opacity-15"
                    strokeWidth={1}
                  />
                  <p className="text-[11px] uppercase tracking-[0.3em] font-bold">
                    Your cart is empty
                  </p>
                  <p className="text-xs text-slate-300 mt-2">
                    Add items from our shop
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-4"
                    >
                      <div className="relative w-20 h-24 shrink-0 overflow-hidden rounded-sm bg-highlight">
                        <Image
                          src={item.img}
                          alt={item.name}
                          fill
                          loader={cdnLoader}
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] text-amber-700 uppercase tracking-[0.2em] font-bold">
                          {item.category}
                        </p>
                        <h4 className="font-medium text-slate-900 text-sm mt-0.5 leading-tight line-clamp-2">
                          {item.name}
                        </h4>
                        <p className="text-slate-500 text-[11px] mt-1 font-mono">
                          KES {item.price.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 rounded transition-colors border border-slate-200"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="text-sm font-bold w-5 text-center tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 rounded transition-colors border border-slate-200"
                            aria-label="Increase quantity"
                          >
                            <Plus size={10} />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="ml-auto p-1.5 text-slate-300 hover:text-red-400 transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                <div className="flex justify-between items-baseline">
                  <span className="text-slate-500 uppercase tracking-[0.2em] text-[10px] font-bold">
                    Subtotal
                  </span>
                  <span className="font-black text-slate-900 text-lg font-mono">
                    KES {totalPrice.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="group relative block w-full overflow-hidden bg-slate-900 text-white text-center py-4 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300"
                >
                  <span className="relative z-10">Checkout</span>
                  <div className="absolute inset-0 bg-amber-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
                <button
                  onClick={closeCart}
                  className="block w-full text-center py-2.5 text-[10px] text-slate-400 uppercase tracking-[0.2em] hover:text-slate-700 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>

    <CheckoutModal
      isOpen={checkoutOpen}
      onClose={() => setCheckoutOpen(false)}
    />
    </>
  );
}

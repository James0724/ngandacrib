"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { SlLocationPin, SlPhone } from "react-icons/sl";
import {
  ShoppingCart,
  User,
  LogOut,
  LayoutDashboard,
  Package,
  Heart,
  PhoneCall,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import CallbackModal from "@/components/shop/CallbackModal";

const TopNavbar = () => {
  const { totalItems, openCart } = useCart();
  const { user, logout } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);

  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  return (
    <>
      <div className="w-full bg-highlight border-b border-amber-200/80 py-2 px-4">
        <div className="container mx-auto flex justify-between items-center">
          {/* Left: Contact Info */}
          <div className="hidden md:flex items-center gap-6 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-600">
            <div className="flex items-center gap-2 group hover:text-slate-900 transition-colors cursor-default">
              <SlLocationPin className="text-sm text-amber-800" />
              <span>Nairobi, Kenya</span>
            </div>
            <div className="flex items-center gap-2 group hover:text-slate-900 transition-colors cursor-default">
              <SlPhone className="text-sm text-amber-800" />
              <span className="tabular-nums">0700 193 799</span>
            </div>
            {/* Callback CTA */}
            <button
              onClick={() => setCallbackOpen(true)}
              className="flex items-center gap-1.5 text-amber-800 hover:text-amber-900 transition-colors border-l border-amber-200 pl-6 ml-2"
            >
              <PhoneCall size={11} />
              <span>Request Callback</span>
            </button>
          </div>

          {/* Right: Cart + Auth + Socials */}
          <div className="flex items-center gap-5 w-full md:w-auto justify-between md:justify-end">
            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 text-slate-700 hover:text-amber-800 transition-colors duration-200 group"
              aria-label="Open cart"
            >
              <span className="relative">
                <ShoppingCart
                  size={18}
                  strokeWidth={1.8}
                  className="transition-transform duration-200 group-hover:scale-110"
                />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[8px] font-black min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center tabular-nums leading-none">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.15em]">
                Cart
              </span>
            </button>

            {/* Separator */}
            <div className="h-4 w-px bg-slate-200" />

            {/* Auth */}
            <div className="flex items-center gap-2 text-[10px] lg:text-[11px] font-extrabold uppercase tracking-widest text-gray-700">
              <User
                size={13}
                strokeWidth={2}
                className="text-amber-800 shrink-0"
              />

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-1.5 hover:text-amber-800 transition-colors"
                  >
                    <span className="max-w-[100px] truncate">{user.name}</span>
                  </button>

                  {userMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setUserMenuOpen(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 w-56 bg-white shadow-xl border border-slate-100 z-50 rounded-sm overflow-hidden">
                        {/* User info header */}
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                          <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
                            Signed in as
                          </p>
                          <p className="text-sm font-bold text-slate-900 truncate mt-0.5">
                            {user.name}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate">
                            {user.email}
                          </p>
                        </div>

                        {/* Admin Panel link */}
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-amber-700 hover:bg-amber-50 transition-colors border-b border-slate-100"
                          >
                            <LayoutDashboard size={13} />
                            Admin Panel
                          </Link>
                        )}

                        {/* My Orders */}
                        <Link
                          href="/account/orders"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <Package size={13} />
                          My Orders
                        </Link>

                        {/* My Wishlist */}
                        <Link
                          href="/account/wishlist"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors border-b border-slate-100"
                        >
                          <span className="flex items-center gap-2">
                            <Heart size={13} />
                            My Wishlist
                          </span>
                          {wishlistCount > 0 && (
                            <span className="bg-red-500 text-white text-[8px] font-black min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                              {wishlistCount}
                            </span>
                          )}
                        </Link>

                        {/* Sign Out */}
                        <button
                          onClick={() => {
                            logout();
                            setUserMenuOpen(false);
                          }}
                          className="flex w-full items-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 hover:text-red-500 transition-colors"
                        >
                          <LogOut size={13} />
                          Sign Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <Link
                    href="/auth/login"
                    className="relative hover:text-amber-800 transition-colors after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-amber-700 hover:after:w-full after:transition-all"
                  >
                    Sign In
                  </Link>
                  <span className="text-slate-300 font-light">/</span>
                  <Link
                    href="/auth/register"
                    className="relative hover:text-amber-800 transition-colors after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-amber-700 hover:after:w-full after:transition-all"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Separator */}
            <div className="hidden sm:block h-4 w-px bg-slate-200" />

            {/* Social Icons */}
            <div className="hidden sm:flex items-center gap-4 text-neutral-500">
              <a
                href="https://www.facebook.com/profile.php?id=100083132568881"
                target="blank"
                aria-label="Facebook"
                className="hover:text-blue-600 transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaFacebookF size={12} />
              </a>
              {/* <a
                href="#"
                aria-label="Instagram"
                className="hover:text-pink-600 transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaInstagram size={13} />
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="hover:text-black transition-all duration-200 hover:-translate-y-0.5"
              >
                <FaXTwitter size={12} />
              </a> */}
            </div>
          </div>
        </div>
      </div>

      <CallbackModal
        isOpen={callbackOpen}
        onClose={() => setCallbackOpen(false)}
      />
    </>
  );
};

export default TopNavbar;

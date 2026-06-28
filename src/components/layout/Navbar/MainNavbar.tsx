"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import TopNavbar from "./TopNavbar";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Shop", href: "/shop" },
];

function FlipText({ children }: { children: string }) {
  return (
    <span className="relative h-5 overflow-hidden block">
      <div className="transition-transform duration-[350ms] ease-in-out group-hover:-translate-y-[20px]">
        <span className="block leading-5 transition-transform duration-[350ms] ease-in-out origin-[right_center] group-hover:rotate-[20deg]">
          {children}
        </span>
        <span className="block leading-5 transition-transform duration-[350ms] ease-in-out origin-[left_center] rotate-[20deg] group-hover:rotate-0">
          {children}
        </span>
      </div>
    </span>
  );
}

export function MainNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prevScrollY = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      if (menuOpen) return;

      if (y < 80) {
        setHidden(false);
      } else if (y > prevScrollY.current + 6) {
        setHidden(true);
      } else if (y < prevScrollY.current - 6) {
        setHidden(false);
      }
      prevScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed top-0 z-50 w-full">

        {/* ── TopNavbar — z-10 so it always covers the sliding bar ── */}
        <div className="relative z-10">
          <TopNavbar />
        </div>

        {/*
          Clip wrapper:
          - h-[68px] + overflow-hidden clips the bar when it translates up
          - pointer-events-none lets clicks fall through the empty space
          - z-0 keeps it below z-10 TopNavbar so the sliding bar is covered
        */}
        <div className="relative z-0 h-[68px] overflow-hidden pointer-events-none">
          <div
            className={`w-full pointer-events-auto transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hidden ? "-translate-y-full" : "translate-y-0"
            }`}
          >
            {/*
              Two background layers that cross-fade via opacity.
              transition-colors cannot animate background-image → background-color,
              so opacity on separate absolutely-positioned layers is the only way
              to get a smooth gradient → white transition.
            */}

            {/* Layer 1: dark gradient (visible at top, fades out on scroll) */}
            <div
              className={`absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-transparent transition-opacity duration-400 ${
                scrolled ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Layer 2: white (hidden at top, fades in on scroll) */}
            <div
              className={`absolute inset-0 bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.07),0_4px_24px_rgba(0,0,0,0.05)] transition-opacity duration-400 ${
                scrolled ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Nav content — sits above both background layers */}
            <div className="relative h-[68px] container mx-auto px-4 sm:px-6 flex items-center justify-between">

              {/* Logo */}
              <Link href="/" className="relative z-10 shrink-0 flex items-center">
                <Image
                  src="/assets/ngandalogo.png"
                  alt="Nganda Crib"
                  width={96}
                  height={36}
                  priority
                  className={`object-contain h-9 w-auto transition-all duration-400 ${
                    scrolled ? "" : "brightness-0 invert"
                  }`}
                />
              </Link>

              {/* ── Desktop nav links (centred) ── */}
              <nav
                className="hidden lg:flex items-center gap-0 absolute left-1/2 -translate-x-1/2 z-10"
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`group relative px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 ${
                        active
                          ? scrolled ? "text-amber-700" : "text-amber-400"
                          : scrolled
                            ? "text-slate-700 hover:text-slate-900"
                            : "text-white/90 hover:text-white"
                      }`}
                    >
                      <FlipText>{link.name}</FlipText>

                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className={`absolute bottom-1.5 left-4 right-4 h-px ${
                            scrolled ? "bg-amber-600" : "bg-amber-400"
                          }`}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* ── Desktop CTA ── */}
              <Link
                href="/contact"
                className={`hidden lg:flex group relative overflow-hidden items-center px-7 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] shrink-0 transition-colors duration-300 ${
                  scrolled
                    ? "bg-slate-900 text-white"
                    : "border border-white/70 text-white hover:bg-white hover:text-slate-900"
                }`}
              >
                <span className="relative z-10">Contact Us</span>
                {scrolled && (
                  <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                )}
              </Link>

              {/* ── Mobile hamburger ── */}
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className={`lg:hidden relative z-10 flex items-center justify-center w-10 h-10 transition-colors duration-300 ${
                  scrolled ? "text-slate-800 hover:text-amber-700" : "text-white hover:text-amber-300"
                }`}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {menuOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -45, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 45, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X size={22} strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 45, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -45, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu size={22} strokeWidth={2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile menu — rendered outside <header> so the clip wrapper doesn't affect it ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              key="mobile-menu"
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 right-0 z-[45] lg:hidden bg-white shadow-2xl border-b border-slate-100"
              style={{ top: "108px" }}
            >
              <nav className="container mx-auto px-6 pt-2 pb-8" aria-label="Mobile navigation">
                <ul className="divide-y divide-amber-100/60">
                  {NAV_LINKS.map((link, i) => {
                    const active = isActive(link.href);
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`group relative font-bold h-[28px] w-full py-6 flex items-center no-underline ${
                            active ? "text-amber-700" : "text-slate-800"
                          }`}
                        >
                          <span className="relative p-0 h-5 overflow-hidden">
                            <div className="transition-transform duration-[350ms] ease-in-out group-hover:-translate-y-[20px] tabular-nums">
                              <span className="block text-base leading-5 transition-transform duration-[350ms] ease-in-out origin-[right_center] group-hover:rotate-[20deg]">
                                {link.name}
                              </span>
                              <span className="block text-base leading-5 transition-transform duration-[350ms] ease-in-out origin-[left_center] rotate-[20deg] group-hover:rotate-0">
                                {link.name}
                              </span>
                            </div>
                          </span>
                          {active && (
                            <span className="ml-3 w-1 h-1 rounded-full bg-amber-600 shrink-0" />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: NAV_LINKS.length * 0.05 + 0.05 }}
                  className="mt-6"
                >
                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="group block w-full bg-slate-900 text-white text-center py-4 text-[11px] font-bold uppercase tracking-[0.25em] relative overflow-hidden"
                  >
                    <span className="relative z-10">Contact Us</span>
                    <div className="absolute inset-0 bg-amber-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Link>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

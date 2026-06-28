"use client";

import Link from "next/link";
import React from "react";

// ─── Design tokens ────────────────────────────────────────────────────────────
// Primary:   slate-900 bg, white text, amber fill-up on hover
// Secondary: transparent, slate-900 border, fills dark on hover
// Amber:     brand gold (main) bg, slate-900 text
// Ghost:     transparent, slate text, very subtle bg on hover
// Link:      no bg/border, amber text, underline on hover
// ─────────────────────────────────────────────────────────────────────────────

export type BtnVariant = "primary" | "secondary" | "amber" | "ghost" | "link";
export type BtnSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: BtnVariant;
  size?: BtnSize;
  className?: string;
  disabled?: boolean;
  children: React.ReactNode;
  fullWidth?: boolean;
}

interface ButtonProps extends SharedProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface LinkProps extends SharedProps {
  href: string;
  type?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

type BtnProps = ButtonProps | LinkProps;

const SIZE: Record<BtnSize, string> = {
  sm: "px-5 py-2.5 text-[9px]",
  md: "px-8 py-3.5 text-[10px]",
  lg: "px-12 py-5 text-[11px]",
};

const BASE =
  "relative inline-flex items-center justify-center gap-2 font-bold uppercase tracking-[0.2em] transition-all duration-300 shrink-0 cursor-pointer select-none";

// Variants that use the fill-up overlay effect need overflow-hidden
const OVERFLOW_HIDDEN: BtnVariant[] = ["primary", "secondary", "amber"];

export function Btn({
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  fullWidth = false,
  children,
  ...rest
}: BtnProps) {
  const variantClass = (() => {
    switch (variant) {
      case "primary":
        return "bg-slate-900 text-white";
      case "secondary":
        return "border border-slate-900 text-slate-900 bg-transparent hover:text-white";
      case "amber":
        return "bg-main text-slate-900 hover:bg-main-dark";
      case "ghost":
        return "bg-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900";
      case "link":
        return "bg-transparent text-main underline-offset-4 hover:underline p-0";
    }
  })();

  const overflow = OVERFLOW_HIDDEN.includes(variant) ? "overflow-hidden" : "";
  const width = fullWidth ? "w-full" : "";
  const opacity = disabled ? "opacity-50 pointer-events-none" : "";

  const combinedClass = [BASE, SIZE[size], variantClass, overflow, width, opacity, className]
    .filter(Boolean)
    .join(" ");

  // Fill-up overlay for primary and secondary
  const overlay =
    variant === "primary" ? (
      <span className="absolute inset-0 bg-main translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
    ) : variant === "secondary" ? (
      <span className="absolute inset-0 bg-slate-900 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
    ) : null;

  const inner = (
    <>
      {overlay}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, onClick, ...linkRest } = rest as LinkProps;
    return (
      <Link
        href={href}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        className={`group ${combinedClass}`}
        {...(linkRest as object)}
      >
        {inner}
      </Link>
    );
  }

  const { type = "button", onClick, ...btnRest } = rest as ButtonProps;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${combinedClass}`}
      {...(btnRest as object)}
    >
      {inner}
    </button>
  );
}

export default Btn;

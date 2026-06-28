import Link from "next/link";
import React from "react";

interface ButtonProps {
  text: string;
  url: string;
  variant?: "primary" | "secondary";
  className?: string;
}

function Button({ text, url, variant = "primary" }: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <div className="flex flex-col sm:flex-row gap-6">
      <Link
        href={url}
        className="group relative inline-block overflow-hidden bg-slate-900 text-white px-10 py-5 font-bold uppercase text-[11px] tracking-[0.2em] transition-all hover:bg-slate-800"
      >
        <span className="relative z-10">{text}</span>
        <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </Link>
    </div>
  );
}

export default Button;

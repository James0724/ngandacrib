"use client";

import { ChevronDown } from "lucide-react";
import React from "react";

// ─── Shared label ─────────────────────────────────────────────────────────────
function FieldLabel({
  children,
  required,
  htmlFor,
}: {
  children: React.ReactNode;
  required?: boolean;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-[9px] uppercase tracking-widest font-bold text-slate-400 flex items-center gap-1"
    >
      {children}
      {required && <span className="text-red-400 normal-case font-normal tracking-normal text-[10px]">*</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-500 text-[10px] mt-1">{message}</p>;
}

// ─── Shared input base class ─────────────────────────────────────────────────
const inputBase =
  "w-full border-b border-slate-200 pb-2 pt-1 text-sm bg-transparent placeholder:text-slate-300 focus:outline-none focus:border-main transition-colors duration-200";

// ─── Input ────────────────────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  id?: string;
}

export function Input({ label, error, required, id, className = "", ...props }: InputProps) {
  const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      <input id={fieldId} className={`${inputBase} ${className}`} {...props} />
      <FieldError message={error} />
    </div>
  );
}

// ─── Textarea ─────────────────────────────────────────────────────────────────
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
  id?: string;
}

export function Textarea({
  label,
  error,
  required,
  id,
  className = "",
  rows = 3,
  ...props
}: TextareaProps) {
  const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        className={`${inputBase} resize-none ${className}`}
        {...props}
      />
      <FieldError message={error} />
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  error?: string;
  required?: boolean;
  options: SelectOption[];
  placeholder?: string;
  id?: string;
}

export function Select({
  label,
  error,
  required,
  options,
  placeholder,
  id,
  className = "",
  ...props
}: SelectProps) {
  const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      <div className="relative">
        <select
          id={fieldId}
          className={`${inputBase} appearance-none cursor-pointer pr-6 ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={12}
          className="absolute right-0 bottom-2.5 text-slate-400 pointer-events-none"
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

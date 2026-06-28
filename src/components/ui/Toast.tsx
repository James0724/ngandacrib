"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, CheckCircle2, AlertTriangle, Info, XCircle } from "lucide-react";

type ToastType = "success" | "warning" | "info" | "error";

interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  success: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
  error: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const CONFIGS: Record<ToastType, { bg: string; Icon: React.ElementType }> = {
  success: { bg: "bg-green-700",  Icon: CheckCircle2 },
  warning: { bg: "bg-amber-500",  Icon: AlertTriangle },
  info:    { bg: "bg-blue-600",   Icon: Info },
  error:   { bg: "bg-red-600",    Icon: XCircle },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const add = useCallback(
    (message: string, type: ToastType) => {
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setToasts((prev) => [...prev.slice(-4), { id, type, message }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  const success = useCallback((m: string) => add(m, "success"), [add]);
  const warning = useCallback((m: string) => add(m, "warning"), [add]);
  const info    = useCallback((m: string) => add(m, "info"),    [add]);
  const error   = useCallback((m: string) => add(m, "error"),   [add]);

  return (
    <ToastContext.Provider value={{ success, warning, info, error }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const { bg, Icon } = CONFIGS[t.type];
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 48, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 48, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto flex items-center gap-3 ${bg} text-white px-5 py-3.5 shadow-2xl min-w-[280px] max-w-[360px]`}
              >
                <Icon size={15} className="shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] leading-snug flex-1">
                  {t.message}
                </span>
                <button
                  onClick={() => dismiss(t.id)}
                  className="shrink-0 ml-1 opacity-70 hover:opacity-100 transition-opacity"
                  aria-label="Dismiss"
                >
                  <X size={13} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

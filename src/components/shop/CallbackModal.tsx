"use client";

import { useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/FormField";
import { Btn } from "@/components/ui/Btn";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CallbackModal({ isOpen, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !phone) {
      setError("Please enter your name and phone number.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/callbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to request callback");
      }
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setName("");
    setPhone("");
    setSuccess(false);
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white w-full max-w-sm shadow-2xl">
        {/* Header */}
        <div className="bg-slate-900 text-white px-7 py-5 flex items-start justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-amber-400 font-bold mb-1">
              Quick Connect
            </p>
            <h2 className="text-lg font-light tracking-tight">Request a Callback</h2>
          </div>
          <button onClick={handleClose} className="text-white/40 hover:text-white transition-colors mt-0.5">
            <X size={16} />
          </button>
        </div>

        <div className="px-7 py-7">
          {success ? (
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center">
                <CheckCircle size={28} className="text-emerald-500" />
              </div>
              <div>
                <h3 className="text-lg font-light text-slate-900">We&apos;ll Call You Back</h3>
                <p className="text-slate-500 text-sm mt-1.5">
                  Thanks <span className="font-semibold text-slate-700">{name}</span>! Expect a call
                  at <span className="font-semibold text-slate-700">{phone}</span> shortly.
                </p>
              </div>
              <Btn onClick={handleClose} className="mt-2">
                Close
              </Btn>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-slate-500 text-sm leading-relaxed">
                Leave your name and number and we&apos;ll call you back as soon as possible.
              </p>

              {error && (
                <p className="text-red-600 text-[11px] bg-red-50 border border-red-200 px-3 py-2">
                  {error}
                </p>
              )}

              <Input
                label="Your Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Wanjiku"
              />

              <Input
                label="Phone Number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0700 000 000"
              />

              <Btn type="submit" fullWidth disabled={loading}>
                {loading ? "Sending…" : "Request Callback"}
              </Btn>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { Input, Textarea, Select } from "@/components/ui/FormField";
import { Btn } from "@/components/ui/Btn";

const SERVICE_OPTIONS = [
  "TV Unit Design",
  "Wardrobe Installation",
  "Gypsum Ceiling",
  "Painting & Decoration",
  "Office Partition / Fit-out",
  "Kitchen Design",
  "Residential Interior",
  "Commercial Interior",
  "3D Logo & Signage",
  "General Consultation",
  "Other",
].map((s) => ({ value: s, label: s }));

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.phone || !form.serviceType) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to book appointment");
      }
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setForm({ name: "", email: "", phone: "", serviceType: "", preferredDate: "", notes: "" });
    setSuccess(false);
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-slate-900 text-white px-8 py-6 flex items-start justify-between z-10">
          <div>
            <p className="text-[9px] uppercase tracking-[0.35em] text-amber-400 font-bold mb-1">
              Nganda Crib Interiors
            </p>
            <h2 className="text-xl font-light tracking-tight">Book a Consultation</h2>
          </div>
          <button onClick={handleClose} className="text-white/40 hover:text-white transition-colors mt-1">
            <X size={18} />
          </button>
        </div>

        <div className="px-8 py-8">
          {success ? (
            <div className="flex flex-col items-center text-center py-8 gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center">
                <CheckCircle size={32} className="text-emerald-500" />
              </div>
              <h3 className="text-xl font-light text-slate-900">Booking Received</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Thank you <span className="font-semibold text-slate-700">{form.name}</span>. We&apos;ll
                reach out to confirm your appointment shortly.
              </p>
              <Btn onClick={handleClose} className="mt-4">
                Close
              </Btn>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <p className="text-red-600 text-[11px] bg-red-50 border border-red-200 px-4 py-3">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Full Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="John Kamau"
                />
                <Input
                  label="Phone"
                  required
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="0700 000 000"
                />
              </div>

              <Input
                label="Email"
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="john@example.com"
              />

              <Select
                label="Service Type"
                required
                options={SERVICE_OPTIONS}
                placeholder="Select a service..."
                value={form.serviceType}
                onChange={(e) => setForm((f) => ({ ...f, serviceType: e.target.value }))}
              />

              <Input
                label="Preferred Date"
                type="date"
                value={form.preferredDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
              />

              <Textarea
                label="Additional Notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                placeholder="Tell us briefly about your space and vision..."
              />

              <Btn type="submit" fullWidth disabled={loading}>
                {loading ? "Booking…" : "Book Consultation"}
              </Btn>

              <p className="text-[9px] text-slate-400 text-center">
                We will contact you within 24 hours to confirm your appointment.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

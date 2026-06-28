"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { Check, Eye, EyeOff, User, X } from "lucide-react";
import Image from "next/image";

type PaymentMethod =
  | "mpesa"
  | "airtel"
  | "visa"
  | "mastercard"
  | "paypal"
  | "bank"
  | "pod";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  desc: string;
  color: string;
  abbr: string;
}[] = [
  { id: "mpesa", label: "M-Pesa", desc: "Safaricom M-Pesa", color: "bg-green-600", abbr: "MP" },
  { id: "airtel", label: "Airtel Money", desc: "Airtel Money", color: "bg-red-600", abbr: "AM" },
  { id: "visa", label: "Visa", desc: "Debit / credit card", color: "bg-blue-700", abbr: "VI" },
  { id: "mastercard", label: "Mastercard", desc: "Debit / credit card", color: "bg-orange-500", abbr: "MC" },
  { id: "paypal", label: "PayPal", desc: "PayPal account", color: "bg-blue-500", abbr: "PP" },
  { id: "bank", label: "Bank Transfer", desc: "Direct bank deposit", color: "bg-slate-600", abbr: "BT" },
  { id: "pod", label: "Pay on Delivery", desc: "Cash on arrival", color: "bg-amber-600", abbr: "PD" },
];

const DELIVERY_AREAS = [
  "Westlands",
  "CBD / City Centre",
  "Kilimani",
  "Karen",
  "Lavington",
  "Lang'ata",
  "South C",
  "South B",
  "Kasarani",
  "Embakasi",
  "Rongai",
  "Kiambu Road",
  "Ruaka",
  "Thika Road",
  "Ngong Road",
  "Mombasa Road",
  "Other",
];

type Step = "auth" | "delivery" | "payment" | "confirm" | "success";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const VISIBLE_STEPS: { id: Step; label: string }[] = [
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
  { id: "confirm", label: "Confirm" },
];

export default function CheckoutModal({ isOpen, onClose }: Props) {
  const { user, login } = useAuth();
  const { items, totalPrice, clearCart, closeCart } = useCart();

  // Auth form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Delivery form
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState(DELIVERY_AREAS[0]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Payment
  const [payment, setPayment] = useState<PaymentMethod>("mpesa");

  // Step
  const [step, setStep] = useState<Step>("auth");
  const [orderId, setOrderId] = useState("");

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Reset whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(user ? "delivery" : "auth");
      setEmail("");
      setPassword("");
      setAuthError("");
      setFullName(user?.name ?? "");
      setPhone("");
      setAddress("");
      setArea(DELIVERY_AREAS[0]);
      setNotes("");
      setErrors({});
      setPayment("mpesa");
      setOrderId("");
    }
  }, [isOpen, user]);

  // Sync name when user logs in mid-flow
  useEffect(() => {
    if (user?.name && !fullName) setFullName(user.name);
  }, [user]);

  const handleLogin = async () => {
    setAuthError("");
    setAuthLoading(true);
    const result = await login(email, password);
    setAuthLoading(false);
    if (result.success) {
      try {
        const stored = JSON.parse(localStorage.getItem("nganda-auth") || "null");
        if (stored?.name) setFullName(stored.name);
      } catch {}
      setStep("delivery");
    } else {
      setAuthError(result.error ?? "Invalid email or password.");
    }
  };

  const validateDelivery = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = "Full name is required";
    if (!phone.trim()) {
      e.phone = "Phone number is required";
    } else if (!/^(\+254\d{9}|0[17]\d{8})$/.test(phone.replace(/\s/g, ""))) {
      e.phone = "Enter a valid Kenyan phone number (e.g. 0712 345 678)";
    }
    if (!address.trim()) e.address = "Delivery address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError]     = useState("");

  const handlePlaceOrder = async () => {
    if (orderLoading) return;
    setOrderLoading(true);
    setOrderError("");

    try {
      const token = localStorage.getItem("nganda-token");
      const res = await fetch("/api/orders", {
        method:  "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          userName:      fullName,
          userEmail:     user?.email ?? email,
          phone,
          address,
          area,
          notes,
          paymentMethod: PAYMENT_OPTIONS.find((o) => o.id === payment)?.label ?? payment,
          items: items.map((i) => ({
            productId: i.id,
            name:      i.name,
            category:  i.category,
            price:     i.price,
            img:       i.img,
            quantity:  i.quantity,
          })),
          total: totalPrice,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error ?? "Failed to place order. Please try again.");
        setOrderLoading(false);
        return;
      }

      setOrderId(data.orderRef ?? data.id);
      clearCart();
      setStep("success");
    } catch {
      setOrderError("Network error. Please try again.");
    } finally {
      setOrderLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    if (step === "success") closeCart();
  };

  const stepIndex = VISIBLE_STEPS.findIndex((s) => s.id === step);

  const fieldClass = (field: string) =>
    `w-full border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-slate-200 focus:border-amber-600"
    }`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop + Modal (single layer to ensure blur covers full screen) */}
          <motion.div
            key="co-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4 overflow-y-auto"
            onClick={handleClose}
          >
            <motion.div
              key="co-modal"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg bg-white shadow-2xl flex flex-col max-h-[92vh] my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header — hidden on success */}
              {step !== "success" && (
                <div className="px-7 pt-6 pb-5 border-b border-slate-100 flex items-start justify-between shrink-0">
                  <div>
                    <h2 className="font-black text-slate-900 uppercase tracking-[0.2em] text-[11px]">
                      Checkout
                    </h2>
                    {step !== "auth" && (
                      <div className="flex items-center gap-2 mt-3">
                        {VISIBLE_STEPS.map((s, i) => {
                          const sIdx = VISIBLE_STEPS.findIndex((x) => x.id === s.id);
                          const done = stepIndex > sIdx;
                          const active = stepIndex === sIdx;
                          return (
                            <div key={s.id} className="flex items-center gap-2">
                              {i > 0 && (
                                <div
                                  className={`h-px w-5 ${
                                    done ? "bg-amber-600" : "bg-slate-200"
                                  }`}
                                />
                              )}
                              <div className="flex items-center gap-1.5">
                                <div
                                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black ${
                                    done
                                      ? "bg-amber-600 text-white"
                                      : active
                                        ? "bg-slate-900 text-white"
                                        : "bg-slate-100 text-slate-400"
                                  }`}
                                >
                                  {done ? <Check size={9} /> : i + 1}
                                </div>
                                <span
                                  className={`text-[9px] uppercase tracking-[0.15em] font-bold ${
                                    active ? "text-slate-900" : "text-slate-400"
                                  }`}
                                >
                                  {s.label}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleClose}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors -mr-1 -mt-1"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}

              {/* Step content */}
              <div className="flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {/* ── AUTH ── */}
                  {step === "auth" && (
                    <motion.div
                      key="s-auth"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="px-7 py-8"
                    >
                      <div className="flex items-start justify-between mb-8">
                        <div className="flex-1">
                          <div className="w-11 h-11 bg-amber-50 rounded-full flex items-center justify-center mb-4">
                            <User size={18} className="text-amber-700" />
                          </div>
                          <h3 className="text-lg font-black text-slate-900 leading-tight">
                            Sign in to continue
                          </h3>
                          <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed max-w-xs">
                            We need your account details to process your order and keep you updated.
                          </p>
                        </div>
                        <button
                          onClick={handleClose}
                          className="p-2 hover:bg-slate-100 rounded-full transition-colors -mr-1 -mt-1 shrink-0"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                            Email
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                            placeholder="you@example.com"
                            className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                            Password
                          </label>
                          <div className="relative">
                            <input
                              type={showPw ? "text" : "password"}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                              placeholder="••••••••"
                              className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors pr-11"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPw((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                            >
                              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                        </div>

                        {authError && (
                          <p className="text-red-500 text-[11px] font-medium">{authError}</p>
                        )}

                        <button
                          onClick={handleLogin}
                          disabled={authLoading || !email || !password}
                          className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.25em] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-700 transition-colors duration-200"
                        >
                          {authLoading ? "Signing in…" : "Sign In & Continue"}
                        </button>
                      </div>

                      <p className="text-center text-[11px] text-slate-400 mt-6">
                        No account?{" "}
                        <a
                          href="/auth/register"
                          className="text-amber-700 font-bold hover:underline"
                        >
                          Create one — it&apos;s free
                        </a>
                      </p>
                    </motion.div>
                  )}

                  {/* ── DELIVERY ── */}
                  {step === "delivery" && (
                    <motion.div
                      key="s-delivery"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="px-7 py-6 space-y-5"
                    >
                      {/* Full Name */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setErrors((p) => ({ ...p, fullName: "" }));
                          }}
                          placeholder="John Kamau"
                          className={fieldClass("fullName")}
                        />
                        {errors.fullName && (
                          <p className="text-red-500 text-[10px] mt-1">{errors.fullName}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setErrors((p) => ({ ...p, phone: "" }));
                          }}
                          placeholder="0712 345 678"
                          className={fieldClass("phone")}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>
                        )}
                      </div>

                      {/* Area */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                          Area of Delivery *
                        </label>
                        <select
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-amber-600 transition-colors bg-white cursor-pointer"
                        >
                          {DELIVERY_AREAS.map((a) => (
                            <option key={a} value={a}>
                              {a}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Address */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                          Delivery Address *
                        </label>
                        <textarea
                          value={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                            setErrors((p) => ({ ...p, address: "" }));
                          }}
                          placeholder="Street, building name, apartment / unit number"
                          rows={3}
                          className={`${fieldClass("address")} resize-none`}
                        />
                        {errors.address && (
                          <p className="text-red-500 text-[10px] mt-1">{errors.address}</p>
                        )}
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-2">
                          Special Instructions{" "}
                          <span className="text-slate-400 normal-case tracking-normal font-normal">
                            (optional)
                          </span>
                        </label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Delivery time preference, landmark, gate code…"
                          rows={2}
                          className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors resize-none"
                        />
                      </div>

                      <button
                        onClick={() => {
                          if (validateDelivery()) setStep("payment");
                        }}
                        className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-amber-700 transition-colors duration-200"
                      >
                        Continue to Payment
                      </button>
                    </motion.div>
                  )}

                  {/* ── PAYMENT ── */}
                  {step === "payment" && (
                    <motion.div
                      key="s-payment"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="px-7 py-6"
                    >
                      <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mb-5">
                        Select Payment Method
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {PAYMENT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => setPayment(opt.id)}
                            className={`relative text-left p-4 border-2 transition-all duration-150 ${
                              payment === opt.id
                                ? "border-amber-600 bg-amber-50"
                                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-full ${opt.color} mb-3 flex items-center justify-center`}
                            >
                              <span className="text-white text-[9px] font-black">
                                {opt.abbr}
                              </span>
                            </div>
                            <p className="text-[11px] font-black text-slate-900 leading-tight">
                              {opt.label}
                            </p>
                            <p className="text-[9px] text-slate-400 mt-0.5">{opt.desc}</p>
                            {payment === opt.id && (
                              <div className="absolute top-2 right-2 w-4 h-4 bg-amber-600 rounded-full flex items-center justify-center">
                                <Check size={9} className="text-white" />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={() => setStep("delivery")}
                          className="flex-1 border border-slate-200 text-slate-700 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-slate-50 transition-colors"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => setStep("confirm")}
                          className="flex-1 bg-slate-900 text-white py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-700 transition-colors"
                        >
                          Review Order
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── CONFIRM ── */}
                  {step === "confirm" && (
                    <motion.div
                      key="s-confirm"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="px-7 py-6 space-y-6"
                    >
                      {/* Items */}
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                          Order Summary
                        </p>
                        <div className="space-y-3">
                          {items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3">
                              <div className="w-12 h-14 relative shrink-0 bg-slate-100">
                                <Image
                                  src={item.img}
                                  alt={item.name}
                                  fill
                                  className="object-cover"
                                  sizes="48px"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-slate-900 line-clamp-1">
                                  {item.name}
                                </p>
                                <p className="text-[10px] text-slate-400">
                                  Qty: {item.quantity}
                                </p>
                              </div>
                              <p className="text-[11px] font-mono font-bold text-slate-700 shrink-0">
                                KES {(item.price * item.quantity).toLocaleString()}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between items-baseline pt-4 border-t border-slate-100 mt-4">
                          <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
                            Total
                          </span>
                          <span className="font-black text-slate-900 text-base font-mono">
                            KES {totalPrice.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Delivery */}
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                          Delivery Details
                        </p>
                        <div className="bg-slate-50 p-4 space-y-1.5 text-[11px] text-slate-700">
                          <p>
                            <span className="font-bold">Name:</span> {fullName}
                          </p>
                          <p>
                            <span className="font-bold">Phone:</span> {phone}
                          </p>
                          <p>
                            <span className="font-bold">Area:</span> {area}
                          </p>
                          <p>
                            <span className="font-bold">Address:</span> {address}
                          </p>
                          {notes && (
                            <p>
                              <span className="font-bold">Notes:</span> {notes}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Payment */}
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                          Payment Method
                        </p>
                        <div className="bg-slate-50 p-4 text-[11px] font-bold text-slate-700">
                          {PAYMENT_OPTIONS.find((o) => o.id === payment)?.label}
                        </div>
                      </div>

                      {orderError && (
                        <p className="text-red-500 text-[11px] font-medium bg-red-50 border border-red-200 px-4 py-3">
                          {orderError}
                        </p>
                      )}
                      <div className="flex gap-3">
                        <button
                          onClick={() => setStep("payment")}
                          disabled={orderLoading}
                          className="flex-1 border border-slate-200 text-slate-700 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-slate-50 transition-colors disabled:opacity-40"
                        >
                          Back
                        </button>
                        <button
                          onClick={handlePlaceOrder}
                          disabled={orderLoading}
                          className="flex-1 bg-amber-700 text-white py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-800 transition-colors disabled:opacity-60"
                        >
                          {orderLoading ? "Placing…" : "Place Order"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* ── SUCCESS ── */}
                  {step === "success" && (
                    <motion.div
                      key="s-success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="px-7 py-16 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                          delay: 0.1,
                        }}
                        className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <Check size={28} className="text-green-600" />
                      </motion.div>
                      <h3 className="text-xl font-black text-slate-900 mb-2">Order Placed!</h3>
                      <p className="text-slate-500 text-sm mb-6 leading-relaxed max-w-xs mx-auto">
                        Thank you. We&apos;ll reach out shortly to confirm delivery and payment.
                      </p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] mb-2">
                        Order Reference
                      </p>
                      <p className="font-black text-amber-700 text-lg mb-10 font-mono">
                        {orderId}
                      </p>
                      <button
                        onClick={handleClose}
                        className="bg-slate-900 text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-amber-700 transition-colors duration-200"
                      >
                        Continue Shopping
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

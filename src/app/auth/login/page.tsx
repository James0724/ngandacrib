"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { motion } from "motion/react";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      try {
        const stored = JSON.parse(localStorage.getItem("nganda-auth") || "null");
        router.push(stored?.role === "admin" ? "/admin" : "/shop");
      } catch {
        router.push("/shop");
      }
    } else {
      setError(result.error ?? "Login failed.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: Image Panel */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <Image
          src="/assets/images/aboutpage.jpg"
          alt="Nganda Crib interior"
          fill
          priority
          className="object-cover brightness-[0.55]"
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-950/40" />
        <div className="absolute bottom-12 left-12 text-white max-w-sm">
          <p className="text-amber-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-3">
            Nganda Crib Interiors
          </p>
          <h2 className="text-3xl font-author leading-tight">
            Transforming spaces across Kenya
          </h2>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link href="/" className="inline-block mb-10">
            <Image
              src="/assets/ngandalogo.png"
              alt="Nganda Crib"
              width={120}
              height={44}
            />
          </Link>

          <h1 className="text-3xl md:text-4xl font-author text-slate-900 mb-2">
            Welcome back
          </h1>
          <p className="text-slate-400 text-sm mb-10">
            Sign in to your Nganda Crib account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-slate-200 pl-11 pr-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="w-full border border-slate-200 pl-11 pr-12 py-3.5 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-xs font-medium bg-red-50 border border-red-200 px-4 py-3"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-amber-700 transition-colors duration-300 disabled:opacity-50 mt-2"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-8">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/register"
              className="font-bold text-amber-700 hover:text-amber-800 transition-colors"
            >
              Create one
            </Link>
          </p>

          <div className="mt-10 pt-8 border-t border-slate-100">
            <p className="text-[10px] text-slate-300 uppercase tracking-widest text-center font-bold">
              Admin Access
            </p>
            <p className="text-[10px] text-slate-400 text-center mt-1">
              Use your admin credentials above to access the admin panel.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

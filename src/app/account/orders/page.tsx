"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Package, Clock, CheckCircle, XCircle, Truck,
  ArrowLeft, ChevronDown, ShoppingBag,
  MapPin, CreditCard, FileText,
} from "lucide-react";

interface OrderItem {
  productId: string;
  name: string;
  category: string;
  price: number;
  img: string;
  quantity: number;
}

interface Order {
  id: string;
  orderRef: string;
  items: OrderItem[];
  total: number;
  status: string;
  paymentMethod: string;
  address: string;
  area: string;
  notes?: string;
  createdAt: string;
}

const STATUS = {
  pending:    { label: "Pending",    color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-300",   icon: Clock,        dot: "bg-amber-500"   },
  processing: { label: "Processing", color: "text-blue-700",    bg: "bg-blue-50",    border: "border-blue-300",    icon: Truck,        dot: "bg-blue-500"    },
  completed:  { label: "Completed",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-300", icon: CheckCircle,  dot: "bg-emerald-500" },
  cancelled:  { label: "Cancelled",  color: "text-red-700",     bg: "bg-red-50",     border: "border-red-300",     icon: XCircle,      dot: "bg-red-500"     },
} as const;

function StatusPill({ status }: { status: string }) {
  const cfg = STATUS[status as keyof typeof STATUS] ?? STATUS.pending;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
      <Icon size={10} />
      {cfg.label}
    </span>
  );
}

function OrderCard({ order, index }: { order: Order; index: number }) {
  const [open, setOpen] = useState(false);
  const cfg = STATUS[order.status as keyof typeof STATUS] ?? STATUS.pending;
  const date = new Date(order.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all duration-300"
    >
      {/* Status accent bar */}
      <div className={`h-0.5 w-full ${cfg.dot}`} />

      {/* Card header */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left px-6 py-5 flex flex-wrap gap-y-3 items-center justify-between"
      >
        <div className="flex flex-wrap items-center gap-6 lg:gap-10">
          {/* Ref + Date */}
          <div>
            <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-0.5">
              Order Reference
            </p>
            <p className="text-sm font-mono font-bold text-slate-900 tracking-wider">
              {order.orderRef}
            </p>
          </div>
          <div>
            <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-0.5">
              Date Placed
            </p>
            <p className="text-sm text-slate-700">
              {date.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
            </p>
          </div>
          <div>
            <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-0.5">
              Items
            </p>
            <p className="text-sm text-slate-700">
              {order.items.reduce((s, i) => s + i.quantity, 0)} piece{order.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""}
            </p>
          </div>
          <div>
            <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-slate-400 mb-0.5">
              Total
            </p>
            <p className="text-sm font-bold text-slate-900 font-mono">
              KES {order.total.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StatusPill status={order.status} />
          <ChevronDown
            size={14}
            className={`text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {/* Expanded detail */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 px-6 py-6 space-y-5 bg-slate-50/60">
              {/* Items */}
              <div className="space-y-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white px-4 py-3 border border-slate-100">
                    <div className="relative w-14 h-14 shrink-0 overflow-hidden bg-slate-100">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[9px] uppercase tracking-widest font-bold text-amber-700/80 mb-0.5">
                        {item.category}
                      </p>
                      <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-mono font-bold text-slate-900">
                        KES {(item.price * item.quantity).toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {item.quantity > 1 ? `${item.quantity} × KES ${item.price.toLocaleString()}` : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Meta row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-start gap-3 bg-white px-4 py-3 border border-slate-100">
                  <MapPin size={14} className="text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-slate-400 mb-0.5">
                      Delivery
                    </p>
                    <p className="text-sm text-slate-700">{order.area}</p>
                    <p className="text-xs text-slate-400 truncate">{order.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white px-4 py-3 border border-slate-100">
                  <CreditCard size={14} className="text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-slate-400 mb-0.5">
                      Payment
                    </p>
                    <p className="text-sm text-slate-700">{order.paymentMethod}</p>
                  </div>
                </div>
                {order.notes && (
                  <div className="flex items-start gap-3 bg-white px-4 py-3 border border-slate-100">
                    <FileText size={14} className="text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[8px] uppercase tracking-widest font-bold text-slate-400 mb-0.5">
                        Notes
                      </p>
                      <p className="text-sm text-slate-700">{order.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function MyOrdersPage() {
  const { user, isLoading, getAuthHeader } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!isLoading && !user) router.replace("/auth/login?next=/account/orders");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (!user) return;
    fetch("/api/orders?mine=true", { headers: getAuthHeader() })
      .then((r) => r.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch(() => setOrders([]))
      .finally(() => setFetching(false));
  }, [user, getAuthHeader]);

  if (isLoading || (!user && !isLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const totalSpent = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "pending" || o.status === "processing").length;

  return (
    <main className="min-h-screen bg-surface">
      {/* Hero */}
      <section className="relative h-[42vh] min-h-[320px] flex items-end overflow-hidden bg-slate-900">
        <Image
          src="/assets/images/Ngandacrib1.jpg"
          alt="My Orders"
          fill
          priority
          quality={75}
          className="object-cover brightness-[0.3]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 pb-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] font-bold text-white/50 hover:text-amber-400 transition-colors mb-5"
          >
            <ArrowLeft size={11} /> Back to Shop
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-amber-500" />
            <p className="text-amber-400 text-[10px] font-bold tracking-[0.25em] uppercase">
              Account
            </p>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
            My Orders
          </h1>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-slate-900 border-b border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex divide-x divide-slate-800">
            {[
              { label: "Total Orders", value: orders.length.toString() },
              { label: "Active",       value: pending.toString() },
              { label: "Total Spent",  value: `KES ${totalSpent.toLocaleString()}` },
            ].map(({ label, value }) => (
              <div key={label} className="flex-1 py-5 px-6 first:pl-0">
                <p className="text-[8px] uppercase tracking-[0.3em] font-bold text-slate-500 mb-1">{label}</p>
                <p className="text-xl font-bold text-white font-mono">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="container mx-auto px-4 sm:px-6 py-12">
        {/* Filter tabs */}
        {orders.length > 0 && (
          <div className="flex gap-0 border-b border-slate-200 mb-8">
            {["all", "pending", "processing", "completed", "cancelled"].map((s) => {
              const count = s === "all" ? orders.length : orders.filter((o) => o.status === s).length;
              return (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`flex items-center gap-1.5 px-4 py-3 text-[10px] font-bold uppercase tracking-widest border-b-2 -mb-px transition-colors ${
                    filter === s
                      ? "border-amber-600 text-amber-700"
                      : "border-transparent text-slate-400 hover:text-slate-700"
                  }`}
                >
                  {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
                  {count > 0 && (
                    <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-black ${
                      filter === s ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                    }`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {fetching ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-white border border-slate-100 animate-pulse rounded-sm" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="relative overflow-hidden bg-slate-900 py-24 flex flex-col items-center text-center">
            <Image
              src="/assets/images/Ngandacrib2.jpg"
              alt=""
              fill
              className="object-cover opacity-10"
              sizes="100vw"
            />
            <div className="relative z-10 flex flex-col items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Package size={32} className="text-amber-500" />
              </div>
              <div>
                <h3 className="text-2xl font-light text-white mb-2">
                  {filter === "all" ? "No orders yet" : `No ${filter} orders`}
                </h3>
                <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">
                  {filter === "all"
                    ? "Browse our curated collection and place your first order."
                    : "No orders match this filter."}
                </p>
              </div>
              {filter === "all" ? (
                <Link
                  href="/shop"
                  className="group relative overflow-hidden bg-amber-600 text-white px-10 py-4 text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-amber-700 transition-colors flex items-center gap-2"
                >
                  <ShoppingBag size={13} /> Browse Shop
                </Link>
              ) : (
                <button
                  onClick={() => setFilter("all")}
                  className="text-[10px] uppercase tracking-widest font-bold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  View all orders
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((order, i) => (
              <OrderCard key={order.id} order={order} index={i} />
            ))}
          </div>
        )}

        {/* CTA strip */}
        {!fetching && orders.length > 0 && (
          <div className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-between py-8 border-t border-slate-200">
            <div>
              <p className="text-sm font-medium text-slate-700">Need help with an order?</p>
              <p className="text-xs text-slate-400 mt-0.5">Our team is available Mon–Sat, 8am–6pm</p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 border border-slate-900 text-slate-900 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-slate-900 hover:text-white transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/shop"
                className="px-6 py-3 bg-amber-600 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-amber-700 transition-colors"
              >
                Shop More
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

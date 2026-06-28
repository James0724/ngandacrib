"use client";

import { useEffect, useState, useCallback } from "react";
import { Package, ChevronDown, RefreshCw } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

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
  userName: string;
  userEmail: string;
  phone?: string;
  address?: string;
  area?: string;
  notes?: string;
  paymentMethod?: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "dispatched" | "delivered";
  createdAt: string;
}

type Status = Order["status"];

const STATUS_OPTIONS: Status[] = ["pending", "dispatched", "delivered"];

const STATUS_STYLES: Record<Status, string> = {
  pending:    "bg-amber-100 text-amber-700",
  dispatched: "bg-blue-100 text-blue-700",
  delivered:  "bg-green-100 text-green-700",
};

export default function AdminOrders() {
  const { getAuthHeader } = useAuth();
  const [orders, setOrders]         = useState<Order[]>([]);
  const [filter, setFilter]         = useState<Status | "all">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading]       = useState(true);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", { headers: getAuthHeader() });
      if (res.ok) setOrders(await res.json());
    } catch {}
    setLoading(false);
  }, [getAuthHeader]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const updateStatus = async (id: string, status: Status) => {
    const prev = orders;
    setOrders((o) => o.map((x) => (x.id === id ? { ...x, status } : x)));
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method:  "PUT",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body:    JSON.stringify({ status }),
      });
      if (!res.ok) setOrders(prev);
    } catch {
      setOrders(prev);
    }
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-author text-slate-900 mb-1">Orders</h2>
          <p className="text-slate-400 text-sm">
            {orders.length} total order{orders.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="p-2 text-slate-400 hover:text-slate-700 transition-colors"
          aria-label="Refresh"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total",      value: orders.length },
          { label: "Pending",    value: orders.filter((o) => o.status === "pending").length },
          { label: "Dispatched", value: orders.filter((o) => o.status === "dispatched").length },
          { label: "Delivered",  value: orders.filter((o) => o.status === "delivered").length },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-slate-100 p-5 rounded-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">{s.label}</p>
            <p className="text-2xl font-black text-slate-900 tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", ...STATUS_OPTIONS] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all duration-200 ${
              filter === s
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-500 hover:border-slate-400"
            }`}
          >
            {s === "all"
              ? `All (${orders.length})`
              : `${s} (${orders.filter((o) => o.status === s).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-sm h-24 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm py-24 flex flex-col items-center">
          <Package size={44} className="text-slate-200 mb-4" strokeWidth={1} />
          <p className="text-slate-400 text-sm uppercase tracking-widest">No orders found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <div key={order.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-5 gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="font-bold text-slate-900">{order.userName}</p>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>
                      {order.status}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono font-bold">
                      {order.orderRef}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs mt-1">
                    {order.userEmail} &middot;{" "}
                    {new Date(order.createdAt).toLocaleString("en-KE", {
                      day: "numeric", month: "short", year: "numeric",
                      hour: "2-digit", minute: "2-digit",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <p className="font-black text-slate-900 font-mono">
                    KES {order.total.toLocaleString()}
                  </p>

                  <div className="relative">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value as Status)}
                      className="appearance-none bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 pr-8 rounded-sm cursor-pointer focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <ChevronDown size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>

                  <button
                    onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                    className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {expandedId === order.id ? "Hide" : "Details"}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedId === order.id && (
                <div className="border-t border-slate-100 bg-slate-50 px-6 py-5">
                  {(order.phone || order.address) && (
                    <div className="mb-5 grid sm:grid-cols-2 gap-3 text-[11px] text-slate-600 bg-white p-4 border border-slate-100 rounded-sm">
                      {order.phone         && <p><span className="font-bold">Phone:</span> {order.phone}</p>}
                      {order.area          && <p><span className="font-bold">Area:</span> {order.area}</p>}
                      {order.address       && <p className="sm:col-span-2"><span className="font-bold">Address:</span> {order.address}</p>}
                      {order.paymentMethod && <p><span className="font-bold">Payment:</span> {order.paymentMethod}</p>}
                    </div>
                  )}

                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-4">Items Ordered</p>
                  <div className="space-y-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                          <p className="text-slate-400 text-xs">
                            {item.category} &middot; Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-mono text-slate-700 text-sm font-bold">
                          KES {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200 flex justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Total</span>
                    <span className="font-black text-slate-900 font-mono">KES {order.total.toLocaleString()}</span>
                  </div>
                  {order.notes && (
                    <div className="mt-4 bg-amber-50 border border-amber-200 p-4 rounded-sm">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-amber-700 mb-1">Customer Notes</p>
                      <p className="text-sm text-slate-700">{order.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

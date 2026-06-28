"use client";

import { useEffect, useState, useCallback } from "react";
import { Package, Star, ShoppingBag, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface Order {
  id: string;
  orderRef: string;
  userName: string;
  userEmail: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  createdAt: string;
}

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  approved: boolean;
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  accent?: string;
}) {
  return (
    <div className="bg-white border border-slate-200 p-7 rounded-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 mb-2">
            {label}
          </p>
          <p className={`text-4xl font-black ${accent ?? "text-slate-900"}`}>
            {value}
          </p>
        </div>
        <div className={`p-3 rounded-sm ${accent ? "bg-amber-50" : "bg-slate-50"}`}>
          <Icon size={20} className={accent ?? "text-slate-400"} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { getAuthHeader, user } = useAuth();
  const [orders, setOrders]   = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const headers = getAuthHeader();
      const [ordersRes, reviewsRes] = await Promise.all([
        fetch("/api/orders", { headers }),
        fetch("/api/reviews?all=true", { headers }),
      ]);
      if (ordersRes.ok)  setOrders(await ordersRes.json());
      if (reviewsRes.ok) setReviews(await reviewsRes.json());
    } catch {}
    setLoading(false);
  }, [getAuthHeader]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const pendingOrders  = orders.filter((o) => o.status === "pending").length;
  const pendingReviews = reviews.filter((r) => !r.approved).length;
  const totalRevenue   = orders
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + o.total, 0);
  const recentOrders   = orders.slice(0, 5);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-3xl font-author text-slate-900 mb-1">
          {greeting()}, {user?.name?.split(" ")[0] ?? "Admin"}
        </h2>
        <p className="text-slate-400 text-sm">
          Here&apos;s what&apos;s happening with Nganda Crib today.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-200 p-7 rounded-sm animate-pulse h-32" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <StatCard label="Total Orders"   value={orders.length}  icon={Package} />
          <StatCard label="Pending Orders" value={pendingOrders}  icon={ShoppingBag} accent="text-amber-600" />
          <StatCard label="Pending Reviews" value={pendingReviews} icon={Star}    accent="text-amber-600" />
          <StatCard
            label="Revenue (KES)"
            value={totalRevenue > 0 ? totalRevenue.toLocaleString() : "—"}
            icon={TrendingUp}
          />
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm uppercase tracking-[0.2em]">
            Recent Orders
          </h3>
          <Link
            href="/admin/orders"
            className="text-[10px] font-bold uppercase tracking-widest text-amber-700 hover:text-amber-800 transition-colors"
          >
            View All
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="py-16 text-center">
            <Package size={40} className="text-slate-200 mx-auto mb-4" strokeWidth={1} />
            <p className="text-slate-400 text-sm">No orders yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between px-7 py-4 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-900 text-sm">{order.userName}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    {order.items.length} item{order.items.length !== 1 ? "s" : ""}{" "}
                    &middot; KES {order.total.toLocaleString()}
                  </p>
                </div>
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${
                    order.status === "pending"
                      ? "bg-amber-100 text-amber-700"
                      : order.status === "processing"
                        ? "bg-blue-100 text-blue-700"
                        : order.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Link
          href="/admin/orders"
          className="group bg-slate-900 text-white p-8 rounded-sm flex items-center justify-between hover:bg-amber-700 transition-colors duration-300"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 group-hover:text-amber-100 mb-2 font-bold transition-colors">
              Manage
            </p>
            <h3 className="text-xl font-author">Orders</h3>
          </div>
          <Package size={28} strokeWidth={1} className="opacity-30" />
        </Link>
        <Link
          href="/admin/reviews"
          className="group bg-white border border-slate-200 p-8 rounded-sm flex items-center justify-between hover:border-amber-300 transition-colors duration-300"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2 font-bold">
              Manage
            </p>
            <h3 className="text-xl font-author text-slate-900">Reviews</h3>
          </div>
          <Star size={28} strokeWidth={1} className="text-slate-200" />
        </Link>
        <Link
          href="/admin/users"
          className="group bg-white border border-slate-200 p-8 rounded-sm flex items-center justify-between hover:border-amber-300 transition-colors duration-300"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2 font-bold">
              Manage
            </p>
            <h3 className="text-xl font-author text-slate-900">Users</h3>
          </div>
          <Users size={28} strokeWidth={1} className="text-slate-200" />
        </Link>
      </div>
    </div>
  );
}

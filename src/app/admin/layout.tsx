"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Package,
  Star,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ShoppingBag,
  Users,
  FolderOpen,
  Shield,
  Crown,
  Inbox,
} from "lucide-react";

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ElementType;
  superadminOnly?: boolean;
}

const sidebarItems: SidebarItem[] = [
  { label: "Dashboard",  href: "/admin",            icon: LayoutDashboard },
  { label: "Products",   href: "/admin/products",   icon: ShoppingBag },
  { label: "Projects",   href: "/admin/projects",   icon: FolderOpen },
  { label: "Orders",     href: "/admin/orders",     icon: Package },
  { label: "Reviews",    href: "/admin/reviews",    icon: Star },
  { label: "Enquiries",  href: "/admin/enquiries",  icon: Inbox },
  { label: "Users",      href: "/admin/users",      icon: Users, superadminOnly: true },
];

const ROLE_BADGE: Record<
  string,
  { label: string; color: string; icon: React.ElementType }
> = {
  superadmin: { label: "Super Admin", color: "text-amber-400", icon: Crown },
  admin: { label: "Admin", color: "text-blue-400", icon: Shield },
  customer: { label: "Customer", color: "text-slate-400", icon: Users },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isSuperAdmin = user?.role === "superadmin";
  const hasAdminAccess = user?.role === "superadmin" || user?.role === "admin";
  const [enquiryCount, setEnquiryCount] = useState(0);

  useEffect(() => {
    if (!isLoading && !hasAdminAccess) {
      router.replace("/auth/login");
    }
  }, [user, isLoading, router, hasAdminAccess]);

  useEffect(() => {
    if (!hasAdminAccess || isLoading) return;
    const token = typeof window !== "undefined" ? localStorage.getItem("nganda-token") : null;
    const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};
    fetch("/api/admin/notifications", { headers })
      .then((r) => r.json())
      .then((d) => setEnquiryCount(d.total ?? 0))
      .catch(() => {});
  }, [hasAdminAccess, isLoading]);

  if (isLoading || !hasAdminAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-[11px] uppercase tracking-[0.3em]">
            Verifying access…
          </p>
        </div>
      </div>
    );
  }

  const roleMeta = ROLE_BADGE[user!.role] ?? ROLE_BADGE.admin;
  const RoleIcon = roleMeta.icon;

  const visibleItems = sidebarItems.filter(
    (item) => !item.superadminOnly || isSuperAdmin,
  );

  return (
    <div className="h-screen overflow-hidden flex bg-slate-50">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-slate-900 text-white z-40 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:relative lg:translate-x-0 lg:z-auto lg:shrink-0 overflow-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="p-7 border-b border-slate-800 flex items-center justify-between">
          <div>
            <Image
              src="/assets/ngandalogo.png"
              alt="Nganda Crib"
              width={110}
              height={40}
              className="brightness-0 invert"
            />
            <p className="text-[9px] text-amber-400 uppercase tracking-[0.3em] font-bold mt-2">
              Admin Panel
            </p>
          </div>
          <button
            className="lg:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Admin Info */}
        <div className="px-7 py-5 border-b border-slate-800">
          <p className="text-[9px] text-slate-500 uppercase tracking-widest font-bold mb-1">
            Signed in as
          </p>
          <p className="text-sm font-bold text-white truncate">{user!.name}</p>
          <p className="text-[10px] text-slate-400 truncate mb-2">
            {user!.email}
          </p>
          <div className={`inline-flex items-center gap-1.5 ${roleMeta.color}`}>
            <RoleIcon size={11} />
            <span className="text-[9px] font-black uppercase tracking-widest">
              {roleMeta.label}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 ">
          {visibleItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-3 px-4 py-3 rounded-sm text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-200 ${
                  isActive
                    ? "bg-amber-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={15} strokeWidth={isActive ? 2 : 1.5} />
                {item.label}
                {item.superadminOnly && (
                  <Crown size={9} className="opacity-50 shrink-0" />
                )}
                {item.href === "/admin/enquiries" && enquiryCount > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[8px] font-black min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                    {enquiryCount}
                  </span>
                )}
                {isActive && item.href !== "/admin/enquiries" && (
                  <ChevronRight size={12} className="ml-auto opacity-60" />
                )}
                {isActive && item.href === "/admin/enquiries" && enquiryCount === 0 && (
                  <ChevronRight size={12} className="ml-auto opacity-60" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 hover:text-white transition-colors rounded-sm hover:bg-slate-800"
          >
            <span className="text-[10px]">←</span> Back to Site
          </Link>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 hover:text-red-400 transition-colors rounded-sm hover:bg-slate-800"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4 shrink-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1">
            <h1 className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-900">
              {sidebarItems.find(
                (i) =>
                  i.href === pathname ||
                  (i.href !== "/admin" && pathname.startsWith(i.href)),
              )?.label ?? "Dashboard"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {isSuperAdmin && (
              <span className="hidden sm:flex items-center gap-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full border border-amber-200">
                <Crown size={9} /> Super Admin
              </span>
            )}
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold hidden sm:block">
              {new Date().toLocaleDateString("en-KE", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}

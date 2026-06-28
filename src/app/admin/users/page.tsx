"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Users,
  Plus,
  RefreshCw,
  Crown,
  Shield,
  User,
  Trash2,
  ChevronDown,
  X,
  Eye,
  EyeOff,
  Mail,
  Lock,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "motion/react";

type Role = "superadmin" | "admin" | "customer";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

const ROLE_META: Record<Role, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  superadmin: { label: "Super Admin", color: "text-amber-700",  bg: "bg-amber-50 border border-amber-200",   icon: Crown  },
  admin:      { label: "Admin",       color: "text-blue-700",   bg: "bg-blue-50 border border-blue-200",     icon: Shield },
  customer:   { label: "Customer",    color: "text-slate-600",  bg: "bg-slate-100 border border-slate-200",  icon: User   },
};

interface NewAdminForm {
  name:     string;
  email:    string;
  password: string;
  role:     "admin" | "customer";
}

export default function AdminUsers() {
  const { getAuthHeader, user: currentUser } = useAuth();
  const [users, setUsers]       = useState<UserRecord[]>([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState<"all" | Role>("all");
  const [showForm, setShowForm] = useState(false);
  const [showPw, setShowPw]     = useState(false);
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [form, setForm]         = useState<NewAdminForm>({ name: "", email: "", password: "", role: "admin" });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isSuperAdmin = currentUser?.role === "superadmin";

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/users", { headers: getAuthHeader() });
      if (res.ok) setUsers(await res.json());
    } catch {}
    setLoading(false);
  }, [getAuthHeader]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setFormError("All fields are required.");
      return;
    }
    if (form.password.length < 6) {
      setFormError("Password must be at least 6 characters.");
      return;
    }
    setFormLoading(true);
    try {
      const res = await fetch("/api/users", {
        method:  "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body:    JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setFormError(data.error ?? "Failed to create user."); return; }
      setUsers((prev) => [data, ...prev]);
      setForm({ name: "", email: "", password: "", role: "admin" });
      setShowForm(false);
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setFormLoading(false);
    }
  };

  const updateRole = async (id: string, role: Role) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    await fetch(`/api/users/${id}`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body:    JSON.stringify({ role }),
    });
  };

  const deleteUser = async (id: string) => {
    setDeletingId(id);
    const res = await fetch(`/api/users/${id}`, { method: "DELETE", headers: getAuthHeader() });
    if (res.ok) setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeletingId(null);
  };

  const filtered = filter === "all" ? users : users.filter((u) => u.role === filter);

  const counts = {
    all:        users.length,
    superadmin: users.filter((u) => u.role === "superadmin").length,
    admin:      users.filter((u) => u.role === "admin").length,
    customer:   users.filter((u) => u.role === "customer").length,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-author text-slate-900 mb-1">Users</h2>
          <p className="text-slate-400 text-sm">
            {users.length} registered user{users.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={fetchUsers} className="p-2 text-slate-400 hover:text-slate-700 transition-colors" aria-label="Refresh">
            <RefreshCw size={16} />
          </button>
          {isSuperAdmin && (
            <button
              onClick={() => setShowForm((v) => !v)}
              className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors rounded-sm"
            >
              <Plus size={14} /> Add User
            </button>
          )}
        </div>
      </div>

      {/* Add User Form */}
      <AnimatePresence>
        {showForm && isSuperAdmin && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-slate-200 rounded-sm p-7">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900 uppercase tracking-[0.2em] text-[11px]">
                  Create New User
                </h3>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={createUser} className="grid sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">Full Name</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full border border-slate-200 pl-10 pr-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">Email</label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="user@example.com"
                      className="w-full border border-slate-200 pl-10 pr-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type={showPw ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                      placeholder="Min 6 characters"
                      className="w-full border border-slate-200 pl-10 pr-10 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                    <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                      {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                {/* Role */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">Role</label>
                  <div className="relative">
                    <select
                      value={form.role}
                      onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as "admin" | "customer" }))}
                      className="w-full appearance-none border border-slate-200 px-4 py-3 pr-9 text-sm text-slate-800 focus:outline-none focus:border-amber-500 transition-colors bg-white cursor-pointer"
                    >
                      <option value="admin">Admin</option>
                      <option value="customer">Customer</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {formError && (
                  <div className="sm:col-span-2">
                    <p className="text-red-600 text-xs font-medium bg-red-50 border border-red-200 px-4 py-3">
                      {formError}
                    </p>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="bg-slate-900 text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors disabled:opacity-50 rounded-sm"
                  >
                    {formLoading ? "Creating…" : "Create User"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "superadmin", "admin", "customer"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all duration-200 ${
              filter === f
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-500 hover:border-slate-400"
            }`}
          >
            {f === "all" ? `All (${counts.all})` : `${f} (${counts[f]})`}
          </button>
        ))}
      </div>

      {/* Users List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-sm h-20 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm py-24 flex flex-col items-center">
          <Users size={44} className="text-slate-200 mb-4" strokeWidth={1} />
          <p className="text-slate-400 text-sm uppercase tracking-widest">No users found</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
          <div className="divide-y divide-slate-100">
            {filtered.map((u) => {
              const meta = ROLE_META[u.role];
              const RoleIcon = meta.icon;
              const isCurrentUser = u.id === currentUser?.id;
              const isSuperAdminUser = u.role === "superadmin";

              return (
                <div key={u.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 gap-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                      <RoleIcon size={16} className={meta.color} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-slate-900 text-sm truncate">{u.name}</p>
                        {isCurrentUser && (
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">(you)</span>
                        )}
                      </div>
                      <p className="text-slate-400 text-xs truncate">{u.email}</p>
                      <p className="text-slate-300 text-[10px] mt-0.5">
                        Joined {new Date(u.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-full ${meta.bg} ${meta.color}`}>
                      <RoleIcon size={9} /> {meta.label}
                    </span>

                    {isSuperAdmin && !isCurrentUser && !isSuperAdminUser && (
                      <div className="relative">
                        <select
                          value={u.role}
                          onChange={(e) => updateRole(u.id, e.target.value as Role)}
                          className="appearance-none bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-2 pr-7 rounded-sm cursor-pointer focus:outline-none"
                        >
                          <option value="admin">Admin</option>
                          <option value="customer">Customer</option>
                        </select>
                        <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      </div>
                    )}

                    {isSuperAdmin && !isCurrentUser && !isSuperAdminUser && (
                      <button
                        onClick={() => deleteUser(u.id)}
                        disabled={deletingId === u.id}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors disabled:opacity-40"
                        aria-label="Delete user"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

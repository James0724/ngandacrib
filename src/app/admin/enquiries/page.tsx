"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Calendar, Phone, Mail, MessageSquare, CheckCircle, XCircle,
  Clock, ChevronDown, Trash2, RefreshCw,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────

interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate?: string;
  notes?: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
}

interface Callback {
  id: string;
  name: string;
  phone: string;
  status: string;
  adminNotes?: string;
  createdAt: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  adminReply?: string;
  createdAt: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-KE", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

const APPT_STATUS: Record<string, { label: string; color: string; bg: string }> = {
  new:       { label: "New",       color: "text-blue-700",   bg: "bg-blue-50 border-blue-200" },
  contacted: { label: "Contacted", color: "text-amber-700",  bg: "bg-amber-50 border-amber-200" },
  confirmed: { label: "Confirmed", color: "text-emerald-700",bg: "bg-emerald-50 border-emerald-200" },
  done:      { label: "Done",      color: "text-slate-600",  bg: "bg-slate-100 border-slate-200" },
  cancelled: { label: "Cancelled", color: "text-red-700",    bg: "bg-red-50 border-red-200" },
};

function Badge({ status, map }: { status: string; map: Record<string, { label: string; color: string; bg: string }> }) {
  const cfg = map[status] ?? map.new ?? { label: status, color: "text-slate-600", bg: "bg-slate-100 border-slate-200" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest border rounded-full ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

// ─── Tab: Appointments ───────────────────────────────────────────────────────

function AppointmentsTab({ authHeader }: { authHeader: Record<string, string> }) {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/appointments", { headers: authHeader });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [authHeader]);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/appointments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeader },
      body: JSON.stringify({ status }),
    });
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const del = async (id: string) => {
    if (!confirm("Delete this appointment?")) return;
    await fetch(`/api/appointments/${id}`, { method: "DELETE", headers: authHeader });
    setItems((prev) => prev.filter((a) => a.id !== id));
  };

  if (loading) return <div className="py-12 text-center"><div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" /></div>;

  if (items.length === 0) return (
    <div className="text-center py-16 text-slate-400">
      <Calendar size={36} className="mx-auto mb-3 opacity-30" />
      <p className="text-sm">No appointments yet</p>
    </div>
  );

  return (
    <div className="space-y-3">
      {items.map((a) => (
        <div key={a.id} className="bg-white border border-slate-200 overflow-hidden">
          <div
            className="flex flex-wrap gap-4 items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
            onClick={() => setExpanded(expanded === a.id ? null : a.id)}
          >
            <div className="flex flex-wrap items-center gap-5">
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Client</p>
                <p className="text-sm font-semibold text-slate-900">{a.name}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Service</p>
                <p className="text-sm text-slate-700">{a.serviceType}</p>
              </div>
              {a.preferredDate && (
                <div>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Date</p>
                  <p className="text-sm text-slate-700">{a.preferredDate}</p>
                </div>
              )}
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Received</p>
                <p className="text-sm text-slate-500">{fmt(a.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge status={a.status} map={APPT_STATUS} />
              <ChevronDown size={14} className={`text-slate-400 transition-transform ${expanded === a.id ? "rotate-180" : ""}`} />
            </div>
          </div>

          {expanded === a.id && (
            <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600"><Mail size={13} />{a.email}</div>
                <div className="flex items-center gap-2 text-slate-600"><Phone size={13} />{a.phone}</div>
                {a.notes && <div className="flex items-start gap-2 text-slate-600 sm:col-span-1"><MessageSquare size={13} className="mt-0.5 shrink-0" />{a.notes}</div>}
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                <span className="text-[9px] uppercase tracking-widest font-bold text-slate-400 self-center mr-2">
                  Update Status:
                </span>
                {Object.entries(APPT_STATUS).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => updateStatus(a.id, key)}
                    className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest border transition-colors ${
                      a.status === key ? `${cfg.bg} ${cfg.color}` : "border-slate-200 text-slate-500 hover:border-slate-400"
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
                <button
                  onClick={() => del(a.id)}
                  className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 transition-colors"
                >
                  <Trash2 size={10} /> Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Callbacks ──────────────────────────────────────────────────────────

function CallbacksTab({ authHeader }: { authHeader: Record<string, string> }) {
  const [items, setItems] = useState<Callback[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/callbacks", { headers: authHeader });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [authHeader]);

  useEffect(() => { load(); }, [load]);

  const markCalled = async (id: string) => {
    await fetch(`/api/callbacks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeader },
      body: JSON.stringify({ status: "called" }),
    });
    setItems((prev) => prev.map((c) => (c.id === id ? { ...c, status: "called" } : c)));
  };

  const del = async (id: string) => {
    if (!confirm("Delete this callback request?")) return;
    await fetch(`/api/callbacks/${id}`, { method: "DELETE", headers: authHeader });
    setItems((prev) => prev.filter((c) => c.id !== id));
  };

  if (loading) return <div className="py-12 text-center"><div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" /></div>;

  if (items.length === 0) return (
    <div className="text-center py-16 text-slate-400">
      <Phone size={36} className="mx-auto mb-3 opacity-30" />
      <p className="text-sm">No callback requests yet</p>
    </div>
  );

  return (
    <div className="space-y-2">
      {items.map((c) => (
        <div
          key={c.id}
          className={`bg-white border flex flex-wrap items-center justify-between gap-4 px-5 py-4 ${
            c.status === "pending" ? "border-amber-200" : "border-slate-200"
          }`}
        >
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Name</p>
              <p className="text-sm font-semibold text-slate-900">{c.name}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Phone</p>
              <p className="text-sm font-mono text-slate-700">{c.phone}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Received</p>
              <p className="text-sm text-slate-500">{fmt(c.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest border rounded-full ${
              c.status === "pending"
                ? "bg-amber-50 border-amber-200 text-amber-700"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
            }`}>
              {c.status === "pending" ? <Clock size={9} className="mr-1" /> : <CheckCircle size={9} className="mr-1" />}
              {c.status}
            </span>
            {c.status === "pending" && (
              <button
                onClick={() => markCalled(c.id)}
                className="flex items-center gap-1 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle size={9} /> Mark Called
              </button>
            )}
            <button
              onClick={() => del(c.id)}
              className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
              aria-label="Delete"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Tab: Messages ───────────────────────────────────────────────────────────

function MessagesTab({ authHeader }: { authHeader: Record<string, string> }) {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/contact", { headers: authHeader });
    const data = await res.json();
    setItems(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [authHeader]);

  useEffect(() => { load(); }, [load]);

  const markRead = async (id: string) => {
    await fetch(`/api/contact/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeader },
      body: JSON.stringify({ read: true }),
    });
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
  };

  const del = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/contact/${id}`, { method: "DELETE", headers: authHeader });
    setItems((prev) => prev.filter((m) => m.id !== id));
  };

  if (loading) return <div className="py-12 text-center"><div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" /></div>;

  if (items.length === 0) return (
    <div className="text-center py-16 text-slate-400">
      <MessageSquare size={36} className="mx-auto mb-3 opacity-30" />
      <p className="text-sm">No messages yet</p>
    </div>
  );

  return (
    <div className="space-y-3">
      {items.map((m) => (
        <div
          key={m.id}
          className={`bg-white border overflow-hidden ${!m.read ? "border-blue-200" : "border-slate-200"}`}
        >
          <div
            className="flex flex-wrap gap-4 items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
            onClick={() => {
              setExpanded(expanded === m.id ? null : m.id);
              if (!m.read) markRead(m.id);
            }}
          >
            <div className="flex flex-wrap items-center gap-5">
              {!m.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />}
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">From</p>
                <p className="text-sm font-semibold text-slate-900">{m.name}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Email</p>
                <p className="text-sm text-slate-600">{m.email}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Received</p>
                <p className="text-sm text-slate-500">{fmt(m.createdAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!m.read
                ? <span className="inline-flex items-center px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest border rounded-full bg-blue-50 border-blue-200 text-blue-700">Unread</span>
                : <span className="inline-flex items-center px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest border rounded-full bg-slate-100 border-slate-200 text-slate-500">Read</span>
              }
              <ChevronDown size={14} className={`text-slate-400 transition-transform ${expanded === m.id ? "rotate-180" : ""}`} />
            </div>
          </div>

          {expanded === m.id && (
            <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-5 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{m.message}</p>
              <div className="flex justify-end">
                <button
                  onClick={() => del(m.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 transition-colors"
                >
                  <Trash2 size={10} /> Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

type Tab = "appointments" | "callbacks" | "messages";

export default function EnquiriesPage() {
  const { getAuthHeader } = useAuth();
  const [tab, setTab] = useState<Tab>("appointments");
  const [counts, setCounts] = useState({ appointments: 0, callbacks: 0, messages: 0 });
  const authHeader = getAuthHeader();

  useEffect(() => {
    fetch("/api/admin/notifications", { headers: authHeader })
      .then((r) => r.json())
      .then((d) => setCounts({ appointments: d.appointments ?? 0, callbacks: d.callbacks ?? 0, messages: d.messages ?? 0 }))
      .catch(() => {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const TABS: { key: Tab; label: string; icon: React.ElementType; count: number }[] = [
    { key: "appointments", label: "Appointments", icon: Calendar, count: counts.appointments },
    { key: "callbacks",    label: "Callbacks",    icon: Phone,    count: counts.callbacks },
    { key: "messages",     label: "Messages",     icon: MessageSquare, count: counts.messages },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-light text-slate-900">Enquiries</h2>
          <p className="text-slate-500 text-sm mt-1">
            Appointments, callback requests, and contact messages
          </p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-slate-500 border border-slate-200 hover:border-slate-400 transition-colors"
        >
          <RefreshCw size={11} /> Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-0">
        {TABS.map(({ key, label, icon: Icon, count }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-5 py-3.5 text-[10px] font-bold uppercase tracking-widest border-b-2 -mb-px transition-colors ${
              tab === key
                ? "border-amber-600 text-amber-700"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Icon size={13} />
            {label}
            {count > 0 && (
              <span className="bg-red-500 text-white text-[8px] font-black min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {tab === "appointments" && <AppointmentsTab authHeader={authHeader} />}
        {tab === "callbacks"    && <CallbacksTab    authHeader={authHeader} />}
        {tab === "messages"     && <MessagesTab     authHeader={authHeader} />}
      </div>
    </div>
  );
}

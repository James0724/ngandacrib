"use client";

import { useEffect, useState, useCallback } from "react";
import { Star, CheckCircle, XCircle, MessageSquare, RefreshCw } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
  adminReply?: string;
}

export default function AdminReviews() {
  const { getAuthHeader } = useAuth();
  const [reviews, setReviews]     = useState<Review[]>([]);
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [filter, setFilter]       = useState<"all" | "pending" | "approved">("all");
  const [loading, setLoading]     = useState(true);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reviews?all=true", { headers: getAuthHeader() });
      if (res.ok) setReviews(await res.json());
    } catch {}
    setLoading(false);
  }, [getAuthHeader]);

  useEffect(() => { fetchReviews(); }, [fetchReviews]);

  const approve = async (id: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, approved: true } : r)));
    await fetch(`/api/reviews/${id}`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body:    JSON.stringify({ approved: true }),
    });
  };

  const deleteReview = async (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    await fetch(`/api/reviews/${id}`, { method: "DELETE", headers: getAuthHeader() });
  };

  const submitReply = async (id: string) => {
    if (!replyText.trim()) return;
    const reply = replyText.trim();
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, adminReply: reply } : r)),
    );
    setReplyingId(null);
    setReplyText("");
    await fetch(`/api/reviews/${id}`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body:    JSON.stringify({ adminReply: reply }),
    });
  };

  const filtered =
    filter === "all"
      ? reviews
      : filter === "pending"
        ? reviews.filter((r) => !r.approved)
        : reviews.filter((r) => r.approved);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-author text-slate-900 mb-1">Reviews</h2>
          <p className="text-slate-400 text-sm">
            {reviews.filter((r) => !r.approved).length} pending approval
          </p>
        </div>
        <button onClick={fetchReviews} className="p-2 text-slate-400 hover:text-slate-700 transition-colors" aria-label="Refresh">
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all duration-200 ${
              filter === f
                ? "bg-slate-900 text-white"
                : "bg-white border border-slate-200 text-slate-500 hover:border-slate-400"
            }`}
          >
            {f === "all"
              ? `All (${reviews.length})`
              : f === "pending"
                ? `Pending (${reviews.filter((r) => !r.approved).length})`
                : `Approved (${reviews.filter((r) => r.approved).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-sm h-32 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm py-24 flex flex-col items-center">
          <Star size={44} className="text-slate-200 mb-4" strokeWidth={1} />
          <p className="text-slate-400 text-sm uppercase tracking-widest">No reviews found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <div
              key={review.id}
              className={`bg-white border rounded-sm overflow-hidden ${
                !review.approved ? "border-amber-200" : "border-slate-200"
              }`}
            >
              <div className="px-6 py-5">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <p className="font-bold text-slate-900">{review.userName}</p>
                      {!review.approved ? (
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full">
                          Pending
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-green-100 text-green-700 rounded-full">
                          Published
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs">
                      {new Date(review.date).toLocaleDateString("en-KE", {
                        day: "numeric", month: "long", year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        className={star <= review.rating ? "fill-amber-500 text-amber-500" : "text-slate-200"}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed italic mb-4">
                  &ldquo;{review.comment}&rdquo;
                </p>

                {review.adminReply && (
                  <div className="bg-slate-50 border-l-2 border-amber-400 pl-4 py-3 mb-4">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-amber-600 mb-1">Admin Reply</p>
                    <p className="text-slate-600 text-sm">{review.adminReply}</p>
                  </div>
                )}

                {replyingId === review.id && (
                  <div className="mb-4 space-y-3">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows={3}
                      placeholder="Write your reply..."
                      className="w-full border border-slate-200 p-3.5 text-sm text-slate-700 placeholder:text-slate-300 focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => submitReply(review.id)}
                        disabled={!replyText.trim()}
                        className="bg-slate-900 text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors disabled:opacity-40"
                      >
                        Post Reply
                      </button>
                      <button
                        onClick={() => { setReplyingId(null); setReplyText(""); }}
                        className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-700 px-3 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100">
                  {!review.approved && (
                    <button
                      onClick={() => approve(review.id)}
                      className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green-700 hover:text-green-800 transition-colors"
                    >
                      <CheckCircle size={14} /> Approve
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setReplyingId(replyingId === review.id ? null : review.id);
                      setReplyText(review.adminReply ?? "");
                    }}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-amber-700 transition-colors"
                  >
                    <MessageSquare size={14} />
                    {review.adminReply ? "Edit Reply" : "Reply"}
                  </button>
                  <button
                    onClick={() => deleteReview(review.id)}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-red-500 transition-colors ml-auto"
                  >
                    <XCircle size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

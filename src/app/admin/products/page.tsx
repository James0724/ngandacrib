"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import {
  Plus,
  X,
  Pencil,
  Trash2,
  Loader2,
  ImagePlus,
  PackageX,
  Check,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { useToast } from "@/components/ui/Toast";

/* ─── Types ─────────────────────────────────────────────────────────────── */
interface ProductImage {
  url: string;
  publicId: string;
  isCover: boolean;
}

interface ProductProperty {
  key: string;
  value: string;
}

interface ApiProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  buyingPrice: number;
  img: string;
  images: ProductImage[];
  properties: ProductProperty[];
  quantity: number;
  inStock: boolean;
  featured: boolean;
}

interface ImageSlot {
  previewUrl: string;
  file?: File;
  url?: string;
  publicId?: string;
}

/* ─── Zod schema (images handled separately) ────────────────────────────── */
const schema = z.object({
  name:        z.string().min(2, "Name must be at least 2 characters").max(120),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category:    z.enum(PRODUCT_CATEGORIES),
  price:       z.coerce.number().min(1, "Price must be at least KES 1"),
  buyingPrice: z.coerce.number().min(0, "Buying price cannot be negative").default(0),
  quantity:    z.coerce.number().int("Quantity must be a whole number").min(0, "Quantity cannot be negative").default(0),
  featured:    z.boolean().default(false),
});

type FormValues = z.infer<typeof schema>;

/* ─── Image Uploader ─────────────────────────────────────────────────────── */
function ImageUploader({
  slots,
  onChange,
  slotsError,
}: {
  slots: ImageSlot[];
  onChange: (slots: ImageSlot[]) => void;
  slotsError?: string;
}) {
  const fileInputsRef = useRef<(HTMLInputElement | null)[]>([null, null, null]);

  const handleFile = (file: File, slot: number) => {
    const existing = slots[slot];
    if (existing?.previewUrl && existing.file) {
      URL.revokeObjectURL(existing.previewUrl);
    }
    const previewUrl = URL.createObjectURL(file);
    const next = [...slots];
    next[slot] = { previewUrl, file };
    onChange(next);
  };

  const remove = (slot: number) => {
    const s = slots[slot];
    if (s?.file && s.previewUrl) URL.revokeObjectURL(s.previewUrl);
    const next = [...slots];
    next.splice(slot, 1);
    onChange(next);
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {[0, 1, 2].map((slot) => {
          const s = slots[slot];
          const locked = slot > 0 && !slots[slot - 1]?.previewUrl;

          return (
            <div key={slot}>
              {s?.previewUrl ? (
                <div className="relative aspect-square group">
                  <Image
                    src={s.previewUrl}
                    alt={`Product image ${slot + 1}`}
                    fill
                    className="object-cover rounded-sm"
                    sizes="180px"
                    unoptimized={!!s.file}
                  />
                  {s.file && (
                    <div className="absolute inset-0 border-2 border-amber-400 rounded-sm pointer-events-none" />
                  )}
                  <button
                    type="button"
                    onClick={() => remove(slot)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <X size={11} />
                  </button>
                  <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-amber-600 text-white px-1.5 py-0.5 font-bold uppercase tracking-wider rounded-sm">
                    {slot === 0 ? "Cover" : `${slot + 1}`}
                  </span>
                  {s.file && (
                    <span className="absolute top-1.5 left-1.5 text-[9px] bg-blue-600 text-white px-1.5 py-0.5 font-bold uppercase tracking-wider rounded-sm">
                      New
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputsRef.current[slot]?.click()}
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-end justify-center pb-8 transition-opacity"
                    title="Replace image"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => fileInputsRef.current[slot]?.click()}
                  className={`aspect-square w-full border-2 border-dashed rounded-sm flex flex-col items-center justify-center gap-2 transition-colors
                    ${locked ? "border-slate-100 bg-slate-50 cursor-not-allowed opacity-40" : "border-slate-200 hover:border-amber-500 hover:bg-amber-50 cursor-pointer"}`}
                >
                  <ImagePlus size={20} className="text-slate-400" />
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider font-bold">
                    {slot === 0 ? "Cover *" : `Image ${slot + 1}`}
                  </span>
                </button>
              )}
              <input
                ref={(el) => { fileInputsRef.current[slot] = el; }}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file, slot);
                  e.target.value = "";
                }}
              />
            </div>
          );
        })}
      </div>
      {slotsError && (
        <p className="text-red-500 text-[10px] mt-2 font-medium">{slotsError}</p>
      )}
      <p className="text-[10px] text-slate-400 mt-2">
        JPEG / PNG / WebP · max 10 MB · cover image shown in product cards ·
        <span className="text-blue-500"> new images upload on save</span>
      </p>
    </div>
  );
}

/* ─── Product Form Modal ─────────────────────────────────────────────────── */
function ProductFormModal({
  isOpen,
  onClose,
  onSaved,
  editing,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSaved: (product: ApiProduct) => void;
  editing: ApiProduct | null;
}) {
  const toast = useToast();
  const [imageSlots, setImageSlots] = useState<ImageSlot[]>([]);
  const [slotsError, setSlotsError] = useState<string | undefined>();
  const [properties, setProperties] = useState<ProductProperty[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: { quantity: 0, buyingPrice: 0, featured: false },
  });

  useEffect(() => {
    if (isOpen) {
      if (editing) {
        reset({
          name:        editing.name,
          description: editing.description,
          category:    editing.category as FormValues["category"],
          price:       editing.price,
          buyingPrice: editing.buyingPrice ?? 0,
          quantity:    editing.quantity ?? 0,
          featured:    editing.featured,
        });
        setImageSlots(
          editing.images.map((img) => ({
            previewUrl: img.url,
            url: img.url,
            publicId: img.publicId,
          })),
        );
        setProperties(editing.properties ?? []);
      } else {
        reset({ quantity: 0, buyingPrice: 0, featured: false });
        setImageSlots([]);
        setProperties([]);
      }
      setSlotsError(undefined);
    }
  }, [isOpen, editing, reset]);

  // Revoke blob URLs on close
  useEffect(() => {
    if (!isOpen) {
      imageSlots.forEach((s) => {
        if (s.file && s.previewUrl) URL.revokeObjectURL(s.previewUrl);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const deleteFromCloudinary = async (publicId: string) => {
    await fetch("/api/upload/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId }),
    }).catch(() => {});
  };

  const onSubmit = async (data: FormValues) => {
    const filled = imageSlots.filter((s) => s.previewUrl);
    if (filled.length === 0) {
      setSlotsError("Upload at least one image");
      return;
    }
    setSlotsError(undefined);
    setSubmitting(true);

    // Upload pending files
    const newlyUploadedIds: string[] = [];
    const finalSlots: { url: string; publicId: string }[] = [];

    for (const slot of filled) {
      if (slot.url && slot.publicId) {
        finalSlots.push({ url: slot.url, publicId: slot.publicId });
      } else if (slot.file) {
        try {
          const fd = new FormData();
          fd.append("file", slot.file);
          fd.append("folder", "ngandacrib/products");
          const res = await fetch("/api/upload", { method: "POST", body: fd });
          const upload = await res.json();
          if (!res.ok) throw new Error(upload.error ?? "Upload failed");
          finalSlots.push({ url: upload.url, publicId: upload.publicId });
          newlyUploadedIds.push(upload.publicId);
        } catch (err) {
          for (const id of newlyUploadedIds) await deleteFromCloudinary(id);
          toast.error(err instanceof Error ? err.message : "Image upload failed");
          setSubmitting(false);
          return;
        }
      }
    }

    const images: ProductImage[] = finalSlots.map((s, i) => ({
      url: s.url,
      publicId: s.publicId,
      isCover: i === 0,
    }));

    // Save product
    const url = editing ? `/api/products/${editing.id}` : "/api/products";
    const method = editing ? "PUT" : "POST";
    const token = typeof window !== "undefined" ? localStorage.getItem("nganda-token") : null;
    const extraHeaders: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    const safeNum = (v: number, fallback = 0) => (isNaN(v) ? fallback : v);
    const payload = {
      ...data,
      price:       safeNum(data.price, 0),
      quantity:    safeNum(data.quantity, 0),
      buyingPrice: safeNum(data.buyingPrice, 0),
      images,
      properties,
    };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", ...extraHeaders },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      for (const id of newlyUploadedIds) await deleteFromCloudinary(id);
      const errBody = await res.json().catch(() => ({}));
      toast.error(errBody.error ?? "Failed to save product");
      setSubmitting(false);
      return;
    }

    // If editing, delete images that were removed
    if (editing) {
      const keptIds = new Set(finalSlots.map((s) => s.publicId));
      const removedIds = editing.images
        .map((img) => img.publicId)
        .filter((id) => !keptIds.has(id));
      for (const id of removedIds) await deleteFromCloudinary(id);
    }

    const saved = await res.json();
    onSaved(saved);
    setSubmitting(false);
    onClose();
  };

  const inputClass =
    "w-full border border-slate-200 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors rounded-sm";
  const labelClass =
    "block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600 mb-1.5";
  const errClass = "text-red-500 text-[10px] mt-1";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="form-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-[60]"
            onClick={onClose}
          />
          <motion.div
            key="form-panel"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ isolation: "isolate" }}
            className="fixed right-0 top-0 h-full w-full max-w-xl bg-white z-[61] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-7 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-black text-slate-900 uppercase tracking-[0.18em] text-[11px]">
                  {editing ? "Edit Product" : "Add Product"}
                </h2>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {editing
                    ? "Update product details"
                    : "Fill in product details to list on the shop"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex-1 overflow-y-auto px-7 py-6 space-y-5"
            >
              {/* Name */}
              <div>
                <label className={labelClass}>Product Name *</label>
                <input
                  {...register("name")}
                  placeholder="e.g. WPC Fluted Panels"
                  className={inputClass}
                />
                {errors.name && <p className={errClass}>{errors.name.message}</p>}
              </div>

              {/* Category + Price */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    {...register("category")}
                    className={`${inputClass} bg-white cursor-pointer`}
                  >
                    <option value="">Select…</option>
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className={errClass}>{errors.category.message}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Price (KES) *</label>
                  <input
                    {...register("price", { valueAsNumber: true })}
                    type="number"
                    min={1}
                    placeholder="e.g. 1500"
                    className={inputClass}
                  />
                  {errors.price && (
                    <p className={errClass}>{errors.price.message}</p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className={labelClass}>Description *</label>
                <textarea
                  {...register("description")}
                  rows={4}
                  placeholder="Describe the product — material, use case, dimensions, finish…"
                  className={`${inputClass} resize-none`}
                />
                {errors.description && (
                  <p className={errClass}>{errors.description.message}</p>
                )}
              </div>

              {/* Quantity + Buying Price + Featured */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Stock Quantity *</label>
                  <input
                    {...register("quantity", { valueAsNumber: true })}
                    type="number"
                    min={0}
                    step={1}
                    placeholder="e.g. 50"
                    className={inputClass}
                  />
                  {errors.quantity && <p className={errClass}>{errors.quantity.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>Buying Price (KES)</label>
                  <input
                    {...register("buyingPrice", { valueAsNumber: true })}
                    type="number"
                    min={0}
                    placeholder="e.g. 800"
                    className={inputClass}
                  />
                  {errors.buyingPrice && <p className={errClass}>{errors.buyingPrice.message}</p>}
                </div>
                <label className="col-span-2 flex items-center gap-3 cursor-pointer p-3 border border-slate-200 rounded-sm hover:border-amber-400 transition-colors">
                  <input
                    type="checkbox"
                    {...register("featured")}
                    className="w-4 h-4 accent-amber-600"
                  />
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    Featured on homepage
                  </span>
                </label>
              </div>

              {/* Images */}
              <div>
                <label className={labelClass}>Product Images * (1 – 3)</label>
                <ImageUploader
                  slots={imageSlots}
                  onChange={setImageSlots}
                  slotsError={slotsError}
                />
              </div>

              {/* Properties / Specifications */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className={labelClass}>Specifications</label>
                  <button
                    type="button"
                    onClick={() =>
                      setProperties((prev) => [...prev, { key: "", value: "" }])
                    }
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.15em] text-amber-700 hover:text-amber-900 transition-colors"
                  >
                    <Plus size={11} />
                    Add Row
                  </button>
                </div>

                {properties.length === 0 ? (
                  <p className="text-[10px] text-slate-300 italic">
                    No specifications added — they appear in the product detail view.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {properties.map((prop, i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <input
                          value={prop.key}
                          onChange={(e) =>
                            setProperties((prev) =>
                              prev.map((p, j) =>
                                j === i ? { ...p, key: e.target.value } : p,
                              ),
                            )
                          }
                          placeholder="e.g. Material"
                          className="flex-1 border border-slate-200 px-2.5 py-2 text-[12px] text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors rounded-sm"
                        />
                        <input
                          value={prop.value}
                          onChange={(e) =>
                            setProperties((prev) =>
                              prev.map((p, j) =>
                                j === i ? { ...p, value: e.target.value } : p,
                              ),
                            )
                          }
                          placeholder="e.g. Gypsum board"
                          className="flex-[2] border border-slate-200 px-2.5 py-2 text-[12px] text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-600 transition-colors rounded-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setProperties((prev) => prev.filter((_, j) => j !== i))
                          }
                          className="p-1.5 text-slate-300 hover:text-red-500 transition-colors shrink-0"
                          aria-label="Remove row"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[10px] text-slate-400 mt-2">
                  Key / value pairs shown as specs in the product detail modal.
                </p>
              </div>

              {/* Submit */}
              <div className="pt-2 pb-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-slate-900 text-white py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-amber-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Saving…
                    </>
                  ) : editing ? (
                    "Save Changes"
                  ) : (
                    "Add Product"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─── Delete Confirm ─────────────────────────────────────────────────────── */
function DeleteConfirm({
  product,
  onCancel,
  onConfirm,
}: {
  product: ApiProduct;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    await onConfirm();
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-sm shadow-2xl p-8 max-w-sm w-full text-center"
      >
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 size={20} className="text-red-600" />
        </div>
        <h3 className="font-black text-slate-900 mb-1">Delete Product?</h3>
        <p className="text-slate-500 text-sm mb-6 leading-relaxed">
          <span className="font-bold text-slate-700">{product.name}</span> will
          be permanently removed from the shop.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-slate-200 text-slate-700 py-3 text-[11px] font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors rounded-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 bg-red-600 text-white py-3 text-[11px] font-bold uppercase tracking-wider hover:bg-red-700 transition-colors rounded-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 size={13} className="animate-spin" /> : null}
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Page ──────────────────────────────────────────────────────────── */
export default function AdminProductsPage() {
  const toast    = useToast();
  const authHeader = (): Record<string, string> => {
    const t = typeof window !== "undefined" ? localStorage.getItem("nganda-token") : null;
    return t ? { Authorization: `Bearer ${t}` } : {};
  };
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ApiProduct | null>(null);
  const [deleting, setDeleting] = useState<ApiProduct | null>(null);
  const [filterCat, setFilterCat] = useState<string>("All");
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to fetch");
      setProducts(await res.json());
    } catch {
      if (!silent) {
        setProducts([]);
        toast.error("Failed to load products");
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const handleSaved = (product: ApiProduct) => {
    // Optimistic local update for instant feedback
    setProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      return exists
        ? prev.map((p) => (p.id === product.id ? product : p))
        : [product, ...prev];
    });
    setSaved(product.name);
    toast.success(`${product.name} saved successfully`);
    setTimeout(() => setSaved(null), 3000);
    // Background sync to ensure UI reflects actual DB values
    fetchProducts(true);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    const res = await fetch(`/api/products/${deleting.id}`, { method: "DELETE", headers: authHeader() });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== deleting.id));
      toast.success(`${deleting.name} deleted`);
    } else {
      toast.error("Failed to delete product");
    }
    setDeleting(null);
  };

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (p: ApiProduct) => { setEditing(p); setFormOpen(true); };

  const filtered =
    filterCat === "All" ? products : products.filter((p) => p.category === filterCat);

  const categories = [
    "All",
    ...PRODUCT_CATEGORIES.filter((c) => products.some((p) => p.category === c)),
  ];

  return (
    <>
      <div className="mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Products</h1>
            <p className="text-slate-500 text-sm mt-1">
              {products.length} product{products.length !== 1 ? "s" : ""} in the shop
            </p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] hover:bg-amber-700 transition-colors shrink-0"
          >
            <Plus size={14} />
            Add Product
          </button>
        </div>

        {/* Inline saved indicator (kept for accessibility, toast handles the notification) */}
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="fixed top-6 right-6 z-50 bg-green-600 text-white text-[11px] font-bold uppercase tracking-wider px-5 py-3 flex items-center gap-2 shadow-xl"
            >
              <Check size={14} /> {saved} saved
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Products", value: products.length.toString() },
            { label: "In Stock",       value: products.filter((p) => p.quantity > 0).length.toString() },
            { label: "Out of Stock",   value: products.filter((p) => p.quantity === 0).length.toString() },
            { label: "Featured",       value: products.filter((p) => p.featured).length.toString() },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-slate-100 p-5 rounded-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">
                {s.label}
              </p>
              <p className="text-2xl font-black text-slate-900 tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] border transition-colors rounded-sm ${
                filterCat === cat
                  ? "bg-slate-900 text-white border-slate-900"
                  : "border-slate-200 text-slate-600 hover:border-slate-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product list */}
        {loading ? (
          <div className="flex items-center justify-center py-24 gap-3 text-slate-400">
            <Loader2 size={20} className="animate-spin" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold">Loading products…</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-300">
            <PackageX size={48} strokeWidth={1} className="mb-4" />
            <p className="text-[11px] uppercase tracking-[0.3em] font-bold">No products found</p>
            <button
              onClick={openAdd}
              className="mt-5 text-amber-700 text-[11px] font-bold uppercase tracking-[0.2em] hover:underline"
            >
              Add your first product →
            </button>
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {["Product", "Category", "Price", "Qty", "Margin", "Featured", ""].map((h) => (
                    <th
                      key={h}
                      className="text-left text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 px-5 py-3 first:pl-5"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 shrink-0 bg-highlight overflow-hidden rounded-sm">
                          <Image
                            src={p.img}
                            alt={p.name}
                            fill
                            className="object-cover"
                            sizes="44px"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 text-[13px] truncate max-w-[180px]">
                            {p.name}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate max-w-[180px]">
                            {p.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] bg-amber-50 text-amber-700 px-2 py-1 rounded-sm">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono font-bold text-slate-800 text-[13px]">
                      KES {p.price.toLocaleString()}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full tabular-nums ${
                          p.quantity > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
                        }`}
                      >
                        {p.quantity > 0 ? p.quantity : "Out"}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono text-[12px] text-slate-600">
                      {p.buyingPrice > 0
                        ? `${Math.round(((p.price - p.buyingPrice) / p.price) * 100)}%`
                        : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="px-5 py-4">
                      {p.featured ? (
                        <span className="text-[9px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 px-2 py-1 rounded-full">
                          Featured
                        </span>
                      ) : (
                        <span className="text-slate-300 text-[11px]">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-2 hover:bg-slate-100 rounded-sm text-slate-500 hover:text-slate-900 transition-colors"
                          title="Edit"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleting(p)}
                          className="p-2 hover:bg-red-50 rounded-sm text-slate-400 hover:text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ProductFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSaved={handleSaved}
        editing={editing}
      />

      <AnimatePresence>
        {deleting && (
          <DeleteConfirm
            product={deleting}
            onCancel={() => setDeleting(null)}
            onConfirm={handleDelete}
          />
        )}
      </AnimatePresence>
    </>
  );
}

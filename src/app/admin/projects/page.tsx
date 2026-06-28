"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import {
  Plus,
  X,
  Pencil,
  Trash2,
  FolderOpen,
  RefreshCw,
  ImagePlus,
  Eye,
  EyeOff,
  Play,
  ImageIcon,
  Loader2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "@/context/AuthContext";

interface ProjectResource {
  type: "image" | "video";
  src: string;
  publicId?: string;
  title: string;
  category: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  siteLocation: string;
  coverImage: { url: string; publicId?: string };
  category: string;
  year?: string;
  resources: ProjectResource[];
  published: boolean;
  sortOrder: number;
  createdAt?: string;
}

interface FormState {
  title: string;
  description: string;
  siteLocation: string;
  category: string;
  year: string;
  published: boolean;
}

const EMPTY_FORM: FormState = {
  title: "", description: "", siteLocation: "", category: "", year: "", published: true,
};

const DRAFT_KEY = "nganda-project-draft";

export default function AdminProjects() {
  const { getAuthHeader } = useAuth();
  const [projects, setProjects]   = useState<Project[]>([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState<Project | null>(null);
  const [form, setForm]           = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving]       = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Cover image
  const [coverPreview, setCoverPreview]     = useState<string>("");
  const [coverUploading, setCoverUploading] = useState(false);
  const [coverData, setCoverData]           = useState<{ url: string; publicId?: string } | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Resources
  const [resources, setResources] = useState<ProjectResource[]>([]);
  const [newResource, setNewResource] = useState<{
    type: "image" | "video"; title: string; category: string; url: string; publicId?: string;
  }>({ type: "image", title: "", category: "", url: "" });
  const [resourceUploading, setResourceUploading] = useState(false);
  const resourceInputRef      = useRef<HTMLInputElement>(null);
  const resourceVideoInputRef = useRef<HTMLInputElement>(null);

  // Track Cloudinary assets uploaded in current form session (for orphan cleanup)
  const sessionUploads = useRef<string[]>([]);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects?all=true", { headers: getAuthHeader() });
      if (res.ok) setProjects(await res.json());
    } catch {}
    setLoading(false);
  }, [getAuthHeader]);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  // Lock body scroll while form is open
  useEffect(() => {
    document.body.style.overflow = showForm ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showForm]);

  // Restore draft from localStorage when opening create form
  const restoreDraft = () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      setForm(draft.form ?? EMPTY_FORM);
      setResources(draft.resources ?? []);
      if (draft.coverData) setCoverData(draft.coverData);
      if (draft.coverPreview) setCoverPreview(draft.coverPreview);
    } catch {}
  };

  // Persist form to localStorage as user types (create mode only)
  useEffect(() => {
    if (!showForm || editing) return;
    const draft = { form, resources, coverData, coverPreview: coverData?.url ?? "" };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [form, resources, coverData, showForm, editing]);

  const deleteFromCloudinary = useCallback(async (publicId: string) => {
    await fetch("/api/upload/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId }),
    }).catch(() => {});
  }, []);

  const uploadFile = async (file: File, folder: string): Promise<{ url: string; publicId: string } | null> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json();
        setFormError(data.error ?? "Upload failed.");
        return null;
      }
      const data = await res.json();
      return { url: data.url, publicId: data.publicId };
    } catch {
      return null;
    }
  };

  const handleCoverFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverPreview(URL.createObjectURL(file));
    setCoverUploading(true);
    const result = await uploadFile(file, "ngandacrib/projects/covers");
    if (result) {
      setCoverData(result);
      sessionUploads.current.push(result.publicId);
    } else {
      setFormError("Cover image upload failed.");
    }
    setCoverUploading(false);
  };

  const handleResourceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResourceUploading(true);
    const isVideo = file.type.startsWith("video/");
    const folder  = isVideo ? "ngandacrib/projects/videos" : "ngandacrib/projects/images";
    const result  = await uploadFile(file, folder);
    if (result) {
      setNewResource((r) => ({ ...r, url: result.url, publicId: result.publicId }));
      sessionUploads.current.push(result.publicId);
    } else {
      setFormError("Resource upload failed.");
    }
    setResourceUploading(false);
  };

  const addResource = () => {
    if (!newResource.url || !newResource.title.trim() || !newResource.category.trim()) return;
    setResources((r) => [...r, {
      type:     newResource.type,
      src:      newResource.url,
      publicId: newResource.publicId,
      title:    newResource.title.trim(),
      category: newResource.category.trim(),
    }]);
    setNewResource({ type: "image", title: "", category: "", url: "", publicId: undefined });
    if (resourceInputRef.current)      resourceInputRef.current.value = "";
    if (resourceVideoInputRef.current) resourceVideoInputRef.current.value = "";
  };

  const removeResource = (idx: number) => {
    setResources((r) => r.filter((_, i) => i !== idx));
  };

  // Cleanup all session uploads that were NOT saved into a resource or cover
  const cleanupOrphanUploads = useCallback(async (savedPublicIds: string[]) => {
    const saved = new Set(savedPublicIds);
    for (const id of sessionUploads.current) {
      if (!saved.has(id)) await deleteFromCloudinary(id);
    }
    sessionUploads.current = [];
  }, [deleteFromCloudinary]);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setCoverPreview("");
    setCoverData(null);
    setResources([]);
    setFormError("");
    sessionUploads.current = [];
    restoreDraft();
    setShowForm(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({
      title:        p.title,
      description:  p.description ?? "",
      siteLocation: p.siteLocation,
      category:     p.category,
      year:         p.year ?? "",
      published:    p.published,
    });
    setCoverPreview(p.coverImage.url);
    setCoverData(p.coverImage);
    setResources(p.resources);
    setFormError("");
    sessionUploads.current = [];
    setShowForm(true);
  };

  const cancelForm = useCallback(async () => {
    // Delete any uploads from this session that ended up not used
    const savedIds = [
      ...(coverData?.publicId ? [coverData.publicId] : []),
      ...resources.filter((r) => r.publicId).map((r) => r.publicId!),
    ];
    await cleanupOrphanUploads(savedIds);
    setShowForm(false);
    setEditing(null);
    setFormError("");
  }, [coverData, resources, cleanupOrphanUploads]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!form.title.trim() || !form.siteLocation.trim() || !form.category.trim()) {
      setFormError("Title, location and category are required.");
      return;
    }
    if (!editing && !coverData?.url) {
      setFormError("Please upload a cover image.");
      return;
    }

    setSaving(true);
    try {
      const body = {
        ...form,
        coverImage: coverData ?? editing?.coverImage,
        resources,
      };

      const url    = editing ? `/api/projects/${editing.id}` : "/api/projects";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body:    JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) { setFormError(data.error ?? "Failed to save project."); return; }

      // After successful save, clean up any session uploads not referenced in the saved data
      const savedIds = [
        ...(coverData?.publicId ? [coverData.publicId] : []),
        ...resources.filter((r) => r.publicId).map((r) => r.publicId!),
      ];
      await cleanupOrphanUploads(savedIds);

      // If project is a draft, also clean up ALL uploaded media (it won't be publicly visible)
      if (!form.published && !editing) {
        for (const id of savedIds) await deleteFromCloudinary(id);
      }

      localStorage.removeItem(DRAFT_KEY);

      if (editing) {
        setProjects((prev) => prev.map((p) => (p.id === editing.id ? data : p)));
      } else {
        setProjects((prev) => [data, ...prev]);
      }
      setShowForm(false);
      setEditing(null);
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (p: Project) => {
    const updated = { ...p, published: !p.published };
    setProjects((prev) => prev.map((x) => (x.id === p.id ? updated : x)));
    await fetch(`/api/projects/${p.id}`, {
      method:  "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body:    JSON.stringify({ published: !p.published }),
    });
  };

  const deleteProject = async (id: string) => {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    setDeletingId(id);
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE", headers: getAuthHeader() });
    if (res.ok) setProjects((prev) => prev.filter((p) => p.id !== id));
    setDeletingId(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-author text-slate-900 mb-1">Projects</h2>
          <p className="text-slate-400 text-sm">
            {projects.length} portfolio project{projects.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={fetchProjects} className="p-2 text-slate-400 hover:text-slate-700 transition-colors" aria-label="Refresh">
            <RefreshCw size={16} />
          </button>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors rounded-sm"
          >
            <Plus size={14} /> Add Project
          </button>
        </div>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 backdrop-blur-sm overflow-y-auto"
            style={{ WebkitOverflowScrolling: "touch" }}
            onClick={(e) => e.target === e.currentTarget && cancelForm()}
          >
            <motion.div
              initial={{ scale: 0.97, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white w-full max-w-2xl rounded-sm shadow-2xl my-8 mx-4"
            >
              <div className="flex items-center justify-between px-7 py-5 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-[0.2em]">
                  {editing ? "Edit Project" : "New Project"}
                </h3>
                <button onClick={cancelForm} className="text-slate-400 hover:text-slate-700 transition-colors">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-7 space-y-6">
                {/* Basic Info */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { label: "Project Title *", field: "title",        placeholder: "e.g. Rongai Residence 01" },
                    { label: "Site Location *", field: "siteLocation", placeholder: "e.g. Ongata Rongai, Kenya" },
                    { label: "Category *",      field: "category",     placeholder: "e.g. TV Unit Design" },
                    { label: "Year",            field: "year",         placeholder: "e.g. 2024" },
                  ].map(({ label, field, placeholder }) => (
                    <div key={field} className={field === "siteLocation" ? "sm:col-span-2" : ""}>
                      <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={form[field as keyof FormState] as string}
                        onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                        placeholder={placeholder}
                        className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  ))}

                  {/* Description — full width */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">
                      Project Description
                    </label>
                    <textarea
                      rows={3}
                      value={form.description}
                      onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                      placeholder="Brief overview of the project — scope, concept, materials used…"
                      className="w-full border border-slate-200 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Published toggle */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Visibility
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={form.published}
                      onClick={() => setForm((f) => ({ ...f, published: !f.published }))}
                      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                        form.published ? "bg-green-500" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                          form.published ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                    <span className={`text-sm font-bold ${form.published ? "text-green-600" : "text-slate-400"}`}>
                      {form.published ? "Published — visible on site" : "Draft — hidden from public"}
                    </span>
                  </div>
                </div>

                {/* Cover Image */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Cover Image {!editing && "*"}
                  </label>
                  <div className="flex items-start gap-4">
                    {coverPreview ? (
                      <div className="relative w-32 h-20 rounded-sm overflow-hidden bg-slate-100 shrink-0">
                        <Image src={coverPreview} alt="Cover" fill className="object-cover" sizes="128px" />
                        {coverUploading && (
                          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                            <Loader2 size={16} className="animate-spin text-amber-600" />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-32 h-20 rounded-sm bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center shrink-0">
                        <ImagePlus size={20} className="text-slate-300" />
                      </div>
                    )}
                    <div>
                      <input ref={coverInputRef} type="file" accept="image/*" onChange={handleCoverFile} className="hidden" />
                      <button
                        type="button"
                        onClick={() => coverInputRef.current?.click()}
                        disabled={coverUploading}
                        className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:border-amber-400 transition-colors rounded-sm disabled:opacity-50"
                      >
                        <ImagePlus size={13} /> {coverUploading ? "Uploading…" : "Upload Image"}
                      </button>
                      <p className="text-[10px] text-slate-400 mt-2">Recommended: 16:9, JPG or PNG</p>
                    </div>
                  </div>
                </div>

                {/* Resources */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Project Resources
                  </label>

                  {resources.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {resources.map((r, i) => (
                        <div key={i} className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-sm">
                          {r.type === "video"
                            ? <Play size={13} className="text-amber-600 shrink-0" />
                            : <ImageIcon size={13} className="text-blue-500 shrink-0" />}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-slate-800 truncate">{r.title}</p>
                            <p className="text-[10px] text-slate-400 truncate">{r.category}</p>
                          </div>
                          <button type="button" onClick={() => removeResource(i)} className="text-slate-300 hover:text-red-500 transition-colors shrink-0">
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add new resource */}
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 space-y-3">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Add Resource</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Type</label>
                        <select
                          value={newResource.type}
                          onChange={(e) => setNewResource((r) => ({ ...r, type: e.target.value as "image" | "video", url: "", publicId: undefined }))}
                          className="w-full border border-slate-200 px-3 py-2 text-xs text-slate-800 bg-white focus:outline-none focus:border-amber-500 transition-colors"
                        >
                          <option value="image">Image</option>
                          <option value="video">Video</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Title</label>
                        <input
                          type="text"
                          value={newResource.title}
                          onChange={(e) => setNewResource((r) => ({ ...r, title: e.target.value }))}
                          placeholder="e.g. Wardrobe Reveal"
                          className="w-full border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Category Tag</label>
                        <input
                          type="text"
                          value={newResource.category}
                          onChange={(e) => setNewResource((r) => ({ ...r, category: e.target.value }))}
                          placeholder="e.g. Wardrobe Design"
                          className="w-full border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">
                          {newResource.type === "video" ? "Video File or URL" : "Upload Image"}
                        </label>
                        {newResource.type === "video" ? (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <input ref={resourceVideoInputRef} type="file" accept="video/*" onChange={handleResourceFile} className="hidden" />
                              <button
                                type="button"
                                onClick={() => resourceVideoInputRef.current?.click()}
                                disabled={resourceUploading}
                                className="flex items-center gap-1.5 border border-slate-200 text-slate-600 px-3 py-2 text-[10px] font-bold uppercase tracking-wider hover:border-amber-400 transition-colors rounded-sm disabled:opacity-50 whitespace-nowrap"
                              >
                                {resourceUploading ? <Loader2 size={11} className="animate-spin" /> : <Play size={11} />}
                                {resourceUploading ? "Uploading…" : "Upload Video"}
                              </button>
                              {newResource.url && !resourceUploading && (
                                <span className="text-[10px] text-green-600 font-bold">✓ Ready</span>
                              )}
                            </div>
                            <p className="text-[9px] text-slate-400">or paste an external URL:</p>
                            <input
                              type="url"
                              value={newResource.url}
                              onChange={(e) => setNewResource((r) => ({ ...r, url: e.target.value, publicId: undefined }))}
                              placeholder="https://…"
                              className="w-full border border-slate-200 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-amber-500 transition-colors"
                            />
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <input ref={resourceInputRef} type="file" accept="image/*" onChange={handleResourceFile} className="hidden" />
                            <button
                              type="button"
                              onClick={() => resourceInputRef.current?.click()}
                              disabled={resourceUploading}
                              className="flex items-center gap-1.5 border border-slate-200 text-slate-600 px-3 py-2 text-[10px] font-bold uppercase tracking-wider hover:border-amber-400 transition-colors rounded-sm disabled:opacity-50 whitespace-nowrap"
                            >
                              {resourceUploading ? <Loader2 size={11} className="animate-spin" /> : <ImagePlus size={11} />}
                              {resourceUploading ? "Uploading…" : "Choose File"}
                            </button>
                            {newResource.url && !resourceUploading && (
                              <span className="text-[10px] text-green-600 font-bold">✓ Uploaded</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={addResource}
                      disabled={!newResource.url || !newResource.title.trim() || !newResource.category.trim()}
                      className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors rounded-sm disabled:opacity-40"
                    >
                      <Plus size={12} /> Add to Project
                    </button>
                  </div>
                </div>

                {formError && (
                  <p className="text-red-600 text-xs font-medium bg-red-50 border border-red-200 px-4 py-3">
                    {formError}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={saving || coverUploading || resourceUploading}
                    className="bg-slate-900 text-white px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors disabled:opacity-50 rounded-sm"
                  >
                    {saving ? "Saving…" : editing ? "Update Project" : "Create Project"}
                  </button>
                  <button
                    type="button"
                    onClick={cancelForm}
                    className="border border-slate-200 text-slate-600 px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors rounded-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-sm h-48 animate-pulse" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-sm py-24 flex flex-col items-center">
          <FolderOpen size={44} className="text-slate-200 mb-4" strokeWidth={1} />
          <p className="text-slate-400 text-sm uppercase tracking-widest mb-6">No projects yet</p>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-colors rounded-sm"
          >
            <Plus size={14} /> Create First Project
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden group">
              <div className="relative aspect-[16/9] bg-slate-100">
                <Image
                  src={p.coverImage.url}
                  alt={p.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300" />
                <div className="absolute top-3 left-3">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${p.published ? "bg-green-500 text-white" : "bg-slate-500 text-white"}`}>
                    {p.published ? "Live" : "Draft"}
                  </span>
                </div>
                {p.year && (
                  <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-sm">
                    <span className="text-[9px] font-bold text-slate-600">{p.year}</span>
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-[9px] text-amber-600 uppercase tracking-[0.2em] font-bold mb-1">{p.category}</p>
                <h4 className="font-bold text-slate-900 text-sm leading-snug mb-1">{p.title}</h4>
                {p.description && (
                  <p className="text-slate-400 text-[11px] mb-1 line-clamp-2">{p.description}</p>
                )}
                <p className="text-slate-300 text-[10px] mb-4">{p.resources.length} resource{p.resources.length !== 1 ? "s" : ""}</p>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                  <button onClick={() => openEdit(p)} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-amber-700 transition-colors">
                    <Pencil size={12} /> Edit
                  </button>
                  <button onClick={() => togglePublished(p)} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-blue-600 transition-colors">
                    {p.published ? <EyeOff size={12} /> : <Eye size={12} />}
                    {p.published ? "Unpublish" : "Publish"}
                  </button>
                  <button
                    onClick={() => deleteProject(p.id)}
                    disabled={deletingId === p.id}
                    className="ml-auto flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300 hover:text-red-500 transition-colors disabled:opacity-40"
                  >
                    <Trash2 size={12} /> Delete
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

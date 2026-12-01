"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PanelImageField, { PanelImageFieldHandle } from "@/components/PanelImageField";
import { formatDisplayDate, panelRequest, toDateInputValue } from "./panelClient";

interface NewsRecord {
  id: number;
  slug: string;
  title: string;
  title_zh?: string;
  category: string;
  category_zh?: string;
  date: string;
  excerpt: string;
  excerpt_zh?: string;
  content: string;
  content_zh?: string;
  image: string;
}

interface NewsFormProps {
  mode: "create" | "edit";
  newsId?: string;
}

const EMPTY_FORM = {
  title: "",
  title_zh: "",
  slug: "",
  category: "Departure",
  category_zh: "",
  date: "",
  excerpt: "",
  excerpt_zh: "",
  content: "",
  content_zh: "",
  image: "",
};

export default function NewsForm({ mode, newsId }: NewsFormProps) {
  const router = useRouter();
  const imageFieldRef = useRef<PanelImageFieldHandle>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "create") {
      setForm(EMPTY_FORM);
      setError("");
      setLoading(false);
      return;
    }
    if (!newsId) return;
    let active = true;

    async function loadExisting() {
      setLoading(true);
      const res = await panelRequest<NewsRecord>(`/api/panel/news/${newsId}`);
      if (!active) return;
      setLoading(false);

      if (!res.ok || !res.data) {
        setError(res.message || "Berita tidak ditemukan");
        return;
      }

      setForm({
        title: res.data.title,
        title_zh: res.data.title_zh ?? "",
        slug: res.data.slug,
        category: res.data.category,
        category_zh: res.data.category_zh ?? "",
        date: toDateInputValue(res.data.date),
        excerpt: res.data.excerpt,
        excerpt_zh: res.data.excerpt_zh ?? "",
        content: res.data.content,
        content_zh: res.data.content_zh ?? "",
        image: res.data.image,
      });
    }

    void loadExisting();
    return () => {
      active = false;
    };
  }, [mode, newsId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    let imageUrl = form.image;
    try {
      imageUrl = (await imageFieldRef.current?.ensureUploaded()) ?? form.image;
    } catch {
      setSaving(false);
      return;
    }

    if (!imageUrl) {
      setError("Silakan pilih gambar terlebih dahulu");
      setSaving(false);
      return;
    }

    const url = mode === "edit" && newsId ? `/api/panel/news/${newsId}` : "/api/panel/news";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await panelRequest<NewsRecord>(url, {
      method,
      body: JSON.stringify({
        ...form,
        date: formatDisplayDate(form.date),
        image: imageUrl,
      }),
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.message || "Gagal menyimpan berita");
      return;
    }

    setForm(EMPTY_FORM);
    router.push("/updatedata/news");
    router.refresh();
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <Link
          href="/updatedata/news"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111729]/75 hover:text-[#111729] mb-4"
        >
          ← Kembali ke Daftar Berita
        </Link>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
          {mode === "edit" ? `Edit Berita #${newsId}` : "Tambah Berita Baru"}
        </h1>
        <p className="text-sm text-[#111729]/70 mt-1">
          {mode === "edit"
            ? "Perbarui isi atau foto berita yang dipilih."
            : "Tulis dan terbitkan berita baru ke halaman Home dan /news."}
        </p>
      </div>

      {loading ? (
        <div className="p-8 rounded-[24px] bg-[#F2F5F7] border border-[#E2E8F0] text-sm text-[#111729]/70">
          Memuat data berita...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#F2F5F7] border border-[#E2E8F0] rounded-[24px] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Judul Berita
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Pre-Departure Orientation for New Taiwan Batch"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Kategori
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Training / Partnership / Program / Community"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Tanggal
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Slug URL (opsional — otomatis dibuat dari judul jika dikosongkan)
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="pre-departure-orientation-batch-2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>
          </div>

          <PanelImageField
            ref={imageFieldRef}
            label="Foto Sampul Berita"
            value={form.image}
            onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
          />

          <div>
            <label className="block text-xs font-medium text-[#111729] mb-1.5">
              Ringkasan Singkat (tampil di kartu depan)
            </label>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#111729] mb-1.5">
              Isi Artikel Lengkap
            </label>
            <textarea
              rows={6}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
            />
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
            <div>
              <h2 className="text-sm font-medium text-[#111729]">
                Versi Bahasa Mandarin Tradisional (繁體中文 / Taiwan) — Opsional
              </h2>
              <p className="text-xs text-[#475569] mt-0.5">
                Ditampilkan saat pengunjung memilih bahasa 繁體中文 (`/zh-TW`). Jika dikosongkan, otomatis menampilkan versi utama di atas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#111729] mb-1.5">
                  Judul Berita (繁體中文)
                </label>
                <input
                  type="text"
                  value={form.title_zh}
                  onChange={(e) => setForm({ ...form, title_zh: e.target.value })}
                  placeholder="新一梯次赴台行前說明會圓滿完成"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111729] mb-1.5">
                  Kategori (繁體中文)
                </label>
                <input
                  type="text"
                  value={form.category_zh}
                  onChange={(e) => setForm({ ...form, category_zh: e.target.value })}
                  placeholder="出境動態 / 合作夥伴 / 專案計畫"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Ringkasan Singkat (繁體中文)
              </label>
              <textarea
                rows={2}
                value={form.excerpt_zh}
                onChange={(e) => setForm({ ...form, excerpt_zh: e.target.value })}
                placeholder="行前簡報與職場安全規範說明已於赴台前順利完成..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Isi Artikel Lengkap (繁體中文)
              </label>
              <textarea
                rows={5}
                value={form.content_zh}
                onChange={(e) => setForm({ ...form, content_zh: e.target.value })}
                placeholder="輸入完整繁體中文文章內容..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-full bg-[#111729] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Menyimpan..." : mode === "edit" ? "Simpan Perubahan" : "Terbitkan Berita"}
            </button>
            <Link
              href="/updatedata/news"
              className="px-5 py-2.5 rounded-full bg-white border border-[#E2E8F0] text-sm font-medium text-[#111729] hover:border-[#111729]/40"
            >
              Batal
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { panelRequest } from "./panelClient";

interface NewsRecord {
  id: number;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

export default function NewsManager() {
  const [items, setItems] = useState<NewsRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    const res = await panelRequest<NewsRecord[]>("/api/panel/news");
    setLoading(false);
    if (res.ok && res.data) {
      setItems(res.data);
    } else if (!res.ok) {
      setFeedback({ ok: false, msg: res.message || "Gagal memuat berita" });
    }
  }, []);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Hapus berita ini?")) return;
    const res = await panelRequest(`/api/panel/news/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setFeedback({ ok: false, msg: res.message || "Gagal menghapus berita" });
      return;
    }
    setFeedback({ ok: true, msg: "Berita dihapus." });
    await loadItems();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
            Kelola News ({items.length})
          </h1>
          <p className="text-sm text-[#111729]/70 mt-1">
            Daftar berita yang tampil di Home dan /news (otomatis urut tanggal terbaru).
          </p>
        </div>

        <Link
          href="/updatedata/news/tambah"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#111729] text-white text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
        >
          + Tambah Berita
        </Link>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-2xl border text-xs ${
            feedback.ok
              ? "bg-[#F2F5F7] border-[#E2E8F0] text-emerald-700"
              : "bg-white border-red-200 text-red-700"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[#111729]/60">Memuat berita...</p>
      ) : items.length === 0 ? (
        <div className="p-8 rounded-[24px] bg-[#F2F5F7] border border-[#E2E8F0] text-center space-y-3">
          <p className="text-sm text-[#111729]/70">Belum ada berita.</p>
          <Link
            href="/updatedata/news/tambah"
            className="inline-flex px-5 py-2 rounded-full bg-[#111729] text-white text-xs font-medium"
          >
            + Tambah Berita Pertama
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#F2F5F7] border border-[#E2E8F0] rounded-[20px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-[16/9] bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="480px"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#111729]/70">
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] font-medium text-[#111729]">
                      {item.category}
                    </span>
                    <span>{item.date}</span>
                  </div>
                  <h2 className="text-base font-semibold text-[#111729]">{item.title}</h2>
                  <p className="text-xs text-[#111729]/75 line-clamp-2">{item.excerpt}</p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                <Link
                  href={`/updatedata/news/${item.id}/edit`}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#111729] hover:border-[#111729]/40"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-red-700 hover:border-red-300 cursor-pointer"
                >
                  Hapus
                </button>
                <a
                  href={`/news/${encodeURIComponent(item.slug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-xs font-medium text-[#111729]/75 hover:text-[#111729]"
                >
                  Lihat Halaman →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { panelRequest } from "./panelClient";

interface SummaryCounts {
  departures: number;
  news: number;
}

export default function DashboardModule() {
  const [counts, setCounts] = useState<SummaryCounts | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwStatus, setPwStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      const [dep, news] = await Promise.all([
        panelRequest<unknown[]>("/api/panel/departures"),
        panelRequest<unknown[]>("/api/panel/news"),
      ]);
      if (!active) return;
      setCounts({
        departures: dep.ok && Array.isArray(dep.data) ? dep.data.length : 0,
        news: news.ok && Array.isArray(news.data) ? news.data.length : 0,
      });
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwStatus(null);
    setSavingPw(true);
    const res = await panelRequest("/api/panel/auth/password", {
      method: "PUT",
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
    setSavingPw(false);
    if (!res.ok) {
      setPwStatus({ ok: false, msg: res.message || "Gagal memperbarui password" });
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setPwStatus({ ok: true, msg: "Password admin berhasil diperbarui." });
  };

  const cards = [
    {
      title: "Departures",
      count: counts ? `${counts.departures} Item` : "...",
      desc: "Kelola daftar penempatan, bidang kerja, tanggal, lokasi & foto.",
      href: "/updatedata/departures",
    },
    {
      title: "News",
      count: counts ? `${counts.news} Artikel` : "...",
      desc: "Tambah, edit, atau hapus berita dan update kegiatan terbaru.",
      href: "/updatedata/news",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
          Dashboard Kelola Konten
        </h1>
        <p className="text-sm text-[#111729]/70 mt-1">
          Pilih bagian yang ingin diperbarui. Perubahan langsung tersimpan ke database BE SQLite.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="bg-[#F2F5F7] border border-[#E2E8F0] hover:border-[#111729]/30 rounded-[24px] p-6 flex flex-col justify-between gap-4 transition-all group"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#111729] mb-4">
                {card.count}
              </span>
              <h2 className="text-xl font-semibold text-[#111729] mb-2">{card.title}</h2>
              <p className="text-sm text-[#111729]/75 leading-relaxed">{card.desc}</p>
            </div>
            <div className="pt-3 border-t border-[#E2E8F0] text-xs font-medium text-[#111729] flex items-center justify-between">
              <span>Buka Halaman Kelola</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Password Security Box */}
      <div className="max-w-xl bg-[#F2F5F7] border border-[#E2E8F0] rounded-[24px] p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-[#111729] mb-1">Ganti Password Admin</h2>
        <p className="text-xs text-[#111729]/70 mb-5">
          Disarankan mengganti password default agar panel lebih aman (minimal 8 karakter).
        </p>

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Password Saat Ini
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Password Baru
              </label>
              <input
                type="password"
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>
          </div>

          {pwStatus && (
            <p className={`text-xs ${pwStatus.ok ? "text-emerald-700" : "text-red-700"}`}>
              {pwStatus.msg}
            </p>
          )}

          <button
            type="submit"
            disabled={savingPw}
            className="px-5 py-2.5 rounded-full bg-[#111729] text-white text-xs font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {savingPw ? "Menyimpan..." : "Simpan Password Baru"}
          </button>
        </form>
      </div>
    </div>
  );
}

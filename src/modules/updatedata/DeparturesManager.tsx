"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { panelRequest } from "./panelClient";

interface DepartureRecord {
  id: number;
  field: string;
  date: string;
  location: string;
  image: string;
  detail: string;
  sort_order: number;
}

export default function DeparturesManager() {
  const [items, setItems] = useState<DepartureRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    const res = await panelRequest<DepartureRecord[]>("/api/panel/departures");
    setLoading(false);
    if (res.ok && res.data) {
      setItems(res.data);
    } else if (!res.ok) {
      setFeedback({ ok: false, msg: res.message || "Gagal memuat data" });
    }
  }, []);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Hapus data departure ini?")) return;
    const res = await panelRequest(`/api/panel/departures/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setFeedback({ ok: false, msg: res.message || "Gagal menghapus data" });
      return;
    }
    setFeedback({ ok: true, msg: "Data departure dihapus." });
    await loadItems();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
            Kelola Departures ({items.length})
          </h1>
          <p className="text-sm text-[#111729]/70 mt-1">
            Daftar penempatan kerja yang tampil di halaman utama.
          </p>
        </div>

        <Link
          href="/updatedata/departures/tambah"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#111729] text-white text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
        >
          + Tambah Departure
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
        <p className="text-sm text-[#111729]/60">Memuat data...</p>
      ) : items.length === 0 ? (
        <div className="p-8 rounded-[24px] bg-[#F2F5F7] border border-[#E2E8F0] text-center space-y-3">
          <p className="text-sm text-[#111729]/70">Belum ada data departure.</p>
          <Link
            href="/updatedata/departures/tambah"
            className="inline-flex px-5 py-2 rounded-full bg-[#111729] text-white text-xs font-medium"
          >
            + Tambah Departure Pertama
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#F2F5F7] border border-[#E2E8F0] rounded-[20px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full aspect-[16/10] bg-white">
                  <Image
                    src={item.image}
                    alt={item.field}
                    fill
                    unoptimized
                    className="object-cover"
                    sizes="360px"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <div className="text-xs text-[#111729]/60">Urutan #{item.sort_order}</div>
                  <h2 className="text-base font-semibold text-[#111729]">{item.field}</h2>
                  <p className="text-xs text-[#111729]/75">{item.date}</p>
                  <p className="text-xs text-[#111729]/75">{item.location}</p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E2E8F0] flex items-center gap-2">
                <Link
                  href={`/updatedata/departures/${item.id}/edit`}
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
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

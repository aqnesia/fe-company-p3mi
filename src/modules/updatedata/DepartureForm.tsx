"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PanelImageField, { PanelImageFieldHandle } from "@/components/PanelImageField";
import { formatDisplayDate, panelRequest, toDateInputValue } from "./panelClient";

interface DepartureRecord {
  id: number;
  field: string;
  field_zh?: string;
  date: string;
  location: string;
  location_zh?: string;
  image: string;
  detail: string;
  detail_zh?: string;
  sort_order: number;
}

interface DepartureFormProps {
  mode: "create" | "edit";
  departureId?: string;
}

const EMPTY_FORM = {
  field: "",
  field_zh: "",
  date: "",
  location: "",
  location_zh: "",
  image: "",
  detail: "",
  detail_zh: "",
};

export default function DepartureForm({ mode, departureId }: DepartureFormProps) {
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
    if (!departureId) return;
    let active = true;

    async function loadExisting() {
      setLoading(true);
      const res = await panelRequest<DepartureRecord>(`/api/panel/departures/${departureId}`);
      if (!active) return;
      setLoading(false);

      if (!res.ok || !res.data) {
        setError(res.message || "Data departure tidak ditemukan");
        return;
      }

      setForm({
        field: res.data.field,
        field_zh: res.data.field_zh ?? "",
        date: toDateInputValue(res.data.date),
        location: res.data.location,
        location_zh: res.data.location_zh ?? "",
        image: res.data.image,
        detail: res.data.detail,
        detail_zh: res.data.detail_zh ?? "",
      });
    }

    void loadExisting();
    return () => {
      active = false;
    };
  }, [mode, departureId]);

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

    const url =
      mode === "edit" && departureId
        ? `/api/panel/departures/${departureId}`
        : "/api/panel/departures";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await panelRequest<DepartureRecord>(url, {
      method,
      body: JSON.stringify({
        ...form,
        date: formatDisplayDate(form.date),
        image: imageUrl,
        sort_order: 0,
      }),
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.message || "Gagal menyimpan data");
      return;
    }

    setForm(EMPTY_FORM);
    router.push("/updatedata/departures");
    router.refresh();
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <Link
          href="/updatedata/departures"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111729]/75 hover:text-[#111729] mb-4"
        >
          ← Kembali ke Daftar Departures
        </Link>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
          {mode === "edit" ? `Edit Departure #${departureId}` : "Tambah Departure Baru"}
        </h1>
        <p className="text-sm text-[#111729]/70 mt-1">
          {mode === "edit"
            ? "Perbarui informasi penempatan kerja yang dipilih."
            : "Tambahkan data penempatan kerja baru ke section Departures."}
        </p>
      </div>

      {loading ? (
        <div className="p-8 rounded-[24px] bg-[#F2F5F7] border border-[#E2E8F0] text-sm text-[#111729]/70">
          Memuat data departure...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#F2F5F7] border border-[#E2E8F0] rounded-[24px] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Bidang Pekerjaan
              </label>
              <input
                type="text"
                value={form.field}
                onChange={(e) => setForm({ ...form, field: e.target.value })}
                placeholder="Manufacturing Operator"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Tanggal Keberangkatan
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Lokasi Penempatan
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Taichung, Taiwan"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
              />
            </div>
          </div>

          <PanelImageField
            ref={imageFieldRef}
            label="Foto Kartu"
            value={form.image}
            onChange={(url) => setForm((prev) => ({ ...prev, image: url }))}
          />

          <div>
            <label className="block text-xs font-medium text-[#111729] mb-1.5">
              Detail Pop-up Saat Kartu Diklik
            </label>
            <textarea
              rows={3}
              value={form.detail}
              onChange={(e) => setForm({ ...form, detail: e.target.value })}
              placeholder="Deskripsi singkat penempatan, jumlah peserta, dan mitra..."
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
                  Bidang Pekerjaan (繁體中文)
                </label>
                <input
                  type="text"
                  value={form.field_zh}
                  onChange={(e) => setForm({ ...form, field_zh: e.target.value })}
                  placeholder="製造業作業員"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111729] mb-1.5">
                  Lokasi Penempatan (繁體中文)
                </label>
                <input
                  type="text"
                  value={form.location_zh}
                  onChange={(e) => setForm({ ...form, location_zh: e.target.value })}
                  placeholder="台灣台中市"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#111729] mb-1.5">
                Detail Pop-up (繁體中文)
              </label>
              <textarea
                rows={3}
                value={form.detail_zh}
                onChange={(e) => setForm({ ...form, detail_zh: e.target.value })}
                placeholder="輸入派駐職缺說明、派遣人數與合作企業資訊..."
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
              {saving ? "Menyimpan..." : mode === "edit" ? "Simpan Perubahan" : "Tambah Departure"}
            </button>
            <Link
              href="/updatedata/departures"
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

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginModule() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/panel/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setError(json?.message || "Email atau password salah");
        return;
      }

      router.push("/updatedata");
      router.refresh();
    } catch {
      setError("Server backend belum aktif atau tidak terjangkau");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-4 py-16 text-[#111729]">
      <div className="w-full max-w-md bg-[#F2F5F7] border border-[#E2E8F0] rounded-[28px] p-7 sm:p-9 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <div className="mb-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#111729] text-[11px] font-medium uppercase tracking-wider mb-4">
            P3MI Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111729]">
            Masuk Panel Data
          </h1>
          <p className="text-sm text-[#111729]/70 mt-1">
            Kelola Departures dan News.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="panel-email" className="block text-xs font-medium text-[#111729] mb-1.5">
              Email Admin
            </label>
            <input
              id="panel-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@p3mi.local"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729] focus:outline-none focus:border-[#111729]"
            />
          </div>

          <div>
            <label htmlFor="panel-password" className="block text-xs font-medium text-[#111729] mb-1.5">
              Password
            </label>
            <input
              id="panel-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729] focus:outline-none focus:border-[#111729]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-white border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-[#111729] text-white text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
          >
            {submitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E2E8F0] text-center">
          <Link href="/" className="text-xs font-medium text-[#111729]/75 hover:text-[#111729]">
            ← Kembali ke Halaman Utama
          </Link>
        </div>
      </div>
    </main>
  );
}

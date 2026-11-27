"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import Image from "next/image";

export interface PanelImageFieldHandle {
  /** Crops and uploads the staged image if one is selected, returning the final image URL. */
  ensureUploaded: () => Promise<string>;
}

interface PanelImageFieldProps {
  value: string;
  onChange: (nextUrl: string) => void;
  label?: string;
}

const CROP_RATIO = 16 / 10;
const CROP_OUT_WIDTH = 1280;
const CROP_OUT_HEIGHT = 800;

const PanelImageField = forwardRef<PanelImageFieldHandle, PanelImageFieldProps>(
  function PanelImageField({ value, onChange, label = "Gambar" }, ref) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);

    const [stagedUrl, setStagedUrl] = useState("");
    const [stagedName, setStagedName] = useState("");
    const [imgNatural, setImgNatural] = useState<{ w: number; h: number } | null>(null);
    const [frameSize, setFrameSize] = useState<{ w: number; h: number }>({ w: 380, h: 237.5 });

    const [zoom, setZoom] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");

    const dragRef = useRef<{
      active: boolean;
      startX: number;
      startY: number;
      baseX: number;
      baseY: number;
    }>({
      active: false,
      startX: 0,
      startY: 0,
      baseX: 0,
      baseY: 0,
    });

    useEffect(() => {
      return () => {
        if (stagedUrl) {
          URL.revokeObjectURL(stagedUrl);
        }
      };
    }, [stagedUrl]);

    const measureFrame = useCallback(() => {
      if (!frameRef.current) return;
      const rect = frameRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setFrameSize({ w: rect.width, h: rect.height });
      }
    }, []);

    useEffect(() => {
      if (!stagedUrl) return;
      measureFrame();
      window.addEventListener("resize", measureFrame, { passive: true });
      return () => window.removeEventListener("resize", measureFrame);
    }, [stagedUrl, measureFrame]);

    const clearStaged = useCallback(() => {
      if (stagedUrl) {
        URL.revokeObjectURL(stagedUrl);
      }
      setStagedUrl("");
      setStagedName("");
      setImgNatural(null);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }, [stagedUrl]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setUploadError("");
      if (stagedUrl) {
        URL.revokeObjectURL(stagedUrl);
      }
      setStagedUrl(URL.createObjectURL(file));
      setStagedName(file.name);
      setImgNatural(null);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    };

    const computeGeometry = useCallback(
      (targetZoom: number, targetOffset: { x: number; y: number }) => {
        if (!imgNatural || frameSize.w <= 0 || frameSize.h <= 0) {
          return { drawW: 0, drawH: 0, left: 0, top: 0, clampedX: 0, clampedY: 0 };
        }
        const baseScale = Math.max(frameSize.w / imgNatural.w, frameSize.h / imgNatural.h);
        const drawW = imgNatural.w * baseScale * targetZoom;
        const drawH = imgNatural.h * baseScale * targetZoom;
        const maxOffsetX = Math.max(0, (drawW - frameSize.w) / 2);
        const maxOffsetY = Math.max(0, (drawH - frameSize.h) / 2);
        const clampedX = Math.max(-maxOffsetX, Math.min(maxOffsetX, targetOffset.x));
        const clampedY = Math.max(-maxOffsetY, Math.min(maxOffsetY, targetOffset.y));
        return {
          drawW,
          drawH,
          left: (frameSize.w - drawW) / 2 + clampedX,
          top: (frameSize.h - drawH) / 2 + clampedY,
          clampedX,
          clampedY,
        };
      },
      [imgNatural, frameSize]
    );

    const geom = computeGeometry(zoom, offset);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startY: e.clientY,
        baseX: geom.clampedX,
        baseY: geom.clampedY,
      };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const next = computeGeometry(zoom, {
        x: dragRef.current.baseX + dx,
        y: dragRef.current.baseY + dy,
      });
      setOffset({ x: next.clampedX, y: next.clampedY });
    };

    const handlePointerUp = () => {
      dragRef.current.active = false;
    };

    const handleZoomChange = (nextZoom: number) => {
      setZoom(nextZoom);
      const next = computeGeometry(nextZoom, offset);
      setOffset({ x: next.clampedX, y: next.clampedY });
    };

    const cropAndUpload = useCallback(async (): Promise<string> => {
      if (!stagedUrl) {
        return value.trim();
      }
      if (!imgRef.current || !imgNatural || frameSize.w <= 0) {
        throw new Error("Gambar preview belum siap");
      }

      setUploading(true);
      setUploadError("");

      try {
        const canvas = document.createElement("canvas");
        canvas.width = CROP_OUT_WIDTH;
        canvas.height = CROP_OUT_HEIGHT;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          throw new Error("Browser tidak mendukung pemrosesan gambar");
        }

        const scaleToOut = CROP_OUT_WIDTH / frameSize.w;
        ctx.drawImage(
          imgRef.current,
          geom.left * scaleToOut,
          geom.top * scaleToOut,
          geom.drawW * scaleToOut,
          geom.drawH * scaleToOut
        );

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", 0.9)
        );
        if (!blob) {
          throw new Error("Gagal memproses hasil crop gambar");
        }

        const baseName = stagedName.replace(/\.[^.]+$/, "") || "cropped";
        const formData = new FormData();
        formData.append("file", blob, `${baseName}.jpg`);

        const res = await fetch("/api/panel/upload", {
          method: "POST",
          body: formData,
        });
        const json = await res.json();
        if (!res.ok || !json?.success || !json?.data?.url) {
          throw new Error(json?.message || "Upload gagal");
        }

        onChange(json.data.url);
        clearStaged();
        return json.data.url as string;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Gagal menghubungi server saat upload";
        setUploadError(msg);
        throw err;
      } finally {
        setUploading(false);
      }
    }, [stagedUrl, value, imgNatural, frameSize.w, geom, stagedName, onChange, clearStaged]);

    useImperativeHandle(
      ref,
      () => ({
        ensureUploaded: cropAndUpload,
      }),
      [cropAndUpload]
    );

    return (
      <div className="space-y-3">
        <label className="block text-xs font-medium text-[#111729]">{label}</label>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Upload gambar untuk menyesuaikan posisi & rasio..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-sm text-[#111729] focus:outline-none focus:border-[#111729]"
            required={!stagedUrl}
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileSelect}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#111729]/40 text-xs font-medium text-[#111729] transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
          >
            {uploading ? "Mengupload..." : "Upload Gambar"}
          </button>
        </div>

        {uploadError && <p className="text-xs text-red-700">{uploadError}</p>}

        {/* Interactive Crop & Preview Box (Auto-uploaded on Form Submit) */}
        {stagedUrl && (
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-[#111729]">
                Sesuaikan Posisi Foto <span className="text-[#111729]/60">(geser &amp; zoom)</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-[11px] font-medium text-[#111729]">
                Landscape (16:10)
              </span>
            </div>

            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ aspectRatio: String(CROP_RATIO) }}
              className="relative w-full max-w-[380px] mx-auto rounded-xl overflow-hidden border border-[#111729]/20 bg-[#F2F5F7] cursor-grab active:cursor-grabbing select-none touch-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={stagedUrl}
                alt="Crop preview"
                draggable={false}
                onLoad={(e) => {
                  const el = e.currentTarget;
                  setImgNatural({ w: el.naturalWidth, h: el.naturalHeight });
                  measureFrame();
                }}
                style={
                  imgNatural
                    ? {
                        position: "absolute",
                        left: `${geom.left}px`,
                        top: `${geom.top}px`,
                        width: `${geom.drawW}px`,
                        height: `${geom.drawH}px`,
                        maxWidth: "none",
                        maxHeight: "none",
                      }
                    : { opacity: 0 }
                }
              />
            </div>

            <div className="flex items-center gap-3 max-w-[380px] mx-auto">
              <span className="text-xs text-[#111729]/70 shrink-0">Zoom</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => handleZoomChange(Number(e.target.value))}
                className="flex-1 accent-[#111729] cursor-pointer"
              />
              <span className="text-xs font-medium text-[#111729] tabular-nums w-10 text-right">
                {zoom.toFixed(1)}x
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-[#111729]/65">
                Otomatis tersimpan saat klik tombol simpan di bawah.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="px-3.5 py-1.5 rounded-full bg-[#F2F5F7] border border-[#E2E8F0] text-xs font-medium text-[#111729] hover:border-[#111729]/40 cursor-pointer"
                >
                  Ganti File
                </button>
                <button
                  type="button"
                  onClick={clearStaged}
                  disabled={uploading}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#111729]/75 hover:text-[#111729] cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Uploaded Active Image Preview */}
        {!stagedUrl && value && (value.startsWith("/") || value.startsWith("http")) && (
          <div className="relative w-48 aspect-[16/10] rounded-xl overflow-hidden border border-[#E2E8F0] bg-white">
            <Image
              src={value}
              alt="Preview"
              fill
              unoptimized
              className="object-cover"
              sizes="192px"
            />
          </div>
        )}
      </div>
    );
  }
);

export default PanelImageField;

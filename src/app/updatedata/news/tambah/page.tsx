import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import NewsForm from "@/modules/updatedata/NewsForm";

export default function AddNewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memuat halaman...
        </div>
      }
    >
      <PanelAuthGuard>{() => <NewsForm mode="create" />}</PanelAuthGuard>
    </Suspense>
  );
}

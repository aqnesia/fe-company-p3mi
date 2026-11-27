import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import NewsManager from "@/modules/updatedata/NewsManager";

export default function UpdateDataNewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memeriksa sesi...
        </div>
      }
    >
      <PanelAuthGuard>{() => <NewsManager />}</PanelAuthGuard>
    </Suspense>
  );
}

import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import DepartureForm from "@/modules/updatedata/DepartureForm";

export default function AddDeparturePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memuat halaman...
        </div>
      }
    >
      <PanelAuthGuard>{() => <DepartureForm mode="create" />}</PanelAuthGuard>
    </Suspense>
  );
}

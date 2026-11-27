import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import DashboardModule from "@/modules/updatedata/DashboardModule";

export default function UpdateDataDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memeriksa sesi...
        </div>
      }
    >
      <PanelAuthGuard>{() => <DashboardModule />}</PanelAuthGuard>
    </Suspense>
  );
}

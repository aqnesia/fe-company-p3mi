import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import DeparturesManager from "@/modules/updatedata/DeparturesManager";

export default function UpdateDataDeparturesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memeriksa sesi...
        </div>
      }
    >
      <PanelAuthGuard>{() => <DeparturesManager />}</PanelAuthGuard>
    </Suspense>
  );
}

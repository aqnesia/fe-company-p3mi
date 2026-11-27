import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import DepartureForm from "@/modules/updatedata/DepartureForm";

async function EditDepartureLoader({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) {
  const { id } = await paramsPromise;
  return <PanelAuthGuard>{() => <DepartureForm mode="edit" departureId={id} />}</PanelAuthGuard>;
}

export default function EditDeparturePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memuat halaman...
        </div>
      }
    >
      <EditDepartureLoader paramsPromise={params} />
    </Suspense>
  );
}

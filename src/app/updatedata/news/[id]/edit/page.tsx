import React, { Suspense } from "react";
import PanelAuthGuard from "@/modules/updatedata/PanelAuthGuard";
import NewsForm from "@/modules/updatedata/NewsForm";

async function EditNewsLoader({ paramsPromise }: { paramsPromise: Promise<{ id: string }> }) {
  const { id } = await paramsPromise;
  return <PanelAuthGuard>{() => <NewsForm mode="edit" newsId={id} />}</PanelAuthGuard>;
}

export default function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-sm text-[#111729]">
          Memuat halaman...
        </div>
      }
    >
      <EditNewsLoader paramsPromise={params} />
    </Suspense>
  );
}

import React, { Suspense } from "react";
import { redirect } from "next/navigation";

async function NewsRedirectInner({
  paramsPromise,
}: {
  paramsPromise: Promise<{ id: string }>;
}) {
  const { id } = await paramsPromise;
  return redirect(`/en/news/${encodeURIComponent(id)}`);
}

export default function NewsDetailRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <NewsRedirectInner paramsPromise={params} />
    </Suspense>
  );
}

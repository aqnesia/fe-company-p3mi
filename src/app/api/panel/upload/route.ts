import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api";
import { getPanelToken } from "@/lib/panelServer";

export async function POST(req: NextRequest) {
  const token = await getPanelToken();
  if (!token) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const upstream = await fetch(`${getApiBaseUrl()}/api/admin/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
      cache: "no-store",
    });

    const json = await upstream.json();
    return NextResponse.json(json, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Upload failed: backend unreachable" },
      { status: 502 }
    );
  }
}

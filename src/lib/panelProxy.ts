import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getApiBaseUrl } from "@/lib/api";
import { getPanelToken } from "@/lib/panelServer";

const ALLOWED_RESOURCES = new Set(["departures", "news"]);
const SAFE_SEGMENT_RE = /^[a-zA-Z0-9-]+$/;

function buildTargetPath(resource: string, rest?: string[]): string | null {
  if (!ALLOWED_RESOURCES.has(resource)) return null;
  if (!rest || rest.length === 0) return resource;
  for (const seg of rest) {
    if (!SAFE_SEGMENT_RE.test(seg)) return null;
  }
  return `${resource}/${rest.join("/")}`;
}

export async function proxyPanelRequest(
  req: NextRequest,
  resource: string,
  rest: string[] | undefined,
  isMutation: boolean
) {
  const token = await getPanelToken();
  if (!token) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const subPath = buildTargetPath(resource, rest);
  if (!subPath) {
    return NextResponse.json({ success: false, message: "Invalid resource path" }, { status: 400 });
  }

  const upstreamUrl = isMutation
    ? `${getApiBaseUrl()}/api/admin/${subPath}`
    : `${getApiBaseUrl()}/api/${subPath}`;

  try {
    const body = isMutation && req.method !== "DELETE" ? await req.text() : undefined;
    const upstream = await fetch(upstreamUrl, {
      method: req.method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body,
      cache: "no-store",
    });

    const json = await upstream.json();
    if (isMutation && upstream.ok) {
      revalidatePath("/");
      revalidatePath("/news");
    }
    return NextResponse.json(json, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Backend server unreachable" },
      { status: 502 }
    );
  }
}

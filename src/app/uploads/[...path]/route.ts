import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api";

const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

/**
 * Proxies uploaded images stored by Go BE under /uploads/* through the FE origin
 * so mobile LAN access (192.168.x.x) and production domains render images without localhost issues.
 */
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  if (!path || path.length !== 1 || !SAFE_FILENAME_RE.test(path[0])) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const upstream = await fetch(`${getApiBaseUrl()}/uploads/${encodeURIComponent(path[0])}`, {
      cache: "no-store",
    });
    if (!upstream.ok || !upstream.body) {
      return new NextResponse("Not Found", { status: upstream.status });
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Bad Gateway", { status: 502 });
  }
}

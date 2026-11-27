import { NextRequest } from "next/server";
import { proxyPanelRequest } from "@/lib/panelProxy";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  return proxyPanelRequest(req, resource, undefined, false);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  return proxyPanelRequest(req, resource, undefined, true);
}

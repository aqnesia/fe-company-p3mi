import { NextRequest } from "next/server";
import { proxyPanelRequest } from "@/lib/panelProxy";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ resource: string; rest: string[] }> }
) {
  const { resource, rest } = await context.params;
  return proxyPanelRequest(req, resource, rest, false);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ resource: string; rest: string[] }> }
) {
  const { resource, rest } = await context.params;
  return proxyPanelRequest(req, resource, rest, true);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ resource: string; rest: string[] }> }
) {
  const { resource, rest } = await context.params;
  return proxyPanelRequest(req, resource, rest, true);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ resource: string; rest: string[] }> }
) {
  const { resource, rest } = await context.params;
  return proxyPanelRequest(req, resource, rest, true);
}

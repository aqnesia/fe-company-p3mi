import { NextResponse } from "next/server";
import { getPanelSession } from "@/lib/panelServer";

export async function GET() {
  const session = await getPanelSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ success: true, data: session.admin });
}

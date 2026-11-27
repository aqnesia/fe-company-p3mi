import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl, PANEL_COOKIE_NAME } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const upstream = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const json = await upstream.json();
    if (!upstream.ok || !json?.success || !json?.data?.token) {
      return NextResponse.json(
        { success: false, message: json?.message || "Invalid credentials" },
        { status: upstream.status || 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      data: { admin: json.data.admin },
    });

    response.cookies.set(PANEL_COOKIE_NAME, json.data.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Backend server unreachable" },
      { status: 502 }
    );
  }
}

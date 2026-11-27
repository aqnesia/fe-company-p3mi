import { NextResponse } from "next/server";
import { PANEL_COOKIE_NAME } from "@/lib/api";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(PANEL_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}

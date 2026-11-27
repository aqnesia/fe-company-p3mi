import "server-only";
import { cookies } from "next/headers";
import { ApiEnvelope, getApiBaseUrl, PANEL_COOKIE_NAME } from "./api";

export interface PanelAdmin {
  id: number;
  name: string;
  email: string;
}

export async function getPanelToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(PANEL_COOKIE_NAME)?.value ?? null;
}

export async function getPanelSession(): Promise<{ token: string; admin: PanelAdmin } | null> {
  const token = await getPanelToken();
  if (!token) return null;

  try {
    const res = await fetch(`${getApiBaseUrl()}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;

    const json = (await res.json()) as ApiEnvelope<PanelAdmin>;
    if (!json.success || !json.data) return null;

    return { token, admin: json.data };
  } catch {
    return null;
  }
}

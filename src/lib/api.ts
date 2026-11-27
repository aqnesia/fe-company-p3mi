export const PANEL_COOKIE_NAME = "p3mi_panel_session";

export function getApiBaseUrl(): string {
  return (process.env.API_BASE_URL || "http://127.0.0.1:8080").replace(/\/+$/, "");
}

export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
}

/**
 * Fetches JSON from the Go backend with a short timeout so public pages
 * can gracefully fall back to bundled placeholder data if the BE is offline.
 */
export async function fetchFromBackend<T>(
  path: string,
  timeoutMs = 1500
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return null;

    const json = (await res.json()) as ApiEnvelope<T>;
    if (!json.success || json.data === undefined) return null;
    return json.data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

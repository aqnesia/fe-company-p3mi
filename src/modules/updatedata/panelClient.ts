export interface PanelResult<T> {
  ok: boolean;
  data?: T;
  message?: string;
}

export async function panelRequest<T>(
  url: string,
  options?: RequestInit
): Promise<PanelResult<T>> {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        ...(options?.body && !(options.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...options?.headers,
      },
    });
    const json = await res.json();
    if (!res.ok || !json?.success) {
      return { ok: false, message: json?.message || "Permintaan gagal" };
    }
    return { ok: true, data: json.data as T };
  } catch {
    return { ok: false, message: "Server backend tidak terjangkau" };
  }
}

const MONTHS_MAP: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/** Converts stored display date (e.g. "26 November 2026" or "November 2026") into "YYYY-MM-DD" for <input type="date">. */
export function toDateInputValue(stored: string): string {
  const trimmed = stored.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

  const parts = trimmed.split(/\s+/);
  if (parts.length === 3) {
    const day = parts[0].padStart(2, "0");
    const month = MONTHS_MAP[parts[1].toLowerCase()];
    const year = parts[2];
    if (month && /^\d{4}$/.test(year)) {
      return `${year}-${month}-${day}`;
    }
  }
  if (parts.length === 2) {
    const month = MONTHS_MAP[parts[0].toLowerCase()];
    const year = parts[1];
    if (month && /^\d{4}$/.test(year)) {
      return `${year}-${month}-01`;
    }
  }
  return "";
}

/** Formats "YYYY-MM-DD" into "26 November 2026" for public display cards. */
export function formatDisplayDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;

  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, monthIdx, day));
  if (Number.isNaN(dt.getTime())) return trimmed;

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

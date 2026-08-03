// Approximate visitor location, used only to aim the earth sequence's dolly at
// the viewer's part of the world. Nothing is stored or logged: the coordinates
// are read off the request, returned once, and forgotten.
//
// On Vercel the edge network already resolves the client IP to a city-level
// point and forwards it as `x-vercel-ip-*` headers, so the common path needs no
// third-party lookup at all. The ipapi.co fallback only fires off-Vercel, which
// in practice means `next dev` on a laptop.

export const dynamic = "force-dynamic";

const LOOKUP_TIMEOUT_MS = 1500;

export type Place = {
  lat: number;
  lon: number;
  city?: string;
  region?: string;
  country?: string;
};

function noStore(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

// Vercel percent-encodes header values that can contain non-ASCII (e.g. "Zürich").
function decodeHeader(value: string | null) {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value) || undefined;
  } catch {
    return value || undefined;
  }
}

function isPublicIp(ip: string) {
  if (!ip || ip === "::1" || ip === "127.0.0.1") return false;
  if (/^10\./.test(ip) || /^192\.168\./.test(ip)) return false;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return false;
  if (/^(fc|fd)/i.test(ip)) return false;
  return true;
}

// Local dev only: ask ipapi.co where the caller is. With no IP in the path it
// geolocates whatever address the request came from, which is the dev machine.
async function lookupByIp(ip: string): Promise<Place | null> {
  const url = isPublicIp(ip)
    ? `https://ipapi.co/${encodeURIComponent(ip)}/json/`
    : "https://ipapi.co/json/";
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
      headers: { "user-agent": "storeybox-site/1.0" },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    const lat = Number(data.latitude);
    const lon = Number(data.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return {
      lat,
      lon,
      city: data.city || undefined,
      region: data.region || undefined,
      country: data.country_name || undefined,
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const h = request.headers;

  // Vercel (and Cloudflare, if this ever moves) hands us the point directly.
  const lat = Number(h.get("x-vercel-ip-latitude") ?? h.get("cf-iplatitude"));
  const lon = Number(h.get("x-vercel-ip-longitude") ?? h.get("cf-iplongitude"));
  if (Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0)) {
    return noStore({
      lat,
      lon,
      city: decodeHeader(h.get("x-vercel-ip-city") ?? h.get("cf-ipcity")),
      region: decodeHeader(h.get("x-vercel-ip-country-region")),
      country: decodeHeader(h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry")),
    } satisfies Place);
  }

  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim();
  // No location available — the client falls back to its random land point.
  const place = await lookupByIp(ip);
  return noStore(place ?? {});
}

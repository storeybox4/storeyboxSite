// Approximate visitor location, used only to aim the earth sequence's dolly at
// the viewer's part of the world. Resolution stops at the country: the request's
// IP is turned into a country code, and the country code into that country's
// geographic center (see countryCentroids.ts). The city-level point the edge
// network offers is deliberately not used — the shot only needs to bring the
// right part of the globe around to face the camera.
//
// Nothing is stored or logged: the country is read off the request, converted to
// a fixed pair of coordinates, returned once, and forgotten.
//
// On Vercel the edge network already resolves the client IP to a country and
// forwards it as `x-vercel-ip-country`, so the common path needs no third-party
// lookup at all. The ipapi.co fallback only fires off-Vercel, which in practice
// means `next dev` on a laptop.

import { centroidForCountry } from "./countryCentroids";

export const dynamic = "force-dynamic";

const LOOKUP_TIMEOUT_MS = 1500;

export type Place = {
  lat: number;
  lon: number;
};

function noStore(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function isPublicIp(ip: string) {
  if (!ip || ip === "::1" || ip === "127.0.0.1") return false;
  if (/^10\./.test(ip) || /^192\.168\./.test(ip)) return false;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return false;
  if (/^(fc|fd)/i.test(ip)) return false;
  return true;
}

// Local dev only: ask ipapi.co which country the caller is in. With no IP in the
// path it geolocates whatever address the request came from, which is the dev
// machine. Only the country code is read off the response.
async function lookupCountry(ip: string): Promise<string | null> {
  const url = isPublicIp(ip)
    ? `https://ipapi.co/${encodeURIComponent(ip)}/country/`
    : "https://ipapi.co/country/";
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(LOOKUP_TIMEOUT_MS),
      headers: { "user-agent": "storeybox-site/1.0" },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.text()).trim() || null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const h = request.headers;

  // Vercel (and Cloudflare, if this ever moves) hands us the country directly.
  const header = centroidForCountry(
    h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry")
  );
  if (header) {
    return noStore({ lat: header[0], lon: header[1] } satisfies Place);
  }

  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim();
  const centroid = centroidForCountry(await lookupCountry(ip));
  // No country available — the client falls back to its random land point.
  return noStore(
    centroid ? ({ lat: centroid[0], lon: centroid[1] } satisfies Place) : {}
  );
}

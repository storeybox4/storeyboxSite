# Visitor location in the Earth sequence

The "for the plot" Earth sequence ends with a 25-second dolly from deep space
down to a single point on the globe. That point is the center of the visitor's
own country, resolved from the IP their request arrived on — so the pale blue
dot they are being asked to look at turns their part of the world toward them.

Resolution stops at the country on purpose. The edge network offers a
city-level point, but the shot does not need it: at settle the globe fills the
frame at roughly 2500 km across, so a country centroid and a street address
produce nearly the same picture, and the centroid avoids aiming a camera at
someone's neighbourhood.

## How the coordinates are obtained

`app/api/where/route.ts` returns `{ lat, lon }`, or `{}` when nothing is
known. Coordinates are all the sequence needs; no place names are returned.

1. **Vercel edge headers (production).** Vercel's network already resolves the
   client IP to a country and forwards it as `x-vercel-ip-country`. No API key,
   no third-party request, no added latency. Cloudflare's `cf-ipcountry` is read
   as a fallback in case the site ever moves.
2. **ipapi.co lookup (local dev).** Off-Vercel there are no geo headers, so the
   route falls back to a server-side ipapi.co lookup of the country code alone —
   using the first `x-forwarded-for` address if it is a public IP, otherwise
   ipapi.co's "geolocate the caller" endpoint, which under `next dev` resolves
   the dev machine. Free tier, 1.5s timeout, failures return `{}`.

The ISO 3166-1 alpha-2 code is then looked up in `COUNTRY_CENTROIDS`
(`app/api/where/countryCentroids.ts`), a static table of approximate country
centers covering ~240 codes. Codes that carry no location — Cloudflare's `T1`
for Tor exits, `XX` for unknown — miss the table and fall through to `{}`.

The route is `force-dynamic` with `cache-control: no-store` — a cached response
would hand one visitor another visitor's country. `/api/` is disallowed in
`robots.txt`.

## How the scene uses it

`requestPlace()` lives in `app/where.ts`, a tiny module with no three.js
dependencies, and is consumed by `app/EarthSequence.tsx`:

- The landing page (`app/page.tsx`) calls `requestPlace()` in a mount effect,
  so the `GET /api/where` request fires **as soon as the visitor lands** —
  before the warp is even clicked, and long before the Earth chunk and 8K
  textures start downloading and competing for bandwidth. By the time the
  dolly needs an answer it has usually been resolved for many seconds. The
  promise is memoized — exactly one request per page load — and
  `EarthSequence.tsx` re-calls it at module import as a backstop for any path
  that skipped the warm-up.
- The answer sets `place` state, which re-derives `tiltX` / `yaw`. Longitude L
  faces the camera when the effective yaw is `-π/2 - L`; pitching the parent
  group by the latitude raises that parallel to face the camera.
- Latitude is clamped to ±55°, past which the tilt pitches a pole at the camera
  and the framing breaks. Far-northern countries (Iceland at 65°N, Norway,
  Greenland, and Russia's centroid at 62°N) settle slightly south of their true
  center.
- Earth's spin is computed from absolute elapsed time (`yaw + t * 0.02`) rather
  than accumulated per-frame deltas, so a target that arrives after the spin has
  started still lands the aim point exactly at settle, with no drift.
- Answers arriving after `RETARGET_DEADLINE` (6s from the scene clock) are
  dropped: by then Earth is large enough that re-aiming would read as a snap.

## The opening line

The opening line is fixed copy — "look at that dot. / that's here. / that's
home. that's us." — and never names the visitor's country or city. The location
is used only to aim the camera; the words stay the same for everyone.

## Fallback behaviour

If the lookup fails, is blocked (a VPN or privacy extension does not break it —
it just points somewhere else — but an ad blocker filtering `/api/` calls
would), or simply arrives late, `LAND_POINTS` supplies a random continent-center
target, which is the behaviour the sequence had before. Nothing about the
sequence depends on the location resolving.

## Privacy

The response is a country centroid — one of ~240 fixed coordinate pairs, shared
by everyone in that country and identifying no one. The country is read off the
request, mapped to those coordinates, returned in the response, and forgotten:
nothing is stored, logged, persisted to disk, or attached to any identity, and
the client keeps the coordinates only in component state for the life of the
animation. No consent prompt is used because none is triggered — this is not the
browser Geolocation API, which would put a permission dialog in the middle of
the sequence.

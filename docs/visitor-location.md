# Visitor location in the Earth sequence

The "for the plot" Earth sequence ends with a 25-second dolly from deep space
down to a single point on the globe. That point is the visitor's own city,
resolved from the IP their request arrived on — so the pale blue dot they are
being asked to look at is, literally, where they are sitting.

## How the coordinates are obtained

`app/api/where/route.ts` returns `{ lat, lon }`, or `{}` when nothing is
known. Coordinates are all the sequence needs; no place names are returned.

1. **Vercel edge headers (production).** Vercel's network already resolves the
   client IP to a city-level point and forwards it as `x-vercel-ip-latitude`
   and `x-vercel-ip-longitude`. No API key, no third-party request, no added
   latency. Cloudflare's `cf-ip*` equivalents are read as a fallback in case
   the site ever moves.
2. **ipapi.co lookup (local dev).** Off-Vercel there are no geo headers, so the
   route falls back to a server-side ipapi.co lookup — using the first
   `x-forwarded-for` address if it is a public IP, otherwise ipapi.co's
   "geolocate the caller" endpoint, which under `next dev` resolves the dev
   machine. Free tier, 1.5s timeout, failures return `{}`.

The route is `force-dynamic` with `cache-control: no-store` — a cached response
would hand one visitor another visitor's city. `/api/` is disallowed in
`robots.txt`.

## How the scene uses it

In `app/EarthSequence.tsx`:

- `requestPlace()` fires the `GET /api/where` request at **module import**, the
  same moment the 8K textures start loading. The landing page imports the module
  when the warp begins, roughly 1.9s before the canvas mounts and ~10s before
  the dolly needs an answer, so the request is never on the critical path.
  Exactly one request per page load; the promise is memoized.
- The answer sets `place` state, which re-derives `tiltX` / `yaw`. Longitude L
  faces the camera when the effective yaw is `-π/2 - L`; pitching the parent
  group by the latitude raises that parallel to face the camera.
- Latitude is clamped to ±55°, past which the tilt pitches a pole at the camera
  and the framing breaks. High-latitude visitors (Reykjavík, Tromsø) settle
  slightly south of themselves.
- Earth's spin is computed from absolute elapsed time (`yaw + t * 0.02`) rather
  than accumulated per-frame deltas, so a target that arrives after the spin has
  started still lands the aim point exactly at settle, with no drift.
- Answers arriving after `RETARGET_DEADLINE` (6s from the scene clock) are
  dropped: by then Earth is large enough that re-aiming would read as a snap.

## The opening line

The opening line is fixed copy — "look at that dot. / that's here. / that's
home. that's us." — and never names the visitor's city. The location is used
only to aim the camera; the words stay the same for everyone.

## Fallback behaviour

If the lookup fails, is blocked (a VPN or privacy extension does not break it —
it just points somewhere else — but an ad blocker filtering `/api/` calls
would), or simply arrives late, `LAND_POINTS` supplies a random continent-center
target, which is the behaviour the sequence had before. Nothing about the
sequence depends on the location resolving.

## Privacy

IP-based geolocation is city-level and often off by tens of kilometres — it
locates the ISP's egress point, not a person. The coordinates are read off the
request, returned in the response, and forgotten: nothing is stored, logged,
persisted to disk, or attached to any identity, and the client keeps them only
in component state for the life of the animation. No consent prompt is used
because none is triggered — this is not the browser Geolocation API, which would
put a permission dialog in the middle of the sequence.

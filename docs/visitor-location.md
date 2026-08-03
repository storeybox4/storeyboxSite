# Visitor location in the Earth sequence

The "for the plot" Earth sequence ends with a 25-second dolly from deep space
down to a single point on the globe. That point is the visitor's own city,
resolved from the IP their request arrived on — so the pale blue dot they are
being asked to look at is, literally, where they are sitting.

## How the coordinates are obtained

`app/api/where/route.ts` returns `{ lat, lon, city?, region?, country? }`, or
`{}` when nothing is known.

1. **Vercel edge headers (production).** Vercel's network already resolves the
   client IP to a city-level point and forwards it as `x-vercel-ip-latitude`,
   `x-vercel-ip-longitude`, `x-vercel-ip-city`, `x-vercel-ip-country-region`,
   and `x-vercel-ip-country`. No API key, no third-party request, no added
   latency. City-name headers are percent-encoded, so they are decoded.
   Cloudflare's `cf-ip*` equivalents are read as a fallback in case the site
   ever moves.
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

The line that fades in over the pale dot names the city when one is known, on
its own line so the place lands as its own beat:

> look at that dot.
> that's oakland.
> that's home. that's us.

The substitution is `that's {city ?? "here"}`, so with no city the wording is
exactly the copy it has always been — there is no separate variant to maintain.

The block is anchored by its top edge (`top: 61%`, horizontal transform only),
so the third line extends downward and the gap between the dot and the first
line is unchanged. Nothing occupies that space while the line is up: on mobile
the quote scrim fades in at 8.6s, well after this line is gone at 7.4s.

The outer `EarthSequence` component (which owns the DOM overlay) is outside the
`<Canvas>` reconciler and therefore cannot see `EarthScene`'s `place` state.
It calls `requestPlace()` itself instead; because the promise is memoized at
module scope, that joins the existing request rather than issuing a second one.

Two guards decide whether the city is used at all:

- **`CITY_DEADLINE_MS` (1400ms from mount).** The line runs on a fixed CSS
  animation, `plotOpening 5.8s ease 1.6s both`, so it begins fading in at 1.6s
  and is fully legible by ~2.6s. A name that arrived later would swap a word in
  text the viewer is already reading. The request has ~3.5s of head start (it
  fires at module import, 1900ms before this component mounts) and on Vercel is
  a single header-read round trip, so in practice it always clears the gate.
- **`CITY_MAX_LENGTH` (20 characters).** Long names such as "frankfurt am main"
  push the two-line block to three and break the framing.

City names are lowercased to match the site-wide lowercase copy convention.

Worth knowing: this names the ISP's egress city, which for some visitors is the
next town over. "that's home. that's us." carries the sentence even when the
city is slightly off, since the claim is about belonging rather than coordinates.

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

// Client-side request for the visitor's approximate location (their country's
// center — see app/api/where/route.ts). Lives in its own tiny module so the
// landing page can fire the request the moment it mounts, long before the
// Earth sequence's heavy chunk and 8K textures start downloading; by the time
// the dolly needs an answer it has been in hand for however long the visitor
// sat on the landing page. The promise is memoized: one request per page load,
// shared between the landing page's warm-up call and the scene's consumer.

export type Place = { lat: number; lon: number };

let placeRequest: Promise<Place | null> | null = null;

export function requestPlace(): Promise<Place | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!placeRequest) {
    placeRequest = fetch("/api/where")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) =>
        data && Number.isFinite(data.lat) && Number.isFinite(data.lon)
          ? (data as Place)
          : null
      )
      .catch(() => null);
  }
  return placeRequest;
}

const siteUrl = "https://storeybox.club";

export function GET() {
  const body = `# storeybox

> A physical storytelling booth that leaves each visitor with a private cinematic film and analog photostrip.

Storeybox is built for real conversation in campuses, cities, events, venues, and pop-ups. Visitors answer guided prompts inside the booth, receive a physical photostrip, and can scan a QR code to watch their private story film.

## Key pages

- [Home](${siteUrl}/): overview of the Storeybox experience, current locations, testimonials, and access request link.
- [How it works](${siteUrl}/#how): four-step explanation of the booth experience.
- [Locations](${siteUrl}/#locations): current and requested Storeybox locations.
- [Get access](${siteUrl}/#waitlist): request Storeybox for a campus, venue, event, city, or pop-up.

## Social profiles

- [Instagram](https://www.instagram.com/storeyboxhq/)
- [LinkedIn](https://www.linkedin.com/company/storeybox)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

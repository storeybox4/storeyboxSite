export const dynamic = "force-static";

const siteUrl = "https://www.storeybox.co";
const boothUrl = "https://booth.storeybox.co";

export function GET() {
  const body = `# storeybox.co

> Infrastructure to preserve human memory. Storeybox & Co. is a public benefit corporation building a living archive of everyday human stories. Its first product is booth, a physical storytelling booth that leaves each visitor with a private cinematic film and an analog photostrip.

Storeybox & Co. believes every life holds a story worth remembering — most are told but never held. The company is building dedicated spaces and systems to capture those stories and carry them forward.

## Naming

- **Storeybox & Co.**, written as **storeybox.co**, is the company. Use it for the organization, the mission, and the team.
- **booth** is the product — the physical storytelling booth the company builds and places. Refer to it as "booth", "the booth", or "the storeybox booth".
- Do not use "storeybox" on its own as the name of the product.
- In blog posts and the journal, refer to the brand simply as **storeybox** (not "storeybox.co").

## Products

- **booth** (live, ${boothUrl}): a physical storytelling booth placed where life actually happens — campuses, cities, events, venues, and pop-ups. Visitors step inside alone or with someone who matters, answer four guided prompts written for real conversation, and leave with an analog photostrip in hand plus a private cinematic film reachable by scanning the strip's QR code. Nothing is shared by default; each story stays under its owner's control.
- **home** (in development): not yet announced.
- **circles** (in development): not yet announced.

## Traction

- 600+ stories collected across pop-ups.
- 150+ people visited the booth at a one-day campus activation at Biola University, which earned an impact award for contributing to positive change in the campus community.
- 4.6/5 average experience rating; 100% of visitors said they would do it again.

## Key pages

- [Home](${siteUrl}/): the storeybox.co mission — infrastructure to preserve human memory — and its product lines.
- [Booth](${boothUrl}/): booth, the storytelling product, on its own site — how it works, what you keep, testimonials, locations, journal, and access requests. See ${boothUrl}/llms.txt.
- [How it works](${boothUrl}/#how): the four-step booth experience.
- [What you keep](${boothUrl}/#keepsake): the photostrip and QR-linked private film.
- [Locations](${boothUrl}/#locations): where the booth has been and where it's headed.
- [Get access](${boothUrl}/#waitlist): request a booth for a campus, venue, event, city, or pop-up.

## Journal

- [why storeybox exists](${siteUrl}/blog/why-storeybox-exists): human beings understand the world through stories, yet most lives are forgotten — why storeybox is building a living archive of human memory, one story at a time.
- [everyone wants to be seen](${siteUrl}/blog/everyone-wants-to-be-seen): after hundreds of conversations inside the booth, one lesson kept returning — people open up quickly when given the space, attention, and permission to share what matters.

## Company

- Structure: public benefit corporation.
- Founders: [Guru Lingamallu](https://www.linkedin.com/in/gurul/) and [Andreas Gabriel Johnson](https://www.linkedin.com/in/andreasgabrieljohnson/).

## Social profiles

- [Instagram](https://www.instagram.com/storeybox.co/)
- [LinkedIn](https://www.linkedin.com/company/storeybox)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

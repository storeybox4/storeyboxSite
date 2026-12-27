import { PostLayout } from "../PostLayout";
import { whyStoreyboxExists } from "../posts";
import { postMetadata } from "../seo";

export const metadata = postMetadata(whyStoreyboxExists);

export default function WhyStoreyboxExists() {
  return (
    <PostLayout post={whyStoreyboxExists}>
      <p>
        Ask someone about the most important moments of their life, and
        they rarely mention historical events. They tell you about a
        conversation. A road trip. The day they met their spouse. The
        advice their grandfather gave them.
      </p>
      <p>
        Human beings understand the world through stories. Long before
        books or the internet, stories carried knowledge from one
        generation to the next: what mattered, what to avoid, who we
        were.
      </p>
      <p>
        Yet despite all our technology, human stories are still
        disappearing every day.
      </p>

      <h2>Most Lives Are Forgotten</h2>
      <p>
        History remembers a tiny fraction of humanity: kings,
        presidents, inventors, celebrities.
      </p>
      <p>But most life happens elsewhere.</p>
      <p>
        In kitchens. On long drives. At family gatherings. Between
        friends. In the ordinary moments that quietly shape who we
        become.
      </p>
      <p>
        For most of human history, those stories disappeared with the
        people who carried them. Not because they lacked value, but
        because nobody preserved them.
      </p>

      <h2>We Record Everything Except What It Meant</h2>
      <p>Memory preservation looks like a solved problem.</p>
      <p>
        Almost everyone carries a camera. We take billions of photos.
        Storage is cheap.
      </p>
      <p>
        But we have become very good at preserving what happened and
        very bad at preserving what it meant.
      </p>
      <p>
        A photograph shows where someone stood. A story tells you why
        that moment mattered.
      </p>
      <p>
        Stories hold the things a photograph cannot: how someone
        recovered from failure, what it felt like to raise a family, why
        they made a difficult decision, which sacrifices were worth
        making.
      </p>
      <p>They do not just tell us what happened.</p>
      <p>They tell us what it felt like to live.</p>

      <h2>Why It Matters</h2>
      <p>
        The stories we inherit help us answer some of life&apos;s most
        fundamental questions.
      </p>
      <p>Who am I?</p>
      <p>Where did I come from?</p>
      <p>What kind of life do I want to live?</p>
      <p>
        They connect us to the people who came before us and help us
        understand the people around us.
      </p>
      <p>
        When those stories disappear, we lose more than memories. We
        lose pieces of how people understood their lives.
      </p>

      <h2>What Storeybox Is Building</h2>
      <p>Storeybox began with a simple belief:</p>
      <p>Every life contains history worth preserving.</p>
      <p>So we asked:</p>
      <p>
        What if human stories could be captured, preserved, and
        connected across generations?
      </p>
      <p>We are building a living archive of human memory.</p>
      <p>
        A place for the moments that shaped people, the lessons they
        learned, the people they loved, and the experiences that defined
        their lives.
      </p>
      <p>
        Not just recordings stored somewhere, but stories that remain
        searchable, discoverable, and meaningful long into the future.
      </p>
      <p>
        A grandchild should be able to hear how their grandparents
        experienced the world. A community should be able to preserve
        the experiences that shaped it. Future generations should
        inherit not only a record of what happened, but what it felt
        like to live through it.
      </p>
      <p>Storeybox exists to make that possible.</p>
      <p>
        The first place we do it is booth, our physical storytelling
        booth.
      </p>
      <p>
        Because the most meaningful stories rarely make headlines.
      </p>
      <p>
        They&apos;re told around dinner tables, during late-night
        conversations, and in quiet moments between people who care
        about one another.
      </p>
      <p className="post-closing">Those stories deserve a future.</p>
    </PostLayout>
  );
}

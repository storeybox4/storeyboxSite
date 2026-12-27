import Link from "next/link";
import { PostLayout } from "../PostLayout";
import { everyoneWantsToBeSeen, postPath, whyStoreyboxExists } from "../posts";
import { postMetadata } from "../seo";

export const metadata = postMetadata(everyoneWantsToBeSeen);

export default function EveryoneWantsToBeSeen() {
  return (
    <PostLayout post={everyoneWantsToBeSeen}>
      <p>
        When we started running booth pop-ups, we thought we were
        testing a product.
      </p>
      <p>In reality, we were learning something about people.</p>
      <p>
        Over the course of hundreds of conversations, we watched
        strangers, friends, couples, and family members step into a booth
        and answer questions about their lives. Some conversations were
        funny. Others were emotional. Many surprised us.
      </p>
      <p>
        What surprised us most was not that people had stories. It was
        how little prompting they needed once they realized someone was
        actually listening.
      </p>
      <p>
        One participant spent ten minutes talking about the weekly phone
        calls he still has with his grandmother. Another talked about the
        last conversation she had with a friend before they moved across
        the country.
      </p>
      <p>
        Different stories, same feeling: wanting someone to know they
        mattered.
      </p>
      <p>
        People don&apos;t struggle to tell stories. They struggle to find
        spaces where someone is genuinely listening.
      </p>
      <p>
        The writer Brenda Ueland put it this way: &ldquo;When we are
        listened to, it creates us, makes us unfold and expand.&rdquo;
      </p>
      <p>
        The booth is intentionally designed around that idea.
        Participants enter with a friend, family member, or partner and
        are guided through prompts designed to spark conversation. The
        booth creates a comfortable environment. The software facilitates
        the discussion. Together, they create a space where people can
        focus entirely on one another.
      </p>
      <p>
        The stories people remembered most were rarely dramatic. They
        weren&apos;t about awards, achievements, or major public
        milestones. More often, they were about family traditions, old
        friendships, meaningful conversations, or small moments that
        became important only in retrospect.
      </p>
      <p>
        In Thornton Wilder&apos;s <em>Our Town</em>, Emily asks, &ldquo;Do
        any human beings ever realize life while they live it?&mdash;every,
        every minute?&rdquo;
      </p>
      <p>
        We started with{" "}
        <Link href={postPath(whyStoreyboxExists)}>
          the goal of preserving memories
        </Link>
        . Running pop-ups convinced us that preserving memories is only
        part of the mission. Creating spaces where those memories can be
        shared may be just as important.
      </p>
      <p>
        People aren&apos;t looking for attention. They&apos;re looking for
        recognition.
      </p>
      <p>They want to be seen.</p>
      <p>They want to be heard.</p>
      <p>They want to be understood.</p>
    </PostLayout>
  );
}

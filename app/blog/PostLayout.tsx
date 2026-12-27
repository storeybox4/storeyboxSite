import type { ReactNode } from "react";
import { boothUrl } from "../site";
import { PostFooter } from "./PostFooter";
import { PostNav } from "./PostNav";
import type { Post } from "./posts";
import { postStructuredData } from "./seo";

// Everything around an essay's text: JSON-LD, nav, title block, closing
// call to action, and footer. Pages pass only the body as children.
export function PostLayout({
  post,
  children,
}: {
  post: Post;
  children: ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(postStructuredData(post)),
        }}
      />

      <PostNav />

      <article className="post">
        <div className="post-inner">
          <a href={`${boothUrl}/#journal`} className="post-back">
            ← journal
          </a>

          <header className="post-header">
            <h1 className="post-title">{post.title}</h1>
            <p className="post-subtitle">{post.subtitle}</p>
          </header>

          <div className="post-body">{children}</div>

          <div className="post-cta">
            <a href={`${boothUrl}/#waitlist`} className="btn-primary">
              want a booth near you?
            </a>
          </div>
        </div>
      </article>

      <PostFooter />
    </>
  );
}

import type { Metadata } from "next";
import { siteUrl } from "../site";
import { postPath, type Post } from "./posts";

/** Search and share-card metadata for an essay page. */
export function postMetadata(post: Post): Metadata {
  const title = post.metaTitle ?? post.title;
  const { description } = post;

  return {
    title,
    description,
    alternates: {
      canonical: postPath(post),
    },
    openGraph: {
      title: `${title} | storeybox`,
      description,
      url: postPath(post),
      siteName: "storeybox",
      type: "article",
      images: [
        {
          url: "/share-preview.png",
          width: 1920,
          height: 1080,
          alt: "future you is watching",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | storeybox`,
      description,
      images: ["/share-preview.png"],
    },
  };
}

/** Article JSON-LD for an essay page. */
export function postStructuredData(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.headline,
    description: post.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}${postPath(post)}`,
    },
    publisher: {
      "@type": "Organization",
      name: "storeybox",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/assets/g12.png`,
      },
    },
    author: {
      "@type": "Organization",
      name: "storeybox",
      url: siteUrl,
    },
  };
}

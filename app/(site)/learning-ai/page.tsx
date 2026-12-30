import type { Metadata } from "next";
import { learning, site } from "@/data/content";
import { getLearningNotes, countTags } from "@/lib/posts";
import { LEARNING_PATH, LEARNING_TAG } from "@/lib/sections";
import { PostIndex } from "@/components/PostIndex";

export const metadata: Metadata = {
  title: learning.heading,
  description: learning.subheading,
  alternates: { canonical: `${site.url}${LEARNING_PATH}` },
  openGraph: {
    type: "website",
    title: `${learning.heading} — ${site.name}`,
    description: learning.subheading,
    url: `${site.url}${LEARNING_PATH}`,
  },
};

export default async function LearningPage() {
  const posts = await getLearningNotes();
  return (
    <PostIndex
      path={LEARNING_PATH}
      heading={learning.heading}
      subheading={learning.subheading}
      empty={learning.empty}
      posts={posts}
      tags={countTags(posts).filter((t) => t.tag !== LEARNING_TAG)}
    />
  );
}

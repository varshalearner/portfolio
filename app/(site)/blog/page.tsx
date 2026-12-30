import type { Metadata } from "next";
import { blog, site } from "@/data/content";
import { countTags, getBlogPosts } from "@/lib/posts";
import { PostIndex } from "@/components/PostIndex";

export const metadata: Metadata = {
  title: blog.heading,
  description: blog.subheading,
  alternates: { canonical: `${site.url}/blog` },
  openGraph: {
    type: "website",
    title: `${blog.heading} — ${site.name}`,
    description: blog.subheading,
    url: `${site.url}/blog`,
  },
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <PostIndex
      path="/blog"
      heading={blog.heading}
      subheading={blog.subheading}
      empty="No posts yet."
      posts={posts}
      tags={countTags(posts)}
    />
  );
}

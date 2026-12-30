import { Suspense } from "react";
import type { Post } from "@/lib/posts";
import { PostList, type PostMeta } from "@/components/PostList";
import { PageGlow } from "@/components/ui/PageGlow";
import { FadeUp } from "@/components/FadeUp";

interface PostIndexProps {
  /** Route of this page, used for tag filter links. */
  path: string;
  heading: string;
  subheading: string;
  /** Shown when the section has no posts yet. */
  empty: string;
  posts: Post[];
  tags: { tag: string; count: number }[];
}

/** Heading, tag filter and card grid shared by the blog and Learning AI pages. */
export function PostIndex({ path, heading, subheading, empty, posts, tags }: PostIndexProps) {
  const metas: PostMeta[] = posts.map(({ body: _body, ...meta }) => meta);

  return (
    <div className="relative">
      <PageGlow />
      <div className="container-site pb-16 pt-32 md:pb-24 md:pt-40">
        <FadeUp>
          <header className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2" />~{path}
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-6xl">
              <span className="text-gradient-muted">{heading}</span>
            </h1>
            <p className="mt-5 text-[17px] leading-relaxed text-muted md:text-lg">{subheading}</p>
          </header>
        </FadeUp>
        <div className="mx-auto max-w-5xl">
          {metas.length === 0 ? (
            <p className="card mx-auto mt-12 max-w-2xl p-10 text-center text-muted">{empty}</p>
          ) : (
            <Suspense fallback={<PostList basePath={path} posts={metas} tags={tags} />}>
              <PostList basePath={path} posts={metas} tags={tags} useQuery />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Utterances } from '@/components/Utterances';
import { MarkdownContent } from '@/components/posts/MarkdownContent';
import { PostCategoryBadge } from '@/components/posts/PostCategoryBadge';
import { PostNavigator } from '@/components/posts/PostNavigator';
import { PostTableOfContentsAside } from '@/components/posts/PostTableOfContentsAside';
import { TableOfContents } from '@/components/posts/TableOfContents';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { rewritePostAssetPaths } from '@/lib/post-images';
import { preparePostContent } from '@/lib/toc';
import { POST_CONTENT_START_ID } from '@/constants/post-layout';

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: '글을 찾을 수 없습니다' };
  }

  return {
    title: post.frontmatter.title,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { content: rawContent, showToc, headings } = preparePostContent(post.content);
  const content = rewritePostAssetPaths(rawContent, slug);
  const posts = getAllPosts();
  const currentIndex = posts.findIndex((item) => item.slug === slug);
  const olderPost =
    currentIndex >= 0 && currentIndex < posts.length - 1
      ? posts[currentIndex + 1]
      : null;
  const newerPost = currentIndex > 0 ? posts[currentIndex - 1] : null;

  return (
    <>
      {showToc && headings.length > 0 && (
        <PostTableOfContentsAside headings={headings} />
      )}

      <article className="space-y-10">
      <Link
        href="/posts"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        목록으로
      </Link>

      <header className="space-y-4 border-b border-border pb-8">
        <h1 className="text-2xl font-bold tracking-tight text-balance">
          {post.frontmatter.emoji && (
            <span className="mr-2" aria-hidden>
              {post.frontmatter.emoji}
            </span>
          )}
          {post.frontmatter.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <time dateTime={post.frontmatter.date}>{post.frontmatter.displayDate}</time>
          {post.frontmatter.author && <span>{post.frontmatter.author}</span>}
        </div>
        {post.categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.categories.map((category) => (
              <PostCategoryBadge key={category}>{category}</PostCategoryBadge>
            ))}
          </div>
        )}
      </header>

      {showToc && headings.length > 0 && (
        <div className="rounded-lg border border-border bg-muted/30 p-4 xl:hidden">
          <TableOfContents headings={headings} />
        </div>
      )}

      <div id={POST_CONTENT_START_ID} className="h-0" aria-hidden />
      <MarkdownContent content={content} />

      <PostNavigator olderPost={olderPost} newerPost={newerPost} />

      <section className="space-y-6 pt-8">
        <h2 className="text-lg font-semibold tracking-tight">댓글</h2>
        <Utterances label="post" />
      </section>
    </article>
    </>
  );
}

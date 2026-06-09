import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Post } from '@/types/post.type';

type PostNavigatorProps = {
  /** 목록 기준 더 예전에 작성된 글 (날짜가 이전) */
  olderPost: Post | null;
  /** 목록 기준 더 최근에 작성된 글 (날짜가 이후) */
  newerPost: Post | null;
};

export function PostNavigator({ olderPost, newerPost }: PostNavigatorProps) {
  if (!olderPost && !newerPost) return null;

  return (
    <nav
      className="grid gap-3 border-t border-border pt-10 sm:grid-cols-2"
      aria-label="이전·다음 글"
    >
      {olderPost ? (
        <Link
          href={`/posts/${olderPost.slug}`}
          className="group flex flex-col gap-1 rounded-lg border border-border p-4 transition-shadow duration-200 hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/25"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <ChevronLeft className="h-3.5 w-3.5" />
            이전 글
          </span>
          <span className="font-medium group-hover:underline underline-offset-4">
            {olderPost.frontmatter.emoji && (
              <span className="mr-1.5" aria-hidden>
                {olderPost.frontmatter.emoji}
              </span>
            )}
            {olderPost.frontmatter.title}
          </span>
        </Link>
      ) : (
        <div aria-hidden className="hidden sm:block" />
      )}

      {newerPost ? (
        <Link
          href={`/posts/${newerPost.slug}`}
          className="group flex flex-col items-end gap-1 rounded-lg border border-border p-4 text-right transition-shadow duration-200 hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/25 sm:col-start-2"
        >
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            다음 글
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
          <span className="font-medium group-hover:underline underline-offset-4">
            {newerPost.frontmatter.emoji && (
              <span className="mr-1.5" aria-hidden>
                {newerPost.frontmatter.emoji}
              </span>
            )}
            {newerPost.frontmatter.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

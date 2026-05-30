'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import type { Post } from '@/types/post';

type PostsListProps = {
  posts: Post[];
};

export function PostsList({ posts }: PostsListProps) {
  const categories = useMemo(() => ['All', ...getUniqueCategories(posts)], [posts]);
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.categories.includes(activeCategory));

  if (posts.length === 0) {
    return (
      <p className="text-muted-foreground text-sm leading-relaxed">
        아직 게시된 글이 없습니다. <code className="text-foreground">content/글-slug/index.md</code>{' '}
        경로에 마크다운 파일을 추가해 주세요.
      </p>
    );
  }

  return (
    <div className="space-y-10">
      <nav className="flex flex-wrap gap-4">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              'transition-all',
              activeCategory === category
                ? 'text-foreground font-semibold text-base'
                : 'text-muted-foreground hover:text-foreground text-sm',
            )}
          >
            {category}
          </button>
        ))}
      </nav>

      <div className="space-y-8">
        {filteredPosts.map((post) => (
          <article key={post.slug} className="group space-y-2">
            <Link href={`/posts/${post.slug}`} className="block space-y-2">
              <h2 className="text-lg font-medium text-foreground group-hover:underline underline-offset-4">
                {post.frontmatter.emoji && (
                  <span className="mr-2" aria-hidden>
                    {post.frontmatter.emoji}
                  </span>
                )}
                {post.frontmatter.title}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <time dateTime={post.frontmatter.date}>{post.frontmatter.displayDate}</time>
                {post.categories.length > 0 && (
                  <span>{post.categories.join(' · ')}</span>
                )}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

function getUniqueCategories(posts: Post[]): string[] {
  const set = new Set<string>();
  for (const post of posts) {
    for (const category of post.categories) {
      set.add(category);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'ko'));
}

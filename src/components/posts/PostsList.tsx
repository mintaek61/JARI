'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import type { Post } from '@/types/post';

type PostsListProps = {
  posts: Post[];
};

const DEFAULT_VISIBLE_CONFIG: { initial: number; step: number } = {
  initial: 10,
  step: 8,
};

// UI 확인용 임시 값 (확인 후 false로 되돌리면 10/8 사용)
const ACTIVE_VISIBLE_CONFIG = (false
  ? {
      initial: 5,
      step: 5,
    }
  : DEFAULT_VISIBLE_CONFIG);

export function PostsList({ posts }: PostsListProps) {
  const categories = useMemo(() => ['All', ...getUniqueCategories(posts)], [posts]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ACTIVE_VISIBLE_CONFIG.initial);
  const navRef = useRef<HTMLElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.categories.includes(activeCategory));
  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMorePosts = visibleCount < filteredPosts.length;

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const updateScrollState = () => {
      const { scrollLeft, scrollWidth, clientWidth } = nav;
      setCanScrollLeft(scrollLeft > 2);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 2);
    };

    updateScrollState();
    nav.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      nav.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [categories]);

  useEffect(() => {
    setVisibleCount(ACTIVE_VISIBLE_CONFIG.initial);
  }, [activeCategory]);

  const scrollCategories = (direction: 'left' | 'right') => {
    const nav = navRef.current;
    if (!nav) return;
    const amount = Math.max(160, Math.floor(nav.clientWidth * 0.5));
    nav.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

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
      <div className="relative">
        <nav
          ref={navRef}
          className="flex gap-3 overflow-x-auto whitespace-nowrap pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                'flex-none rounded-xl border px-3 py-1.5 text-sm font-medium transition-all',
                activeCategory === category
                  ? 'border-border bg-background text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_1px_3px_rgba(0,0,0,0.3)]'
                  : 'border-transparent text-muted-foreground hover:border-border/70 hover:text-foreground',
              )}
            >
              {category}
            </button>
          ))}
        </nav>
        {canScrollLeft && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background via-background/90 to-transparent" />
            <button
              type="button"
              onClick={() => scrollCategories('left')}
              className="absolute left-0 top-[42%] z-20 -translate-y-1/2 rounded-full border border-border bg-background/95 p-1.5 text-muted-foreground shadow-sm transition-colors hover:text-foreground"
              aria-label="이전 카테고리 보기"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          </>
        )}
        {canScrollRight && (
          <>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background via-background/90 to-transparent" />
            <button
              type="button"
              onClick={() => scrollCategories('right')}
              className="absolute right-0 top-[42%] z-20 -translate-y-1/2 rounded-full border border-border bg-background/95 p-1.5 text-muted-foreground shadow-sm transition-colors hover:text-foreground"
              aria-label="다음 카테고리 보기"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      <div className="space-y-8">
        {visiblePosts.map((post) => (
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
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <time dateTime={post.frontmatter.date}>{post.frontmatter.displayDate}</time>
                {post.categories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {post.categories.map((category) => (
                      <span
                        key={`${post.slug}-${category}`}
                        className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] leading-4 text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.35)]"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          </article>
        ))}

        {hasMorePosts && (
          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) => prev + ACTIVE_VISIBLE_CONFIG.step)
              }
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-5 py-2.5 text-sm font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_2px_8px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_14px_rgba(0,0,0,0.14)] active:translate-y-0 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_8px_rgba(0,0,0,0.35)] dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_6px_14px_rgba(0,0,0,0.45)]"
            >
              더보기 ({visiblePosts.length}/{filteredPosts.length})
            </button>
          </div>
        )}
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

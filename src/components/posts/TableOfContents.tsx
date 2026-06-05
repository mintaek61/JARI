'use client';

import { cn } from '@/lib/utils';
import { useActiveTocHeading } from '@/hooks/use-active-toc-heading';
import type { TocHeading } from '@/lib/toc';

type TableOfContentsProps = {
  headings: TocHeading[];
  className?: string;
};

export function TableOfContents({ headings, className }: TableOfContentsProps) {
  const activeId = useActiveTocHeading(headings);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="목차" className={cn('toc', className)}>
      <p className="toc-title">목차</p>
      <ol className="toc-list">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;

          return (
            <li
              key={heading.id}
              className="toc-item"
              style={{ paddingLeft: `${(heading.level - 2) * 0.75}rem` }}
            >
              <a
                href={`#${heading.id}`}
                className={cn('toc-link', isActive && 'toc-link--active')}
                aria-current={isActive ? 'location' : undefined}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

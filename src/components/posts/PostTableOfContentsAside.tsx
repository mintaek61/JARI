'use client';

import { useLayoutEffect, useRef } from 'react';
import { useScrollHeaderHidden } from '@/components/ScrollHeaderProvider';
import { TableOfContents } from '@/components/posts/TableOfContents';
import {
  HEADER_HIDE_SCROLL_THRESHOLD,
  POST_CONTENT_START_ID,
  TOC_HEADER_VISIBLE_TOP_PX,
  TOC_MIN_TOP_PX,
} from '@/constants/post-layout';
import type { TocHeading } from '@/lib/toc';

const XL_MEDIA = '(min-width: 1280px)';

type PostTableOfContentsAsideProps = {
  headings: TocHeading[];
};

/** 본문 오른쪽 고정 목차 — 상단: 본문 정렬, 스크롤 후: 헤더 숨김과 함께 위로 */
export function PostTableOfContentsAside({ headings }: PostTableOfContentsAsideProps) {
  const asideRef = useRef<HTMLElement>(null);
  const alignedTopRef = useRef<number | null>(null);
  const isHeaderHidden = useScrollHeaderHidden();

  useLayoutEffect(() => {
    const aside = asideRef.current;
    const anchor = document.getElementById(POST_CONTENT_START_ID);
    if (!aside || !anchor) return;

    const mediaQuery = window.matchMedia(XL_MEDIA);

    const captureAlignedTop = () => {
      if (window.scrollY < 16) {
        alignedTopRef.current = anchor.getBoundingClientRect().top;
      }
    };

    const updatePosition = () => {
      if (!mediaQuery.matches) {
        aside.style.removeProperty('top');
        aside.style.removeProperty('max-height');
        return;
      }

      captureAlignedTop();

      let top: number;

      if (isHeaderHidden) {
        top = TOC_MIN_TOP_PX;
      } else if (window.scrollY <= HEADER_HIDE_SCROLL_THRESHOLD) {
        top = Math.max(
          TOC_MIN_TOP_PX,
          alignedTopRef.current ?? anchor.getBoundingClientRect().top,
        );
      } else {
        top = TOC_HEADER_VISIBLE_TOP_PX;
      }

      aside.style.top = `${top}px`;
      aside.style.maxHeight = `calc(100vh - ${top}px - 1rem)`;
    };

    updatePosition();

    const resizeObserver = new ResizeObserver(updatePosition);
    resizeObserver.observe(anchor);
    resizeObserver.observe(document.documentElement);

    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, { passive: true });
    mediaQuery.addEventListener('change', updatePosition);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
      mediaQuery.removeEventListener('change', updatePosition);
    };
  }, [isHeaderHidden]);

  if (headings.length === 0) return null;

  return (
    <aside ref={asideRef} className="post-toc-aside">
      <TableOfContents headings={headings} />
    </aside>
  );
}

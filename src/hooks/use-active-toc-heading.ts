'use client';

import { useEffect, useState } from 'react';
import type { TocHeading } from '@/lib/toc';

/** 본문 제목 scroll-mt-24(6rem)과 맞춘 활성 구간 오프셋 */
const SCROLL_OFFSET = 96;

export function useActiveTocHeading(headings: TocHeading[]) {
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    if (headings.length === 0) {
      setActiveId(null);
      return;
    }

    const getHeadingElements = () =>
      headings
        .map((heading) => document.getElementById(heading.id))
        .filter((element): element is HTMLElement => element !== null);

    const updateActive = () => {
      const elements = getHeadingElements();
      if (elements.length === 0) return;

      const scrollPosition = window.scrollY + SCROLL_OFFSET;
      let current = headings[0].id;

      for (const element of elements) {
        if (element.offsetTop <= scrollPosition) {
          current = element.id;
        } else {
          break;
        }
      }

      setActiveId(current);
    };

    updateActive();

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);

    const content = document.querySelector('.post-content');
    const resizeObserver = new ResizeObserver(updateActive);
    if (content) resizeObserver.observe(content);

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
      resizeObserver.disconnect();
    };
  }, [headings]);

  return activeId;
}

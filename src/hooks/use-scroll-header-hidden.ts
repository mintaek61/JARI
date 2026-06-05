'use client';

import { useEffect, useState } from 'react';
import { HEADER_HIDE_SCROLL_THRESHOLD } from '@/constants/post-layout';

export function useScrollHeaderHiddenState(
  threshold = HEADER_HIDE_SCROLL_THRESHOLD,
): boolean {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY <= threshold) {
        setIsHidden(false);
      } else if (scrollY > lastScrollY) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      lastScrollY = scrollY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return isHidden;
}

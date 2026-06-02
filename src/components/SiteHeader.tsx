'use client';

import { Header } from '@/components/Header';
import { useScrollHeaderHidden } from '@/components/ScrollHeaderProvider';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const isHeaderHidden = useScrollHeaderHidden();

  return (
    <div
      className={cn(
        'site-header sticky top-0 z-40 -mx-6 px-6 py-2 transition-transform duration-300 ease-out',
        'bg-background',
        isHeaderHidden && 'site-header--hidden',
      )}
    >
      <Header />
    </div>
  );
}

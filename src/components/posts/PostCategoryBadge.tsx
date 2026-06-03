import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type PostCategoryBadgeProps = {
  children: ReactNode;
  className?: string;
};

export const postCategoryBadgeClassName =
  'inline-block rounded-full border border-border px-2 py-0.5 text-[11px] leading-4 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground';

export function PostCategoryBadge({ children, className }: PostCategoryBadgeProps) {
  return <span className={cn(postCategoryBadgeClassName, className)}>{children}</span>;
}

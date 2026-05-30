'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { siteMetadata } from '@/constants/site-metadata';
import { cn } from '@/lib/utils';

export type UtterancesLabel = keyof typeof siteMetadata.comments.utterances.labels;

type UtterancesProps = {
  /** GitHub Issues 라벨 — guestbook / post 등 페이지 유형별로 분리 */
  label: UtterancesLabel;
  className?: string;
};

/**
 * Utterances 댓글 위젯.
 * issue-term="pathname" → URL 경로마다 별도 Issue (/guestbook ≠ /posts/slug).
 */
export function Utterances({ label, className }: UtterancesProps) {
  const commentRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const repo = siteMetadata.comments.utterances.repo;
  const issueLabel = siteMetadata.comments.utterances.labels[label];

  useEffect(() => {
    if (!commentRef.current) return;

    const container = commentRef.current;
    container.querySelector('script')?.remove();
    container.querySelector('.utterances')?.remove();

    const script = document.createElement('script');
    script.src = 'https://utteranc.es/client.js';
    script.async = true;
    script.setAttribute('crossorigin', 'anonymous');
    script.setAttribute('repo', repo);
    script.setAttribute('issue-term', 'pathname');
    script.setAttribute('label', issueLabel);
    script.setAttribute(
      'theme',
      resolvedTheme === 'dark' ? 'github-dark' : 'github-light',
    );

    container.appendChild(script);
  }, [repo, resolvedTheme, pathname, issueLabel]);

  return <div ref={commentRef} className={cn('utterances-container min-h-[200px]', className)} />;
}

'use client';

import { useEffect, useRef } from 'react';

interface UtterancesProps {
  repo: string;
  path?: string;
  theme?: 'github-light' | 'photon-dark' | 'dark-blue' | 'icy-dark' | 'gruvbox-dark';
  issueTerm?: string;
  label?: string;
}

export function Utterances({
  repo,
  theme = 'github-light',
  issueTerm = 'pathname',
  label = 'comment',
}: UtterancesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 이미 utterances 스크립트가 있으면 중복 추가 방지
    if (containerRef.current.querySelector('script[src*="utteranc.es"]')) {
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://utteranc.es/client.js';
    script.setAttribute('repo', repo);
    script.setAttribute('issue-term', issueTerm);
    script.setAttribute('theme', theme);
    script.setAttribute('label', label);
    script.setAttribute('crossorigin', 'anonymous');
    script.async = true;

    containerRef.current.appendChild(script);

    return () => {
      containerRef.current?.replaceChildren();
    };
  }, [repo, theme, issueTerm, label]);

  return <div ref={containerRef} className="min-h-[200px]" />;
}

import GithubSlugger from 'github-slugger';

export type TocHeading = {
  id: string;
  level: number;
  text: string;
};

const TOC_BLOCK_PATTERN = /```toc\s*\n?```/gi;
const MARKDOWN_HEADING_PATTERN = /^(#{2,6})\s+(.+)$/;

/** Gatsby 블로그와 동일: 글 하단에 ` ```toc ` 블록이 있으면 목차를 표시합니다. */
export function hasTocBlock(markdown: string): boolean {
  return /```toc\b/i.test(markdown);
}

export function stripTocBlock(markdown: string): string {
  return markdown.replace(TOC_BLOCK_PATTERN, '').trimEnd();
}

function stripFencedCodeBlocks(markdown: string): string {
  return markdown.replace(/```[\s\S]*?```/g, '');
}

function stripMarkdownInline(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .trim();
}

/** 본문 H2~H6에서 목차 항목을 추출합니다 (rehype-slug와 동일한 slug 규칙). */
export function extractHeadings(markdown: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const withoutCode = stripFencedCodeBlocks(markdown);
  const headings: TocHeading[] = [];

  for (const line of withoutCode.split('\n')) {
    const match = line.match(MARKDOWN_HEADING_PATTERN);
    if (!match) continue;

    const level = match[1].length;
    const text = stripMarkdownInline(match[2]);
    if (!text) continue;

    headings.push({
      id: slugger.slug(text),
      level,
      text,
    });
  }

  return headings;
}

export function preparePostContent(markdown: string): {
  content: string;
  showToc: boolean;
  headings: TocHeading[];
} {
  const showToc = hasTocBlock(markdown);
  const content = showToc ? stripTocBlock(markdown) : markdown;
  const headings = showToc ? extractHeadings(content) : [];

  return { content, showToc, headings };
}

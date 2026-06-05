import { renderMarkdownToHtml } from '@/lib/render-markdown';

type MarkdownContentProps = {
  content: string;
};

export async function MarkdownContent({ content }: MarkdownContentProps) {
  const html = await renderMarkdownToHtml(content);

  return (
    <div
      className="post-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

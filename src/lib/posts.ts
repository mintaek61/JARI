import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Post, PostFrontmatter } from '@/types/post.type';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function getPostFilePath(slug: string) {
  return path.join(CONTENT_DIR, slug, 'index.md');
}

function parseCategories(categories: PostFrontmatter['categories']): string[] {
  if (!categories) return [];
  if (Array.isArray(categories)) return categories;
  return categories.split(/\s+/).filter(Boolean);
}

function toDisplayDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

function createExcerpt(content: string, maxLength = 160): string {
  const plain = content
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[[^\]]+\]\([^)]+\)/g, '$1')
    .replace(/[#>*_~\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trim()}…`;
}

function mapFrontmatter(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): { frontmatter: PostFrontmatter; categories: string[]; excerpt: string } {
  const categories = parseCategories(data.categories as PostFrontmatter['categories']);
  const title = String(data.title ?? slug);
  const date = String(data.date ?? new Date().toISOString());

  const frontmatter: PostFrontmatter = {
    title,
    date,
    displayDate: toDisplayDate(date),
    emoji: typeof data.emoji === 'string' ? data.emoji : undefined,
    author: typeof data.author === 'string' ? data.author : undefined,
    tags: typeof data.tags === 'string' ? data.tags : undefined,
    categories: (data.categories as PostFrontmatter['categories']) ?? categories.join(' '),
    draft: data.draft === true,
  };

  return {
    frontmatter,
    categories,
    excerpt: createExcerpt(content),
  };
}

function readPostFromSlug(slug: string): Post | null {
  const filePath = getPostFilePath(slug);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const { frontmatter, categories, excerpt } = mapFrontmatter(slug, data, content);

  return {
    slug,
    content,
    excerpt,
    frontmatter,
    categories,
  };
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  return fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) => fs.existsSync(getPostFilePath(slug)));
}

export function getAllPosts(includeDrafts = false): Post[] {
  return getPostSlugs()
    .map((slug) => readPostFromSlug(slug))
    .filter((post): post is Post => post !== null)
    .filter((post) => includeDrafts || !post.frontmatter.draft)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
    );
}

export function getPostBySlug(slug: string, includeDrafts = false): Post | null {
  const post = readPostFromSlug(slug);
  if (!post) return null;
  if (!includeDrafts && post.frontmatter.draft) return null;
  return post;
}

export function getPostCategories(posts: Post[]): string[] {
  const set = new Set<string>();
  for (const post of posts) {
    for (const category of post.categories) {
      set.add(category);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'ko'));
}

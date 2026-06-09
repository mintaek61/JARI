import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Project, ProjectFrontmatter, ProjectLinks } from '@/types/project.type';
import { resolveProjectThumbnail } from '@/lib/project-images';

const CONTENT_DIR = path.join(process.cwd(), 'content/projects');

function getProjectFilePath(slug: string) {
  return path.join(CONTENT_DIR, slug, 'index.md');
}

function parseStringList(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function toDisplayDate(date: string): string {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

function toDisplayPeriod(startDate: string, endDate: string): string {
  return `${toDisplayDate(startDate)} – ${toDisplayDate(endDate)}`;
}

function createExcerpt(content: string, maxLength = 200): string {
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

function parseLinks(data: Record<string, unknown>): ProjectLinks {
  const links: ProjectLinks = {};

  if (typeof data.github === 'string' && data.github) links.github = data.github;
  if (typeof data.demo === 'string' && data.demo) links.demo = data.demo;
  if (typeof data.post === 'string' && data.post) links.post = data.post;
  if (typeof data.googlePlay === 'string' && data.googlePlay) {
    links.googlePlay = data.googlePlay;
  }
  if (typeof data.appStore === 'string' && data.appStore) links.appStore = data.appStore;

  return links;
}

function mapFrontmatter(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): ProjectFrontmatter {
  const title = String(data.title ?? slug);
  const endDate = String(
    data.endDate ?? data.date ?? new Date().toISOString().slice(0, 10),
  );
  const startDate =
    typeof data.startDate === 'string' && data.startDate.trim()
      ? data.startDate.trim()
      : undefined;
  const description =
    typeof data.description === 'string' && data.description.trim()
      ? data.description.trim()
      : createExcerpt(content);
  const thumbnail =
    typeof data.thumbnail === 'string' && data.thumbnail.trim()
      ? data.thumbnail.trim()
      : undefined;

  const hasValidStartDate =
    startDate !== undefined && !Number.isNaN(new Date(startDate).getTime());
  const hasValidEndDate = !Number.isNaN(new Date(endDate).getTime());

  return {
    title,
    startDate,
    endDate,
    displayStartDate: hasValidStartDate ? toDisplayDate(startDate) : undefined,
    displayEndDate: toDisplayDate(endDate),
    displayPeriod:
      hasValidStartDate && hasValidEndDate
        ? toDisplayPeriod(startDate, endDate)
        : undefined,
    description,
    techStack: parseStringList(data.techStack),
    links: parseLinks(data),
    draft: data.draft === true,
    thumbnail,
    thumbnailUrl: resolveProjectThumbnail(slug, thumbnail),
    order:
      typeof data.order === 'number'
        ? data.order
        : typeof data.order === 'string' && data.order !== ''
          ? Number(data.order)
          : undefined,
  };
}

function readProjectFromSlug(slug: string): Project | null {
  if (slug.startsWith('_')) return null;

  const filePath = getProjectFilePath(slug);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);

  return {
    slug,
    content,
    frontmatter: mapFrontmatter(slug, data, content),
  };
}

export function getProjectSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  return fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name)
    .filter((slug) => fs.existsSync(getProjectFilePath(slug)));
}

export function getAllProjects(includeDrafts = false): Project[] {
  return getProjectSlugs()
    .map((slug) => readProjectFromSlug(slug))
    .filter((project): project is Project => project !== null)
    .filter((project) => includeDrafts || !project.frontmatter.draft)
    .sort((a, b) => {
      const orderA = a.frontmatter.order ?? Number.POSITIVE_INFINITY;
      const orderB = b.frontmatter.order ?? Number.POSITIVE_INFINITY;
      if (orderA !== orderB) return orderA - orderB;

      return (
        new Date(b.frontmatter.endDate).getTime() -
        new Date(a.frontmatter.endDate).getTime()
      );
    });
}

export function getProjectBySlug(slug: string, includeDrafts = false): Project | null {
  const project = readProjectFromSlug(slug);
  if (!project) return null;
  if (!includeDrafts && project.frontmatter.draft) return null;
  return project;
}

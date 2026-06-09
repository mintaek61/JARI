import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Project } from '@/types/project.type';

type ProjectsListProps = {
  projects: Project[];
};

function normalizePostHref(post: string) {
  if (post.startsWith('/')) return post;
  return `/posts/${post}`;
}

export function ProjectsList({ projects }: ProjectsListProps) {
  if (projects.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        등록된 프로젝트가 없습니다.{' '}
        <code className="text-foreground">content/projects/프로젝트-slug/index.md</code>
        파일을 추가해 주세요.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {projects.map((project) => {
        const { title, description, techStack, displayEndDate, displayPeriod, links, thumbnailUrl } =
          project.frontmatter;

        return (
          <article
            key={project.slug}
            className="group space-y-4 border-b border-border pb-8 last:border-0"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="text-lg font-medium text-foreground">{title}</h2>
                <time
                  dateTime={project.frontmatter.endDate}
                  className="text-xs text-muted-foreground"
                >
                  {displayPeriod ?? displayEndDate}
                </time>
              </div>
              {thumbnailUrl && (
                <img
                  src={thumbnailUrl}
                  alt=""
                  className="block h-auto w-full max-w-full rounded-lg border border-border"
                />
              )}
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {techStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_1px_3px_rgba(0,0,0,0.3)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4">
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
              )}
              {links.demo && (
                <a
                  href={links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Demo</span>
                </a>
              )}
              {links.post && (
                <Link
                  href={normalizePostHref(links.post)}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Post
                </Link>
              )}
              {links.googlePlay && (
                <a
                  href={links.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Google Play
                </a>
              )}
              {links.googlePlay && links.appStore && (
                <span className="text-muted-foreground/40" aria-hidden>
                  ·
                </span>
              )}
              {links.appStore && (
                <a
                  href={links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  App Store
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export type ProjectLinks = {
  github?: string;
  demo?: string;
  post?: string;
  googlePlay?: string;
  appStore?: string;
};

export type ProjectFrontmatter = {
  title: string;
  startDate?: string;
  endDate: string;
  displayStartDate?: string;
  displayEndDate: string;
  /** startDate ~ endDate 기간 문자열 */
  displayPeriod?: string;
  description: string;
  techStack: string[];
  links: ProjectLinks;
  draft?: boolean;
  /** 숫자가 작을수록 먼저 표시 (미지정 시 endDate 내림차순) */
  order?: number;
  /** content/projects/{slug}/ 내 상대 경로 또는 절대 URL */
  thumbnail?: string;
  thumbnailUrl?: string;
};

export type Project = {
  slug: string;
  content: string;
  frontmatter: ProjectFrontmatter;
};

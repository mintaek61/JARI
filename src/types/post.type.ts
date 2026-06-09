export type PostFrontmatter = {
  title: string;
  date: string;
  displayDate: string;
  emoji?: string;
  author?: string;
  tags?: string;
  categories: string | string[];
  draft?: boolean;
};

export type Post = {
  slug: string;
  content: string;
  excerpt: string;
  frontmatter: PostFrontmatter;
  categories: string[];
};

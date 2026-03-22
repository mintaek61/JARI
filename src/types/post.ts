export type Post = {
  id: string;
  slug: string;
  excerpt: string;
  html?: string;
  frontmatter: PostFrontmatter;
  categories: string[];
};

export type PostFrontmatter = {
  title: string;
  date: string;
  emoji?: string;
  categories: string;
};

export const placeholderPosts: Omit<Post, 'html'>[] = [
  {
    id: '1',
    slug: 'react-query-guide',
    excerpt: 'React Query를 활용한 효율적인 데이터 페칭과 캐싱에 대해 알아보겠습니다.',
    frontmatter: {
      title: 'React Query 가이드',
      date: '2024.01.15',
      emoji: '📘',
      categories: 'featured-튜토리얼 React',
    },
    categories: ['튜토리얼', 'React'],
  },
  {
    id: '2',
    slug: 'nextjs-15-features',
    excerpt: 'Next.js 15에서 추가된 새로운 기능들과 개선사항을 살펴보겠습니다.',
    frontmatter: {
      title: 'Next.js 15 신기능',
      date: '2024.01.10',
      emoji: '⚡',
      categories: 'featured-회고 Next.js',
    },
    categories: ['회고', 'Next.js'],
  },
  {
    id: '3',
    slug: 'typescript-type-guard',
    excerpt: 'TypeScript의 타입 가드를 활용하여 더 안전한 코드를 작성하는 방법을 알아보겠습니다.',
    frontmatter: {
      title: 'TypeScript 타입 가드',
      date: '2024.01.05',
      emoji: '🛡️',
      categories: 'TypeScript',
    },
    categories: ['TypeScript'],
  },
];

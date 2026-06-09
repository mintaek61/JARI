export const siteMetadata = {
  title: '오민택 포트폴리오',
  description: '개발자 포트폴리오 및 블로그',
  language: 'ko',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',

  comments: {
    utterances: {
      repo: 'mintaek61/mintaek-devlog',
      /** GitHub Issues 라벨 — 페이지 유형별 댓글 스레드 분리 */
      labels: {
        guestbook: 'guestbook',
        post: 'post',
      },
    },
  },

  author: {
    name: '오민택',
    nickname: '민택',
    stack: ['Frontend', 'React', 'TypeScript', 'Next.js'],
    bio: {
      email: 'omt610@gmail.com',
      residence: 'Seoul, South Korea',
      intro: [
        '사용자 중심의 직관적인 인터페이스를 설계하고 구현합니다.',
        '반응형 디자인과 접근성을 고려한 웹 애플리케이션을 개발합니다.',
        '최신 기술 트렌드를 활용하여 사용자 경험을 지속적으로 개선합니다.',
      ],
    },
    social: {
      github: 'https://github.com/mintaek61',
      linkedIn: 'https://www.linkedin.com/in/ohmintaek99/',
      resume: '',
    },
    dropdown: {
      velog: 'https://velog.io',
      tistory: '',
    },
  },

  timestamps: [
    {
      category: 'Career',
      date: '2024.01 - NOW',
      en: 'Company Name',
      kr: '회사명',
      info: 'Frontend Developer',
      link: '',
    },
    {
      category: 'Career',
      date: '2023.01 - 2023.12',
      en: 'Previous Company',
      kr: '이전 회사',
      info: 'Web Developer',
      link: '',
    },
    {
      category: 'Activity',
      date: '2024.01 - NOW',
      en: 'Community',
      kr: '커뮤니티',
      info: 'IT 커뮤니티 활동',
      link: '',
    },
  ],

  playground: {
    projects: [
      {
        id: '1',
        title: '프로젝트 1',
        description: '프로젝트 설명 placeholder. 사용자 경험을 중시한 현대적인 웹 애플리케이션입니다.',
        techStack: ['React', 'TypeScript', 'Next.js'],
        thumbnailUrl: '',
        links: {
          post: '',
          github: 'https://github.com',
          demo: '',
          googlePlay: '',
          appStore: '',
        },
      },
      {
        id: '2',
        title: '프로젝트 2',
        description: '프로젝트 설명 placeholder. 성능과 사용성을 모두 고려한 풀스택 애플리케이션입니다.',
        techStack: ['Next.js', 'Tailwind', 'Node.js'],
        thumbnailUrl: '',
        links: {
          post: '',
          github: 'https://github.com',
          demo: '',
          googlePlay: '',
          appStore: '',
        },
      },
    ],
  },

  featured: [
    { title: '추천 포스트 1', category: 'featured-튜토리얼' },
    { title: '추천 포스트 2', category: 'featured-회고' },
  ],
} as const;

export type SiteMetadata = typeof siteMetadata;
export type Timestamp = (typeof siteMetadata.timestamps)[number];
export type Project = (typeof siteMetadata.playground.projects)[number];
export type Author = typeof siteMetadata.author;

/** OS 기본 메일 앱 대신 Gmail 웹 작성 화면으로 연결 */
export function getGmailComposeUrl(email: string) {
  return `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(email)}`;
}

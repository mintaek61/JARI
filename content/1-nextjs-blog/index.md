---
emoji: ⚡
title: Next.js로 블로그 만들기
date: '2026-06-09 12:00:00'
author: 오민택
tags: nextjs react typescript
categories: Dev Next.js
draft: false
---

마크다운으로 글을 쓰고, Next.js App Router로 렌더링하는 개인 블로그를 만들 때의 구조와 선택을 정리했습니다.

## 왜 Next.js인가

정적 사이트 생성(SSG)과 서버 컴포넌트를 기본으로 쓸 수 있어, 블로그처럼 **콘텐츠 위주**인 사이트에 잘 맞습니다. 글 목록·상세 페이지를 빌드 시점에 만들어 두면 배포 후에도 빠르게 응답할 수 있습니다.

## 콘텐츠 폴더 구조

글은 `content/{slug}/index.md` 형태로 둡니다.

```
content/
├── draft-sample/     # 초안 템플릿 (draft: true)
├── post01/
│   └── index.md
└── projects/         # 프로젝트 전용 (포스트와 분리)
```

각 폴더에 `index.md` 하나와, 필요하면 **같은 폴더에 이미지**를 함께 둡니다.

```md
![설명](./screenshot.png)
```

상대 경로 이미지는 `/post-assets/{slug}/...` 로 변환되어 서빙됩니다.

## frontmatter

글 상단 YAML에 제목, 날짜, 카테고리 등을 넣습니다.

```yaml
---
emoji: ⚡
title: Next.js로 블로그 만들기
date: '2026-06-09 12:00:00'
author: 오민택
categories: Dev Next.js
draft: false
---
```

`draft: true`이면 목록과 상세 페이지에 노출되지 않습니다.

## 마크다운 렌더링

`gray-matter`로 frontmatter를 파싱하고, `unified` + `remark` + `rehype`로 HTML로 변환합니다. 코드 블록은 `rehype-pretty-code`와 Shiki로 하이라이팅합니다.

본문 이미지는 CSS로 **본문 너비(최대 624px)** 에 맞게 표시되므로, 캡처나 외부 이미지를 넣을 때 `width`를 일일이 지정하지 않아도 됩니다.

## 페이지 구성

| 경로 | 역할 |
|------|------|
| `/posts` | 글 목록 |
| `/posts/[slug]` | 글 상세 + 목차 + Utterances 댓글 |
| `/projects` | 프로젝트 목록 |
| `/guestbook` | 방명록 |

레이아웃은 `max-w-2xl` 중앙 정렬로 읽기 좋은 폭을 유지합니다.

## 배포

`main` 브랜치에 push하면 Vercel이 자동으로 빌드·배포합니다. 환경 변수로 `NEXT_PUBLIC_SITE_URL`만 맞춰 두면 SEO·댓글 등에서 도메인을 일관되게 쓸 수 있습니다.

## 정리

- 글: `content/{slug}/index.md` + 같은 폴더 이미지
- 초안: `draft: true`
- 프로젝트: `content/projects/` (별도 데이터)
- 정적 파일(파비콘, 프로필): `public/`

이 구조면 글 쓰기에 집중하고, 나머지는 프레임워크와 빌드 파이프라인에 맡길 수 있습니다.

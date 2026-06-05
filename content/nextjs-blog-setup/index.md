---
emoji: ⚡
title: Next.js로 마크다운 블로그 붙이기
date: '2026-05-22 10:00:00'
author: 오민택
tags: nextjs markdown blog
categories: Dev
---

포트폴리오에 **Next.js App Router** 기반 블로그를 연결하면서 정리한 내용입니다.  
`content` 폴더의 Markdown만으로 글을 추가·배포할 수 있습니다.

## 왜 파일 기반인가

- Git으로 글 버전 관리가 쉽습니다.
- CMS 없이도 빠르게 초안을 쓸 수 있습니다.
- 빌드 시 정적 HTML로 생성되어 읽기 성능이 좋습니다.

## 핵심 구조

| 경로 | 역할 |
| --- | --- |
| `content/{slug}/index.md` | 포스트 본문 + frontmatter |
| `src/lib/posts.ts` | Markdown 파싱·목록·상세 조회 |
| `src/app/posts/[slug]/page.tsx` | 포스트 상세 페이지 |

## 코드 스니펫

```ts
export function getAllPosts() {
  return getPostSlugs()
    .map((slug) => readPostFromSlug(slug))
    .filter((post) => post && !post.frontmatter.draft)
    .sort((a, b) => new Date(b.frontmatter.date).getTime() - ...);
}
```

## 배포 시 체크리스트

1. `NEXT_PUBLIC_SITE_URL`을 실제 도메인으로 설정합니다.
2. Utterances는 `pathname`마다 Issue가 분리됩니다.
3. `draft: true` 글은 목록에 나오지 않습니다.

```toc
```

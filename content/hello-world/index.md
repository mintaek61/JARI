---
emoji: 👋
title: 블로그에 오신 것을 환영합니다
date: '2026-05-30 12:00:00'
author: 오민택
tags: blog
categories: Dev
---

Next.js 포트폴리오에 **Markdown 기반 블로그**를 연결했습니다.  
이제 Gatsby 블로그처럼 파일만 추가하면 글이 자동으로 목록에 노출됩니다.

## 새 글 작성 방법

1. `content` 폴더 아래에 **slug 폴더**를 만듭니다. (예: `content/my-first-post/`)
2. 그 안에 `index.md` 파일을 작성합니다.
3. 파일 상단에 아래와 같은 **frontmatter**를 넣습니다.

```md
---
emoji: 📝
title: 글 제목
date: '2026-05-30 12:00:00'
author: 오민택
tags: react nextjs
categories: Dev
draft: false
---
```

4. 개발 서버를 실행 중이라면 저장 후 `/posts`에서 확인합니다.

## Markdown 문법 예시

### 코드 블록

```tsx
export function greet(name: string) {
  return `Hello, ${name}!`;
}
```

### 목록

- Markdown 파일은 Git으로 버전 관리됩니다.
- 빌드 시 정적 페이지로 생성됩니다.
- `draft: true`이면 목록·상세에 노출되지 않습니다.

### 인용

> 좋은 글은 기록에서 시작됩니다.

### 표 (GFM)

| 항목 | 설명 |
| --- | --- |
| slug | URL 경로 (`/posts/hello-world`) |
| categories | 공백으로 여러 개 지정 가능 |

## 목차 (ToC) 사용법

Gatsby 블로그처럼 글 **맨 아래**에 아래 블록을 넣으면, 본문의 H2~H6 제목으로 목차가 자동 생성됩니다.

````
```toc
```
````

목차는 큰 화면에서는 본문 오른쪽에, 모바일에서는 본문 위에 표시됩니다.

앞으로 코드 하이라이트, 검색 등 기능을 순서대로 옮겨 올 예정입니다.

```toc
```

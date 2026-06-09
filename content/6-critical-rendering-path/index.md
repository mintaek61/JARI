---
emoji: 📊
title: LCP가 느린데 CSS는 head에 있는데
date: '2026-03-31 10:00:00'
author: 오민택
tags: performance lcp crp web-vitals frontend cs
categories: Dev Frontend CS
draft: false
---

Lighthouse에서 LCP(Largest Contentful Paint)가 4초 넘게 나왔습니다. CSS는 `<head>`에 넣었고, `<script defer>`도 썼는데요. "크리티컬 렌더링 패스만 지키면 된다"고 배웠는데, 숫자는 그대로였습니다.

## 알고 있던 것

크리티컬 렌더링 패스(CRP)는 HTML을 받아 **첫 픽셀을 그리기까지**의 경로입니다.

```
HTML → DOM
CSS  → CSSOM (렌더 트리 전 CSS 필요 → CSS는 렌더 블로킹)
DOM + CSSOM → Render Tree → Layout → Paint
```

JS는 파싱을 막을 수 있어 `defer`/`async`로 조절합니다.

## 파고든 질문

체크리스트를 다 지켰는데 LCP가 느리다면, **LCP 요소는 무엇이고 그 리소스가 언제 unblock 되는지**를 봐야 합니다. CRP는 필요조건이지 충분조건이 아닙니다.

## 깊이 파기

### LCP 후보는 페이지마다 다르다

LCP는 보통 다음 중 하나입니다.

- 큰 `<img>` 또는 `background-image`
- 블록 수준 텍스트(`<h1>`, `<p>`)
- `<video>` 포스터

히어로 이미지가 LCP인데 `loading="lazy"`가 걸려 있으면, "올바른 HTML 구조"와 무관하게 LCP가 늦어집니다. **LCP 이미지는 lazy를 빼고** `fetchpriority="high"`를 검토합니다.

### 네트워크 워터폴이 CRP를 늘린다

```html
<head>
  <link rel="stylesheet" href="/app.css" />
  <!-- app.css 안에 @import url('fonts.css') → 직렬 다운로드 -->
</head>
```

CSS 안의 `@import`는 추가 RTT를 만듭니다. 폰트 CSS·웹폰트 파일이 LCP 텍스트를 막으면 FCP/LCP가 밀립니다.

`rel="preload"`로 LCP 이미지나 핵심 폰트를 일찍 당겨올 수 있지만, 남용하면 대역폭 경쟁만 심해집니다.

### JS가 늦게 content를 채우는 경우

Next.js·React SPA에서 LCP 요소가 클라이언트 fetch 이후에야 DOM에 들어가면, CRP 자체는 짧아도 **LCP 시점은 API 응답**에 묶입니다. 이건 "CSS head 배치" 문제가 아닙니다.

- 서버 컴포넌트·SSR로 LCP 마크업을 첫 HTML에 넣기
- 스켈레톤이 LCP로 잡히지 않게 실제 콘텐츠 우선 노출

### DevTools로 추적하는 방법

1. **Performance** 녹화 → Timings에서 LCP 마커 확인
2. **Network**에서 LCP 이미지/문서의 start → response end
3. **Coverage**로 사용하지 않는 CSS 비율 확인 (파싱·매칭 비용)

"렌더 블로킹" 리소스 목록은 Lighthouse가 표시합니다. 길이가 아니라 **LCP와의 의존 관계**를 봅니다.

### document.write와 서드파티

광고·태그 매니저 스크립트가 동기적으로 head를 막으면 체크리스트를 지켜도 CRP가 깨집니다. 서드파티는 `async`·지연 로드·Partytown 같은 격리를 검토합니다.

## 프론트엔드에서의 의미

| 조치 | LCP에 도움이 되는 경우 |
|------|------------------------|
| CSS를 head에 | 렌더 트리 지연 방지 (기본) |
| LCP 이미지 preload + priority | LCP가 이미지일 때 |
| 폰트 `font-display: swap` | 텍스트 LCP, FOIT 방지 |
| API 데이터 SSR | LCP가 클라이언트 렌더 결과일 때 |

블로그처럼 정적 MDX/SSG면 LCP는 대개 **첫 큰 텍스트 또는 히어로 이미지**입니다. `next/image`의 priority prop은 이 맥락에서 의미가 있습니다.

## 정리 & 내가 틀렸던 것

- **정리:** CRP는 "첫 페인트까지의 공장 라인"이고, LCP는 "가장 큰 콘텐츠가 그 라인 끝에서 언제 찍히느냐"입니다.
- **틀렸던 점:** CSS/JS 배치만 맞추면 점수가 오를 거라고 믿고, LCP 요소와 워터폴은 안 봤습니다.

## 참고

- [web.dev — LCP](https://web.dev/articles/lcp)
- [web.dev — Optimize CRP](https://web.dev/articles/critical-rendering-path)

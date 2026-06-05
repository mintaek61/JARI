---
emoji: 🚀
title: 프론트엔드 성능 최적화 체크리스트
date: '2026-05-10 08:30:00'
author: 오민택
tags: performance web-vitals optimization
categories: Dev Performance React Next.js CoreWebVitals
---

실무에서 자주 확인하는 프론트엔드 성능 항목들을 정리했습니다.  
포스트별 카테고리 탭 정렬 테스트를 위해 카테고리를 5개 넣었습니다.

## 렌더링 병목 먼저 찾기

- Lighthouse, Web Vitals로 현재 상태를 수치화합니다.
- 불필요한 리렌더를 React DevTools Profiler로 확인합니다.
- 이미지/폰트 로딩 순서를 점검합니다.

## 번들 크기 줄이기

```tsx
const HeavyChart = dynamic(() => import('./HeavyChart'), {
  ssr: false,
});
```

페이지 진입에 꼭 필요한 코드만 먼저 불러오고, 나머지는 지연 로딩합니다.

## 이미지 최적화

| 항목 | 권장 |
| --- | --- |
| 포맷 | WebP/AVIF |
| 크기 | 실제 표시 영역 기준 |
| 로딩 | above-the-fold만 `priority` |

## 마무리

성능 최적화는 단발 작업보다 **지속적인 모니터링**이 중요합니다.

```toc
```

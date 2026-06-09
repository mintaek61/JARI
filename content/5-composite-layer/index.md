---
emoji: 🎨
title: transform만 바꿨는데 왜 빨라 보이는가
date: '2026-03-24 10:00:00'
author: 오민택
tags: browser rendering performance css frontend cs
categories: Dev Frontend CS
draft: false
---

슬라이드 애니메이션을 `left`로 옮기면 프레임이 떨어졌습니다. 같은 UI를 `transform: translateX`로 바꾸니 60fps에 가깝게 나왔습니다. "GPU 가속"이라는 말은 들었지만, 왜 `left`와 `transform`이 다른지·언제 오히려 느려지는지는 몰랐습니다.

## 알고 있던 것

브라우저는 HTML/CSS를 DOM·CSSOM으로 만든 뒤 렌더 트리를 구성하고, Layout(위치·크기) → Paint(픽셀) 순으로 그립니다. 위치·크기 변경은 Reflow(Layout)를 유발하고, 색만 바꾸면 Repaint만 일어나 Reflow보다 가볍습니다.

## 파고든 질문

`transform`과 `opacity`만 바꿀 때 "Layout을 건너뛴다"는 말은 정확한가? Composite layer는 누구나 만드는 게 이득인가?

## 깊이 파기

### 파이프라인 단계 다시 쪼개기

최신 Chromium 계열은 대략 다음 단계로 나뉩니다.

```
Style → Layout → Paint → Composite
```

- **Layout:** 기하 정보 계산. 한 요소의 width가 바뀌면 주변까지 영향을 줄 수 있습니다.
- **Paint:** 어떤 픽셀을 어떻게 칠할지 기록(디스플레이 리스트).
- **Composite:** 레이어를 GPU 텍스처처럼 합성. `transform`·`opacity` 변경은 여기서 처리될 수 있습니다.

`element.style.left = "100px"` → Layout부터 다시 갈 가능성이 큽니다.  
`element.style.transform = "translateX(100px)"` → 이미 composite layer에 올라가 있다면 Layout 없이 합성만 바뀔 수 있습니다.

### Layout thrashing (읽기·쓰기 교차)

```javascript
// 나쁜 예: 매번 layout 강제
for (const el of items) {
  const h = el.offsetHeight; // 읽기 → layout
  el.style.height = h + 10 + "px"; // 쓰기 → invalidation
}

// 나은 예: 읽기와 쓰기 분리
const heights = items.map((el) => el.offsetHeight);
items.forEach((el, i) => {
  el.style.height = heights[i] + 10 + "px";
});
```

동기 JS가 DOM 기하를 **읽었다 썼다** 반복하면 브라우저가 중간 layout을 여러 번 수행합니다. 애니메이션 중 `getBoundingClientRect()`를 매 프레임 호출해도 같은 함정입니다.

### Composite layer 남발의 대가

`will-change: transform`이나 3D `transform`은 별도 레이어를 만들어 합성 비용을 줄이기도 하지만, 레이어마다 메모리와 합성 작업이 듭니다. 레이어가 수십 개면 GPU 메모리와 타일링 비용이 커집니다.

DevTools Performance 패널에서 **Layers** 뷰로 확인해 보세요. "전부 will-change"는 만능이 아닙니다.

### contain과 content-visibility

큰 리스트에서 뷰포트 밖 subtree의 layout/paint 범위를 줄이려면 `content-visibility: auto` 같은 속성을 검토할 수 있습니다. "애니메이션 최적화"와 "초기 렌더 범위 축소"는 다른 축입니다.

## 프론트엔드에서의 의미

- **Framer Motion, CSS transition**은 내부적으로 transform/opacity를 쓰는 이유가 있습니다.
- **가상 스크롤**은 DOM 노드 수를 줄이는 전략이고, 남은 노드의 style 읽기/쓰기 패턴은 여전히 thrashing 규칙을 따릅니다.
- **React 리렌더**가 잦아도, 실제 비용은 "커밋 후 브라우저가 layout을 다시 하느냐"에서 갈립니다.

## 정리 & 내가 틀렸던 것

- **정리:** `transform`이 빠른 건 GPU 마법이 아니라 **Layout 단계를 피하거나 줄이는** 경우가 많기 때문입니다.
- **틀렸던 점:** 모든 요소에 `will-change`를 걸었다가 메모리 사용량만 늘렸습니다.

## 참고

- [Chrome Developers — Stick to compositor-only properties](https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count)
- [CSS Triggers](https://csstriggers.com/) — 속성별로 어떤 단계가 트리거되는지

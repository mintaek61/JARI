---
emoji: ⚛️
title: 렌더 중 클릭이 먹히지 않던 이유
date: '2026-04-28 10:00:00'
author: 오민택
tags: react fiber concurrent rendering frontend cs
categories: Dev Frontend CS
draft: false
---

큰 테이블을 필터링할 때 입력창에 타이핑하면 버튼 클릭이 잠깐 무시되는 것 같았습니다. CPU를 오래 쓰는 동기 렌더가 끝날 때까지 UI가 멈춘 듯 보였습니다. React 16에서 Fiber가 도입됐다는 말은 들었는데, "내 코드에서 뭐가 달라지지?"가 감이 안 왔습니다.

## 알고 있던 것

React는 상태가 바뀌면 Virtual DOM을 만들고 이전 트리와 diff한 뒤, 바뀐 부분만 실제 DOM에 반영합니다(Reconciliation). React 16+에는 작업을 쪼개 우선순위를 매기는 **Fiber** 아키텍처가 있습니다.

## 파고든 질문

Fiber가 "렌더링 중간에 멈출 수 있다"는 건, **모든** 업데이트에 적용되나? Concurrent Mode·`startTransition`은 어디에 쓰면 체감되나?

## 깊이 파기

### Fiber 이전: 동기 스택 reconciler

한 번 렌더가 시작되면 끝까지 콜스택을 타고 내려갑니다. 수천 개 행을 한 컴포넌트에서 map하면 그 시간 동안 메인 스레드가 바빠져 입력·클릭 처리가 밀립니다.

### Fiber: 작업 단위와 스케줄링

Fiber는 reconciler를 **연결 리스트 형태의 작업 단위**로 쪼갭니다. 각 fiber 노드마다 일정 양의 일을 하고, 브라우저에게 제어권을 돌려줄 수 있습니다( cooperative scheduling ).

```
렌더 phase (interruptible) → commit phase (atomic)
```

- **Render:** Virtual DOM 비교, effect 목록 준비. 중단·재개 가능.
- **Commit:** DOM 반영, layout effect. **한 번에** 끝내야 함.

사용자 입력은 보통 더 높은 우선순위로 끼어듭니다.

### Concurrent Features (React 18)

**`useTransition`**

```jsx
const [isPending, startTransition] = useTransition();
const [filter, setFilter] = useState("");
const [list, setList] = useState(bigList);

function onChange(e) {
  const value = e.target.value;
  setFilter(value); // 긴급: 입력창은 즉시
  startTransition(() => {
    setList(filterList(bigList, value)); // 낮은 우선순위
  });
}
```

필터 결과 갱신은 "전환(transition)"으로 표시되어, 타이핑이 끊기지 않습니다.

**`useDeferredValue`**

입력값의 지연 복사본을 heavy 자식에 넘깁니다. 원리는 비슷합니다.

**Suspense**

데이터·코드 로딩 중 fallback을 보여 주고, 준비되면 commit합니다. "렌더 중단"과 짝이 됩니다.

### 여전히 막히는 경우

- render 안에서 **무거운 동기 연산**을 그대로 두면 Fiber도 한 fiber 단위 안에서는 막힙니다.
- `useLayoutEffect`에서 큰 DOM 측정·수정을 하면 commit 직후 동기로 막습니다.
- **Automatic batching**은 업데이트 횟수를 줄이지, 한 번의 render 비용을 없애지는 않습니다.

```jsx
// 여전히 나쁨: render마다 10만 번 루프
function Table({ rows }) {
  let sum = 0;
  for (let i = 0; i < 100_000; i++) sum += i;
  return <tbody>{rows.map(...)}</tbody>;
}
```

해결은 `startTransition`만이 아니라 **가상화**, **Web Worker**, **데이터 양 줄이기**입니다.

## 프론트엔드에서의 의미

- Fiber는 "Virtual DOM이 빨라졌다"가 아니라 **스케줄링 가능한 reconciler**입니다.
- 체감 개선은 `transition`으로 우선순위를 나누거나, 리스트를 잘게 쪼개거나, memoization으로 render 범위를 줄일 때 옵니다.
- Profiler에서 "commit" vs "render" 시간을 나눠 보면, 병목이 reconciler인지 DOM인지 갈립니다.

## 정리 & 내가 틀렸던 것

- **정리:** 클릭이 안 먹히는 건 이벤트 루프와 React render가 메인 스레드를 점유하는 타이밍 문제입니다. Fiber·Concurrent API는 그 점유를 **나누고 우선순위를 붙이는** 도구입니다.
- **틀렸던 점:** React 18로 올리면 자동으로 부드러워질 거라고 생각했습니다. 무거운 동기 render는 그대로였습니다.

## 참고

- [React — Render and Commit](https://react.dev/learn/render-and-commit)
- [React — useTransition](https://react.dev/reference/react/useTransition)

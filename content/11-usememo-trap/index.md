---
emoji: 🐢
title: useMemo를 남발했더니 오히려 느려졌다
date: '2026-05-05 10:00:00'
author: 오민택
tags: react performance usememo usecallback frontend cs
categories: Dev Frontend CS
draft: false
---

리렌더가 많다는 린트 경고를 보고, 보이는 컴포넌트마다 `useMemo`와 `useCallback`을 붙였습니다. Profiler를 켜 보니 render 시간은 줄지 않았고, 메모리와 코드 복잡도만 늘었습니다.

## 알고 있던 것

- **리렌더:** state/props 변경, 부모 리렌더 시 자식도 기본적으로 리렌더.
- **useMemo:** 계산 결과 캐싱. 의존성이 같으면 이전 값 재사용.
- **useCallback:** 함수 참조 캐싱. `React.memo` 자식에 props로 함수를 넘길 때 유용할 수 있음.

```jsx
const value = useMemo(() => expensive(a, b), [a, b]);
const onClick = useCallback(() => doSomething(a), [a]);
```

## 파고든 질문

`useMemo`의 비용(의존성 비교 + 캐시 저장)은 언제 원래 계산보다 큰가? "최적화" 없이도 충분한 경우는?

## 깊이 파기

### 리렌더 ≠ 느림

대부분의 컴포넌트 render는 수백 마이크로초 이하입니다. 비용은 보통:

1. **큰 subtree reconciler**
2. **commit 후 layout/paint**
3. **effect에서의 I/O**

`Child`가 단순 JSX 몇 줄이면 부모가 리렌더돼도 체감 없습니다. `React.memo`로 막기 전에 **Profiler로 ms를 잰다**가 순서입니다.

### useMemo가 손해인 패턴

```jsx
// 나쁨: 합치기 비용 < useMemo 오버헤드
const fullName = useMemo(
  () => `${firstName} ${lastName}`,
  [firstName, lastName],
);

// 나쁨: 매 render마다 새 객체인데 memo 자식만 막으려 함
const style = useMemo(() => ({ color: "red" }), []);
// 부모가 다른 이유로 리렌더되면 style 참조는 같아도 형제는 다 리렌더될 수 있음
```

의존성 배열 비교와 이전 값 보관도 CPU와 메모리를 씁니다. `expensive`가 수 ms 이상일 때, 또는 **참조 동일성이 실제로 downstream을 막을 때** 이득이 납니다.

### useCallback + React.memo 함께 쓸 때만

```jsx
const MemoRow = React.memo(function Row({ onSelect, item }) {
  return <tr onClick={() => onSelect(item.id)}>...</tr>;
});

function Parent({ items }) {
  const onSelect = useCallback((id) => {
    // ...
  }, []);

  return items.map((item) => (
    <MemoRow key={item.id} item={item} onSelect={onSelect} />
  ));
}
```

`onSelect`가 매번 새 함수면 `memo`가 무용지물입니다. 반대로 `MemoRow`가 없으면 `useCallback`만으로는 자식 리렌더를 막지 못합니다.

### 진짜 효과가 큰 최적화 순서

1. **상태 위치 내리기** — 타이핑 state를 리스트 전체 부모에 두지 않기
2. **리스트 가상화** — react-window 등
3. **`key` 안정성**
4. **무거운 계산** — useMemo 또는 worker
5. **memo/useCallback** — 측정 후 좁은 구간에

### React Compiler (참고)

React 19 방향의 컴파일러는 자동 memoization을 시도합니다. 그래도 "모든 곳에 수동 useMemo"는 레거시 패턴으로 남을 수 있습니다. **측정 없는 memo는 기술 부채**입니다.

## 프론트엔드에서의 의미

- Context value를 `useMemo`로 감싸는 건 **구독자 전체 리렌더**를 막는 데는 도움이 될 수 있습니다. value가 매번 새 객체면 context consumer가 전부 깨어납니다.
- Zustand·Jotai처럼 selector로 구독 범위를 줄이는 것도 같은 문제의 다른 해법입니다.
- 팀 규칙 예: "Profiler에서 16ms 넘는 컴포넌트만 memo 후보"

## 정리 & 내가 틀렸던 것

- **정리:** useMemo/useCallback은 기본값이 아니라 **증거 있는 병목**에 쓰는 도구입니다.
- **틀렸던 점:** 리렌더 횟수 = 성능 지표로 착각했습니다.

## 참고

- [React — useMemo](https://react.dev/reference/react/useMemo)
- [React — Should you add useMemo everywhere?](https://react.dev/learn/typescript#typing-usememo) (성능 철학은 공식 learn 문서 전반)
- [Overreacted — Before You memo()](https://overreacted.io/before-you-memo/)

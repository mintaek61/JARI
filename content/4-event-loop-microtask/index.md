---
emoji: ⏱️
title: Promise.then이 setTimeout(0)보다 먼저인 이유
date: '2026-03-17 10:00:00'
author: 오민택
tags: javascript event-loop async promise frontend cs
categories: Dev Frontend CS
draft: false
---

모달을 닫은 직후 `setTimeout(() => input.focus(), 0)`으로 포커스를 옮겼는데, 부모의 `useEffect` 안 `focus()`와 순서가 엇갈려 두 번 깜빡이거나 포커스가 엉뚱한 곳으로 갔습니다. "0ms면 거의 바로 아닌가?"라고 생각했지만, Promise 쪽이 끼어 있으면 순서가 달라졌습니다.

## 알고 있던 것

JavaScript는 싱글 스레드입니다. 동기 코드는 콜스택에서 순서대로 실행되고, `setTimeout`·`fetch`·`Promise`는 나중에 실행됩니다. 이벤트 루프가 콜스택이 비면 큐에서 작업을 꺼냅니다.

```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// 1 → 4 → 3 → 2
```

마이크로태스크(`Promise.then`, `queueMicrotask`)가 매크로태스크(`setTimeout`)보다 먼저 처리됩니다.

## 파고든 질문

"콜스택이 비면 마이크로태스크를 **전부** 비운다"는 **전부**가 정확히 어디까지인가요? `then` 안에서 또 `then`을 붙이면? `await` 다음 줄은?

## 깊이 파기

### 한 턴(round)의 규칙

HTML 이벤트 루프(브라우저)와 Node의 미세한 차이는 있지만, 공통 골격은 다음과 같습니다.

1. 콜스택에서 동기 코드 실행
2. 콜스택이 비면 **마이크로태스크 큐를 빌 때까지** 연속 처리
3. 마이크로태스크가 더 이상 없으면 **매크로태스크 하나** 처리
4. 1~3 반복

```javascript
Promise.resolve()
  .then(() => console.log("A"))
  .then(() => console.log("B"));

setTimeout(() => console.log("C"), 0);

console.log("sync");
// sync → A → B → C
```

`then` 콜백이 실행되면서 새 마이크로태스크가 등록되면, **같은 턴 안에서** 그것도 처리됩니다. 그래서 `C`는 `A`, `B` 뒤에 옵니다.

### await는 문법 설탕, 동작은 Promise

```javascript
async function foo() {
  console.log("2");
  await Promise.resolve();
  console.log("4");
}

console.log("1");
foo();
console.log("3");
// 1 → 2 → 3 → 4
```

`await` 이후 코드는 마이크로태스크로 잘립니다. `foo` 안의 동기 부분은 즉시 실행되고, 재개(resume)는 마이크로태스크 단계에서 일어납니다.

### setTimeout(0)이 "0"이 아닌 이유

`setTimeout(fn, 0)`의 0은 "즉시"가 아니라 **최소 지연**에 가깝습니다. 동기 코드와 마이크로태스크가 끝난 뒤 매크로태스크 큐에 들어갑니다. 탭이 바쁘면 0ms보다 길어질 수 있습니다.

### Node와 브라우저 차이 (한 줄)

Node 11+는 브라우저에 맞춰 `setTimeout`과 `Promise` 순서가 비슷해졌습니다. "Node에서는 2가 먼저" 같은 옛 짤은 버전을 확인해야 합니다.

## 프론트엔드에서의 의미

### React 18 자동 배칭

`setState`가 이벤트 핸들러 밖(예: `setTimeout`, `fetch` then)에서도 배칭됩니다. 상태 업데이트는 동기적으로 콜스택을 막지 않고, React 스케줄러가 마이크로태스크·매크로태스크와 맞물려 flush됩니다.

```jsx
setTimeout(() => {
  setCount((c) => c + 1);
  setFlag((f) => !f);
  // React 18: 한 번의 리렌더로 배칭될 수 있음
}, 0);
```

### flushSync

마이크로태스크·배칭을 무시하고 **지금 DOM을 맞추고 싶을 때** `flushSync`를 씁니다. 남용하면 성능과 이벤트 루프 예측이 깨지므로, 포커스·측정 같이 꼭 필요한 곳에만 씁니다.

### 실무 순서 설계

- "다음 페인트 전에" → `requestAnimationFrame` (렌더링 파이프라인과 연동)
- "현재 동기 흐름 직후, 다른 매크로보다 먼저" → `queueMicrotask` / `Promise.resolve().then`
- "한 틱 뒤, UI가 한번 그린 다음" → `setTimeout(0)` 또는 `requestAnimationFrame` 이중 사용

## 정리 & 내가 틀렸던 것

- **정리:** 비동기는 "늦게"가 아니라 **어느 큐에 언제 넣느냐**의 문제입니다. 마이크로태스크 턴은 끝날 때까지 자기 자신을 더 enqueue할 수 있습니다.
- **틀렸던 점:** `setTimeout(0)`을 "다음 줄보다 먼저"로 믿고 포커스·스크롤 순서를 맞췄습니다.

## 참고

- [HTML — Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [JavaScript.info — Event loop](https://javascript.info/event-loop)

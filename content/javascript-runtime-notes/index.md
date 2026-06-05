---
emoji: 🧠
title: JavaScript 런타임 동작 정리
date: '2026-05-03 11:20:00'
author: 오민택
tags: javascript runtime event-loop
categories: JavaScript Runtime Async EventLoop Debugging
---

디버깅할 때 자주 헷갈리는 런타임 개념들을 간단히 정리했습니다.  
카테고리 탭 동작 확인용으로 카테고리를 5개로 설정했습니다.

## 실행 컨텍스트

함수 호출 시 실행 컨텍스트가 스택에 쌓이고, 실행이 끝나면 제거됩니다.

## 이벤트 루프

- Call Stack
- Web APIs
- Task Queue
- Microtask Queue

`Promise.then`은 Microtask Queue에서 먼저 처리됩니다.

## 예시

```ts
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

출력 순서: `A -> D -> C -> B`

## 정리

런타임 이해가 깊어질수록 비동기 버그를 더 빠르게 잡을 수 있습니다.

```toc
```

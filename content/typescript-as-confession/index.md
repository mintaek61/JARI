---
emoji: 🎭
title: TypeScript `as`를 쓴 순간들 — 타입 안전함과 편의 사이
date: '2026-03-22 14:30:00'
author: 오민택
tags: typescript typing
categories: TypeScript 회고
draft: false
---

`as`는 타입스크립트에서 가장 빠르게 문제를 “해결”해 주는 연산자다. 빨간 줄이 사라지면 일단 코딩은 다시 된다. 1년 차 취준 과정에서 나는 `as`를 **알고 쓴 적은 거의 없고**, 대부분 **막힐 때 쓴 것**에 가깝다. 이 글은 `as` 사용법을 정리하는 글이 아니라, **언제 타입 시스템을 우회했고 그 뒤에 무엇이 남았는지**를 남기는 고백에 가깝다.

## 첫 번째 후회: API 응답을 내가 원하는 형태로 “선언”

백엔드 스펙 문서가 없거나, 필드가 optional인데 실제로는 항상 온다고 믿을 때 나는 이렇게 썼다.

```ts
const data = (await res.json()) as UserProfile;
```

런타임에는 `user`가 아니라 `username`이 오거나, `null`이 섞여 있어도 컴파일러는 조용했다. 화면에서 `data.avatar.url`까지 찍다가 **프로덕션에서만 터지는** 경험을 한 뒤, `as`는 “타입을 정의한 것”이 아니라 **“검증을 건너뛴 것”**이라는 말이 이해가 됐다.

그 뒤로는 완벽한 zod 스키마를 매번 쓰지는 못해도, 최소한 **알고 있는 필드만 골라 담는** 쪽으로 기울었다.

```ts
function isUserProfile(value: unknown): value is UserProfile {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof (value as { id: unknown }).id === 'string'
  );
}
```

완벽하진 않아도, `as` 한 방보다 **실패 시점이 앞당겨진다**.

## 두 번째: DOM과 서드파티 — “어쩔 수 없다”의 경계

`document.getElementById('root') as HTMLElement` 같은 코드는 튜토리얼에서 자주 본다.  
나도 초기에는 “DOM은 원래 타입이 애매하다”고 받아들였다. 그런데 null 가능성을 무시한 채 `as`만 붙이면, **하이드레이션/CSR 전환** 같은 실제 포트폴리오 이슈에서 같은 패턴이 반복됐다.

지금은 가능하면:

- optional chaining + early return
- ref에 제네릭 (`useRef<HTMLDialogElement>(null)`)

으로 가고, `as`는 **라이브러리 타입 정의가 비어 있을 때** 정도로 범위를 줄이려 한다.

## 세 번째: 유니온을 깨는 `as` — “이 분기에서는 무조건 A”

버튼 variant에 따라 props가 달라지는 컴포넌트에서, 분기 안에서 `as PrimaryButtonProps`를 쓴 적이 있다. 당시엔 “여기서는 primary만 온다”는 게 분명했는데, 나중에 variant가 추가되면서 **타입은 거짓말을 하고 있었다**.

이때 배운 건 `as`가 아니라 **판별 유니온(discriminated union)** 쪽이었다.

```ts
type ButtonProps =
  | { variant: 'primary'; icon: IconName }
  | { variant: 'ghost'; icon?: never };
```

“이 분기에서는 무조건”은 코드 리뷰어가 아니라 **미래의 내가** 깨뜨린다. `as`는 그 미래를 막지 못한다.

## `as const`는 다른 종류의 이야기

같은 `as` 글자지만, `as const`는 우회가 아니라 **좁히기**에 가깝다. 상수 객체의 리터럴 타입을 유지할 때 쓰면서, “`as` = 나쁨”은 단순화가 될 수 없다는 것도 알게 됐다.

```ts
const ROUTES = {
  home: '/',
  posts: '/posts',
} as const;
```

## 면접·코드 리뷰에서 말하고 싶은 문장

“TypeScript를 씁니다”보다 나는 이렇게 말하고 싶다.

- `as`는 **런타임 검증을 대체하지 못한다**
- 우회한 지점은 **주석이나 TODO로 남기고**, 가능하면 다음 PR에서 좁힌다
- 타입 에러가 annoying할 때일수록, **데이터 모델이 틀렸을 가능성**을 먼저 본다

다른 블로그의 “TypeScript 팁 10선”은 빠르게 훑을 수 있지만, **내가 `as`로 막았던 구멍 목록**은 면접관이 “실무에서 타입을 어떻게 생각하나?”라고 물었을 때 더 솔직한 답이 된다. 그래서 이 글은 팁 모음이 아니라, **아직 닫지 못한 구멍이 있는지 주기적으로 다시 읽는 메모**로 두려고 한다.

```toc
```

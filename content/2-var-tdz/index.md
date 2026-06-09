---
emoji: 🔍
title: let은 왜 TDZ인데 var는 undefined인가
date: '2026-03-03 10:00:00'
author: 오민택
tags: javascript frontend cs hoisting tdz
categories: Dev Frontend CS
draft: false
---

`console.log(foo)`를 `var foo = 1`보다 위에 쓰면 `undefined`가 나옵니다. 같은 위치에 `let bar = 1`을 쓰면 `ReferenceError`입니다. 둘 다 "호이스팅된다"고 배웠는데 왜 결과가 다를까요? 이 차이를 이해하지 못한 채 레거시 코드와 ES6 코드를 섞어 쓰다 보면, 디버깅할 때 "왜 여기서만 undefined지?"라는 순간이 자주 옵니다.

## 알고 있던 것

호이스팅은 선언이 코드 실행 전에 메모리에 등록되는 동작입니다. `var`는 선언과 동시에 `undefined`로 초기화되고, `let`/`const`는 선언만 먼저 되고 초기화는 선언문에 도달해야 합니다. 그 사이 구간이 TDZ(Temporal Dead Zone)입니다.

```javascript
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 10;
```

## 파고든 질문

`var`만 `undefined`로 채워 두는 건 단순한 "옛날 설계 실수"로 끝낼 수 있을까요? 엔진이 실제로 선언을 처리하는 단계와, ES6가 TDZ를 도입한 이유를 스펙 수준에서 맞춰 보면 이후 클로저·모듈 스코프 이해에도 연결됩니다.

## 깊이 파기

### ECMAScript의 선언 처리 두 단계

스펙은 식별자 바인딩을 **선언(creation)** 과 **초기화(initialization)** 로 나눕니다.

- `var`: 스코프 진입 시 바인딩 생성 + `undefined` 할당이 한꺼번에 일어납니다.
- `let`/`const`: 스코프 진입 시 바인딩만 생성되고, 초기화는 해당 선언문 실행 시점까지 미뤄집니다.

TDZ는 "바인딩은 존재하지만 아직 초기화되지 않아 읽을 수 없는 구간"입니다. `typeof undeclaredVar`는 `ReferenceError`가 아니라 `"undefined"`를 반환하는 예외 규칙도 있는데, TDZ 변수에 `typeof x`를 쓰면 여전히 `ReferenceError`입니다. 즉 TDZ는 "없는 변수"와 다른 상태입니다.

### var가 undefined로 시작한 역사적 맥락

ES3 시절 JavaScript는 함수 단위 스코프와 `var` 하나로 변수를 처리했습니다. 선언을 끌어올려 `undefined`로 두면 파서·런타임이 단순해지고, 선언 전 접근이 에러가 아니어도 스크립트가 "일단" 돌아갑니다. 당시 목표는 견고한 앱보다 **페이지에 빨리 붙는 스크립트**에 가까웠습니다.

문제는 선언 전 접근이 조용히 `undefined`를 반환해 버그가 늦게 드러난다는 점입니다. ES6의 `let`/`const`와 TDZ는 "실수를 빨리 터뜨리자"는 방향의 수정입니다.

### 실험: 같은 파일에서 섞어 쓰기

```javascript
function demo() {
  console.log(typeof innerVar); // "undefined" — var는 호이스팅 + undefined
  console.log(typeof innerLet); // ReferenceError — TDZ

  var innerVar = 1;
  let innerLet = 2;
}
```

블록 안에서도 `var`는 함수 스코프로 끌려 올라가고, `let`은 블록 스코프 + TDZ입니다. `for` 루프의 클로저 버그(`var i`)와 `let i`가 해결되는 이유도 같은 메커니즘에서 나옵니다.

```javascript
// var: 루프 종료 후 i === 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// 3, 3, 3

// let: 각 반복마다 새 바인딩
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// 0, 1, 2
```

## 프론트엔드에서의 의미

번들러·트랜스파일러가 `let`을 `var`로 낮추지 않는 이유가 여기 있습니다. TDZ를 없애면 스펙과 다른 동작이 됩니다. React 컴포넌트 상단에서 Hook을 조건문 안에 넣으면 안 되는 규칙과는 다른 층이지만, **"선언과 사용 순서가 곧 버그"** 라는 감각은 비슷합니다.

레거시 라이브러리나 인라인 스크립트에 `var`가 남아 있으면, 모듈 스코프의 `let`/`const`와 섞일 때 "선언 전 undefined" 패턴이 다시 나타납니다. 리팩터링 시 `var` → `let` 치환만 하면 TDZ에서 터지는 지점이 생기는 것도 같은 이유입니다.

## 정리 & 내가 틀렸던 것

- **정리:** `var`의 `undefined`는 과거 단순화 설계의 잔재이고, TDZ는 그 부작용을 줄이기 위한 ES6의 명시적 규칙입니다.
- **틀렸던 점:** "호이스팅 = 변수가 맨 위로 올라간다"고만 외워서, 바인딩 생성과 초기화 시점 차이를 구분하지 못했습니다.
- **아직 열린 질문:** `const`도 TDZ인데, 선언과 동시에 반드시 초기화해야 한다는 문법적 제약이 런타임 모델과 어떻게 맞물리는지는 `const` 전용 글에서 다룰 만합니다.

## 참고

- [MDN — Temporal dead zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let#temporal_dead_zone_tdz)
- [ECMA-262 — Block-scoped environment records](https://tc39.es/ecma262/)

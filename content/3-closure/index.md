---
emoji: 🔗
title: 클로저는 메모리 누수인가, 도구인가
date: '2026-03-10 10:00:00'
author: 오민택
tags: javascript closure react hooks frontend cs
categories: Dev Frontend CS
draft: false
---

면접에서 "클로저가 뭔가요?"라고 물으면 `makeCounter` 예제를 말하게 됩니다. 그런데 실무에서는 "클로저 때문에 메모리 누수 난다"는 말도 자주 듣습니다. 같은 개념이 도구이기도 하고 경고이기도 해서, React Hook과 이벤트 리스너를 붙일 때마다 헷갈렸습니다.

## 알고 있던 것

클로저는 **내부 함수가 외부 함수의 렉시컬 환경을 기억하는 것**입니다. 외부 함수 실행이 끝나도, 내부 함수가 참조하는 변수는 가비지 컬렉션 대상에서 빠질 수 있습니다.

```javascript
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const counter = makeCounter();
counter(); // 1
counter(); // 2
```

## 파고든 질문

"참조가 남아 있으면 메모리에 남는다"는 건 맞는데, 그게 곧 **누수**인가요? React의 `useState`·`useEffect`·이벤트 핸들러는 전부 클로저 위에서 돌아갑니다. 그럼 Hook을 쓸수록 위험해지는 걸까요?

## 깊이 파기

### 환경 레코드로 보는 클로저

함수가 생성될 때 `[[Environment]]` 내부 슬롯에 상위 렉시컬 환경이 붙습니다. `inner`가 `outer`의 `x`를 읽을 때, 스코프 체인을 따라 올라갑니다. `outer`가 반환한 함수가 살아 있는 한, 필요한 환경 레코드는 유지됩니다.

```javascript
function outer() {
  const large = new Array(1_000_000).fill("data");
  const small = 42;

  return function inner() {
    return small; // large를 inner가 참조하지 않음
  };
}
```

이론적으로 엔진은 `inner`가 `large`를 쓰지 않으면 `large`만 수거할 수 있습니다(V8 등에서 가능한 최적화). 다만 **소스 코드만 보면 outer 전체 환경이 붙잡힌 것처럼 보이는** 경우가 있어, "클로저 = 무조건 누수"로 오해하기 쉽습니다.

### 누수와 "의도된 유지" 구분

| 상황 | 판단 |
|------|------|
| 모달 닫은 뒤에도 전역에 콜백이 남아 DOM·거대 배열 참조 | 누수에 가깝다 |
| `useState`가 이전 state를 기억 | 설계된 동작 |
| `addEventListener` 후 `removeEventListener` 안 함 | 누수 + 이벤트 중복 |

핵심은 **참조가 필요한가, 해제 시점이 있는가**입니다.

### React에서 클로저가 터지는 대표 패턴

**stale closure** — effect나 핸들러가 옛 state/props를 붙잡는 경우입니다.

```jsx
function Chat({ roomId }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const conn = connect(roomId);
    conn.on("message", (text) => {
      // roomId가 바뀌어도 이 콜백이 옛 conn을 쓸 수 있음
      setMessage(text);
    });
    return () => conn.disconnect();
  }, [roomId]); // 의존성 누락 시 stale closure
}
```

의존성 배열은 "이 클로저를 언제 새로 만들지"를 선언하는 장치에 가깝습니다. 클로저를 없애려는 게 아니라 **올바른 환경을 다시 묶는** 것입니다.

**이벤트 핸들러와 최신 값** — `useRef`로 최신 값을 클로저 밖 큰 상자에 넣는 패턴도 같은 문제의 해법입니다.

```jsx
const latestCount = useRef(count);
latestCount.current = count;

useEffect(() => {
  const id = setInterval(() => {
    console.log(latestCount.current); // 항상 최신
  }, 1000);
  return () => clearInterval(id);
}, []);
```

## 프론트엔드에서의 의미

- **커스텀 Hook**은 클로저로 상태와 로직을 캡슐화하는 도구입니다. `useCallback`/`useMemo`도 "같은 함수 참조를 유지할지"라는 클로저·메모이제이션 문제입니다.
- **누수 방지**는 클로저를 안 쓰는 게 아니라, `useEffect` cleanup, 리스너 해제, AbortController로 **참조 수명**을 관리하는 일입니다.
- DevTools Memory 탭에서 "클로저"라고 찍힌다고 다 누수는 아닙니다. 스냅샷 전후로 **Detached DOM**·리스너 수를 보는 게 실무적입니다.

## 정리 & 내가 틀렸던 것

- **정리:** 클로저는 메커니즘이고, 누수는 **필요 없는 참조를 오래 붙잡을 때** 생기는 현상입니다.
- **틀렸던 점:** "클로저를 줄이자"고 `useEffect`를 비우거나 전역 변수로 빼려 했습니다. 문제는 클로저가 아니라 **수명 관리**였습니다.

## 참고

- [MDN — Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)
- [React — Removing Effect Dependencies](https://react.dev/learn/removing-effect-dependencies)

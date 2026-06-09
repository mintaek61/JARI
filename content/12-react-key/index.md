---
emoji: 🔑
title: key={index}가 문제가 되는 순간
date: '2026-05-12 10:00:00'
author: 오민택
tags: react reconciliation key lists frontend cs
categories: Dev Frontend CS
draft: false
---

할 일 목록 맨 위에 항목을 추가했는데, 아래쪽 입력창에 쓰던 글자가 위 항목으로 올라가 있었습니다. `key={index}`를 쓰고 있었고, 각 행에 `useState`로 로컬 입력 state가 있었습니다. React가 "같은 위치의 같은 컴포넌트"로 착각한 겁니다.

## 알고 있던 것

리스트를 `map`할 때 `key`는 형제 사이에서 컴포넌트 **정체성**을 구분합니다. diffing 시 어떤 항목이 추가·삭제·이동했는지 추적하는 힌트입니다.

```jsx
{items.map((item) => (
  <TodoRow key={item.id} item={item} />
))}
```

## 파고든 질문

key가 같으면 React는 무엇을 재사용하고, index key가 **언제** 괜찮고 **언제** state 버그를 만드나?

## 깊이 파기

### Reconciliation이 key를 쓰는 방식

같은 타입의 자식 배열을 비교할 때 React는 key로 매칭합니다.

```
이전:  A(1)  B(2)  C(3)   key = id
이후:  D(4)  A(1)  B(2)  C(3)  — 맨 앞 삽입

id key: D 새로 mount, A/B/C는 이동 또는 유지 → state 보존이 자연스러움
index key: index 0이 A→D로 바뀜 → 0번 컴포넌트 인스턴스에 D props, 내부 state는 옛 0번(A) 것이 남을 수 있음
```

**인스턴스 = fiber + hook state + DOM**이 한 덩어리로 이어집니다. key가 바뀌면 mount/unmount, 같으면 update로 이어집니다.

### 재현 예시

```jsx
function TodoRow({ label }) {
  const [text, setText] = useState("");
  return (
    <li>
      {label}
      <input value={text} onChange={(e) => setText(e.target.value)} />
    </li>
  );
}

// 버그: 맨 앞 삽입 시 input 내용이 밀림
todos.map((todo, i) => <TodoRow key={i} label={todo.label} />);

// 수정
todos.map((todo) => <TodoRow key={todo.id} label={todo.label} />);
```

### index key가 허용되는 경우

- 리스트가 **정렬·필터·삽입 없이** append만 됨
- 행에 **로컬 state·effect·ref DOM**이 없음
- 정적 목록 (네비 링크 3개)

조금이라도 reorder/삭제/앞 삽입이 있으면 stable id를 씁니다. id가 없으면 서버에서 부여하거나, 생성 시 `crypto.randomUUID()`로 부여합니다.

### key는 props로 전달되지 않음

`key`는 React 내부용입니다. `item.id`가 필요하면 props로 따로 넘깁니다.

### Fragment와 key

```jsx
{pairs.map((p) => (
  <Fragment key={p.id}>
    <dt>{p.term}</dt>
    <dd>{p.def}</dd>
  </Fragment>
))}
```

한 logical row가 여러 DOM 노드일 때 유용합니다.

### 성능과의 관계

잘못된 key는 잘못된 **DOM patch**를 유발합니다. 전체를 unmount/mount하면 입력 포커스·스크롤·애니메이션이 깨지고, 불필요한 effect cleanup/run이 반복됩니다. 10편의 memo보다 **key가 먼저**인 경우가 많습니다.

## 프론트엔드에서의 의미

- 드래그 앤 드롭 정렬, 필터 토글, 페이지네이션 복귀 — 전부 key 안정성 이슈입니다.
- `key={Math.random()}`는 매 render마다 remount → **절대 금지**에 가깝습니다.
- 서버 리스트 hydration mismatch는 key/id 불일치에서도 자주 납니다.

## 정리 & 내가 틀렸던 것

- **정리:** `key`는 diff 힌트이자 **컴포넌트 수명**을 결정합니다. index는 편하지만 순서가 바뀌는 UI에서는 state가 엇갈립니다.
- **틀렸던 점:** "key는 경고 없애는용"이라고 생각했습니다.

## 참고

- [React — Rendering lists](https://react.dev/learn/rendering-lists)
- [React — Why does React need keys?](https://react.dev/learn/rendering-lists#why-does-react-need-keys)

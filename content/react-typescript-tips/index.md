---
emoji: 🛠️
title: React + TypeScript에서 자주 쓰는 패턴
date: '2026-05-15 09:00:00'
author: 오민택
tags: react typescript
categories: Dev React
---

![React + TypeScript](./react-and-typescript.png)

프론트엔드 작업하면서 반복해서 쓰는 **React + TypeScript** 패턴을 짧게 정리했습니다.

## Props 타입은 interface vs type

- 확장·선언 병합이 필요하면 `interface`
- 유니온·매핑 타입이면 `type`

둘 다 맞지만, 컴포넌트 props는 팀에서 `interface`로 통일하는 경우가 많습니다.

## children 타입

```tsx
type CardProps = {
  title: string;
  children: React.ReactNode;
};

export function Card({ title, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

## 서버·클라이언트 경계

Next.js에서는 기본이 Server Component입니다.  
`useState`, `useEffect`가 필요할 때만 파일 상단에 `'use client'`를 붙입니다.

## 정리

- 타입을 먼저 좁히면 리팩터링이 수월해집니다.
- 공용 UI는 props를 작게 유지하는 편이 재사용에 유리합니다.

```toc
```

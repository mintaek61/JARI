---
emoji: 🔐
title: JWT를 localStorage에 넣으면 안 된다는데, 그럼 Next.js에서는?
date: '2026-04-14 10:00:00'
author: 오민택
tags: jwt auth security nextjs cookies frontend cs
categories: Dev Frontend CS
draft: false
---

튜토리얼은 로그인 응답 JWT를 `localStorage.setItem('token', ...)`에 넣고 `Authorization: Bearer`로 보냈습니다. 보안 글은 "XSS에 취약하니 쿠키 HttpOnly"라고 했고, Next.js 문서는 서버 컴포넌트와 세션을 말합니다. 같은 "로그인"인데 저장 위치 이야기만 해도 글이 갈립니다.

## 알고 있던 것

- **쿠키:** 브라우저가 요청마다 자동 전송. `HttpOnly`면 JS로 읽기 불가 → XSS로 토큰 탈취 어려움.
- **localStorage:** JS로 접근 가능 → XSS 한 번이면 토큰 노출.
- **JWT:** 헤더·페이로드·서명. 서버가 서명 검증으로 위조 방지. stateless에 유리.

## 파고든 질문

"localStorage 금지"가 절대 규칙인가? Next.js App Router에서 **어디에** 세션을 두고, **어떤 요청**이 토큰을 실어 가야 하나?

## 깊이 파기

### 위협 모델부터

| 위협 | localStorage JWT | HttpOnly 쿠키 |
|------|------------------|---------------|
| XSS로 토큰 읽기 | 가능 | JS 접근 불가 |
| CSRF | Bearer는 수동 헤더라 상대적 덜함 | 자동 전송 → CSRF 대비 필요 |
| 탭 간 공유 | 동일 출처 storage | 쿠키 도메인/Path 규칙 |

"안전한 저장소"는 없고, **막는 공격 벡터가 다릅니다**. XSS를 막지 못하면 HttpOnly도 한계가 있습니다(요청 자체를 악성 스크립트가 보낼 수 있음). 인증 설계는 depth-in-depth입니다.

### JWT를 어디에 두는 실무 패턴

**1) BFF + HttpOnly 쿠키 (흔한 선택)**

```
브라우저 → POST /api/login (same origin)
서버 → Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax
브라우저 → 이후 요청에 쿠키 자동 첨부
```

Next.js Route Handler나 Server Action이 로그인 API를 호출하고, **응답 쿠키를 설정**합니다. JWT 내용은 클라이언트 JS가 못 읽습니다.

**2) 메모리 + 짧은 수명 access / refresh in HttpOnly**

Access token은 메모리(변수)에만 두고, refresh는 HttpOnly 쿠키. XSS로 access를 훔쳐도 수명이 짧습니다. 구현·갱신 로직이 무겁습니다.

**3) localStorage Bearer (여전히 존재)**

관리자 도구·모바일 WebView·레거시 API와의 호환. CSP·sanitize·의존성 감사로 XSS 표면을 줄이는 전제가 붙습니다.

### Next.js에서의 레이어

- **Server Component / Server Action:** `cookies()`로 세션 읽기. 토큰을 클라이언트 번들에 넣지 않음.
- **Middleware:** `matcher`로 보호 경로 검사, 쿠키 없으면 redirect.
- **Client Component:** `localStorage` 토큰을 쓰면 그 컴포넌트 트리는 XSS에 노출된 설계.

```typescript
// app/api/login/route.ts (개념 예시)
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  const token = await authenticate(email, password);

  cookies().set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return Response.json({ ok: true });
}
```

클라이언트는 토큰 문자열을 못 받아도 됩니다. "로그인 됐다"는 UI 상태만 갱신합니다.

### 세션 vs JWT 용어

"세션"은 서버에 상태를 두고 ID만 쿠키에 넣는 방식도 있고, JWT를 쿠키에 넣는 **stateless 세션**도 있습니다. 중요한 건 **저장소가 아니라 검증 주체와 수명**입니다.

## 프론트엔드에서의 의미

- 튜토리얼의 `localStorage`는 구현이 쉬워서 나옵니다. 프로덕션 체크리스트와는 다릅니다.
- `다크모드`는 localStorage, **인증 토큰**은 HttpOnly 쿠키 — 용도별 분리가 일반적입니다.
- Supabase Auth, NextAuth, Clerk 등은 내부적으로 쿠키·세션 전략을 캡슐화합니다. "어디에 저장?"보다 **라이브러리가 보장하는 위협 모델**을 읽는 게 빠릅니다.

## 정리 & 내가 틀렸던 것

- **정리:** localStorage JWT는 XSS 리스크가 크다. Next.js에서는 same-origin API가 HttpOnly 쿠키를 설정하고, 서버 레이어가 인증을 처리하는 쪽이 기본에 가깝다.
- **틀렸던 점:** "프론트는 토큰을 들고 있어야 API를 칠 수 있다"고 생각했습니다. 서버가 대신 치거나 쿠키로 실을 수 있습니다.

## 참고

- [OWASP — JWT Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)
- [Next.js — Authentication](https://nextjs.org/docs/app/building-your-application/authentication)

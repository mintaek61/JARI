---
emoji: 🌐
title: 프록시는 CORS를 '해결'하는 게 아니다
date: '2026-04-07 10:00:00'
author: 오민택
tags: http cors network fetch frontend cs
categories: Dev Frontend CS
draft: false
---

로컬에서는 `vite.config` 프록시로 API가 잘 됐는데, 배포 후 브라우저 콘솔에 CORS 에러가 떴습니다. "개발할 때는 됐으니 백엔드 문제"라고 생각했지만, 프록시가 **브라우저의 CORS 검사를 우회한 것**이었습니다.

## 알고 있던 것

CORS(Cross-Origin Resource Sharing)는 **브라우저**가 다른 출처(프로토콜·호스트·포트) 응답을 읽는 것을 막는 정책입니다. 서버가 `Access-Control-Allow-Origin` 등으로 허용하면 읽을 수 있습니다.

```
https://app.com → https://api.other.com  ❌ (기본 차단)
서버가 Allow-Origin: https://app.com     ✅
```

## 파고든 질문

개발 서버 프록시는 왜 "해결"처럼 보이고, preflight는 언제 날아가며, `credentials: 'include'`일 때 `*`는 왜 안 되나?

## 깊이 파기

### 프록시가 하는 일

```javascript
// vite.config.ts
server: {
  proxy: {
    "/api": { target: "http://localhost:8080", changeOrigin: true },
  },
}
```

브라우저 입장에서는 `https://localhost:5173/api/users`로 **같은 출처**에 요청합니다. Vite 개발 서버가 백엔드로 대신 요청합니다. CORS는 **브라우저↔응답** 사이 규칙이라, 서버 간 통신에는 적용되지 않습니다.

배포 후 프론트가 `https://app.com`에서 `https://api.app.com`을 직접 치면 출처가 달라져 CORS가 다시 등장합니다.

### Simple vs Preflight

"단순 요청" 조건을 만족하면 OPTIONS 없이 바로 갑니다.

- 메서드: GET, HEAD, POST
- 헤더: Accept, Content-Type 등 제한된 목록
- Content-Type: `text/plain`, `multipart/form-data`, `application/x-www-form-urlencoded`

`Authorization`이나 `Content-Type: application/json`이 붙으면 **preflight(OPTIONS)** 가 먼저 나갑니다. 서버는 OPTIONS에도 CORS 헤더를 돌려줘야 합니다.

```http
OPTIONS /users HTTP/1.1
Origin: https://app.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type, authorization
```

```http
HTTP/1.1 204
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: POST, GET, OPTIONS
Access-Control-Allow-Headers: content-type, authorization
Access-Control-Max-Age: 86400
```

Network 탭에서 OPTIONS가 보이면 "CORS 설정은 GET만 맞춤"이 아닌지 확인합니다.

### credentials와 `*`

쿠키·세션을내려면:

```javascript
fetch("https://api.app.com/me", { credentials: "include" });
```

서버는 `Access-Control-Allow-Credentials: true`와 **구체적인** `Allow-Origin`(와일드카드 `*` 불가)을 내려야 합니다. `Set-Cookie`의 `SameSite`·도메인 설정도 함께 봐야 합니다.

### 해결 방향 정리

| 환경 | 현실적인 방법 |
|------|----------------|
| 로컬 개발 | dev server proxy (편의) |
| 프로덕션 | API 서버 CORS 설정, 또는 **같은 사이트 BFF/Route Handler**로 우회 |
| 공개 API | 문서화된 Allow-Origin, rate limit |

Next.js App Router에서는 `app/api/...` Route Handler가 서버에서 외부 API를 호출하고, 브라우저는 같은 출처만 보게 하는 패턴이 흔합니다. 이것도 "CORS 해결"이 아니라 **신뢰 경계를 서버로 옮긴 것**입니다.

## 프론트엔드에서의 의미

- CORS 에러 메시지는 **브라우저가 응답 body를 JS에 안 넘겨준다**는 뜻입니다. 서버 로그에 200이 찍혀도 프론트에서는 실패처럼 보일 수 있습니다.
- Postman/curl로는 CORS가 없습니다. 재현은 브라우저 또는 `fetch` from page만 믿습니다.
- 에러 원인을 팀에 전달할 때: Origin, 메서드, 커스텀 헤더, credentials 여부를 함께 적습니다.

## 정리 & 내가 틀렸던 것

- **정리:** 프록시는 개발 편의일 뿐, CORS 정책 자체를 바꾸지 않습니다. 프로덕션은 서버 헤더 또는 same-origin BFF가 정답에 가깝습니다.
- **틀렸던 점:** "로컬 되면 배포도 될 것"이라고 가정했습니다.

## 참고

- [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [fetch spec — CORS protocol](https://fetch.spec.whatwg.org/#http-cors-protocol)

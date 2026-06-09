---
emoji: 💾
title: Cache-Control no-cache와 no-store를 헷갈려서 생긴 버그
date: '2026-04-21 10:00:00'
author: 오민택
tags: http caching cache-control network frontend cs
categories: Dev Frontend CS
draft: false
---

배포 후에도 사용자 화면에 예전 API 응답이 보였습니다. 서버는 이미 고쳤는데요. `Cache-Control: no-cache`를 붙였다고 믿었는데, 브라우저는 여전히 캐시에서 꺼내 쓰고 있었습니다. 이름이 반대로 느껴지는 두 지시어가 원인이었습니다.

## 알고 있던 것

캐싱은 한 번 받은 리소스를 저장해 재요청을 줄이는 것입니다. 서버는 `Cache-Control` 헤더로 동작을 지시합니다.

```
Cache-Control: max-age=3600  → 1시간 fresh, 그동안 재검증 없이 사용 가능
```

## 파고든 질문

`no-cache`와 `no-store`는 이름과 달리 무엇이 다르고, API JSON과 `index.html`·해시된 `app.[hash].js`는 각각 어떻게 다뤄야 하나?

## 깊이 파기

### no-store vs no-cache (정확한 의미)

| 지시어 | 의미 |
|--------|------|
| **no-store** | 응답을 **저장하지 마라** (디스크/메모리 캐시에 넣지 않음) |
| **no-cache** | 저장은 해도 되지만, **쓰기 전에 서버에 재검증**해라 (`ETag`/`Last-Modified`와 함께) |

`no-cache`는 "캐시 안 함"이 **아닙니다**. "캐시는 하되 매번 validate"에 가깝습니다. 검증 결과 304면 본문 없이 캐시된 body를 씁니다.

`no-store`가 "절대 남기지 마"에 가깝습니다. 민감한 개인정보 API에 적합합니다.

### 실수했던 설정

```http
# 의도: "항상 최신 JSON"
Cache-Control: no-cache

# 실제: 캐시는 있음. ETag가 같으면 304 → 옛 body
```

진짜로 매번 서버 body를 받으려면:

```http
Cache-Control: no-store
```

또는 `no-cache` + `must-revalidate` + 강한 `ETag` 정책을 이해한 뒤 설계합니다.

### max-age와 stale

```
Cache-Control: max-age=60, stale-while-revalidate=300
```

60초까지는 fresh, 이후 300초는 stale이어도 보여 주면서 백그라운드 재검증 — CDN·프레임워크가 자주 씁니다. "캐시 없음"과는 다른 UX 트레이드오프입니다.

### 프론트 빌드 산출물 vs API

| 리소스 | 흔한 전략 |
|--------|-----------|
| `app.a1b2c3.js` (해시 파일명) | `max-age=31536000, immutable` — 파일명이 바뀌면 새 URL |
| `index.html` | `no-cache` 또는 짧은 max-age — 항상 최신 엔트리 포인트 |
| `/api/user/profile` | `private, no-store` 또는 인증별 vary |

해시 없는 `/static/app.js`에 긴 max-age를 걸면 배포 후 옛 JS가 남습니다. Vite/Webpack은 content hash로 이 문제를 피합니다.

### fetch와 브라우저 캐시

```javascript
fetch("/api/data", { cache: "no-store" });
```

Fetch API의 `cache` 옵션은 HTTP 캐시와 상호작용합니다. 서버 헤더와 클라이언트 옵션이 겹칠 때 Network 탭의 **Size** 열(`disk cache`, `memory cache`, 실제 전송)을 확인합니다.

### CDN 한 겹 더

Cloudflare·Vercel Edge는 `s-maxage`, `CDN-Cache-Control`으로 엣지 동작이 달라집니다. origin에 `no-store`인데 CDN이 캐시하면 같은 증상이 납니다.

## 프론트엔드에서의 의미

- 배포 "안 바뀜" 버그의 상당수는 **HTML/서비스워커/API 캐시**입니다. JS 해시만 믿지 마세요.
- React Query/SWR의 `staleTime`은 **클라이언트 메모리 캐시**입니다. HTTP `Cache-Control`과 별개입니다.
- 디버깅: Hard reload, Disable cache (DevTools 열린 상태), `curl -I`로 헤더만 비교.

## 정리 & 내가 틀렸던 것

- **정리:** `no-cache` ≠ 저장 안 함. 민감·항상 최신 API는 `no-store`를 검토합니다.
- **틀렸던 점:** 이름만 보고 `no-cache`를 "캐시 끔"으로 썼습니다.

## 참고

- [MDN — Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control)
- [RFC 9111 — HTTP Caching](https://httpwg.org/specs/rfc9111.html)

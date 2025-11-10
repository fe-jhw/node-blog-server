## 🧩 프로젝트 개요 — Blog Server Practice

### 목적

NestJS 기반의 블로그 서버를 직접 설계·구현하며, 인증, API 문서화, 테스트, 배포 구성 등

실무 수준의 백엔드 개발 전 과정을 연습한다.

---

## ⚙️ 기술 스택

| 구분 | 기술 |
| --- | --- |
| **Runtime / Framework** | Node.js (v20+), NestJS, TypeScript |
| **DB** | MongoDB (Mongoose) |
| **Cache / Session** | Redis |
| **Auth** | JWT (Access + Refresh), OAuth 2.0 (Google/GitHub) |
| **Storage** | AWS S3 (또는 로컬 저장으로 시작) |
| **API Docs** | Swagger |
| **Test** | Jest, Supertest, mongodb-memory-server |
| **Logger** | Nest Logger + Winston |
| **Infra (선택)** | Docker Compose (app + mongo + redis) |
| **Frontend (간단 연동)** | Next.js + TypeScript |

---

## 🧱 아키텍처 구조

### 주요 모듈

- **AuthModule** — 로그인, 로그아웃, JWT/OAuth 인증, 리프레시 토큰 관리
- **UserModule** — 사용자 CRUD, 권한 관리 (USER / ADMIN)
- **BlogModule** — 게시글 CRUD (Markdown 기반)
- **FileModule** — 이미지 업로드 (S3 or Local)
- **LogModule** — 시스템 로그 / 감사 로그 저장
- **HealthModule** — 헬스체크 및 메트릭 노출

---

## 🔐 인증 / 권한

- **Access / Refresh 토큰 분리**
    - Access: JWT, 15~30분 유효
    - Refresh: Redis에 저장, 7일 유효
    - 토큰 로테이션 및 블랙리스트 처리
- **소셜 로그인**
    - Google / GitHub OAuth 전략
    - Passport 전략 기반 구현
- **권한 정책**
    - USER: 본인 게시글 CRUD 가능
    - ADMIN: 전체 게시글 관리 가능

---

## 📰 블로그 도메인 설계

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `_id` | ObjectId | 기본 키 |
| `title` | string | 제목 |
| `slug` | string | URL-friendly 제목 |
| `contentMarkdown` | string | 원본 마크다운 |
| `contentHtml` | string | 렌더링된 HTML (옵션) |
| `tags` | string[] | 태그 목록 |
| `thumbnailUrl` | string | 썸네일 이미지 |
| `status` | enum(draft/published) | 게시 상태 |
| `publishedAt` | Date | 발행일 |
| `authorId` | ObjectId | 작성자 |
| `viewCount` | number | 조회수 |
| `createdAt`, `updatedAt` | Date | 생성/수정 시각 |

**기능**

- 목록 / 상세 / 검색 (태그, 키워드, 페이지네이션)
- 이미지 업로드 (S3 URL or Local Path)

---

## 🧠 Redis 활용

- 리프레시 토큰 저장
- 블랙리스트 관리
- (옵션) 인기글 캐시, Rate Limiting 스토어

---

## 📊 로깅 & 감사

- **Winston + Nest Logger**
    - Console + File 출력
- **Mongo 저장 로그 (선택)**
    - 로그인/로그아웃, CRUD 이력 기록
- **Global Exception Filter**
    - 에러 포맷 통일 (code / message / path)

---

## 🧪 테스트 전략

| 구분 | 설명 |
| --- | --- |
| Unit Test | 서비스, 가드, 파이프 단위 테스트 |
| E2E Test | 실제 API 흐름 (supertest) |
| DB | mongodb-memory-server 사용으로 실 DB 영향 없음 |
| 시나리오 | 회원가입 → 로그인 → 토큰 재발급 → 게시글 CRUD 전체 플로우 |

---

## 📖 API 문서 (Swagger)

- `/docs` 엔드포인트에서 자동 문서화
- JWT 인증 예시 포함
- 실패 응답 구조 (`400`, `401`, `403`, `404`, `500`) 명세
- 버전 관리 `/api/v1`

---

## 🔍 성능 & 모니터링

- `/health` — Mongo, Redis 상태 확인
- (선택) `/metrics` — Prometheus 노출 or 요청 시간 로깅

---

## 💻 프론트엔드 연동 (Optional)

- **Next.js 16 (SSR) + TS + tailwind 4 + react 19**
- 로그인 / 소셜 로그인
- 블로그 목록 / 상세 / 작성 / 수정
- JWT 인증 연동 (httpOnly 쿠키 or 메모리 방식 실험)

---

## 🧰 개발환경 / CI

- ESLint + Prettier + Husky + lint-staged
- Docker Compose (Mongo, Redis 포함)
- GitHub Actions (test + lint)

---

## 📁 폴더 구조 (예시)

```
src/
 ├─ auth/
 ├─ user/
 ├─ blog/
 ├─ file/
 ├─ log/
 ├─ common/
 │   ├─ filters/
 │   ├─ interceptors/
 │   └─ decorators/
 ├─ main.ts
 └─ app.module.ts

```
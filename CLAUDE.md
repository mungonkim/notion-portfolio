# CLAUDE.md

이 파일은 이 저장소에서 작업할 때 Claude Code(claude.ai/code)에 지침을 제공합니다.

## 기술 스택

- **프레임워크**: Next.js 16.2.10 (App Router)
- **런타임**: React 19 (v19.2.4)
- **언어**: TypeScript 5
- **스타일링**: Tailwind CSS v4 (설정 파일 없음; `globals.css`에서 `@theme` 사용) + shadcn/ui (radix-nova 스타일, 25개 컴포넌트)
- **폼**: React Hook Form (v7.81.0) + **Zod v4** (v3과 API 차이있음) + @hookform/resolvers
- **상태 관리**: next-themes (테마 전환만)
- **알림**: Sonner (토스트 시스템)
- **아이콘**: Lucide React
- **유틸리티**: usehooks-ts (use-mobile 훅의 useMediaQuery 제공), shadcn CLI
- **컴파일러**: React Compiler 활성화 (`reactCompiler: true` in next.config.ts) — 수동 `useMemo`/`useCallback`은 대부분 불필요
- **개발 도구**: Turbopack

> **참고**: 테스트 라이브러리는 설치되어 있지 않습니다. `npm test`를 실행해도 작동하지 않습니다.

### 중요 사항

**Next.js 16은 이전 버전과 호환되지 않는 주요 변경사항이 있습니다.** 코드를 작성하기 전에 `node_modules/next/dist/docs/` 경로 참고 (또는 `AGENTS.md`의 동일 안내 참조)하세요. 특히:
- App Router 규칙 및 라우팅 규칙
- 서버/클라이언트 컴포넌트 경계
- API 라우트 패턴
- 이미지 최적화

**주의**: 번들된 Next.js 공식 문서는 소개/아키텍처/용어 위주로 다소 얕으므로, 구체적인 API 디테일은 npm의 Next.js 온라인 문서를 병행하면 좋습니다.

## 프로젝트 구조

```
src/
├── app/                          # Next.js App Router 페이지
│   ├── layout.tsx               # 루트 레이아웃 (Header, Footer, AppProviders)
│   ├── page.tsx                 # 홈페이지
│   ├── error.tsx                # 에러 바운더리
│   ├── loading.tsx              # 로딩 상태 (Suspense)
│   ├── not-found.tsx            # 404 페이지
│   ├── docs/page.tsx            # 문서 페이지
│   └── examples/                # 컴포넌트 예제
│       ├── page.tsx             # 모든 예제 목록
│       └── [slug]/page.tsx      # 개별 예제 상세 (generateStaticParams 사용)
│
├── components/                   # 재사용 가능한 React 컴포넌트
│   ├── ui/                      # shadcn/ui 컴포넌트 (25+ 기본 제공)
│   ├── layout/                  # 레이아웃 컴포넌트
│   │   ├── header.tsx           # 상단 네비게이션
│   │   ├── footer.tsx           # 하단 푸터
│   │   └── mobile-nav.tsx       # 모바일 메뉴
│   └── common/                  # 앱 전용 공통 컴포넌트
│       ├── page-header.tsx      # 페이지 제목 + 설명
│       ├── theme-toggle.tsx     # 다크/라이트 모드 토글
│       ├── empty-state.tsx      # 빈 콘텐츠 상태
│       └── loading-spinner.tsx  # 로딩 스피너
│
├── lib/                         # 유틸리티 & 설정
│   ├── site-config.ts           # 사이트 메타데이터, 네비게이션 항목 (NavItem 인터페이스)
│   ├── examples-data.tsx        # 예제 컴포넌트 데이터 (ExampleItem 인터페이스)
│   └── utils.ts                 # 유틸리티 함수 (cn: Tailwind 클래스 병합용 helper)
│
├── hooks/                       # 커스텀 React 훅
│   └── use-mobile.ts            # 모바일 화면 감지 (usehooks-ts의 useMediaQuery 래퍼)
│
├── providers/                   # React context 프로바이더
│   └── index.tsx                # AppProviders: ThemeProvider + Sonner
│
└── globals.css                  # 전역 스타일 + Tailwind v4 테마 CSS 변수 (@theme 지시문)

```

## 아키텍처 & 패턴

### 1. **레이아웃 & 구성**
- **루트 레이아웃** (`src/app/layout.tsx`)은 모든 페이지를 다음과 함께 감싸줍니다:
  - `AppProviders`: 테마 (next-themes) + 토스트 알림 (Sonner) 설정
  - `Header`: 로고 + 네비게이션 항목이 포함된 네비게이션 컴포넌트
  - `Footer`: 푸터 컴포넌트
- 모든 페이지는 이 레이아웃 구조를 상속합니다. 언어는 `ko` (한국어)로 설정되어 있습니다.

### 2. **컴포넌트 계층**
- **shadcn/ui** 컴포넌트 (`src/components/ui/`)는 저수준의 기본 프리미티브 (Button, Card, Dialog 등)
- **공통 컴포넌트**는 shadcn 컴포넌트를 앱별 의미론적으로 래핑 (PageHeader, EmptyState 등)
- **레이아웃 컴포넌트** (Header, Footer, MobileNav)는 UI + 공통 컴포넌트를 구성하고 앱 전역 네비게이션 상태를 관리

### 3. **예제 페이지 패턴** (동적 라우팅)
- `src/app/examples/page.tsx` — 모든 예제 목록 보기
- `src/app/examples/[slug]/page.tsx` — 단일 예제 상세 보기
  - `generateStaticParams()`를 사용해 빌드 시점에 정적 라우트 사전 생성
  - `src/lib/examples-data.tsx`에서 예제 데이터 가져옴
  - 각 예제는 examples-data에서 내보낸 React 컴포넌트 (예: ButtonExample, CardExample)
  - 404 시 `notFound()` 호출해 404 페이지 표시

### 4. **경로 별칭 & 설정**
- **TypeScript 경로 별칭**: `@/*` → `./src/*` (`tsconfig.json`에서 정의)
- `siteConfig` (`src/lib/site-config.ts`)가 중앙 집중식으로 관리:
  - 사이트 이름, 설명, URL
  - 네비게이션 항목 (NavItem[])
- 루트 레이아웃에서 `siteConfig`를 메타데이터 제목 템플릿에 사용: `"%s | 사이트 이름"`
- 페이지 추가 또는 사이트 브랜딩 변경 시 `siteConfig` 업데이트

### 5. **테마 & 스타일링**
- **Tailwind v4**: `tailwind.config.ts/js` 파일이 없습니다. 모든 테마 토큰은 `src/app/globals.css`에서 `@import` 지시문과 `@theme` 블록으로 정의됩니다 (@tailwindcss/postcss 플러그인 기반)
- **CSS 변수**: `:root`와 `.dark` 선택자에서 의미론적 색상/반경 값 정의
- **next-themes**가 테마 전환 관리: `<html suppressHydrationWarning>`
- **shadcn/ui 설정**: `components.json`에서 스타일을 "radix-nova"로, 기본 색상을 "neutral"로 설정 (최신 shadcn 기본값)
- 커스텀 훅 `use-mobile`은 Tailwind의 `md` 브레이크포인트로 모바일 감지

### 6. **폼 처리**
- 폼은 **React Hook Form** + **Zod v4** 사용 (v3과 API 차이있음; 예: `z.email()` 등):
  ```tsx
  import { useForm } from 'react-hook-form'
  import { zodResolver } from '@hookform/resolvers/zod'
  import { z } from 'zod'
  ```
- 먼저 스키마 정의: `const schema = z.object({...})`
- 다음으로 resolve: `useForm({ resolver: zodResolver(schema) })`
- **중요**: shadcn/ui의 `<Form>` / `FormField` 래퍼 컴포넌트는 설치되어 있지 않습니다. 폼은 `useForm` + `zodResolver`를 수동으로 배선하는 패턴을 따릅니다 (직접 `<input>` + `useController` 등 사용)

## 개발 명령어

```bash
# 개발 서버 시작 (Turbopack)
npm run dev

# 프로덕션용 빌드
npm run build

# 프로덕션 서버 시작
npm start

# 린터 실행 (ESLint)
npm run lint
```

개발 서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

## 이해해야 할 주요 파일

- **`src/app/layout.tsx`** — Header/Footer/Providers가 전역적으로 어떻게 연결되는지
- **`src/lib/site-config.ts`** — 네비게이션 구조 및 사이트 메타데이터
- **`src/lib/examples-data.tsx`** — 예제 컴포넌트 정의
- **`src/lib/utils.ts`** — `cn()` 헬퍼 (Tailwind 클래스 병합; 모든 shadcn 컴포넌트가 사용)
- **`src/components/layout/header.tsx`** — 네비게이션 UI 및 테마 토글
- **`src/app/globals.css`** — Tailwind v4 테마 설정 (CSS 변수) 및 전역 스타일
- **`next.config.ts`** — Next.js 및 Turbopack 설정 (React Compiler 활성화)

## 일반적인 작업

### 새로운 페이지 추가
1. `src/app/new-page/page.tsx` 생성 (기본적으로 서버 컴포넌트)
2. 메타데이터는 루트 레이아웃 템플릿에서 자동 상속; 필요 시 오버라이드:
   ```tsx
   export const metadata: Metadata = { title: "내 페이지" }
   ```

### shadcn에서 새로운 UI 컴포넌트 추가
1. 먼저 `src/components/ui/`에서 기존 컴포넌트 확인 (현재 25개: accordion, alert, avatar, badge, breadcrumb, button, card, checkbox, command, dialog, dropdown-menu, input, input-group, label, pagination, popover, select, separator, sheet, skeleton, sonner, switch, table, tabs, textarea, tooltip)
2. 없으면 shadcn CLI로 추가: `npx shadcn add <component-name>`
3. 기존 컴포넌트는 자동으로 `src/components/ui/`에 생성되고, `components.json` 설정(radix-nova 스타일, neutral 색상)에 따라 스타일링됨

### 새로운 네비게이션 항목 추가
1. `src/lib/site-config.ts`의 `navItems` 배열 업데이트
2. Header에서 자동으로 렌더링됨

### 새로운 예제 추가
1. `src/lib/examples-data.tsx`에서 React 컴포넌트 정의
2. `examples` 배열에 slug, title, description, Component를 포함한 항목 추가
3. 예제 상세 페이지가 자동으로 정적 라우트 생성

### 테마 전환
- `next-themes`의 `ThemeProvider` 사용 (AppProviders에 이미 설정됨)
- 클라이언트 컴포넌트에서 `useTheme()` 훅으로 테마 접근
- `<ThemeToggle />` 컴포넌트가 전환 처리

## Turbopack 캐시 문제 해결

Turbopack 에러 (특히 `0xc0000142` 워커 크래시)가 발생하면:
1. dev 서버 중지
2. `.next/dev/cache/turbopack/` 삭제 (전체 `.next/` 폴더 아님)
3. dev 서버 재시작

동일한 에러가 계속 발생하면 `next.config.ts`에 추가:
```ts
experimental: {
  turbopackFileSystemCacheForDev: false
}
```
이렇게 하면 영속 캐싱이 일시 비활성화됩니다.

## 전역 사용자 규칙

이 저장소는 다음 전역 규칙을 따릅니다 (`.claude/CLAUDE.md`에서):
- **응답 언어**: 한국어
- **코드 주석**: 한국어
- **커밋 메시지**: 한국어
- **문서화**: 한국어
- **변수/함수명**: 영어 (코드 표준 준수)
- **들여쓰기**: 2칸
- **CSS 프레임워크**: Tailwind CSS
- **TypeScript에서 `any` 타입 금지**
- **에러 처리 필수** (사용자 입력, 외부 API 등 시스템 경계)
- **반응형 디자인 필수**

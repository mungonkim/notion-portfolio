# Notion CMS 포트폴리오 사이트

Notion을 CMS(콘텐츠 관리 시스템)로 활용한 개인 포트폴리오 사이트 프로젝트입니다. Notion 페이지·데이터베이스를 편집하는 것만으로 프로젝트, 이력서, 소개 콘텐츠가 사이트에 자동으로 반영되는 것을 목표로 합니다.

자세한 배경과 요구사항은 [`docs/PRD.md`](./docs/PRD.md)를 참고하세요.

## 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **런타임**: React 19
- **언어**: TypeScript 5
- **스타일링**: Tailwind CSS v4 + shadcn/ui (radix-nova 스타일)
- **폼**: React Hook Form + Zod v4
- **상태 관리**: next-themes (다크/라이트 모드)
- **알림**: Sonner
- **아이콘**: Lucide React

## 프로젝트 구조

```
src/
├── app/          # Next.js App Router 페이지
├── components/   # UI / 레이아웃 / 공통 컴포넌트
├── lib/          # 유틸리티 및 설정 (site-config, examples-data 등)
├── hooks/        # 커스텀 React 훅
├── providers/    # React context 프로바이더
└── globals.css   # 전역 스타일 및 Tailwind 테마
```

자세한 아키텍처 및 개발 가이드는 [`CLAUDE.md`](./CLAUDE.md)를 참고하세요.

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (Turbopack)
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 결과를 확인할 수 있습니다.

## 개발 명령어

```bash
npm run dev     # 개발 서버 시작
npm run build   # 프로덕션 빌드
npm start       # 프로덕션 서버 시작
npm run lint    # ESLint 실행
```

## 현재 상태

현재는 Notion CMS 연동 이전 단계로, UI 컴포넌트와 페이지 구조를 갖춘 스타터킷 상태입니다. 향후 Notion API 연동을 통해 프로젝트 쇼케이스, 이력서, 콘텐츠 자동 반영 기능이 추가될 예정입니다.

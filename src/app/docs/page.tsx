import type { Metadata } from 'next'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookOpen, FileStack, Layers } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = {
  title: '문서',
}

export default function DocsPage() {
  return (
    <div className="space-y-12 py-8">
      {/* 페이지 헤더 */}
      <PageHeader
        title="문서"
        description="모던 웹 스타터킷을 사용하는 방법을 배워보세요."
      />

      {/* 빠른 시작 섹션 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">빠른 시작</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">설치</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>프로젝트를 클론하고 의존성을 설치합니다:</p>
              <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
                <code>{`git clone <repo-url>
cd project
npm install`}</code>
              </pre>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">개발 시작</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>개발 서버를 시작합니다:</p>
              <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
                <code>{`npm run dev`}</code>
              </pre>
              <p className="text-xs text-muted-foreground">
                http://localhost:3000 에서 앱이 실행됩니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 기술스택 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">기술스택</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">프레임워크</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2 flex-wrap">
                <Badge>Next.js 16</Badge>
                <Badge variant="secondary">React 19</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">스타일링</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2 flex-wrap">
                <Badge>Tailwind CSS v4</Badge>
                <Badge variant="secondary">shadcn/ui</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">유틸리티</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2 flex-wrap">
                <Badge>TypeScript 5</Badge>
                <Badge variant="secondary">usehooks-ts</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 디렉토리 구조 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">디렉토리 구조</h2>
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <FileStack className="h-5 w-5" />
              프로젝트 레이아웃
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="rounded-lg bg-muted p-4 overflow-x-auto text-sm">
              <code>{`src/
├── app/                    # App Router (페이지, 레이아웃)
│   ├── page.tsx           # 홈 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   ├── loading.tsx        # 로딩 UI
│   ├── error.tsx          # 에러 바운더리
│   └── not-found.tsx      # 404 페이지
│
├── components/            # React 컴포넌트
│   ├── ui/               # shadcn 컴포넌트
│   ├── layout/           # 레이아웃 컴포넌트
│   └── common/           # 공통 컴포넌트
│
├── hooks/                # 커스텀 훅
│   └── use-mobile.ts    # 반응형 감지 훅
│
├── lib/                 # 유틸리티 함수
│   ├── utils.ts        # cn() 클래스 유틸
│   └── site-config.ts  # 사이트 설정
│
├── providers/          # 컨텍스트 제공자
│   └── index.tsx      # AppProviders
│
├── types/             # TypeScript 타입
│   └── index.ts      # 공통 타입 정의
│
├── globals.css        # 전역 스타일
└── favicon.ico`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* 주요 기능 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">주요 기능</h2>
        <Tabs defaultValue="theme" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="theme">테마</TabsTrigger>
            <TabsTrigger value="hooks">훅</TabsTrigger>
            <TabsTrigger value="forms">폼</TabsTrigger>
          </TabsList>

          <TabsContent value="theme" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">다크 모드</CardTitle>
                <CardDescription>next-themes로 라이트/다크/시스템 테마 지원</CardDescription>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <p>
                  <code className="bg-muted px-2 py-1 rounded">ThemeToggle</code> 컴포넌트를 사용하여 테마를 전환할 수 있습니다.
                </p>
                <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
                  <code>{`import { ThemeToggle } from '@/components/common/theme-toggle'

export default function App() {
  return <ThemeToggle />
}`}</code>
                </pre>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hooks" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">usehooks-ts</CardTitle>
                <CardDescription>React 19 호환 범용 훅 라이브러리</CardDescription>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <p>다음 훅들을 제공합니다:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <code className="bg-muted px-2 py-1 rounded">useMediaQuery</code> - 반응형 감지
                  </li>
                  <li>
                    <code className="bg-muted px-2 py-1 rounded">useLocalStorage</code> - 로컬 스토리지
                  </li>
                  <li>
                    <code className="bg-muted px-2 py-1 rounded">useToggle</code> - 토글 상태
                  </li>
                  <li>
                    <code className="bg-muted px-2 py-1 rounded">useDebounce</code> - 디바운싱
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="forms" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">React Hook Form + Zod</CardTitle>
                <CardDescription>타입 안전한 폼 검증</CardDescription>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <p>
                  <code className="bg-muted px-2 py-1 rounded">react-hook-form</code> 과
                  <code className="bg-muted px-2 py-1 rounded">zod</code>를 조합하여
                  타입 안전한 폼을 구현합니다.
                </p>
                <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
                  <code>{`import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
})

export default function Form() {
  const form = useForm({
    resolver: zodResolver(schema),
  })
  // ...
}`}</code>
                </pre>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* 배포 */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">배포</h2>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">프로덕션 빌드</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>프로덕션 빌드를 생성합니다:</p>
            <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
              <code>{`npm run build`}</code>
            </pre>
            <p>그리고 시작합니다:</p>
            <pre className="rounded-lg bg-muted p-3 overflow-x-auto">
              <code>{`npm start`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

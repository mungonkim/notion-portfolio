import Link from 'next/link'
import { GitBranch, Zap, Moon, FileText, Sparkles, Layers, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'

const features = [
  {
    icon: Moon,
    title: '다크 모드',
    description: 'next-themes로 라이트/다크/시스템 테마를 자동으로 감지하고 관리합니다.',
  },
  {
    icon: Shield,
    title: 'Type Safe',
    description: 'TypeScript strict 모드로 100% 타입 안전성을 보장합니다.',
  },
  {
    icon: Layers,
    title: 'UI Components',
    description: 'shadcn/ui radix-nova 컴포넌트로 아름답고 접근성 있는 UI를 만들 수 있습니다.',
  },
  {
    icon: FileText,
    title: '폼 처리',
    description: 'React Hook Form + Zod로 강력하고 타입 안전한 폼 검증을 지원합니다.',
  },
  {
    icon: Sparkles,
    title: '300+ 아이콘',
    description: 'lucide-react에서 300개 이상의 아이콘을 직접 import해서 사용할 수 있습니다.',
  },
  {
    icon: Zap,
    title: 'Turbopack',
    description: 'Next.js 16에 기본 탑재된 Turbopack으로 초고속 번들링을 즐깁니다.',
  },
]

const techStack = [
  'Next.js 16',
  'React 19',
  'TypeScript 5',
  'Tailwind CSS v4',
  'shadcn/ui',
  'usehooks-ts',
]

export default function Home() {
  return (
    <div className="space-y-20">
      {/* 1. Hero Section */}
      <section className="space-y-8 py-12 md:py-24">
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            모던 웹 스타터킷
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Next.js 16 + React 19 + Tailwind CSS v4로 구축한 최신 웹 개발 스타터킷.
            프로젝트를 즉시 시작할 수 있는 모든 것이 준비되어 있습니다.
          </p>

          <div className="flex flex-wrap gap-2 justify-center pt-4">
            {techStack.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" asChild>
              <Link href="#features">시작하기</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section id="features" className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">핵심 기능</h2>
          <p className="text-muted-foreground">이 스타터킷이 제공하는 모든 것들</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* 3. Component Showcase */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">컴포넌트 갤러리</h2>
          <p className="text-muted-foreground">shadcn/ui 컴포넌트들의 실제 사용 예시</p>
        </div>

        <div className="space-y-8">
          {/* Buttons */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Button Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button>기본</Button>
              <Button variant="secondary">보조</Button>
              <Button variant="outline">테두리</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">링크</Button>
              <Button variant="destructive">위험</Button>
            </div>
          </div>

          {/* Badges */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Badge Variants</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>기본</Badge>
              <Badge variant="secondary">보조</Badge>
              <Badge variant="outline">테두리</Badge>
              <Badge variant="destructive">위험</Badge>
            </div>
          </div>

          {/* Alert */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Alert</h3>
            <Alert>
              <AlertTitle>알림</AlertTitle>
              <AlertDescription>
                이것은 정보 알림입니다.
              </AlertDescription>
            </Alert>
          </div>

          {/* Avatar & Skeleton */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Avatar & Skeleton</h3>
            <div className="flex gap-4 items-center">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA Section */}
      <section className="relative overflow-hidden rounded-lg border bg-gradient-to-br from-primary/10 to-primary/5 py-16 px-6">
        <div className="relative z-10 space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight">지금 바로 시작하세요</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            이 스타터킷으로 빠르게 프로젝트를 시작하고,
            비즈니스 로직에 집중하세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" asChild>
              <Link href="/docs">문서 보기</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                GitHub 저장소
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

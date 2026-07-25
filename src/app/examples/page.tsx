import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { examples } from '@/lib/examples-data'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: '예제',
}

export default function ExamplesPage() {
  return (
    <div className="space-y-8 py-8">
      {/* 페이지 헤더 */}
      <PageHeader
        title="컴포넌트 예제"
        description="shadcn/ui 컴포넌트들의 실제 사용 예시를 확인하세요."
      />

      {/* 예제 목록 그리드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {examples.map((example) => (
          <Link key={example.slug} href={`/examples/${example.slug}`} className="group">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2">
                  {example.title}
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
                <CardDescription>{example.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  클릭하여 예제를 확인하세요 →
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

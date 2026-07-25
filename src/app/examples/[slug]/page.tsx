import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { examples } from '@/lib/examples-data'
import { ArrowLeft } from 'lucide-react'

export async function generateStaticParams() {
  return examples.map((example) => ({
    slug: example.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const example = examples.find((e) => e.slug === slug)

  if (!example) {
    return {
      title: '예제를 찾을 수 없습니다',
      description: '요청하신 예제가 존재하지 않습니다.',
    }
  }

  return {
    title: `${example.title} 예제`,
    description: example.description,
  }
}

export default async function ExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const example = examples.find((e) => e.slug === slug)

  if (!example) {
    notFound()
  }

  const Component = example.Component

  return (
    <div className="space-y-8 py-8">
      {/* 뒤로가기 버튼 */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/examples" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            목록으로 돌아가기
          </Link>
        </Button>
      </div>

      {/* 페이지 헤더 */}
      <PageHeader
        title={example.title}
        description={example.description}
      />

      {/* 예제 콘텐츠 */}
      <div className="max-w-4xl">
        <Component />
      </div>

      {/* 하단 네비게이션 */}
      <div className="flex items-center gap-2 pt-8 border-t">
        <Button variant="outline" asChild>
          <Link href="/examples" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            모든 예제 보기
          </Link>
        </Button>
      </div>
    </div>
  )
}

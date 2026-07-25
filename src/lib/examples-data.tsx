import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertCircle, Check, Info, AlertTriangle } from 'lucide-react'

export interface ExampleItem {
  slug: string
  title: string
  description: string
  Component: React.ComponentType
}

// 버튼 예제
const ButtonExample = () => (
  <div className="space-y-6">
    <section className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Variants</h3>
        <p className="text-sm text-muted-foreground">다양한 스타일의 버튼</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            <Button>기본</Button>
            <Button variant="secondary">보조</Button>
            <Button variant="outline">테두리</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">링크</Button>
            <Button variant="destructive">위험</Button>
          </div>
        </CardContent>
      </Card>
    </section>

    <section className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Sizes</h3>
        <p className="text-sm text-muted-foreground">다양한 크기의 버튼</p>
      </div>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2 items-center">
            <Button size="sm">작음</Button>
            <Button size="default">기본</Button>
            <Button size="lg">큼</Button>
            <Button size="icon">+</Button>
          </div>
        </CardContent>
      </Card>
    </section>
  </div>
)

// 배지 예제
const BadgeExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Variants</h3>
      <p className="text-sm text-muted-foreground">라벨과 카테고리 표시</p>
    </div>
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-wrap gap-2">
          <Badge>기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">테두리</Badge>
          <Badge variant="destructive">위험</Badge>
        </div>
      </CardContent>
    </Card>
  </div>
)

// 알림 예제
const AlertExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Alert Variants</h3>
      <p className="text-sm text-muted-foreground">사용자 피드백 메시지</p>
    </div>
    <div className="grid gap-4">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>정보</AlertTitle>
        <AlertDescription>
          이것은 정보 알림입니다. 사용자에게 유용한 정보를 전달합니다.
        </AlertDescription>
      </Alert>

      <Alert className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
        <Check className="h-4 w-4 text-green-600" />
        <AlertTitle className="text-green-900 dark:text-green-100">성공</AlertTitle>
        <AlertDescription className="text-green-800 dark:text-green-200">
          작업이 성공적으로 완료되었습니다.
        </AlertDescription>
      </Alert>

      <Alert className="border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-950">
        <AlertTriangle className="h-4 w-4 text-yellow-600" />
        <AlertTitle className="text-yellow-900 dark:text-yellow-100">경고</AlertTitle>
        <AlertDescription className="text-yellow-800 dark:text-yellow-200">
          주의가 필요합니다. 계속 진행하시겠습니까?
        </AlertDescription>
      </Alert>

      <Alert className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950">
        <AlertCircle className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-900 dark:text-red-100">오류</AlertTitle>
        <AlertDescription className="text-red-800 dark:text-red-200">
          오류가 발생했습니다. 나중에 다시 시도해주세요.
        </AlertDescription>
      </Alert>
    </div>
  </div>
)

// 아바타 & 스켈레톤 예제
const AvatarSkeletonExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Avatar & Skeleton</h3>
      <p className="text-sm text-muted-foreground">프로필 이미지와 로딩 상태</p>
    </div>
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Avatar</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">shadcn</p>
              <p className="text-sm text-muted-foreground">@shadcn</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Skeleton (로딩)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-3 w-[200px]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
)

// 폼 요소 예제
const FormElementsExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Form Elements</h3>
      <p className="text-sm text-muted-foreground">입력 필드와 폼 요소</p>
    </div>
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Input & Textarea</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" placeholder="example@email.com" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="message">메시지</Label>
          <Textarea id="message" placeholder="여기에 메시지를 입력하세요..." className="mt-2" />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="agree" />
          <Label htmlFor="agree" className="font-medium cursor-pointer">
            동의합니다
          </Label>
        </div>
      </CardContent>
    </Card>
  </div>
)

// 탭 예제
const TabsExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Tabs</h3>
      <p className="text-sm text-muted-foreground">탭으로 콘텐츠 분류</p>
    </div>
    <Card>
      <CardContent className="pt-6">
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="password">비밀번호</TabsTrigger>
            <TabsTrigger value="notifications">알림</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">계정 설정을 변경합니다.</p>
          </TabsContent>
          <TabsContent value="password" className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">비밀번호를 변경합니다.</p>
          </TabsContent>
          <TabsContent value="notifications" className="space-y-4 mt-4">
            <p className="text-sm text-muted-foreground">알림 설정을 변경합니다.</p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  </div>
)

// 카드 그리드 예제
const CardGridExample = () => (
  <div className="space-y-4">
    <div>
      <h3 className="text-lg font-semibold">Card Grid</h3>
      <p className="text-sm text-muted-foreground">컨텐츠를 그리드로 표시</p>
    </div>
    <div className="grid gap-4 md:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle className="text-base">카드 {i}</CardTitle>
            <CardDescription>설명 텍스트</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              이것은 카드 컴포넌트의 예시입니다.
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
)

export const examples: ExampleItem[] = [
  {
    slug: 'button',
    title: 'Button',
    description: '다양한 스타일과 크기의 버튼 컴포넌트',
    Component: ButtonExample,
  },
  {
    slug: 'badge',
    title: 'Badge',
    description: '라벨과 카테고리를 표시하는 배지 컴포넌트',
    Component: BadgeExample,
  },
  {
    slug: 'alert',
    title: 'Alert',
    description: '사용자에게 정보와 피드백을 전달하는 알림 컴포넌트',
    Component: AlertExample,
  },
  {
    slug: 'avatar-skeleton',
    title: 'Avatar & Skeleton',
    description: '프로필 이미지와 로딩 상태를 표시하는 컴포넌트',
    Component: AvatarSkeletonExample,
  },
  {
    slug: 'form-elements',
    title: 'Form Elements',
    description: '입력 필드와 폼 관련 컴포넌트',
    Component: FormElementsExample,
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    description: '콘텐츠를 탭으로 분류하는 컴포넌트',
    Component: TabsExample,
  },
  {
    slug: 'card-grid',
    title: 'Card Grid',
    description: '컨텐츠를 그리드 레이아웃으로 표시하는 카드',
    Component: CardGridExample,
  },
]

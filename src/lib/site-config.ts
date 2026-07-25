import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  title: string
  href: string
  icon?: LucideIcon
  description?: string
}

export interface SiteConfig {
  name: string
  description: string
  url: string
  ogImage?: string
}

export const siteConfig: SiteConfig = {
  name: '모던 웹 스타터킷',
  description: 'Next.js 16 + React 19 + Tailwind v4 + TypeScript로 빠르게 웹 개발을 시작할 수 있는 최신 스타터킷',
  url: 'https://localhost:3000',
}

export const navItems: NavItem[] = [
  {
    title: '홈',
    href: '/',
  },
  {
    title: '문서',
    href: '/docs',
  },
  {
    title: '예제',
    href: '/examples',
  },
]

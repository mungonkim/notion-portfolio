import Link from 'next/link'
import { siteConfig, navItems } from '@/lib/site-config'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { MobileNav } from './mobile-nav'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-lg"
        >
          <div className="h-6 w-6 rounded-full bg-primary" />
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        {/* 데스크탑 내비게이션 */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-medium rounded-md hover:bg-muted text-foreground transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* 우측 액션 */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

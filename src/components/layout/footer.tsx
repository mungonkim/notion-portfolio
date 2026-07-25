import Link from 'next/link'
import { GitBranch } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background py-12">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            {/* 정보 */}
            <div>
              <h3 className="font-semibold text-lg mb-4">모던 웹 스타터킷</h3>
              <p className="text-sm text-muted-foreground">
                Next.js 16 + React 19로 빠르게 웹 개발을 시작할 수 있는 최신 스타터킷입니다.
              </p>
            </div>

            {/* 기술스택 */}
            <div>
              <h4 className="font-semibold mb-4">기술스택</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    Next.js 16
                  </a>
                </li>
                <li>
                  <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    React 19
                  </a>
                </li>
                <li>
                  <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    Tailwind CSS v4
                  </a>
                </li>
                <li>
                  <a href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                    shadcn/ui
                  </a>
                </li>
              </ul>
            </div>

            {/* 링크 */}
            <div>
              <h4 className="font-semibold mb-4">링크</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <GitBranch className="h-4 w-4" />
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            <p>© {currentYear} 모던 웹 스타터킷. 모든 권리 보유.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useThemeStore } from '@/lib/theme-store'
import { Sidebar } from './sidebar'
import { Header } from './header'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { cn } from '@/lib/utils'

interface MainLayoutProps {
  children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const { config } = useThemeStore()

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside role="navigation" aria-label="Main navigation">
        <Sidebar />
      </aside>

      {/* Header */}
      <header role="banner" aria-label="Site header">
        <Header />
      </header>
      
      {/* Main Content Area */}
      <main 
        role="main"
        aria-label="Main content"
        className={cn(
          'transition-all duration-200 pt-header',
          config.sidebarCollapsed ? 'ml-sidebar-collapsed' : 'ml-sidebar'
        )}
      >
        <div className="p-6 max-w-content-max-width">
          {children}
        </div>
      </main>

      {/* Floating Theme Toggle */}
      <ThemeToggle />
    </div>
  )
}
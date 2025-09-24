'use client'

import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/lib/theme-store'

export function Header() {
  const pathname = usePathname()
  const { config, toggleSidebar } = useThemeStore()

  // Generate breadcrumbs from pathname
  const generateBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean)
    const breadcrumbs = []
    
    // Always start with Dashboard for dashboard routes
    if (segments[0] === 'dashboard') {
      breadcrumbs.push({ name: 'Dashboard', path: '/dashboard' })
      
      // Add additional segments
      if (segments[1]) {
        const pageName = segments[1].replace('-', ' ')
        const capitalizedName = pageName.charAt(0).toUpperCase() + pageName.slice(1)
        breadcrumbs.push({ name: capitalizedName, path: pathname })
      }
    }
    
    return breadcrumbs
  }

  const breadcrumbs = generateBreadcrumbs()

  return (
    <header 
      className="fixed top-0 right-0 h-header bg-salon-surface border-b border-border z-10 transition-all duration-200"
      style={{
        left: config.sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)'
      }}
    >
      <div className="h-full flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          {/* Mobile hamburger menu */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="p-2 md:hidden"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>

          {/* Breadcrumb navigation */}
          {breadcrumbs.length > 0 ? (
            <nav className="flex items-center space-x-2 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <div key={crumb.path} className="flex items-center space-x-2">
                  {index > 0 && (
                    <svg className="w-4 h-4 text-salon-text-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                  <span 
                    className={index === breadcrumbs.length - 1 
                      ? 'font-medium text-salon-text' 
                      : 'text-salon-text-secondary hover:text-salon-text cursor-pointer'}
                  >
                    {crumb.name}
                  </span>
                </div>
              ))}
            </nav>
          ) : (
            <h1 className="text-lg font-semibold text-salon-text">Dashboard</h1>
          )}
        </div>
        
        <div className="flex items-center space-x-4">
          {/* User Menu Placeholder */}
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-salon-accent rounded-full flex items-center justify-center text-white text-sm font-medium">
              U
            </div>
            <span className="text-sm font-medium text-salon-text hidden sm:inline">User</span>
            <svg className="w-4 h-4 text-salon-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  )
}
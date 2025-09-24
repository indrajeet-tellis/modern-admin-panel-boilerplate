'use client'

import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/lib/theme-store'

export function ThemeToggle() {
  const { config, setColorMode } = useThemeStore()

  const toggleTheme = () => {
    setColorMode(config.colorMode === 'light' ? 'dark' : 'light')
  }

  return (
    <Button
      variant="default"
      size="sm"
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 rounded-full w-12 h-12 p-0 shadow-lg bg-salon-primary hover:bg-salon-primary/90 text-white"
      title="Toggle theme"
    >
      {config.colorMode === 'light' ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </Button>
  )
}
'use client'

import { useEffect, useCallback, useMemo } from 'react'
import { useThemeStore } from '@/lib/theme-store'
import { generateCSSTokens } from '@/lib/theme-config'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { config } = useThemeStore()

  // Memoize CSS tokens generation for performance
  const cssTokens = useMemo(() => generateCSSTokens(config), [config])

  // Memoize theme class application for performance
  const applyThemeClasses = useCallback((root: HTMLElement) => {
    const themeClasses = {
      // Color mode
      dark: config.colorMode === 'dark',
      light: config.colorMode === 'light',
      
      // Skin variant
      'data-skin-bordered': config.skin === 'bordered',
      'data-skin-default': config.skin === 'default',
      
      // Layout variant
      'data-layout-collapsed': config.sidebarCollapsed,
      'data-layout-vertical': config.layout === 'vertical',
      'data-layout-horizontal': config.layout === 'horizontal',
      
      // Density variant
      'data-density-compact': config.density === 'compact',
      'data-density-comfortable': config.density === 'comfortable',
      'data-density-wide': config.density === 'wide',
      
      // Accessibility options
      'data-focus-mode': config.focusMode,
      'data-high-contrast': config.highContrast,
      'data-reduced-motion': config.reducedMotion,
    }
    
    // Remove all theme classes first
    root.classList.remove('dark', 'light')
    Object.keys(themeClasses).forEach(className => {
      if (className.startsWith('data-')) {
        root.removeAttribute(className)
      } else {
        root.classList.remove(className)
      }
    })
    
    // Apply current theme classes
    Object.entries(themeClasses).forEach(([className, shouldApply]) => {
      if (shouldApply) {
        if (className.startsWith('data-')) {
          root.setAttribute(className, 'true')
        } else {
          root.classList.add(className)
        }
      }
    })
  }, [config])

  useEffect(() => {
    const root = document.documentElement
    
    // Apply CSS custom properties to root element (optimized)
    Object.entries(cssTokens).forEach(([property, value]) => {
      root.style.setProperty(property, value)
    })
    
    // Apply theme classes using memoized function
    applyThemeClasses(root)
    
    // Handle system color mode
    if (config.colorMode === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const applySystemTheme = (e: MediaQueryListEvent | MediaQueryList) => {
        if (e.matches) {
          root.classList.add('dark')
          root.classList.remove('light')
        } else {
          root.classList.add('light')
          root.classList.remove('dark')
        }
      }
      
      applySystemTheme(mediaQuery)
      mediaQuery.addEventListener('change', applySystemTheme)
      
      return () => mediaQuery.removeEventListener('change', applySystemTheme)
    }
  }, [config, cssTokens, applyThemeClasses])

  return <>{children}</>
}
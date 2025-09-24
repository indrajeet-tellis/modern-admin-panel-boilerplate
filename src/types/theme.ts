import type { ColorMode, Skin, Layout, Density, ThemeConfig } from '@/lib/theme-config'

export type { ColorMode, Skin, Layout, Density, ThemeConfig }

export interface ThemeTokens {
  colors: {
    primary: string
    accent: string
    background: string
    surface: string
    textPrimary: string
    textSecondary: string
    success: string
    warning: string
    error: string
    border: string
  }
  darkColors: Partial<ThemeTokens['colors']>
  spacing: Record<string, string>
  typography: {
    fontFamily: string
    fontSize: string
    lineHeight: string
  }
  layout: {
    sidebarWidth: string
    sidebarCollapsedWidth: string
    headerHeight: string
    contentMaxWidth: string
  }
  radius: Record<string, string>
  shadows: Record<string, string>
}

export interface ThemeStore {
  config: ThemeConfig
  setColorMode: (mode: ColorMode) => void
  setSkin: (skin: Skin) => void
  setLayout: (layout: Layout) => void
  setDensity: (density: Density) => void
  toggleSidebar: () => void
  setFocusMode: (enabled: boolean) => void
  setHighContrast: (enabled: boolean) => void
  setReducedMotion: (enabled: boolean) => void
  resetToDefaults: () => void
}
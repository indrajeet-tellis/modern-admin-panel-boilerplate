import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultThemeConfig, type ThemeConfig, type ColorMode, type Skin, type Layout, type Density } from './theme-config'

interface ThemeStore {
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

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, _get) => ({
      config: defaultThemeConfig,
      
      setColorMode: (mode: ColorMode) =>
        set(state => ({
          config: { ...state.config, colorMode: mode }
        })),
      
      setSkin: (skin: Skin) =>
        set(state => ({
          config: { ...state.config, skin }
        })),
      
      setLayout: (layout: Layout) =>
        set(state => ({
          config: { ...state.config, layout }
        })),
      
      setDensity: (density: Density) =>
        set(state => ({
          config: { ...state.config, density }
        })),
      
      toggleSidebar: () =>
        set(state => ({
          config: { ...state.config, sidebarCollapsed: !state.config.sidebarCollapsed }
        })),
      
      setFocusMode: (enabled: boolean) =>
        set(state => ({
          config: { ...state.config, focusMode: enabled }
        })),
      
      setHighContrast: (enabled: boolean) =>
        set(state => ({
          config: { ...state.config, highContrast: enabled }
        })),
      
      setReducedMotion: (enabled: boolean) =>
        set(state => ({
          config: { ...state.config, reducedMotion: enabled }
        })),
      
      resetToDefaults: () =>
        set({ config: defaultThemeConfig }),
    }),
    {
      name: 'salon-theme-config',
      version: 1,
    }
  )
)
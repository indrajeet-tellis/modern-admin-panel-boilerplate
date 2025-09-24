// Salon SaaS Dashboard Theme Configuration
// Based on modern_salon_saas_dashboard_theme_guide_spec.md

export const salonThemeTokens = {
  // Color tokens from salon theme guide
  colors: {
    primary: '#6C5CE7',
    accent: '#FF7BAC', 
    background: '#FFFFFF',
    surface: '#F7F8FA',
    textPrimary: '#121417',
    textSecondary: '#545863',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    border: '#E2E8F0',
  },
  
  // Dark mode color overrides
  darkColors: {
    background: '#0F172A',
    surface: '#1E293B', 
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    border: '#475569',
  },

  // Spacing tokens (4px base scale)
  spacing: {
    1: '4px',
    2: '8px', 
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
  },

  // Typography tokens
  typography: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '14px',
    lineHeight: '1.4',
  },

  // Layout tokens
  layout: {
    sidebarWidth: '280px',
    sidebarCollapsedWidth: '64px',
    headerHeight: '64px', 
    contentMaxWidth: '1400px',
  },

  // Radius and shadows
  radius: {
    md: '8px',
  },
  shadows: {
    sm: '0 6px 18px rgba(13, 16, 23, 0.04)',
  },
}

export type ColorMode = 'light' | 'dark' | 'system'
export type Skin = 'default' | 'bordered'
export type Layout = 'vertical' | 'horizontal'
export type Density = 'compact' | 'comfortable' | 'wide'

export const defaultThemeConfig = {
  colorMode: 'light' as ColorMode,
  skin: 'default' as Skin,
  layout: 'vertical' as Layout,
  density: 'wide' as Density,
  focusMode: false,
  highContrast: false,
  reducedMotion: false,
  sidebarCollapsed: false,
}

export type ThemeConfig = typeof defaultThemeConfig

// Convert theme tokens to CSS custom properties
export const generateCSSTokens = (config: ThemeConfig) => {
  const tokens = salonThemeTokens
  const isDark = config.colorMode === 'dark'
  
  return {
    // Color variables (with dark mode support)
    '--color-primary': isDark ? tokens.colors.primary : tokens.colors.primary,
    '--color-accent': isDark ? tokens.colors.accent : tokens.colors.accent,
    '--color-background': isDark ? tokens.darkColors.background : tokens.colors.background,
    '--color-surface': isDark ? tokens.darkColors.surface : tokens.colors.surface,
    '--color-text-primary': isDark ? tokens.darkColors.textPrimary : tokens.colors.textPrimary,
    '--color-text-secondary': isDark ? tokens.darkColors.textSecondary : tokens.colors.textSecondary,
    '--color-success': tokens.colors.success,
    '--color-warning': tokens.colors.warning,
    '--color-error': tokens.colors.error,
    '--color-border': isDark ? tokens.darkColors.border : tokens.colors.border,
    
    // Spacing variables
    '--space-1': tokens.spacing[1],
    '--space-2': tokens.spacing[2],
    '--space-4': tokens.spacing[4],
    '--space-6': tokens.spacing[6],
    '--space-8': tokens.spacing[8],
    '--space-12': tokens.spacing[12],
    
    // Typography variables
    '--font-family-base': tokens.typography.fontFamily,
    '--font-size-base': tokens.typography.fontSize,
    '--line-height-base': tokens.typography.lineHeight,
    
    // Layout variables (with responsive adjustments)
    '--sidebar-width': config.sidebarCollapsed ? tokens.layout.sidebarCollapsedWidth : tokens.layout.sidebarWidth,
    '--sidebar-collapsed-width': tokens.layout.sidebarCollapsedWidth,
    '--header-height': tokens.layout.headerHeight,
    '--content-max-width': tokens.layout.contentMaxWidth,
    
    // Radius and shadows
    '--radius-md': tokens.radius.md,
    '--shadow-sm': tokens.shadows.sm,
    
    // Density adjustments
    '--content-padding': config.density === 'compact' ? tokens.spacing[4] : config.density === 'comfortable' ? tokens.spacing[8] : tokens.spacing[6],
    '--card-padding': config.density === 'compact' ? tokens.spacing[4] : tokens.spacing[6],
  }
}
import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { useThemeStore } from '@/lib/theme-store'

// Mock the theme store
jest.mock('@/lib/theme-store')
const mockUseThemeStore = useThemeStore as jest.MockedFunction<typeof useThemeStore>

describe('ThemeToggle', () => {
  const mockSetColorMode = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseThemeStore.mockReturnValue({
      config: {
        colorMode: 'light',
        skin: 'default',
        layout: 'vertical',
        density: 'wide',
        focusMode: false,
        highContrast: false,
        reducedMotion: false,
        sidebarCollapsed: false,
      },
      setColorMode: mockSetColorMode,
      setSkin: jest.fn(),
      setLayout: jest.fn(),
      setDensity: jest.fn(),
      toggleSidebar: jest.fn(),
      setFocusMode: jest.fn(),
      setHighContrast: jest.fn(),
      setReducedMotion: jest.fn(),
      resetToDefaults: jest.fn(),
    })
  })

  it('renders theme toggle button', () => {
    render(<ThemeToggle />)
    
    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveAttribute('title', 'Toggle theme')
  })

  it('shows moon icon in light mode', () => {
    render(<ThemeToggle />)
    
    // In light mode, it should show the moon icon (to switch to dark)
    const moonIcon = screen.getByRole('button').querySelector('svg')
    expect(moonIcon).toBeInTheDocument()
  })

  it('shows sun icon in dark mode', () => {
    mockUseThemeStore.mockReturnValue({
      config: {
        colorMode: 'dark',
        skin: 'default',
        layout: 'vertical',
        density: 'wide',
        focusMode: false,
        highContrast: false,
        reducedMotion: false,
        sidebarCollapsed: false,
      },
      setColorMode: mockSetColorMode,
      setSkin: jest.fn(),
      setLayout: jest.fn(),
      setDensity: jest.fn(),
      toggleSidebar: jest.fn(),
      setFocusMode: jest.fn(),
      setHighContrast: jest.fn(),
      setReducedMotion: jest.fn(),
      resetToDefaults: jest.fn(),
    })

    render(<ThemeToggle />)
    
    // In dark mode, it should show the sun icon (to switch to light)
    const sunIcon = screen.getByRole('button').querySelector('svg')
    expect(sunIcon).toBeInTheDocument()
  })

  it('toggles theme when clicked', () => {
    render(<ThemeToggle />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    expect(mockSetColorMode).toHaveBeenCalledWith('dark')
  })

  it('has correct styling classes', () => {
    render(<ThemeToggle />)
    
    const button = screen.getByRole('button')
    expect(button).toHaveClass('fixed', 'bottom-6', 'right-6', 'rounded-full')
  })
})
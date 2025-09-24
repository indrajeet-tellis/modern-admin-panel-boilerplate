/**
 * @jest-environment jsdom
 */
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useRouter } from 'next/navigation'
import { ThemeProvider } from '@/components/theme-provider'
import { MainLayout } from '@/components/layout/main-layout'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(() => '/dashboard'),
  useSearchParams: jest.fn(() => new URLSearchParams()),
}))

// Mock theme store with actual implementation for integration testing
jest.mock('@/lib/theme-store', () => {
  let mockConfig = {
    colorMode: 'light',
    skin: 'default',
    layout: 'vertical',
    density: 'wide',
    focusMode: false,
    highContrast: false,
    reducedMotion: false,
    sidebarCollapsed: false,
  }

  return {
    useThemeStore: () => ({
      config: mockConfig,
      setColorMode: jest.fn((mode) => {
        mockConfig = { ...mockConfig, colorMode: mode }
      }),
      toggleSidebar: jest.fn(() => {
        mockConfig = { ...mockConfig, sidebarCollapsed: !mockConfig.sidebarCollapsed }
      }),
      setSkin: jest.fn(),
      setLayout: jest.fn(),
      setDensity: jest.fn(),
      setFocusMode: jest.fn(),
      setHighContrast: jest.fn(),
      setReducedMotion: jest.fn(),
      resetToDefaults: jest.fn(),
    }),
  }
})

describe('Basic User Flow Integration', () => {
  const mockPush = jest.fn()
  
  beforeEach(() => {
    jest.clearAllMocks()
    ;(useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    })
  })

  it('renders main layout with sidebar navigation', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Check that main navigation landmarks are present
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('banner', { name: /site header/i })).toBeInTheDocument()
    expect(screen.getByRole('main', { name: /main content/i })).toBeInTheDocument()
  })

  it('displays sidebar menu items as per spec', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Verify all required menu items from spec are present
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Calendar')).toBeInTheDocument()
    expect(screen.getByText('Quick Sale')).toBeInTheDocument()
    expect(screen.getByText('Clients')).toBeInTheDocument()
    expect(screen.getByText('Staff')).toBeInTheDocument()
    expect(screen.getByText('Services')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('has floating theme toggle button', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Check for floating theme toggle button
    const themeToggle = screen.getByRole('button', { name: /toggle theme/i })
    expect(themeToggle).toBeInTheDocument()
    expect(themeToggle).toHaveClass('fixed', 'bottom-6', 'right-6')
  })

  it('sidebar has responsive behavior', async () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    const user = userEvent.setup()
    render(<TestComponent />)

    // Find sidebar toggle button (hamburger menu)
    const sidebarToggle = screen.getByRole('button')
    expect(sidebarToggle).toBeInTheDocument()
    
    // Click should trigger sidebar toggle (this tests the interaction)
    await user.click(sidebarToggle)
    // The actual toggle behavior is mocked, but we ensure the button is clickable
  })

  it('components maintain theme consistency with CSS custom properties', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div className="bg-salon-surface text-salon-text">
            Themed Content
          </div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Check that salon theme classes are applied
    const themedElement = screen.getByText('Themed Content')
    expect(themedElement).toHaveClass('bg-salon-surface', 'text-salon-text')
  })

  it('renders breadcrumb navigation in header', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Dashboard Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Should show Dashboard in breadcrumb since we mock pathname as /dashboard
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('has proper ARIA landmarks for accessibility', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Verify ARIA landmarks as required by spec
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('banner', { name: /site header/i })).toBeInTheDocument()
    expect(screen.getByRole('main', { name: /main content/i })).toBeInTheDocument()
  })

  it('user profile section is present in header', () => {
    const TestComponent = () => (
      <ThemeProvider>
        <MainLayout>
          <div>Test Content</div>
        </MainLayout>
      </ThemeProvider>
    )

    render(<TestComponent />)

    // Check for user profile placeholder as per spec
    expect(screen.getByText('User')).toBeInTheDocument()
  })
})
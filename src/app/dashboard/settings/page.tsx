'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MainLayout } from '@/components/layout/main-layout'
import { useThemeStore } from '@/lib/theme-store'

export default function SettingsPage() {
  const { config, setColorMode, setSkin, setDensity, setHighContrast, setReducedMotion } = useThemeStore()

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-salon-text">Settings</h1>
          <p className="text-salon-text-secondary mt-1">
            Manage your application preferences and theme settings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Theme Settings */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-salon-text mb-4">Theme Settings</h3>
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium text-salon-text mb-2 block">
                  Color Mode
                </label>
                <div className="flex space-x-2">
                  <Button
                    variant={config.colorMode === 'light' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setColorMode('light')}
                  >
                    Light
                  </Button>
                  <Button
                    variant={config.colorMode === 'dark' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setColorMode('dark')}
                  >
                    Dark
                  </Button>
                  <Button
                    variant={config.colorMode === 'system' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setColorMode('system')}
                  >
                    System
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-salon-text mb-2 block">
                  Skin
                </label>
                <div className="flex space-x-2">
                  <Button
                    variant={config.skin === 'default' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSkin('default')}
                  >
                    Default
                  </Button>
                  <Button
                    variant={config.skin === 'bordered' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSkin('bordered')}
                  >
                    Bordered
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-salon-text mb-2 block">
                  Density
                </label>
                <div className="flex space-x-2">
                  <Button
                    variant={config.density === 'compact' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setDensity('compact')}
                  >
                    Compact
                  </Button>
                  <Button
                    variant={config.density === 'comfortable' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setDensity('comfortable')}
                  >
                    Comfortable
                  </Button>
                  <Button
                    variant={config.density === 'wide' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setDensity('wide')}
                  >
                    Wide
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Accessibility Settings */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-salon-text mb-4">Accessibility</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-salon-text">High Contrast</label>
                  <p className="text-xs text-salon-text-secondary">Increase contrast for better visibility</p>
                </div>
                <Button
                  variant={config.highContrast ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setHighContrast(!config.highContrast)}
                >
                  {config.highContrast ? 'On' : 'Off'}
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-salon-text">Reduced Motion</label>
                  <p className="text-xs text-salon-text-secondary">Minimize animations and transitions</p>
                </div>
                <Button
                  variant={config.reducedMotion ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setReducedMotion(!config.reducedMotion)}
                >
                  {config.reducedMotion ? 'On' : 'Off'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Profile Settings */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-salon-text mb-4">Profile Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-salon-text mb-2 block">
                  Display Name
                </label>
                <Input defaultValue="Admin User" />
              </div>
              <div>
                <label className="text-sm font-medium text-salon-text mb-2 block">
                  Email Address
                </label>
                <Input defaultValue="admin@example.com" type="email" />
              </div>
              <Button>Save Changes</Button>
            </div>
          </Card>

          {/* System Information */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-salon-text mb-4">System Information</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-salon-text-secondary">Version</span>
                <span className="text-salon-text">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-salon-text-secondary">Build</span>
                <span className="text-salon-text">2024.1.1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-salon-text-secondary">Environment</span>
                <span className="text-salon-text">Development</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
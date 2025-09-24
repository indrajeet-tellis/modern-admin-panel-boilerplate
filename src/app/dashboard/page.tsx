import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MainLayout } from '@/components/layout/main-layout'

const stats = [
  {
    name: 'Total Users',
    value: '1,234',
    description: 'Registered users'
  },
  {
    name: 'Revenue',
    value: '$45,678',
    description: 'This month'
  },
  {
    name: 'Active Projects',
    value: '23',
    description: 'In progress'
  },
]

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-salon-text">Dashboard</h1>
            <p className="text-salon-text-secondary mt-1">
              Welcome back! Here&apos;s what&apos;s happening with your business.
            </p>
          </div>
          <Button className="bg-salon-primary hover:bg-salon-primary/90">
            Add New Item
          </Button>
        </div>

        {/* Stats Cards - Simple placeholder content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <Card key={stat.name} className="p-6">
              <div>
                <p className="text-sm font-medium text-salon-text-secondary">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-salon-text mt-1">
                  {stat.value}
                </p>
                <p className="text-xs text-salon-text-secondary mt-1">
                  {stat.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional placeholder content */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-salon-text mb-4">
            Welcome to your dashboard
          </h3>
          <p className="text-salon-text-secondary">
            This is a basic dashboard page with placeholder content. All components automatically 
            inherit the salon theme styling. Use the floating theme toggle button to switch 
            between light and dark modes.
          </p>
        </Card>
      </div>
    </MainLayout>
  )
}
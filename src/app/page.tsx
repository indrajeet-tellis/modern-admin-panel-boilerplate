import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

export default function HomePage() {
  // In a real application, you would check authentication here
  // For this boilerplate, we'll show a landing page with navigation options
  
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-salon-primary mb-4">
            Salon SaaS Dashboard
          </h1>
          <p className="text-salon-text-secondary text-lg">
            Modern admin panel boilerplate with theme system
          </p>
        </div>
        
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Get Started</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-medium text-salon-text">Dashboard</h3>
              <p className="text-salon-text-secondary text-sm">
                Access the main dashboard with stats and navigation
              </p>
              <Link href="/dashboard">
                <Button className="w-full bg-salon-primary hover:bg-salon-primary/90">
                  Go to Dashboard
                </Button>
              </Link>
            </div>
            
            <div className="text-center space-y-4">
              <h3 className="text-lg font-medium text-salon-text">Authentication</h3>
              <p className="text-salon-text-secondary text-sm">
                Try the authentication pages with form validation
              </p>
              <Link href="/auth/login">
                <Button variant="outline" className="w-full">
                  View Auth Pages
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-salon-surface rounded-salon border border-border">
            <p className="text-salon-text text-sm text-center">
              This boilerplate includes theme system, auth pages, dashboard layout, 
              and responsive navigation. Use the floating theme toggle to test light/dark mode.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
import { Card } from '@/components/ui/card'
import { SignupForm } from '@/components/auth/signup-form'

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-salon-primary mb-2">
            Create Account
          </h1>
          <p className="text-salon-text-secondary">
            Sign up to get started
          </p>
        </div>

        <SignupForm />
      </Card>
    </div>
  )
}
import { Card } from '@/components/ui/card'
import { LoginForm } from '@/components/auth/login-form'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-salon-primary mb-2">
            Welcome Back
          </h1>
          <p className="text-salon-text-secondary">
            Sign in to your account
          </p>
        </div>

        <LoginForm />
      </Card>
    </div>
  )
}
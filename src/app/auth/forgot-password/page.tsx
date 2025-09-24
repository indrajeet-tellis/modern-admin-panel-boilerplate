import { Card } from '@/components/ui/card'
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form'

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-salon-primary mb-2">
            Forgot Password
          </h1>
          <p className="text-salon-text-secondary">
            Enter your email to receive a password reset link
          </p>
        </div>

        <ForgotPasswordForm />
      </Card>
    </div>
  )
}
'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/lib/auth-schemas'

export function ForgotPasswordForm() {
  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      console.log('Password reset request:', { email: data.email })
      // TODO: Implement actual password reset
      alert('Password reset functionality will be implemented in backend integration')
    } catch (error) {
      console.error('Password reset error:', error)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? 'Sending Reset Link...' : 'Send Reset Link'}
        </Button>
      </form>

      <div className="mt-6 text-center space-y-2">
        <p className="text-sm text-salon-text-secondary">
          Remember your password?{' '}
          <Link 
            href="/auth/login"
            className="text-salon-primary hover:underline font-medium"
          >
            Sign in
          </Link>
        </p>
        <p className="text-sm text-salon-text-secondary">
          Need to create an account?{' '}
          <Link 
            href="/auth/signup"
            className="text-salon-primary hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </Form>
  )
}
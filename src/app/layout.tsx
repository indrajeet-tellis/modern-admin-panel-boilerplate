import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import '@/styles/globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: {
    default: 'Salon SaaS Dashboard',
    template: '%s | Salon SaaS Dashboard'
  },
  description: 'Modern admin panel boilerplate with salon theme system',
  keywords: ['admin panel', 'dashboard', 'salon', 'saas', 'nextjs'],
  authors: [{ name: 'Salon Team' }],
  creator: 'Salon SaaS',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className={`${inter.className} font-salon antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
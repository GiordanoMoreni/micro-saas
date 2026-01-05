import type { Metadata } from 'next'
import './globals.css'
import { MockBanner } from './mock-banner'
import { RealModeIndicator } from './real-mode-indicator'
import { isSupabaseConfigured } from '@/lib/mock/data'

export const metadata: Metadata = {
  title: 'Micro SaaS',
  description: 'A minimal micro SaaS application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isMock = !isSupabaseConfigured()
  
  return (
    <html lang="it">
      <body style={{ minHeight: '100vh', background: '#fafafa' }}>
        {isMock ? <MockBanner /> : <RealModeIndicator />}
        {children}
      </body>
    </html>
  )
}


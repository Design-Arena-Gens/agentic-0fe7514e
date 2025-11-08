import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Indian Multibagger Predictor - AI Agent',
  description: 'AI-powered analysis tool to predict potential multibagger Indian companies',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}

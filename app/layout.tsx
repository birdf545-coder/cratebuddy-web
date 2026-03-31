import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Crate Buddy',
  description: 'AI-powered voice assistant for DJs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

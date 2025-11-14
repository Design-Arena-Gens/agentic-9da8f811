import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Last-Minute Trip to Santa\'s North Pole!',
  description: 'Visit Santa Claus at the North Pole - A magical adventure awaits!',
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

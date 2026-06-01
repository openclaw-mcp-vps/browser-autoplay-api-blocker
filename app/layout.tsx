import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AutoplayBlocker API — Stop Intrusive Autoplay Media',
  description: 'JavaScript snippets and REST endpoints to detect and block autoplay media on any website. Dashboard, analytics, and customizable rules for $19/mo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="53ff599b-0f0e-4f5f-a1f7-97e3bc0e0885"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

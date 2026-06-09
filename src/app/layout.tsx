import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ScrollHeaderProvider } from '@/components/ScrollHeaderProvider'
import { SiteHeader } from '@/components/SiteHeader'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'mintaek.dev',
    template: 'mintaek.dev | %s',
  },
  description: 'Frontend Developer Portfolio - Blog, Projects, Guestbook',
  generator: 'v0.app',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ScrollHeaderProvider>
            <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-6">
              <SiteHeader />
              <main className="mt-12 flex-1">{children}</main>
              <Footer />
            </div>
          </ScrollHeaderProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

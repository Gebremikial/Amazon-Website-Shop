import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import ReduxProvider from '@/lib/redux/provider'
import { ThemeProvider } from '@/components/theme-provider'

const geist = Geist({ 
  subsets: ["latin"], 
  variable: "--font-geist" 
});

const geistMono = Geist_Mono({ 
  subsets: ["latin"], 
  variable: "--font-geist-mono" 
});

export const metadata: Metadata = {
  title: {
    default: 'ShopHub | Modern E-commerce',
    template: '%s | ShopHub'
  },
  description: 'A premium shopping experience built with Next.js and Tailwind CSS.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/logo.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark" // Sets Dark Mode as the default starting point
          enableSystem={false} // Prioritizes your dark theme over system settings
          disableTransitionOnChange
        >
          <ReduxProvider>
            {children}
          </ReduxProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
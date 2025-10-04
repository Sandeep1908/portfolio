import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import { ErrorBoundary } from "@/components/error-boundary"
import { AnalyticsWrapper } from "@/components/analytics"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sandeep Yadav - Software Development Engineer I | React & Next.js Expert",
  description:
    "Experienced Software Development Engineer specializing in React, Next.js, and modern web technologies. 2+ years building scalable applications with proven results in user engagement and business growth.",
  keywords: "Software Developer, React Developer, Next.js, Frontend Engineer, JavaScript, TypeScript, Web Development",
  authors: [{ name: "Sandeep Yadav" }],
  creator: "Sandeep Yadav",
  publisher: "Sandeep Yadav",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sandeepyadav.dev",
    title: "Sandeep Yadav - Software Development Engineer I",
    description: "Experienced Software Development Engineer specializing in React, Next.js, and modern web technologies.",
    siteName: "Sandeep Yadav Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandeep Yadav - Software Development Engineer I",
    description: "Experienced Software Development Engineer specializing in React, Next.js, and modern web technologies.",
    creator: "@sandeepyadav",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ErrorBoundary>
          <Suspense fallback={null}>{children}</Suspense>
        </ErrorBoundary>
        <AnalyticsWrapper />
      </body>
    </html>
  )
}

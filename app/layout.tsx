import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"  // ✅ Updated fonts
import "./globals.css"
import { Navigation } from "@/components/navigation"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Subscription Manager",
  description: "Manage all your subscriptions in one place",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${robotoMono.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-background">
          <header className="border-b">
            <div className="container mx-auto p-6">
              <Navigation />
            </div>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}

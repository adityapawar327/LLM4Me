import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { ThemeToggle } from "./components/theme-toggle" // Import ThemeToggle

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LLM4Me – Find the right model for your machine.",
  description: "Analyze your PC specifications and determine compatibility with AI models from Hugging Face",
  icons: {
    icon: "/logo.ico",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="light" storageKey="ai-checker-theme">
          {children}
          <Toaster />
          <ThemeToggle /> {/* Render ThemeToggle globally */}
        </ThemeProvider>
      </body>
    </html>
  )
}

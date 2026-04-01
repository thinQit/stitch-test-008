import type { Metadata } from "next"
import { Noto_Serif, Manrope } from "next/font/google"
import "./globals.css"
import { ScrollProgressBar } from "@/components/ui/effects/scroll-progress-bar"
import { SmoothScroll } from "@/components/ui/effects/smooth-scroll"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-heading",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Osteria Notte | Premium Italian Restaurant",
  description: "Midnight Roman dining, lit by amber and gold.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${notoSerif.variable} ${manrope.variable} bg-background text-foreground antialiased`}>
        <ScrollProgressBar />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  )
}

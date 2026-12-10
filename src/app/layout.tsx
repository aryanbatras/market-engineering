import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Geist_Mono, Instrument_Sans } from "next/font/google"
import "./globals.css"

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://resume.aryanbatras.com"),
  title: {
    default: "Resume Automation System",
    template: "%s · Resume Automation System",
  },
  description:
    "A YAML resume compiler: schema validation, deterministic layout, LaTeX and PDF output, and a check on the text an applicant tracking system reads.",
  openGraph: {
    type: "website",
    siteName: "Resume Automation System",
    url: "https://resume.aryanbatras.com",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#f4f2ed",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${instrument.variable} ${geistMono.variable}`} lang="en">
      <body>{children}</body>
    </html>
  )
}

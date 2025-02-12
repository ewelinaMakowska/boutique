import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "../globals.css"
import Navbar from "./components/Navbar"
import ClientProviders from "./components/ClientProviders"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Belle & Co",
  description: "Elegant and feminine",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientProviders>
          <Navbar />
          <header>Header</header>
          <main>{children}</main>
          <footer>Footer</footer>
        </ClientProviders>
      </body>
    </html>
  )
}

/* 
potrzebne informacje o:
- czy użytkownik jest zalogowany i jakie ma uprawnienia
- czy w koszyku są produkty i ile
*/
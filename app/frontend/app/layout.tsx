import type { Metadata } from "next"
import dynamic from "next/dynamic"
import Navbar from "./components/Navbar"
import ClientProviders from "./components/ClientProviders"
import CustomBreadcrumbs from "./components/CustomBreadcrumbs"
import Footer from "./components/Footer"
import "../styles/globals.scss"
import { Croissant_One, Lato } from "next/font/google"

const croissantOne = Croissant_One({
  variable: "--font-croissant-one",
  subsets: ["latin-ext"],
  weight: '400'
})

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin-ext"],
  weight: ['400', '700']
})

export const metadata: Metadata = {
  title: "Belle & Co",
  description: "Elegant and feminine",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body 
        className={`${croissantOne.variable} ${lato.variable} antialiased`}
      >
        <ClientProviders>
          <Navbar />
            <div className="main-wrapper">
              <main>
                <CustomBreadcrumbs />
                {children}
              </main>
            </div>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  )
}
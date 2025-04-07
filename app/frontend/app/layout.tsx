import type { Metadata } from "next"
import dynamic from "next/dynamic"
import Navbar from "./components/Navbar"
import ClientProviders from "./components/ClientProviders"
import CustomBreadcrumbs from "./components/CustomBreadcrumbs"
import Footer from "./components/Footer"
import "../styles/globals.scss"
import { Croissant_One, Lato } from "next/font/google"
import { LangProvider } from './contexts/LangContext'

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

const getLangData = async () => {
  console.log('load lang options')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/lang`)

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)
    const resJson = await res.json()
    return resJson
  } catch (error) {
    console.error("Błąd pobierania danych jezykowych:", error)
    return error
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const langOpts = await getLangData()
  console.log('langOpts', langOpts)

  return (
    <html lang="pl">
      <body 
        className={`${croissantOne.variable} ${lato.variable} antialiased`}
      >
        <ClientProviders>
          <LangProvider 
            langData={langOpts}
          >
            <Navbar />
              <div className="main-wrapper">
                <main>
                  <CustomBreadcrumbs />
                  {children}
                </main>
              </div>
            <Footer />
          </LangProvider>
        </ClientProviders>
      </body>
    </html>
  )
}

/* 
potrzebne informacje o:
- czy użytkownik jest zalogowany i jakie ma uprawnienia
- czy w koszyku są produkty i ile
- o ustawieniach
*/
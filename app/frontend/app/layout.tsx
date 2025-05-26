import type { Metadata } from 'next'
import Navbar from './components/Navbar/Navbar'
import ClientProviders from './components/ClientProviders'
import CustomBreadcrumbs from './components/CustomBreadcrumbs/CustomBreadcrumbs'
import Footer from './components/Footer/Footer'
import '../styles/globals.scss'
import { Croissant_One, Lato } from 'next/font/google'
import { LangProvider } from './contexts/LangContext'
import ReqSender from './api/reqSender'
import InnerLayout from './InnerLayout'

const croissantOne = Croissant_One({
  variable: '--font-croissant-one',
  subsets: ['latin-ext'],
  weight: '400',
})

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin-ext'],
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'Belle & Co',
  description: 'Elegant and feminine',
}

const getLangData = async () => {
  try {
    const res = await ReqSender.sendGet('lang')
    return res
  } catch (error) {
    console.error('Błąd pobierania danych jezykowych:', error)
    return error
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const langOpts = await getLangData()

  return (
    <html lang="pl">
      <body className={`${croissantOne.variable} ${lato.variable} antialiased`}>
        <ClientProviders>
          <LangProvider langData={langOpts}>
            <Navbar />
            <div className="main-wrapper">
              <main>
                <CustomBreadcrumbs />
                <InnerLayout children={children}/>
              </main>
            </div>
            <Footer />
          </LangProvider>
        </ClientProviders>
      </body>
    </html>
  )
}
import type { Metadata } from "next"
import ClientProviders from "./components/ClientProviders"
import "../styles/globals.scss"
import { Croissant_One, Lato } from "next/font/google"
import ClientLayoutWrapper from "./components/ClientLayoutWrapper"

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
       <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
      <body 
        className={`${croissantOne.variable} ${lato.variable} antialiased`}
      >
        <ClientProviders>
            <ClientLayoutWrapper 
              children={children}
            />
        </ClientProviders>
      </body>
    </html>
  )
}
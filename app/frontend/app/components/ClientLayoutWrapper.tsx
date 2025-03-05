'use client'

import Navbar from "./Navbar"
import CustomBreadcrumbs from "./CustomBreadcrumbs"
import Footer from "./Footer"
import "../../styles/globals.scss"
import { ThemeProvider, createTheme } from "@mui/material"

const theme = createTheme()

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      theme={theme}
    >
        <Navbar />
        <div className="main-wrapper">
          <main>
            <CustomBreadcrumbs />
            {children}
          </main>
        </div>
      <Footer />
    </ThemeProvider>
  )
}
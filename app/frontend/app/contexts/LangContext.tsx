'use client'

import { createContext, useContext } from 'react'

export type LangItem = {
  id: string | number
  keyEng: string
  textPl: string
}

type LangContextType = LangItem[]

const LangContext = createContext<LangContextType | null>(null) //<> przekazuje typ do funkcji generycznej

export const useLang = () => {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used within LangProvider")
  return ctx
}

export const LangProvider = ({
  children,
  langData
}: {
  children: React.ReactNode
  langData: LangContextType
}) => {
  return (
    <LangContext.Provider 
      value={langData}
    >
      {children}
    </LangContext.Provider>
  )
}

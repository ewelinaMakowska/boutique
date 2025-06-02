'use client'

import { createContext, useContext } from 'react'
import LangHelper from '../models/LangHelper'

export type LangItem = {
  id: string | number
  keyEng: string
  textPl: string
  updatedAt: string
  createdAt: string
}

type LangContextType = LangHelper

const LangContext = createContext<LangContextType | null>(null)

export const useLang = () => {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}

interface LangProviderProps {
  children: React.ReactNode
  langData: LangDataSource
}

interface LangDataSource {
  data: Array<LangItem>
}

export const LangProvider = ({ children, langData }: LangProviderProps) => {
  const langHelper = new LangHelper(langData?.data)
  return <LangContext.Provider value={langHelper}>{children}</LangContext.Provider>
}

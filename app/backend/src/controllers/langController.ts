import type { Request, Response } from "express"
import { LangMapping } from "../models/LangMapping"
import { validateParams } from '../helpers/validation'

const getLangMappings = async (req: Request, res: Response) => {
  console.log('📍 Endpoint: /lang', req.query)

  const { result, details } = validateParams(req.query as unknown as Record<string, unknown>, {}, {})
  if (!result) return res.status(400).json({ error: 'Validation failed', details })

  try {
    const mappings = await LangMapping.findAll()
    res.json(mappings)
  } catch (error) {
    console.error("❌ Błąd pobierania słownika:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

module.exports = {
  getLangMappings,
}

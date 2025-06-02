import type { Request, Response } from 'express'
import { LangMapping } from '../models/LangMapping'
import { validateParams } from '../helpers/validation'

const getLangMappings = async (req: Request, res: Response) => {
  console.log('📍 Endpoint: /lang', req.query)

  const { result, details } = validateParams(
    req.query as unknown as Record<string, unknown>,
    {},
    {},
  )
  if (!result)
    return res.status(400).json({ error: 'Validation failed', details })

  try {
    const response = await LangMapping.index()
    return res.status(200).json({ data: response })
  } catch (error: any) {
    console.error('❌ Błąd pobierania słownika:', error.message)
    return res
      .status(500)
      .json({ error: 'Wystąpił błąd podczas pobierania słownika.' })
  }
}

module.exports = {
  getLangMappings,
}

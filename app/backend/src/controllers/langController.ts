import type { Request, Response } from "express"
import { LangMapping } from "../models/modelsRegistration"

const getLangMappings = async (req: Request, res: Response) => {
  console.log("lang mappings index route")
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

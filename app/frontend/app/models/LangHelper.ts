type langDataItemFromDb = {
  id: string | number
  keyEng: string
  textPl: string
  updatedAt: string
  createdAt: string
}

type langData = Array<langDataItemFromDb>

const capitalizeFirst = (str: string): string => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export default class LangHelper {
  private data: Record<
    string,
    {
      textPl: string
    }
  >

  constructor(langData: langData) {
    this.data = {}

    try {
      for (const el of langData) {
        const key = el.keyEng

        this.data[key] = {
          textPl: el.textPl,
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  t(key: string, capitalize: boolean = false): string {
    const ret = this.data[key]?.textPl

    if (ret) {
      return capitalize ? capitalizeFirst(ret) : ret
    } else {
      console.log(`Nie znaleziono tłumaczenia dla klucza ${key}`)
      return key
    }
  }
}

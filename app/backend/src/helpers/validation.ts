export type ParamType = 'integers' | 'booleans' | 'objects' | 'strings'
export type ParamRule =
  | ParamType
  | any[]
  | readonly any[]
  | {
      type: ParamType | any[] | readonly any[]
      allowNull?: boolean
    }

export type ParamRules = Record<string, ParamRule>

export interface validationResult {
  result: boolean
  details: string | null
}

export const isNumberish = (value: any): boolean => {
  if (Number.isInteger(value)) return true
  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }
  return false
}

export function parseInteger(value: unknown): number | false {
  if (Number.isInteger(value)) return value as number
  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isInteger(parsed)) return parsed
  }
  return false
}

export function parseBoolean(value: boolean | string | number): boolean | null {
  if ([true, 'true', 1, '1'].includes(value)) return true
  if ([false, 'false', 0, '0'].includes(value)) return false
  return null
}

export const isObject = (value: any): boolean => {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export const isString = (value: any): boolean => typeof value === 'string'

export function extendedArrayIncludes(array: Array<any>, value: any): boolean {
  if (array.includes(value)) return true

  const parsedInt = parseInteger(value)
  if (parsedInt !== false && array.includes(parsedInt)) return true

  const parsedBool = parseBoolean(value)
  if (parsedBool !== null && array.includes(parsedBool)) return true

  return false
}

export function parseStringList(
  input: string | string[] | undefined | null,
): string[] {
  if (!input) return []

  if (Array.isArray(input)) {
    return input
      .map((item) => item.trim().replace(/^"|"$/g, ''))
      .filter(Boolean)
  }

  return input
    .replace(/^"|"$/g, '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

export const validateParamValue = (
  paramName: string,
  paramValue: any,
  permittedParams: ParamRules,
): validationResult => {
  let permittedValues = permittedParams[paramName]
  let allowNull = false

  if (typeof permittedValues === 'object' && !Array.isArray(permittedValues)) {
    if ('type' in permittedValues) {
      allowNull = permittedValues.allowNull === true
      permittedValues = permittedValues.type
    }
  }

  if (paramValue === undefined) {
    return { result: true, details: null }
  }

  if (paramValue === null) {
    if (!allowNull) {
      return {
        result: false,
        details: `Parametr ${paramName} nie może być null.`,
      }
    }
    return { result: true, details: null }
  }

  if (Array.isArray(permittedValues)) {
    if (!extendedArrayIncludes(permittedValues, paramValue)) {
      return {
        result: false,
        details: `Nieprawidłowa wartość ${paramValue} parametru ${paramName}.`,
      }
    }
  } else if (permittedValues === 'integers') {
    if (!parseInteger(paramValue)) {
      return {
        result: false,
        details: `Wartość parametru ${paramName} musi być liczbą całkowitą.`,
      }
    }
  } else if (permittedValues === 'booleans') {
    if (parseBoolean(paramValue) === null) {
      return {
        result: false,
        details: `Wartość parametru ${paramName} powinna reprezentować true lub false.`,
      }
    }
  } else if (permittedValues === 'objects') {
    if (!isObject(paramValue)) {
      return {
        result: false,
        details: `Wartość parametru ${paramName} powinna być obiektem.`,
      }
    }
  } else if (permittedValues === 'strings') {
    if (!isString(paramValue)) {
      return {
        result: false,
        details: `Wartość parametru ${paramName} powinna być stringiem.`,
      }
    }
  }

  return {
    result: true,
    details: null,
  }
}

export const validateParams = (
  incomingParams: Record<string, unknown>,
  requiredParams: Record<string, unknown>,
  permittedParams: ParamRules,
): validationResult => {
  const permittedParamsList = Object.keys(permittedParams)
  const incomingParamsList = Object.keys(incomingParams)
  const requiredParamsList = Object.keys(requiredParams)

  if (!permittedParamsList.length && incomingParamsList.length)
    return {
      result: false,
      details: `Niedozwolone parametry`,
    }

  if (!incomingParamsList.length && requiredParamsList.length)
    return {
      result: false,
      details: 'Nie przesłano parametrów',
    }

  for (const param of requiredParamsList) {
    if (!incomingParamsList.includes(param))
      return {
        result: false,
        details: `Nie przesłano wymaganego parametru ${param}.`,
      }
  }

  for (const param of incomingParamsList) {
    if (!permittedParamsList.includes(param))
      return {
        result: false,
        details: `Niedozwolony parametr ${param}.`,
      }
  }

  for (const [paramName, paramValue] of Object.entries(incomingParams)) {
    const parsedParamValue =
      typeof paramValue === 'string' ? parseStringList(paramValue) : paramValue

    if (Array.isArray(parsedParamValue)) {
      for (const val of parsedParamValue) {
        const { result, details } = validateParamValue(
          paramName,
          val,
          permittedParams,
        )
        if (!result) return { result, details }
      }
    } else {
      const { result, details } = validateParamValue(
        paramName,
        parsedParamValue,
        permittedParams,
      )
      if (!result) return { result, details }
    }
  }

  return { result: true, details: null }
}

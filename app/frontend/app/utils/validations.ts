export const isValidPage = (value: string | number): boolean => {
  if (Number.isInteger(value)) return true

  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }

  return false
}

export const validateParam = (availableQueryParams: any, paramsConfig: any, paramKind: string, paramValue: any) => {
  //it can handle multiple options passed as an array

  //check if param is permitted at all
  if (!availableQueryParams.includes(paramKind)) return ''

  //handle pages
  if (paramKind === 'page') return isValidPage(paramValue) ? paramValue : '1'

  const permittedValues = paramsConfig[paramKind].available
  const defaultValue = paramsConfig[paramKind].default 

  //if there were multiple params of the same type and value is an array
  if (Array.isArray(paramValue)) {
    const validatedValues = paramValue.filter((val) => permittedValues.includes(val))

    if (validatedValues.length === 0) return defaultValue

    return validatedValues
  }

  //simple cases
  return permittedValues.includes(paramValue) ? paramValue : defaultValue 
}

export const areParamsChanged = (prev: any, next: any): boolean => {
  if (prev === next) return false

  if (typeof prev !== 'object' || typeof next !== 'object' || prev === null || next === null)
    return true

  if (Array.isArray(prev) && Array.isArray(next)) {
    if (prev.length !== next.length) return true

    const sortedPrev = [...prev].sort()
    const sortedNext = [...next].sort()

    for (let i = 0; i < sortedPrev.length; i++) {
      if (areParamsChanged(sortedPrev[i], sortedNext[i])) return true
    }

    return false
  }

  if (Array.isArray(prev) !== Array.isArray(next)) return true

  const keysA = Object.keys(prev)
  const keysB = Object.keys(next)
  if (keysA.length !== keysB.length) return true

  return keysA.some(key => !keysB.includes(key) || areParamsChanged(prev[key], next[key]))
}
  

export const validateAllParams = (params, availableQueryParams, paramsConfig) => {
  //console.log('validateAllParams with params config', paramsConfig, params)
  const validatedQueryParams = {}
  for (const entry of Object.entries(params)) validatedQueryParams[entry[0]] = validateParam(availableQueryParams, paramsConfig, entry[0], entry[1])
 
  if (areParamsChanged(params, validatedQueryParams)) {
    return {
      result: false,
      params: validatedQueryParams
    }
  }

  return {
    result: true,
    params: params
  }
}

export const makeParamsUsableInUrl = (params: Record<string, any>): string => {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(v => searchParams.append(key, v))
    } else if (value !== undefined && value !== null) {
      searchParams.append(key, value)
    }
  })

  return searchParams.toString()
}

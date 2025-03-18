export const isValidPage = (value: string | number): boolean => {
  if (Number.isInteger(value)) return true

  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }

  return false
}

export const validateParam = (availableQueryParams: any, paramsConfig: any, paramKind: string, paramValue: any) => {
  if (!availableQueryParams.includes(paramKind)) return ''
  if (paramKind === 'page') return isValidPage(paramValue) ? paramValue : '1'
  return paramsConfig[paramKind].available.includes(paramValue) ? paramValue : paramsConfig[paramKind].default 
}

export const areParamsChanged = (prevQueryParams, nextQueryParams) : boolean => {
  for (const k of Object.keys(prevQueryParams)) {
    if (prevQueryParams[k] !== nextQueryParams[k]) return true
  }
  return false
}

export const validateAllParams = (params, availableQueryParams, paramsConfig) => {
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

export const makeParamsUsableInUrl = params => new URLSearchParams(params).toString()

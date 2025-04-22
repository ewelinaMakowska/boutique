import { areObjectsDifferent } from './common'

export const isValidPage = (value: string | number): boolean => {
  if (Number.isInteger(value)) return true

  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }

  return false
}

export const validateParam = (
  availableQueryParams: Array<string>,
  paramsConfig: Record<string, any>,
  paramKind: string,
  paramValue
) => {
  console.log('validatingParam', paramKind, paramValue)
  //it can handle multiple options passed as an array

  //check if param is permitted at all
  if (!availableQueryParams.includes(paramKind)) return ''

  //handle pages and ids
  if (['page', 'id'].includes(paramKind)) return isValidPage(paramValue) ? paramValue : '1'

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

export const validateAllParams = (params, availableQueryParams, paramsConfig) => {
  const validatedQueryParams = {}
  for (const entry of Object.entries(params))
    validatedQueryParams[entry[0]] = validateParam(
      availableQueryParams,
      paramsConfig,
      entry[0],
      entry[1]
    )

  if (areObjectsDifferent(params, validatedQueryParams)) {
    return {
      result: false,
      params: validatedQueryParams,
    }
  }

  return {
    result: true,
    params: params,
  }
}

export const makeParamsUsableInUrl = (params: Record<string, any>): string => {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, v))
    } else if (value !== undefined && value !== null) {
      searchParams.append(key, value)
    }
  })

  return searchParams.toString()
}

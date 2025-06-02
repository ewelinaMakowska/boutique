import ReqSender from '../api/reqSender'

export const getProductPatternInfo = async (id: string) => {
  try {
    const res = await ReqSender.sendGet(`products/${id}/pattern`)
    return res.data
  } catch (error) {
    console.error('Błąd pobierania modelu produktu:', error, error.details)
    return null
  }
}

export const getFiltersInfo = async (names: string[]) => {
  const params = { name: names }

  try {
    const res = await ReqSender.sendGet('filters', params)
    return res.data
  } catch (error) {
    console.error('Błąd pobierania opcji filtrów do walidacji:', error, error.details)
    return null
  }
}

export const handleFiltersInfo = (filtersInfo: any) => {
  if (!filtersInfo?.rows?.length) return { size: [], color: [] }

  return {
    color: filtersInfo.rows.find((r) => r.name === 'color')?.possibleValues || [],
    size: filtersInfo.rows.find((r) => r.name === 'size')?.possibleValues || [],
  }
}

export const buildParamsConfig = (filtersOpts: { size?: string[]; color?: string[] }) => ({
  id: { default: '' },
  size: { default: '', available: filtersOpts.size },
  color: { default: '', available: filtersOpts.color },
})

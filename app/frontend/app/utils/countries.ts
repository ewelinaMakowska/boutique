import countries from 'i18n-iso-countries'
import pl from 'i18n-iso-countries/langs/pl.json'

countries.registerLocale(pl)

export const countryNames = countries.getNames('pl', { select: 'official' })

export const countriesArray = Object.entries(countryNames).map(([code, name]) => ({
  code,
  name,
}))

export const getCountryName = (code: string) => {
  return countriesArray.find((el) => el.code === code).name
}

export default (onStart: string | null) => {
  if (onStart) {
    return [
      ...countriesArray.filter((p) => p.code === onStart),
      ...countriesArray.filter((p) => p.code !== onStart),
    ]
  }
  return countriesArray
}

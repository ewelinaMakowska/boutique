import * as countries from 'i18n-iso-countries'
import pl from 'i18n-iso-countries/langs/pl.json'
import { getCountryCallingCode } from 'libphonenumber-js'

countries.registerLocale(pl)

export const countryNames = countries.getNames("pl", { select: "official" })

export const countriesArray = Object.entries(countryNames).map(([code, name]) => ({
  code,
  name,
}))

export const countryCodesArray = countriesArray.map(({ code }) => code)

export const countryPhonePrefixesArray = countryCodesArray.map(code => getCountryCallingCode(code))
import * as countries from 'i18n-iso-countries'
import pl from 'i18n-iso-countries/langs/pl.json'
import { getCountryCallingCode, CountryCode, CountryCallingCode } from 'libphonenumber-js'

countries.registerLocale(pl)

export const countryNames = countries.getNames("pl", { select: "official" })

export const countriesArray = Object.entries(countryNames).map(([code, name]) => ({
  code,
  name,
}))

export const countryCodesArray = countriesArray.map((el) => el.code)

export const countryPhonePrefixesArray = countryCodesArray.map(code => {
  let c: CountryCallingCode | null = null
  try {
    c = getCountryCallingCode(code as CountryCode)
  } catch (err) {
    console.log(err)
  }
  if (c) return c
})
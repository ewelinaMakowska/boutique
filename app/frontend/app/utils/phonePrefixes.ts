import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import pl from 'i18n-iso-countries/langs/pl.json'
import countries from 'i18n-iso-countries'

countries.registerLocale(pl)

const codesList = getCountries().map((countryCode) => ({
  countryCode,
  countryName: countries.getName(countryCode, 'pl') || countryCode,
  callingCode: `+${getCountryCallingCode(countryCode)}`,
}))

export default (onStart: string | null) => {
  if (onStart) {
    return [
      ...codesList.filter((p) => p.countryCode === onStart),
      ...codesList.filter((p) => p.countryCode !== onStart),
    ]
  }
  return codesList
}

export const prefixes = codesList.map((el) => el.callingCode)

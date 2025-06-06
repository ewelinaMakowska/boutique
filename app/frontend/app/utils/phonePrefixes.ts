import { getCountries, getCountryCallingCode } from 'libphonenumber-js'
import pl from 'i18n-iso-countries/langs/pl.json'
import countries from 'i18n-iso-countries'

countries.registerLocale(pl)

export default getCountries().map((countryCode) => ({
  countryCode,
  countryName: countries.getName(countryCode, 'pl') || countryCode,
  callingCode: `+${getCountryCallingCode(countryCode)}`,
}))
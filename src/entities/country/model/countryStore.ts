import { defineStore } from 'pinia'
import { countryPhoneCodes, CountryPhoneCode, Iso2 } from '../assets'

type State = {
  codes: CountryPhoneCode[]
}

export const useCountryStore = defineStore('country', {
  state: (): State => ({
    codes: countryPhoneCodes as CountryPhoneCode[],
  }),
  getters: {
    getPhoneMaskByCode: state => {
      return (iso2: Iso2) => {
        const country = iso2
          ? state.codes.find(item => item.iso2 === iso2)
          : null

        return country ? country.mask.replace(/0/g, '#') : ''
      }
    },
  },
})

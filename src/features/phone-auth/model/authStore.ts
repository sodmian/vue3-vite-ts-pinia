import { defineStore } from 'pinia'
import { useCountryStore } from '@/entities/country'
import { useSessionStore } from '@/entities/session'
import { useLocaleStore } from '@/features/locale-switch/@x/phone-auth'
import {
  AuthChannel,
  AuthCode,
  CreateAuthSessionData,
  checkAuthCode,
  createAuthSession,
  sendAuthCode,
  AuthChannelType,
  BadRequestError,
  SessionExpiredError,
  UserNotAuthorizedError,
} from '../api'
import { validatePhoneByMask } from './validators'

type Step = 'phoneInput' | 'codeInput' | 'authInChannel'
export type CountryCode = string | null
export type Phone = string | null
type Session = CreateAuthSessionData | null
type ChannelType = AuthChannelType | null

type AuthErrorType = 'verificationCodeInvalid' | 'phoneNumberFormatInvalid'

type State = {
  step: Step
  countryCode: CountryCode
  phone: Phone
  session: Session
  channelType: ChannelType
  code: AuthCode
  error: Record<AuthErrorType, boolean>
}

export const useAuthStore = defineStore('phone-auth', {
  state: (): State => ({
    step: 'phoneInput',
    countryCode: null,
    phone: null,
    session: null,
    channelType: null,
    code: '',
    error: {
      verificationCodeInvalid: false,
      phoneNumberFormatInvalid: false,
    },
  }),
  getters: {
    phoneDigits: state => state.phone?.replace(/\D/g, '') || '',
    getSelectedChannel: state => {
      if (!state.session || !state.channelType) return null

      return (
        state.session.client_channels.find(c => c.type === state.channelType) ||
        null
      )
    },
    validateForm: state => {
      const countryStore = useCountryStore()

      const isCountryCodeValid = !!state.countryCode
      const isPhoneValid = validatePhoneByMask(
        state.phone,
        countryStore.getPhoneMaskByCode(state.countryCode ?? '')
      )
      const isChannelTypeSelected = !!state.channelType
      const isCodeValid = !!state.code

      return {
        isCountryCodeValid,
        isPhoneValid,
        isChannelTypeSelected,
        isCodeValid,
      }
    },
    errorExists: state => (type: AuthErrorType) => {
      return type in state.error
    },
  },
  actions: {
    setStep(step: Step) {
      this.step = step

      Object.entries(this.error).forEach(([type]) => {
        this.setError(type as AuthErrorType, false)
      })
    },
    setCountryCode(countryCode: CountryCode) {
      this.countryCode = countryCode
    },
    setPhone(phone: Phone) {
      this.phone = phone
    },
    setChannelType(channelType: ChannelType) {
      this.channelType = channelType
    },
    setCode(code: AuthCode) {
      this.code = code
    },
    setError(type: AuthErrorType, isError: boolean) {
      if (this.errorExists(type)) {
        this.error[type] = isError
      }
    },
    updateChannel(channel: AuthChannel) {
      const selected = this.getSelectedChannel

      if (selected) {
        Object.assign(selected, channel)
      }
    },
    async createSession() {
      const localeStore = useLocaleStore()

      if (!this.validateForm.isPhoneValid) {
        this.setError('phoneNumberFormatInvalid', true)

        throw new BadRequestError()
      }

      const { data: session } = await createAuthSession({
        phone: this.phoneDigits,
        lang: localeStore.locale,
        send: false,
      })

      this.session = session

      return session
    },
    async sendCode() {
      if (!this.session) {
        throw new SessionExpiredError()
      } else if (!this.channelType) {
        throw new BadRequestError()
      } else if (!this.getSelectedChannel?.is_active) {
        throw new UserNotAuthorizedError()
      }

      const { data: session } = await sendAuthCode({
        session_id: this.session.session_id,
        type: this.channelType,
      })

      this.session.session_id = session.session_id
      this.updateChannel(session.client_channel)

      return session
    },
    async checkCode() {
      if (!this.session) {
        throw new SessionExpiredError()
      } else if (!this.code) {
        throw new BadRequestError()
      }

      const sessionStore = useSessionStore()

      const { data } = await checkAuthCode({
        session_id: this.session.session_id,
        code: this.code,
      })

      sessionStore.setAccessToken(data.verify_token)

      return data
    },
  },
})

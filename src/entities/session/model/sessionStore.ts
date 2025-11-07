import { defineStore } from 'pinia'
import { AccessToken } from './types'

type State = {
  accessToken: AccessToken
}

export const useSessionStore = defineStore('session', {
  state: (): State => ({
    accessToken: null,
  }),
  actions: {
    setAccessToken(token: AccessToken) {
      this.accessToken = token
    },
  },
})

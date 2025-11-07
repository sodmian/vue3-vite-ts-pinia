import axios, { AxiosInstance, isAxiosError } from 'axios'
import {
  CreateAuthSessionParams,
  CreateAuthSessionResponse,
  SendAuthCodeParams,
  SendAuthCodeResponse,
  CheckAuthCodeParams,
  CheckAuthCodeResponse,
  AuthErrorResponse,
  AuthErrorType,
} from './types'

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PHONE_AUTH_API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'x-api-key': import.meta.env.VITE_PHONE_AUTH_API_KEY,
  },
})

export class BadRequestError extends Error {
  name: AuthErrorType

  constructor(message?: string) {
    super(message)
    this.name = 'ERROR_BAD_REQUEST'
  }
}

export class SessionExpiredError extends Error {
  name: AuthErrorType

  constructor(message?: string) {
    super(message)
    this.name = 'ERROR_SESSION_EXPIRED'
  }
}

export class UserNotAuthorizedError extends Error {
  name: AuthErrorType

  constructor(message?: string) {
    super(message)
    this.name = 'ERROR_USER_NOT_AUTHORIZE_ON_CHANNEL'
  }
}

export class MessageWrongCodeError extends Error {
  name: AuthErrorType

  constructor(message?: string) {
    super(message)
    this.name = 'ERROR_MESSAGE_WRONG_CODE'
  }
}

const handleResponseError = (error: unknown) => {
  if (isAxiosError(error)) {
    const data = (error.response?.data as AuthErrorResponse) || {}
    const errMsg = Array.isArray(data.error) ? data.error[0] : data.error

    const errorMap: Record<AuthErrorType, new (msg: string) => Error> = {
      ERROR_BAD_REQUEST: BadRequestError,
      ERROR_SESSION_EXPIRED: SessionExpiredError,
      ERROR_USER_NOT_AUTHORIZE_ON_CHANNEL: UserNotAuthorizedError,
      ERROR_MESSAGE_WRONG_CODE: MessageWrongCodeError,
    }

    const errorClass = errorMap[data.sys_message]

    return errorClass ? new errorClass(errMsg) : new Error(errMsg)
  }

  return new Error((error as Error).message)
}

const createAuthSession = async (
  params: CreateAuthSessionParams
): Promise<CreateAuthSessionResponse> => {
  try {
    const response = await api.get('/create', {
      params,
    })

    return response.data
  } catch (error) {
    throw handleResponseError(error)
  }
}

const sendAuthCode = async (
  params: SendAuthCodeParams
): Promise<SendAuthCodeResponse> => {
  try {
    const response = await api.get('/send', {
      params,
    })

    return response.data
  } catch (error) {
    throw handleResponseError(error)
  }
}

const checkAuthCode = async (
  params: CheckAuthCodeParams
): Promise<CheckAuthCodeResponse> => {
  try {
    const response = await api.get('/check', {
      params,
    })

    return response.data
  } catch (error) {
    throw handleResponseError(error)
  }
}

export { createAuthSession, sendAuthCode, checkAuthCode }

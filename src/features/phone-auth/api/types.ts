export type AuthChannelType = 'sms' | 'telegram' | 'whatsapp'

export type AuthCode = string

export type AuthCodeFormat = {
  length: number
  digits: boolean
  letters: boolean
}

export type AuthChannel = {
  name: string
  type: AuthChannelType
  is_active: boolean
  timeout: number
  description: string
  image_url: string
  link: string
  sorting: number
}

export type AuthSessionId = string

export type CreateAuthSessionData = {
  session_id: AuthSessionId
  sent_to: AuthChannelType
  captcha_required: boolean
  captcha_api_key: string | null
  code_format: AuthCodeFormat
  client_channels: AuthChannel[]
}

export type CreateAuthSessionParams = {
  phone: string
  type?: AuthChannelType
  code?: AuthCode
  lang?: string
  send?: boolean
}

export type CreateAuthSessionResponse = {
  success: boolean
  data: CreateAuthSessionData
}

export type SendAuthCodeParams = {
  session_id: AuthSessionId
  type: AuthChannelType
}

export type SendAuthCodeResponse = {
  success: boolean
  data: {
    session_id: AuthSessionId
    client_channel: AuthChannel
  }
}

export type CheckAuthCodeParams = {
  session_id: AuthSessionId
  code: AuthCode
}

export type CheckAuthCodeResponse = {
  success: boolean
  data: {
    is_test: boolean
    verify_token: string
  }
}

export type AuthErrorType =
  | 'ERROR_BAD_REQUEST'
  | 'ERROR_SESSION_EXPIRED'
  | 'ERROR_USER_NOT_AUTHORIZE_ON_CHANNEL'
  | 'ERROR_MESSAGE_WRONG_CODE'

export type AuthErrorResponse = {
  success: boolean
  error: string
  error_params: Record<string, unknown>
  status: number
  sys_message: AuthErrorType
}

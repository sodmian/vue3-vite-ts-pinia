import { Mask } from '@/entities/country'
import { Phone } from './authStore'

export const validatePhoneByMask = (phone: Phone, mask: Mask) => {
  if (!phone || !mask) return false

  const regexPattern = mask
    .replace(/#/g, '\\d')
    .replace(/[+\s()-]/g, match => `\\${match}`)

  return new RegExp(`^${regexPattern}$`).test(phone)
}

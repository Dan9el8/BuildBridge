// src/utils/validators.js

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/
  return emailRegex.test(email)
}

/**
 * Validate password strength (minimum 8 chars, at least one uppercase, one lowercase, one number, one special char)
 * @param {string} password - Password to test
 * @returns {{ valid: boolean, errors: string[] }} Validation result with error messages
 */
export const validatePassword = (password) => {
  const errors = []
  if (!password || password.length < 8) errors.push('Password must be at least 8 characters')
  else {
    if (!/[A-Z]/.test(password)) errors.push('Password must contain at least one uppercase letter')
    if (!/[a-z]/.test(password)) errors.push('Password must contain at least one lowercase letter')
    if (!/[0-9]/.test(password)) errors.push('Password must contain at least one number')
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push('Password must contain at least one special character')
  }
  return { valid: errors.length === 0, errors }
}

/**
 * Validate required fields
 * @param {object} data - Object containing fields to validate
 * @param {string[]} requiredFields - List of field names that must be present and non‑empty
 * @returns {{ valid: boolean, missing: string[] }} Result with missing field names
 */
export const validateRequired = (data, requiredFields) => {
  const missing = requiredFields.filter(field => !data[field] || data[field].toString().trim() === '')
  return { valid: missing.length === 0, missing }
}

/**
 * Validate numeric field
 * @param {any} value - Value to test
 * @param {boolean} positive - Whether value must be > 0
 * @returns {boolean} True if valid number
 */
export const isValidNumber = (value, positive = false) => {
  const num = parseFloat(value)
  if (isNaN(num)) return false
  if (positive && num <= 0) return false
  return true
}

/**
 * Validate URL format (http/https)
 * @param {string} url - URL string
 * @returns {boolean} True if valid URL
 */
export const isValidUrl = (url) => {
  try {
    new URL(url)
    return url.startsWith('http://') || url.startsWith('https://')
  } catch {
    return false
  }
}

/**
 * Validate phone number (simple – at least 10 digits)
 * @param {string} phone - Phone number
 * @returns {boolean} True if valid
 */
export const isValidPhone = (phone) => {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10
}
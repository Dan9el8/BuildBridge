// src/utils/formatters.js

/**
 * Format a number as USD currency
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string (e.g., "$1,234.56")
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '$0.00'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format a date string or timestamp into a readable local date string
 * @param {string|Date} date - ISO date string or Date object
 * @param {boolean} includeTime - Whether to include time (HH:MM AM/PM)
 * @returns {string} Formatted date (e.g., "Jan 1, 2024" or "Jan 1, 2024, 2:30 PM")
 */
export const formatDate = (date, includeTime = false) => {
  if (!date) return 'N/A'
  const d = new Date(date)
  if (isNaN(d.getTime())) return 'Invalid date'
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...(includeTime && { hour: 'numeric', minute: '2-digit', hour12: true }),
  }
  return d.toLocaleDateString('en-US', options)
}

/**
 * Get relative time string (e.g., "2 days ago", "just now")
 * @param {string|Date} date - Past date
 * @returns {string} Human‑readable relative time
 */
export const timeAgo = (date) => {
  if (!date) return ''
  const seconds = Math.floor((new Date() - new Date(date)) / 1000)
  let interval = Math.floor(seconds / 31536000)
  if (interval >= 1) return interval === 1 ? '1 year ago' : `${interval} years ago`
  interval = Math.floor(seconds / 2592000)
  if (interval >= 1) return interval === 1 ? '1 month ago' : `${interval} months ago`
  interval = Math.floor(seconds / 86400)
  if (interval >= 1) return interval === 1 ? '1 day ago' : `${interval} days ago`
  interval = Math.floor(seconds / 3600)
  if (interval >= 1) return interval === 1 ? '1 hour ago' : `${interval} hours ago`
  interval = Math.floor(seconds / 60)
  if (interval >= 1) return interval === 1 ? '1 minute ago' : `${interval} minutes ago`
  return seconds < 10 ? 'just now' : `${Math.floor(seconds)} seconds ago`
}

/**
 * Truncate a long string with ellipsis
 * @param {string} str - Input string
 * @param {number} length - Maximum length before truncation
 * @returns {string} Truncated string
 */
export const truncate = (str, length = 100) => {
  if (!str) return ''
  if (str.length <= length) return str
  return str.slice(0, length).trim() + '...'
}

/**
 * Capitalize first letter of each word
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
  if (!str) return ''
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}
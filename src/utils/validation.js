// Form validation + small display formatting helpers for the booking form.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_RE = /^[+]?[\d\s\-()]{8,16}$/

export function isValidEmail(value) {
  return EMAIL_RE.test(String(value || '').trim())
}

export function isValidPhone(value) {
  return PHONE_RE.test(String(value || '').trim())
}

/**
 * Validate the booking form. Returns an object of field -> error message.
 * `closedWeekdays` is an array of JS weekdays that are closed (0 = Sunday).
 */
export function validateBooking(values, { closedWeekdays = [], maxDaysAhead = 30 }) {
  const errors = {}

  const name = String(values.name || '').trim()
  if (!name) errors.name = 'Please enter your full name'
  else if (name.length < 2) errors.name = 'Name is too short'

  const phone = String(values.phone || '').trim()
  if (!phone) errors.phone = 'Please enter your phone number'
  else if (!isValidPhone(phone)) errors.phone = 'Enter a valid phone number'

  const email = String(values.email || '').trim()
  if (email && !isValidEmail(email)) errors.email = 'Enter a valid email address'

  const date = String(values.date || '')
  if (!date) {
    errors.date = 'Please choose a preferred date'
  } else {
    const d = new Date(`${date}T00:00:00`)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const max = new Date(today)
    max.setDate(max.getDate() + Number(maxDaysAhead) || 30)
    if (d < today) errors.date = 'The date cannot be in the past'
    else if (d > max) errors.date = `Please pick a date within ${maxDaysAhead} days`
    else if (closedWeekdays.includes(d.getDay()))
      errors.date = 'The clinic is closed on this day — please pick another date'
  }

  const time = String(values.time || '')
  if (!time) errors.time = 'Please choose a preferred time'

  const treatment = String(values.treatment || '').trim()
  if (!treatment) errors.treatment = 'Please select a treatment'

  return errors
}

export function formatTime12h(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return hhmm
  let [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${String(m).padStart(2, '0')} ${suffix}`
}

export function formatDateLong(iso) {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  return d.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

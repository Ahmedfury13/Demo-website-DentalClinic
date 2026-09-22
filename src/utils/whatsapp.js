// WhatsApp helpers — the clinic's WhatsApp number lives ONLY in
// src/data/siteConfig.json (editable via the Admin panel).

/** Build the formatted appointment message sent to the clinic. */
export function buildBookingMessage(booking, clinicName) {
  const lines = [
    `Hello ${clinicName},`,
    `I would like to book a dental appointment.`,
    ``,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    booking.email ? `Email: ${booking.email}` : null,
    `Treatment: ${booking.treatment}`,
    `Preferred Date: ${booking.date}`,
    `Preferred Time: ${booking.time}`,
    booking.message ? `Message: ${booking.message}` : null,
  ]
  return lines.filter(Boolean).join('\n')
}

/** Build a wa.me deep-link URL for a message. */
export function waLink(number, message) {
  const digits = String(number || '').replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** Open WhatsApp in a new tab (popup-safe). */
export function openWhatsApp(number, message) {
  const url = waLink(number, message)
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) window.location.href = url
  return url
}

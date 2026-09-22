import { useContent } from '../context/ContentContext.jsx'
import Icon from './ui/Icon.jsx'
import { waLink } from '../utils/whatsapp.js'

/** Floating WhatsApp chat button — number comes from siteConfig.json. */
export default function FloatingWhatsApp() {
  const { site } = useContent()
  const number = site.clinic.whatsapp
  if (!number) return null

  const message = `Hello ${site.clinic.name}, I'd like to know more about your treatments.`

  return (
    <a
      className="wa-fab"
      href={waLink(number, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.clinic.name} on WhatsApp`}
    >
      <span className="wa-fab__ring" aria-hidden="true" />
      <Icon name="whatsapp" size={26} />
    </a>
  )
}

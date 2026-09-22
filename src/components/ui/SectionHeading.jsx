import Reveal from './Reveal.jsx'

/** Consistent section heading: gold eyebrow + serif title + subtitle. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light', // 'light' on dark backgrounds
  className = '',
}) {
  return (
    <Reveal className={`section-head section-head--${align} ${className}`}>
      {eyebrow && (
        <p className={`section-head__eyebrow ${tone === 'dark' ? 'is-dark' : ''}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`section-head__title ${tone === 'dark' ? 'is-dark' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`section-head__sub ${tone === 'dark' ? 'is-dark' : ''}`}>{subtitle}</p>
      )}
    </Reveal>
  )
}

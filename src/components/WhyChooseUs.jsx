import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Icon from './ui/Icon.jsx'

export default function WhyChooseUs() {
  const { content } = useContent()

  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading
          tone="dark"
          eyebrow="Why Choose Us"
          title="Dentistry You Can Trust, Comfort You Can Feel"
          subtitle="Six reasons thousands of families across Puducherry choose XYZ Clinic for their smiles."
        />

        <div className="why__grid">
          {content.why.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 110} className="why-card">
              <span className="why-card__icon">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="why-card__title">{item.title}</h3>
              <p className="why-card__text">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

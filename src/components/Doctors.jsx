import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'

export default function Doctors({ onBookDoctor }) {
  const { content } = useContent()

  return (
    <section id="doctors" className="section doctors" aria-labelledby="doctors-title">
      <div className="container">
        <SectionHeading
          eyebrow="Meet the Team"
          title="Specialists Who Care"
          subtitle="Every member of our team is an MDS-qualified specialist, chosen for both clinical excellence and genuine warmth."
        />

        <div className="doctors__grid">
          {content.doctors.map((doc, i) => (
            <Reveal key={doc.id} delay={(i % 4) * 100} className="doctor-card">
              <div className="doctor-card__media">
                <img src={doc.image} alt={`Portrait of ${doc.name}`} loading="lazy" />
                <span className="doctor-card__exp">{doc.experience}</span>
              </div>
              <div className="doctor-card__body">
                <h3 className="doctor-card__name">{doc.name}</h3>
                <span className="doctor-card__role">{doc.role}</span>
                <p className="doctor-card__quals">{doc.qualifications}</p>
                <p className="doctor-card__bio">{doc.bio}</p>
                <ul className="doctor-card__specs">
                  {doc.specialties.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="doctor-card__book"
                  onClick={() => onBookDoctor(doc)}
                >
                  Book with {doc.name.replace(/^Dr\.\s*/, 'Dr. ').split(' ').slice(0, 2).join(' ')}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

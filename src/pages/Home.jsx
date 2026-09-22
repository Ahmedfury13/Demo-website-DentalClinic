import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Treatments from '../components/Treatments.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import Doctors from '../components/Doctors.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Appointment from '../components/Appointment.jsx'
import Contact from '../components/Contact.jsx'
import FinalCTA from '../components/FinalCTA.jsx'
import Footer from '../components/Footer.jsx'
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx'
import { scrollToId } from '../utils/scroll.js'

export default function Home() {
  /* Booking prefill shared between sections:
     { treatment: 'Teeth Whitening' } or { message: 'Preferred Doctor: Dr. X' } */
  const [prefill, setPrefill] = useState(null)

  const bookTreatment = (treatmentName) => {
    setPrefill({ treatment: treatmentName })
    scrollToId('appointment')
  }

  const bookDoctor = (doctor) => {
    setPrefill({ message: `Preferred Doctor: ${doctor.name}` })
    scrollToId('appointment')
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Treatments onBookTreatment={bookTreatment} />
        <WhyChooseUs />
        <Doctors onBookDoctor={bookDoctor} />
        <Testimonials />
        <Appointment prefill={prefill} />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

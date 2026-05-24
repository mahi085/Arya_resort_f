import React from 'react'
import Navbar from '../components/Navbar'
import ContactHero from '../components/ContactHero'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import FAQSection from '../components/FQASection'
const Contact = () => {
  return (
    <div className="min-h-screen bg-white"  >
     <Navbar />
     <ContactHero />
     <ContactSection />
     <FAQSection /> 
     <Footer />
    </div>
  )
}

export default Contact

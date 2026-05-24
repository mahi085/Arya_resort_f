import React from 'react'
import Navbar from '../components/Navbar'
import About from '../components/About'
import Footer from '../components/Footer'
import AboutHero from '../components/AboutHero'

const Aboutus = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <About />
      <Footer />
      
    </div>
  )
}

export default Aboutus

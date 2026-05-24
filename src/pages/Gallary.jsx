import React from 'react'
import Navbar from '../components/Navbar'
import GallarySection from '../components/GallarySection'
import Footer from '../components/Footer'
import GalleryHero from '../components/GallaryHero'
const Gallary = () => {
  return (
    <div className="min-h-screen bg-white">
    <Navbar />
    <GalleryHero />
    <GallarySection />
    <Footer />
    </div>
  )
}

export default Gallary

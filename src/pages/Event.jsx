import React from 'react'
import Navbar from '../components/Navbar'
import EventHero from '../components/EventHero'
import Footer from '../components/Footer'
import CuretedPlan from '../components/CuretedPlan'
const Event = () => {
  return (
    <div className="min-h-screen bg-white">
        <Navbar />
        <EventHero />
        <CuretedPlan /> 
        <Footer />
    </div>
  )
}

export default Event

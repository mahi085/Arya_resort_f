
import React from 'react';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUS';
import About from '../components/About';
import GallarySection from '../components/GallarySection';
import WeddingPackages from '../components/WeddingPackages';
import GuestStories from '../components/GuestStories';
import Footer from '../components/Footer';
function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar /> 
      <Hero />  
      <About />  
      <GallarySection />    
      <WhyChooseUs /> 
      <WeddingPackages /> 
      <GuestStories /> 
      <Footer />     
    </div>
  )
}

export default Home

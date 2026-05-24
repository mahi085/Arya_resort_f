
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/Aboutus';
import Contact from './Pages/Contact';
import Gallery from './Pages/Gallary';
import Event from './Pages/Event';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/event" element={<Event />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

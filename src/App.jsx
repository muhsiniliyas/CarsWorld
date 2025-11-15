import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FeaturedCars from './components/FeaturedCars';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CarDetail from './components/CarDetail';

// Home Page Component
const HomePage = () => (
  <>
    <Navbar />
    <Hero />
    <About />
    <Services />
    <FeaturedCars />
    <WhyChooseUs />
    <Contact />
    <Footer />
    <BackToTop />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <div className="overflow-hidden">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/car/:id" element={<CarDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { ChevronRight, Star, Shield, Zap } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Car background images - Replace with your actual car images
  const carImages = [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1920&q=80',
    'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1920&q=80',
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carImages.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Smooth scroll to Cars section
  const scrollToCars = () => {
    const carsSection = document.getElementById('cars');
    if (carsSection) {
      carsSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Smooth scroll to Contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen h-screen overflow-hidden">
      {/* Sliding Background Images */}
      {carImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50 md:from-black/80 md:via-black/60 md:to-transparent"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center py-20 md:py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <div className="max-w-3xl animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-primary/20 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-4 sm:mb-6 border border-primary/30">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 text-primary fill-primary" />
              <span className="text-white text-xs sm:text-sm font-medium">
                #1 Trusted Car Dealer in India
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Find Your
              <span className="text-primary"> Dream Car</span>
              <br />
              Today
            </h1>

            <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl leading-relaxed">
              Discover premium quality vehicles with unbeatable prices. Your journey to the perfect car starts here with our extensive collection.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12">
              <button 
                onClick={scrollToCars}
                className="btn-primary group w-full sm:w-auto justify-center"
              >
                Browse Collection
                <ChevronRight className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={scrollToContact}
                className="btn-secondary w-full sm:w-auto justify-center"
              >
                Contact Sales Team
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 pt-6 sm:pt-8 border-t border-gray-700">
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center sm:space-x-2 mb-1 sm:mb-2">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary mb-1 sm:mb-0" />
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">500+</h3>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Premium Cars</p>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center sm:space-x-2 mb-1 sm:mb-2">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-primary mb-1 sm:mb-0" />
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">4.9★</h3>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Customer Rating</p>
              </div>
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center sm:space-x-2 mb-1 sm:mb-2">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-primary mb-1 sm:mb-0" />
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">24/7</h3>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {carImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary w-6 sm:w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

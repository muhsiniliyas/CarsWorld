import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Fuel, 
  Settings, 
  Users, 
  Calendar, 
  Shield, 
  Award,
  Phone,
  Mail
} from 'lucide-react';

const CarDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { car } = location.state || {};

  // If no car data, redirect back
  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Car not found</h2>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  const features = [
    'Premium Sound System',
    'Leather Seats',
    'Sunroof',
    'Navigation System',
    'Parking Sensors',
    'Cruise Control',
    'Bluetooth Connectivity',
    'Climate Control',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-secondary text-white py-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Collection</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Images */}
          <div>
            <div className="rounded-2xl overflow-hidden shadow-2xl mb-6">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-96 object-cover"
              />
            </div>
            {/* Additional images placeholder */}
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={car.image}
                    alt={`${car.name} view ${i}`}
                    className="w-full h-24 object-cover opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right - Details */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-primary font-semibold">{car.year} Model</span>
            </div>

            {/* Title & Price */}
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
              {car.name}
            </h1>
            <p className="text-5xl font-bold text-primary mb-8">{car.price}</p>

            {/* Specs Grid */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
              <h3 className="text-xl font-bold text-secondary mb-6">Specifications</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Fuel className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Fuel Type</p>
                    <p className="font-semibold text-secondary">{car.fuel}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Settings className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Transmission</p>
                    <p className="font-semibold text-secondary">{car.transmission}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Seating</p>
                    <p className="font-semibold text-secondary">{car.seats}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Year</p>
                    <p className="font-semibold text-secondary">{car.year}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
              <h3 className="text-xl font-bold text-secondary mb-6">Key Features</h3>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-primary" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2">
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </button>
              <button className="flex-1 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>Enquire Now</span>
              </button>
            </div>

            {/* Warranty Badge */}
            <div className="mt-8 bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center space-x-3">
              <Shield className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-bold text-green-900">Certified & Warranty Included</p>
                <p className="text-sm text-green-700">Full inspection report available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;

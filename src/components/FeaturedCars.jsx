import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fuel, Settings, Users, Heart } from 'lucide-react';

const FeaturedCars = () => {
  const [liked, setLiked] = useState({});
  const navigate = useNavigate();

  const cars = [
    {
      id: 1,
      name: 'BMW M4 Competition',
      price: '₹63,50,000',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      fuel: 'Petrol',
      transmission: 'Automatic',
      seats: '4 Seats',
      year: '2024',
    },
    {
      id: 2,
      name: 'Mercedes-Benz C-Class',
      price: '₹54,80,000',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
      fuel: 'Hybrid',
      transmission: 'Automatic',
      seats: '5 Seats',
      year: '2024',
    },
    {
      id: 3,
      name: 'Audi RS6 Avant',
      price: '₹98,60,000',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
      fuel: 'Petrol',
      transmission: 'Automatic',
      seats: '5 Seats',
      year: '2024',
    },
    {
      id: 4,
      name: 'Porsche 911 Carrera',
      price: '₹88,70,000',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      fuel: 'Petrol',
      transmission: 'Manual',
      seats: '4 Seats',
      year: '2024',
    },
    {
      id: 5,
      name: 'Tesla Model S Plaid',
      price: '₹1,13,70,000',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',
      fuel: 'Electric',
      transmission: 'Automatic',
      seats: '5 Seats',
      year: '2024',
    },
    {
      id: 6,
      name: 'Range Rover Sport',
      price: '₹69,40,000',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
      fuel: 'Diesel',
      transmission: 'Automatic',
      seats: '7 Seats',
      year: '2024',
    },
  ];

  const toggleLike = (id) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleViewDetails = (car) => {
    // Navigate to car detail page and pass car data
    navigate(`/car/${car.id}`, { state: { car } });
  };

  return (
    <section id="cars" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm text-primary font-semibold tracking-wider uppercase mb-3">
            Our Collection
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Featured Premium Cars
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our handpicked selection of luxury and performance vehicles
          </p>
        </div>

        {/* Cars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleLike(car.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-primary transition-colors duration-300"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      liked[car.id] ? 'fill-primary text-primary' : 'text-gray-600'
                    }`}
                  />
                </button>
                <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {car.year}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="text-xl font-bold text-secondary mb-2">
                  {car.name}
                </h4>
                <p className="text-3xl font-bold text-primary mb-4">
                  {car.price}
                </p>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex flex-col items-center">
                    <Fuel className="w-5 h-5 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-600">{car.fuel}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Settings className="w-5 h-5 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-600">{car.transmission}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Users className="w-5 h-5 text-gray-400 mb-1" />
                    <span className="text-xs text-gray-600">{car.seats}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleViewDetails(car)}
                  className="w-full bg-secondary text-white py-3 rounded-lg font-semibold hover:bg-primary transition-colors duration-300"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;

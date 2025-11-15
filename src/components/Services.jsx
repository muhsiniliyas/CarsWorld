import React from 'react';
import { Car, Wrench, FileCheck, CreditCard, Shield, HeadphonesIcon } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Car className="w-10 h-10" />,
      title: 'Buy a Car',
      description: 'Browse our extensive inventory of new and certified pre-owned vehicles',
      color: 'bg-blue-500',
    },
    {
      icon: <Wrench className="w-10 h-10" />,
      title: 'Car Service',
      description: 'Professional maintenance and repair services for all car models',
      color: 'bg-green-500',
    },
    {
      icon: <FileCheck className="w-10 h-10" />,
      title: 'Car Insurance',
      description: 'Comprehensive insurance packages tailored to your needs',
      color: 'bg-purple-500',
    },
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: 'Easy Financing',
      description: 'Flexible payment plans with competitive interest rates',
      color: 'bg-orange-500',
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: 'Warranty Plans',
      description: 'Extended warranty coverage for peace of mind',
      color: 'bg-red-500',
    },
    {
      icon: <HeadphonesIcon className="w-10 h-10" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your queries',
      color: 'bg-teal-500',
    },
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm text-primary font-semibold tracking-wider uppercase mb-3">
            Our Services
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Everything You Need in One Place
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From purchasing to maintenance, we offer comprehensive services to make your car ownership experience seamless
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 p-8 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-primary/20"
            >
              <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-secondary mb-3">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

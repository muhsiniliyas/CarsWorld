import React from 'react';
import { CheckCircle, TrendingUp, DollarSign, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: 'Quality Assurance',
      description: 'Every vehicle undergoes a comprehensive 150-point inspection',
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: 'Best Value',
      description: 'Competitive pricing with transparent no-hidden-fees policy',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Certified Dealers',
      description: 'Licensed and certified by national automotive associations',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'Trade-In Options',
      description: 'Get the best value for your current vehicle',
    },
  ];

  return (
    <section className="section-padding bg-secondary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-sm text-primary font-semibold tracking-wider uppercase mb-3">
            Why Choose Us
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-4">
            The CarShop Advantage
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence and customer satisfaction
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300">
                <div className="text-primary group-hover:text-white transition-colors duration-300">
                  {reason.icon}
                </div>
              </div>
              <h4 className="text-xl font-bold mb-3">{reason.title}</h4>
              <p className="text-gray-300">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-gray-700">
          <div className="text-center">
            <h4 className="text-4xl font-bold text-primary mb-2">15K+</h4>
            <p className="text-gray-300">Happy Customers</p>
          </div>
          <div className="text-center">
            <h4 className="text-4xl font-bold text-primary mb-2">500+</h4>
            <p className="text-gray-300">Cars Available</p>
          </div>
          <div className="text-center">
            <h4 className="text-4xl font-bold text-primary mb-2">18+</h4>
            <p className="text-gray-300">Years Experience</p>
          </div>
          <div className="text-center">
            <h4 className="text-4xl font-bold text-primary mb-2">50+</h4>
            <p className="text-gray-300">Awards Won</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

import React from 'react';
import { Award, Users, ThumbsUp, Clock } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Certified Quality',
      description: 'All vehicles undergo rigorous inspection and certification',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Expert Team',
      description: 'Professional consultants to guide your purchase journey',
    },
    {
      icon: <ThumbsUp className="w-8 h-8" />,
      title: 'Best Prices',
      description: 'Competitive pricing with flexible financing options',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Fast Delivery',
      description: 'Quick and secure delivery to your doorstep',
    },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-sm text-primary font-semibold tracking-wider uppercase mb-3">
              About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
              Your Trusted Car Partner Since 2005
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We are committed to providing exceptional service and premium quality vehicles. With over 18 years of experience, we've helped thousands of customers find their perfect car.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our mission is to make car buying simple, transparent, and enjoyable. Every vehicle in our inventory is carefully selected and thoroughly inspected to ensure the highest standards.
            </p>
            <button className="btn-primary">
              Learn More About Us
            </button>
          </div>

          {/* Right Features Grid */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 hover:-translate-y-1 transform transition-all"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h4 className="text-lg font-bold text-secondary mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

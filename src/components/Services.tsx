import React from 'react';
import { Car, Plane, Building, Users, Clock, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: "Local Transportation",
      description: "Comfortable rides throughout Olds and surrounding areas. Perfect for shopping, appointments, and daily transportation needs.",
      features: ["Door-to-door service", "GPS tracking", "Multiple payment options"]
    },
    {
      icon: Plane,
      title: "Airport Transfers",
      description: "Reliable transportation to Calgary International Airport and other regional airports. Book in advance for guaranteed pickup.",
      features: ["Flight monitoring", "Meet & greet service", "Luggage assistance"]
    },
    {
      icon: Building,
      title: "Corporate Services",
      description: "Professional transportation for business meetings, corporate events, and executive travel. Invoicing available for businesses.",
      features: ["Professional drivers", "Corporate accounts", "Flexible scheduling"]
    },
    {
      icon: Users,
      title: "Group Transportation",
      description: "Spacious vehicles for groups, families, and special events. Multiple vehicle options available for larger parties.",
      features: ["Multiple vehicle sizes", "Event transportation", "Group discounts"]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock service for your convenience"
    },
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed drivers and comprehensive insurance"
    },
    {
      icon: Car,
      title: "Clean Fleet",
      description: "Well-maintained, clean vehicles for your comfort"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive transportation solutions for all your needs in Olds, Alberta and beyond
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
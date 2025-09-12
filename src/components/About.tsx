import React from 'react';
import { MapPin, Clock, Shield, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { number: "10+", label: "Years Serving Olds" },
    { number: "5000+", label: "Happy Customers" },
    { number: "24/7", label: "Service Hours" },
    { number: "100%", label: "Licensed Drivers" }
  ];

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "All our drivers are licensed, insured, and background-checked for your peace of mind."
    },
    {
      icon: Clock,
      title: "Punctuality",
      description: "We respect your time and ensure prompt pickup and delivery to your destination."
    },
    {
      icon: Heart,
      title: "Community Focus",
      description: "Proudly serving Olds and surrounding areas with personalized, friendly service."
    },
    {
      icon: MapPin,
      title: "Local Knowledge",
      description: "Our drivers know every street and the best routes to get you there efficiently."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Alberta Taxi Services</h2>
            <p className="text-lg text-gray-600 mb-6">
              For over a decade, Alberta Taxi Services has been Olds' trusted transportation partner. 
              We're more than just a taxi company – we're your neighbors, committed to providing safe, 
              reliable, and comfortable transportation services to our community.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Whether you need a ride to the grocery store, airport transportation, or corporate travel, 
              our experienced drivers and well-maintained fleet are ready to serve you 24 hours a day, 
              7 days a week.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-blue-600">
                <MapPin className="h-5 w-5" />
                <span className="font-semibold">Proudly based in Olds, Alberta</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <value.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
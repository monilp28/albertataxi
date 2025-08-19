import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-600 to-blue-800 text-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Reliable Taxi Service in
              <span className="block text-yellow-400">Olds, Alberta</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Professional, safe, and comfortable transportation services available 24/7. 
              Your trusted local taxi company serving Olds and surrounding areas.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a 
                href="tel:4035594949" 
                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <Phone className="h-6 w-6" />
                <span>Call Now: (403) 559-4949</span>
              </a>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all"
              >
                Book Online
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-center space-x-3">
                <Clock className="h-8 w-8 text-yellow-400" />
                <div>
                  <p className="font-semibold">24/7 Service</p>
                  <p className="text-sm text-blue-200">Always Available</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-8 w-8 text-yellow-400" />
                <div>
                  <p className="font-semibold">Local Expertise</p>
                  <p className="text-sm text-blue-200">Know Every Route</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-8 w-8 text-yellow-400" />
                <div>
                  <p className="font-semibold">Fast Response</p>
                  <p className="text-sm text-blue-200">Quick Pickup</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Quick Booking</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Pickup Location</label>
                  <input 
                    type="text" 
                    placeholder="Enter pickup address"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Destination</label>
                  <input 
                    type="text" 
                    placeholder="Where are you going?"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Date</label>
                    <input 
                      type="date" 
                      className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Time</label>
                    <input 
                      type="time" 
                      className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                  </div>
                </div>
                <button className="w-full bg-yellow-400 text-gray-900 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                  Request Ride
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { useState } from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import MapBooking from './MapBooking';
import BookingModal from './BookingModal';

const Hero = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedPickup, setSelectedPickup] = useState('');
  const [selectedDropoff, setSelectedDropoff] = useState('');

  const handleLocationSelect = (pickup: string, dropoff: string) => {
    setSelectedPickup(pickup);
    setSelectedDropoff(dropoff);
  };

  const handleRequestRide = () => {
    setIsBookingModalOpen(true);
  };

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
                href="tel:4035599699" 
                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <Phone className="h-6 w-6" />
                <span>Call Now: (403) 559-9699</span>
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
            <MapBooking 
              onLocationSelect={handleLocationSelect}
              onRequestRide={handleRequestRide}
            />
          </div>
        </div>
      </div>
      
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        pickupLocation={selectedPickup}
        dropoffLocation={selectedDropoff}
      />
    </section>
  );
};

export default Hero;
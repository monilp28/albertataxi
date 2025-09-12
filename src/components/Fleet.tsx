import React from 'react';
import { Users, Luggage, Wifi, Snowflake } from 'lucide-react';

const Fleet = () => {
  const vehicles = [
    {
      name: "Standard Sedan",
      capacity: "1-4 passengers",
      image: "https://images.pexels.com/photos/100650/pexels-photo-100650.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Air Conditioning", "GPS Navigation", "Clean Interior", "Card Payment"],
      description: "Comfortable and economical choice for daily transportation and airport transfers."
    },
    {
      name: "SUV/Van",
      capacity: "5-7 passengers",
      image: "https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Extra Luggage Space", "Group Seating", "Climate Control", "Phone Charging"],
      description: "Perfect for families, groups, and travelers with extra luggage requirements."
    },
    {
      name: "Premium Vehicle",
      capacity: "1-4 passengers",
      image: "https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Luxury Interior", "Premium Sound", "Bottled Water", "Executive Service"],
      description: "Enhanced comfort for business travelers and special occasions."
    }
  ];

  const fleetFeatures = [
    {
      icon: Users,
      title: "Multiple Capacity Options",
      description: "From solo travelers to large groups"
    },
    {
      icon: Luggage,
      title: "Ample Storage",
      description: "Space for luggage and personal items"
    },
    {
      icon: Wifi,
      title: "Modern Amenities",
      description: "GPS, phone charging, and comfort features"
    },
    {
      icon: Snowflake,
      title: "Climate Controlled",
      description: "Comfortable temperature year-round"
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Fleet</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Well-maintained, comfortable vehicles to meet all your transportation needs
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {vehicles.map((vehicle, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{vehicle.name}</h3>
                  <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                    {vehicle.capacity}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{vehicle.description}</p>
                <div className="space-y-2">
                  {vehicle.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {fleetFeatures.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-gray-900" />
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

export default Fleet;
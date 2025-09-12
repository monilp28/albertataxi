import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { MapPin, Navigation, X } from 'lucide-react';

interface MapBookingProps {
  onLocationSelect: (pickup: string, dropoff: string) => void;
  onRequestRide: () => void;
}

const MapBooking: React.FC<MapBookingProps> = ({ onLocationSelect, onRequestRide }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [pickupMarker, setPickupMarker] = useState<google.maps.Marker | null>(null);
  const [dropoffMarker, setDropoffMarker] = useState<google.maps.Marker | null>(null);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [isSelectingPickup, setIsSelectingPickup] = useState(true);
  const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService | null>(null);
  const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer | null>(null);

  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: 'AIzaSyAwSRtERbwQd6wE3wUCBmkbyRXMkDCMi3E',
        version: 'weekly',
        libraries: ['places']
      });

      try {
        await loader.load();
        
        if (mapRef.current) {
          // Center on Olds, Alberta
          const oldsCenter = { lat: 51.7903, lng: -114.1069 };
          
          const mapInstance = new google.maps.Map(mapRef.current, {
            center: oldsCenter,
            zoom: 13,
            styles: [
              {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'on' }]
              }
            ]
          });

          const directionsServiceInstance = new google.maps.DirectionsService();
          const directionsRendererInstance = new google.maps.DirectionsRenderer({
            draggable: false,
            suppressMarkers: true
          });
          
          directionsRendererInstance.setMap(mapInstance);
          
          setMap(mapInstance);
          setDirectionsService(directionsServiceInstance);
          setDirectionsRenderer(directionsRendererInstance);

          // Add click listener for map
          mapInstance.addListener('click', (event: google.maps.MapMouseEvent) => {
            if (event.latLng) {
              handleMapClick(event.latLng, mapInstance);
            }
          });
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
      }
    };

    initMap();
  }, []);

  const handleMapClick = async (latLng: google.maps.LatLng, mapInstance: google.maps.Map) => {
    const geocoder = new google.maps.Geocoder();
    
    try {
      const response = await geocoder.geocode({ location: latLng });
      if (response.results[0]) {
        const address = response.results[0].formatted_address;
        
        if (isSelectingPickup) {
          // Remove existing pickup marker
          if (pickupMarker) {
            pickupMarker.setMap(null);
          }
          
          // Create new pickup marker (green)
          const marker = new google.maps.Marker({
            position: latLng,
            map: mapInstance,
            title: 'Pickup Location',
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="12" fill="#10B981" stroke="white" stroke-width="2"/>
                  <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">P</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(32, 32)
            }
          });
          
          setPickupMarker(marker);
          setPickupLocation(address);
          setIsSelectingPickup(false);
        } else {
          // Remove existing dropoff marker
          if (dropoffMarker) {
            dropoffMarker.setMap(null);
          }
          
          // Create new dropoff marker (red)
          const marker = new google.maps.Marker({
            position: latLng,
            map: mapInstance,
            title: 'Drop-off Location',
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="12" fill="#EF4444" stroke="white" stroke-width="2"/>
                  <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">D</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(32, 32)
            }
          });
          
          setDropoffMarker(marker);
          setDropoffLocation(address);
        }
        
        // Calculate route if both locations are set
        if (pickupMarker && !isSelectingPickup && directionsService && directionsRenderer) {
          calculateRoute(pickupMarker.getPosition()!, latLng);
        }
      }
    } catch (error) {
      console.error('Error geocoding location:', error);
    }
  };

  const calculateRoute = (pickup: google.maps.LatLng, dropoff: google.maps.LatLng) => {
    if (directionsService && directionsRenderer) {
      directionsService.route({
        origin: pickup,
        destination: dropoff,
        travelMode: google.maps.TravelMode.DRIVING
      }, (result, status) => {
        if (status === 'OK' && result) {
          directionsRenderer.setDirections(result);
        }
      });
    }
  };

  const clearLocations = () => {
    if (pickupMarker) {
      pickupMarker.setMap(null);
      setPickupMarker(null);
    }
    if (dropoffMarker) {
      dropoffMarker.setMap(null);
      setDropoffMarker(null);
    }
    if (directionsRenderer) {
      directionsRenderer.setDirections({ routes: [] } as any);
    }
    setPickupLocation('');
    setDropoffLocation('');
    setIsSelectingPickup(true);
  };

  const handleRequestRide = () => {
    onLocationSelect(pickupLocation, dropoffLocation);
    onRequestRide();
  };

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
      <h3 className="text-2xl font-bold mb-4 text-white">Quick Booking with Map</h3>
      
      {/* Instructions */}
      <div className="mb-4 p-3 bg-blue-600/20 rounded-lg border border-blue-400/30">
        <p className="text-sm text-blue-100">
          {isSelectingPickup 
            ? "📍 Click on the map to select your pickup location" 
            : "📍 Click on the map to select your drop-off location"
          }
        </p>
      </div>

      {/* Map Container */}
      <div className="relative mb-4">
        <div 
          ref={mapRef} 
          className="w-full h-64 rounded-lg border-2 border-white/20"
          style={{ minHeight: '256px' }}
        />
        
        {/* Map Loading Fallback */}
        {!map && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <p className="text-gray-600">Loading map...</p>
              <p className="text-xs text-gray-500 mt-1">
                Note: Google Maps API key required for full functionality
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Location Display */}
      <div className="space-y-3 mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Pickup Location</p>
            <p className="text-blue-100 text-sm">
              {pickupLocation || 'Click on map to select pickup location'}
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
            D
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Drop-off Location</p>
            <p className="text-blue-100 text-sm">
              {dropoffLocation || 'Click on map to select drop-off location'}
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={clearLocations}
          className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
        >
          <X className="h-4 w-4" />
          <span>Clear</span>
        </button>
        
        <button
          onClick={() => setIsSelectingPickup(!isSelectingPickup)}
          className="flex-1 bg-blue-700 text-white py-3 px-4 rounded-lg hover:bg-blue-800 transition-colors flex items-center justify-center space-x-2"
        >
          <Navigation className="h-4 w-4" />
          <span>{isSelectingPickup ? 'Select Pickup' : 'Select Drop-off'}</span>
        </button>
        
        <button
          onClick={handleRequestRide}
          disabled={!pickupLocation || !dropoffLocation}
          className="flex-1 bg-yellow-400 text-gray-900 py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          <MapPin className="h-4 w-4" />
          <span>Request Ride</span>
        </button>
      </div>
    </div>
  );
};

export default MapBooking;
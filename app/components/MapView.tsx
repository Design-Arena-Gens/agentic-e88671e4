'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface Property {
  id: number;
  title: string;
  type: 'residential' | 'commercial' | 'agricultural';
  price: number;
  location: string;
  area: number;
  coordinates: [number, number];
  bedrooms?: number;
  bathrooms?: number;
  image: string;
  verified: boolean;
}

interface MapViewProps {
  properties: Property[];
}

const getMarkerIcon = (type: string) => {
  const color = type === 'residential' ? '#3B82F6' : type === 'commercial' ? '#9333EA' : '#10B981';
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 25px; height: 25px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 24],
  });
};

const formatPrice = (price: number) => {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
  return `₹${price.toLocaleString('en-IN')}`;
};

export default function MapView({ properties }: MapViewProps) {
  const bhiwaniCenter: [number, number] = [28.7936, 76.1395];

  return (
    <MapContainer
      center={bhiwaniCenter}
      zoom={12}
      style={{ width: '100%', height: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {properties.map(property => (
        <Marker
          key={property.id}
          position={property.coordinates}
          icon={getMarkerIcon(property.type)}
        >
          <Popup>
            <div className="p-2" style={{ minWidth: '200px' }}>
              <h3 className="font-semibold text-sm mb-1">{property.title}</h3>
              <p className="text-xs text-gray-600 mb-2">{property.location}</p>
              <p className="text-lg font-bold text-primary-600 mb-2">{formatPrice(property.price)}</p>
              <div className="text-xs text-gray-600 space-y-1">
                <p>📐 {property.area} sq.ft</p>
                {property.bedrooms && <p>🛏️ {property.bedrooms} BHK</p>}
                <p className={`inline-block px-2 py-1 rounded text-white ${
                  property.type === 'residential' ? 'bg-blue-500' :
                  property.type === 'commercial' ? 'bg-purple-500' : 'bg-green-500'
                }`}>
                  {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                </p>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

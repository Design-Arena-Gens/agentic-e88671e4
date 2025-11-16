'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Home as HomeIcon, Building2, Sprout, MessageSquare, Filter, ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('./components/MapView'), { ssr: false });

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

const sampleProperties: Property[] = [
  {
    id: 1,
    title: "Luxury Villa in Sector 1",
    type: "residential",
    price: 8500000,
    location: "Sector 1, Bhiwani",
    area: 2400,
    coordinates: [28.7936, 76.1395],
    bedrooms: 4,
    bathrooms: 3,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400",
    verified: true
  },
  {
    id: 2,
    title: "Commercial Space near Railway Station",
    type: "commercial",
    price: 12000000,
    location: "Railway Road, Bhiwani",
    area: 1800,
    coordinates: [28.7900, 76.1350],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400",
    verified: true
  },
  {
    id: 3,
    title: "Agricultural Land near Tosham",
    type: "agricultural",
    price: 5500000,
    location: "Tosham Road, Bhiwani",
    area: 12000,
    coordinates: [28.8200, 76.1200],
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400",
    verified: true
  },
  {
    id: 4,
    title: "Modern Apartment in City Center",
    type: "residential",
    price: 4500000,
    location: "City Center, Bhiwani",
    area: 1200,
    coordinates: [28.7950, 76.1380],
    bedrooms: 3,
    bathrooms: 2,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400",
    verified: true
  },
  {
    id: 5,
    title: "Retail Shop in Main Market",
    type: "commercial",
    price: 6500000,
    location: "Main Market, Bhiwani",
    area: 800,
    coordinates: [28.7920, 76.1360],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
    verified: false
  },
  {
    id: 6,
    title: "Farm House with Mango Orchard",
    type: "agricultural",
    price: 9500000,
    location: "Loharu Road, Bhiwani",
    area: 20000,
    coordinates: [28.7700, 76.1500],
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400",
    verified: true
  }
];

export default function Home() {
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(sampleProperties);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let filtered = properties;

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    setFilteredProperties(filtered);
  }, [searchQuery, selectedType, priceRange, properties]);

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lakh`;
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const handleAIQuery = async () => {
    setAiLoading(true);
    try {
      const response = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiQuery, properties: filteredProperties })
      });
      const data = await response.json();
      setAiResponse(data.response);
    } catch (error) {
      setAiResponse('AI assistant is currently unavailable. Please try again later.');
    }
    setAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HomeIcon className="h-8 w-8 text-primary-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">PropBhiwani</h1>
                <p className="text-xs text-gray-500">Every Property in Bhiwani at Your Fingertips</p>
              </div>
            </div>
            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              <MessageSquare className="h-5 w-5" />
              <span>AI Guru</span>
            </button>
          </div>
        </div>
      </header>

      {/* AI Assistant Panel */}
      {showAI && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">🏡 Property Guru AI</h2>
                <button onClick={() => setShowAI(false)} className="text-gray-500 hover:text-gray-700">
                  ✕
                </button>
              </div>
              <p className="text-gray-600 mb-4">Ask me anything about properties in Bhiwani!</p>

              <div className="space-y-4">
                <textarea
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="E.g., Find me a 3BHK under 50 lakhs near the railway station..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={3}
                />
                <button
                  onClick={handleAIQuery}
                  disabled={aiLoading || !aiQuery}
                  className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
                >
                  {aiLoading ? 'Thinking...' : 'Ask Guru'}
                </button>

                {aiResponse && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Guru's Response:</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{aiResponse}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Find Your Perfect Property in Bhiwani</h2>

          <div className="bg-white rounded-lg shadow-lg p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by location, property name..."
                  className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-200 transition"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                    >
                      <option value="all">All Types</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="agricultural">Agricultural</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Min Price (₹)</label>
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Price (₹)</label>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full p-2 border border-gray-300 rounded-lg text-gray-900"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Property Type Quick Filters */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setSelectedType('all')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition ${
                selectedType === 'all' ? 'bg-white text-primary-600' : 'bg-primary-700 text-white hover:bg-primary-600'
              }`}
            >
              <HomeIcon className="h-5 w-5" />
              <span>All</span>
            </button>
            <button
              onClick={() => setSelectedType('residential')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition ${
                selectedType === 'residential' ? 'bg-white text-primary-600' : 'bg-primary-700 text-white hover:bg-primary-600'
              }`}
            >
              <HomeIcon className="h-5 w-5" />
              <span>Residential</span>
            </button>
            <button
              onClick={() => setSelectedType('commercial')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition ${
                selectedType === 'commercial' ? 'bg-white text-primary-600' : 'bg-primary-700 text-white hover:bg-primary-600'
              }`}
            >
              <Building2 className="h-5 w-5" />
              <span>Commercial</span>
            </button>
            <button
              onClick={() => setSelectedType('agricultural')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition ${
                selectedType === 'agricultural' ? 'bg-white text-primary-600' : 'bg-primary-700 text-white hover:bg-primary-600'
              }`}
            >
              <Sprout className="h-5 w-5" />
              <span>Agricultural</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-900">
            {filteredProperties.length} Properties Found
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Property Listings */}
          <div className="space-y-4 max-h-[800px] overflow-y-auto pr-4">
            {filteredProperties.map(property => (
              <div key={property.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-48 h-48 sm:h-auto relative">
                    <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                    {property.verified && (
                      <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{property.title}</h3>
                        <div className="flex items-center text-gray-600 mt-1">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span className="text-sm">{property.location}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        property.type === 'residential' ? 'bg-blue-100 text-blue-800' :
                        property.type === 'commercial' ? 'bg-purple-100 text-purple-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>📐 {property.area} sq.ft</span>
                      {property.bedrooms && <span>🛏️ {property.bedrooms} BHK</span>}
                      {property.bathrooms && <span>🚿 {property.bathrooms} Bath</span>}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPrice(property.price)}
                      </span>
                      <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Map View */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-24 h-[800px]">
            <MapView properties={filteredProperties} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">PropBhiwani</h3>
              <p className="text-gray-400">Every Property in Bhiwani and Surrounding Areas, at Your Fingertips.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-400">📍 Bhiwani, Haryana 127021</p>
              <p className="text-gray-400">📞 +91 XXXXXXXXXX</p>
              <p className="text-gray-400">✉️ info@propbhiwani.com</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PropBhiwani. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

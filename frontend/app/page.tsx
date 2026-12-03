import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Phone, MessageCircle, Home } from 'lucide-react';

const DEFAULT_CENTER = [28.6139, 77.209]; // New Delhi

export default function HomePage() {
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Home className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl tracking-tight">RealEstateCRM</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                Properties
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                CRM
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600">
                WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-sm font-medium text-gray-600 hover:text-blue-600">
                Login
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                List Property
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search city, locality, or project…"
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-700">
            Search
          </button>
        </div>

        {/* Map + Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-[500px] rounded-lg overflow-hidden shadow border border-gray-200">
            <MapContainer center={DEFAULT_CENTER} zoom={13} className="w-full h-full">
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
              />
              <Marker position={DEFAULT_CENTER}>
                <Popup>Sample Property</Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Filters</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600" /> Sale
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600" /> Rent
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600" /> PG / Hostel
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600" /> Commercial
                </label>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-blue-50 text-left">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <span>Contact Agent</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-blue-50 text-left">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                  <span>WhatsApp Agent</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
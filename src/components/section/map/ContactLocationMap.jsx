"use client";
import { useState } from "react";

export default function ServiceAreaMap({ agent }) {
  // 1. Fallback data in case the agent object is missing fields
  const locations = agent?.serviceArea || [
    { id: 1, name: "Manhattan", lat: 40.7831, lng: -73.9712 },
    { id: 2, name: "Brooklyn", lat: 40.6782, lng: -73.9442 },
    { id: 3, name: "Queens", lat: 40.7282, lng: -73.7949 },
  ];

  const [activeLocation, setActiveLocation] = useState(locations[0]);

  // 2. Function to generate Google Maps URL based on coords
  // Using 'place' mode or 'view' mode
  const getMapUrl = (loc) => {
    return `https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${loc.lat},${loc.lng}&zoom=12&maptype=roadmap`;
    
    // For a NO-API Key version (using standard Search URL):
    // return `https://maps.google.com/maps?q=${loc.lat},${loc.lng}&z=12&output=embed`;
  };

  return (
    <section className="py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
    
        {/* Location Pills */}
        <div className="flex flex-wrap gap-3">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActiveLocation(loc)}
              className={`px-6 py-2 rounded-full border text-sm font-semibold transition-all duration-300 ${
                activeLocation.id === loc.id
                  ? "bg-primary text-white border-primary shadow-md"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-full h-[450px] rounded-[32px] overflow-hidden border border-gray-100 shadow-sm group">
        {/* Visual Map Controls */}
        <div className="absolute top-6 left-6 flex flex-col gap-2 z-10 pointer-events-none md:pointer-events-auto">
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 text-gray-700">
             <span className="text-xl">⛶</span>
          </button>
          <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden">
            <button className="w-10 h-10 flex items-center justify-center border-b border-gray-100 hover:bg-gray-50 text-xl text-gray-700">+</button>
            <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 text-xl text-gray-700">−</button>
          </div>
        </div>

        {/* The Map Iframe */}
        <iframe
          title="Service Area Map"
          src={`https://maps.google.com/maps?q=${activeLocation.lat},${activeLocation.lng}&z=13&output=embed`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          className="grayscale-[10%] contrast-[1.05] brightness-[1.02] transition-opacity duration-500"
        ></iframe>

        {/* Bottom Left Badge (Matching your project style) */}
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Region</p>
            <p className="text-sm font-bold text-primary">{activeLocation.name}</p>
        </div>
      </div>
    </section>
  );
}
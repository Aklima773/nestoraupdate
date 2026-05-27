"use client";
import { useState } from "react";



export default function ServiceAreaMap({agent}) {
    const locations = agent?.serviceArea || [];
  const [activeLocation, setActiveLocation] = useState(locations[0].id);

  return (
    <section className="py-12">
      {/* Header Container */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-[#001c3d]">Service Area</h2>
        
        {/* Location Pills */}
        <div className="flex flex-wrap gap-3">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActiveLocation(loc.id)}
              className={`px-6 py-2 rounded-full border text-sm font-semibold transition-all duration-300 ${
                activeLocation === loc.id
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#001c3d] hover:text-[#001c3d]"
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-[450px] rounded-[32px] overflow-hidden border border-gray-100 shadow-sm">
        {/* Map Controls Overlay (Visual Only) */}
        <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors">
             <span className="text-xl font-medium text-gray-700">⛶</span>
          </button>
          <div className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden">
            <button className="w-10 h-10 flex items-center justify-center border-b border-gray-100 hover:bg-gray-50 text-xl text-gray-700">+</button>
            <button className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 text-xl text-gray-700">−</button>
          </div>
        </div>

        {/* Integration: Replace the <iframe> with your Google Maps or Leaflet implementation */}
        <iframe
          title="Service Area Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105738.28581602166!2d-118.47463768228514!3d34.08605273934374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1714567890123!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-[20%] contrast-[1.1]"
        ></iframe>
      </div>
    </section>
  );
}
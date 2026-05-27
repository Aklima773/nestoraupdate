'use client'
import React, { useState } from 'react';

import { 
  MdSchool, 
  MdLocalHospital, 
  MdShoppingBag, 
  MdRestaurant, 
  MdDirectionsBus, 
  MdPark, 
  MdBusinessCenter, 
  MdFitnessCenter 
} from 'react-icons/md';
import Image from 'next/image';
import { findNeighboorData } from '@/lib/demoData/findNeighboorData';

const NearbyMap = ({location}) => {

  const brooklynData = findNeighboorData.find(item => item.id === location.id);
  const schools = brooklynData?.nearby?.schools || [];
  
  const categories = [
    { id: 'schools', label: 'Schools', icon: <MdSchool /> },
    { id: 'hospitals', label: 'Hospitals & Clinics', icon: <MdLocalHospital /> },
    { id: 'shopping', label: 'Shopping & Malls', icon: <MdShoppingBag /> },
    { id: 'restaurants', label: 'Restaurants & Cafés', icon: <MdRestaurant /> },
    { id: 'transit', label: 'Transit & Metro', icon: <MdDirectionsBus /> },
    { id: 'parks', label: 'Parks & Recreation', icon: <MdPark /> },
    { id: 'business', label: 'Business & Offices', icon: <MdBusinessCenter /> },
    { id: 'gyms', label: 'Gyms & Fitness', icon: <MdFitnessCenter /> },
  ];

  const [activeCategory, setActiveCategory] = useState('schools');

  return (
    <div className="bg-[#050B16] min-h-screen p-8 text-white font-sans">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#1E3A8A] opacity-90">What's nearby</h1>
        <h2 className="text-4xl font-bold text-[#1E3A8A]">Brooklyn, New York</h2>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
              activeCategory === cat.id
                ? 'bg-[#0061FF] border-[#0061FF] text-white'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="text-xl">{cat.icon}</span>
            <span className="text-sm font-medium">{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-[600px]">
        {/* Left Sidebar: List of Schools */}
        <div className="w-full lg:w-1/3 bg-white rounded-3xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-800">
              Schools in Brooklyn, New York
            </h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {schools.map((school) => (
              <div 
                key={school.id} 
                className="flex gap-4 p-3 rounded-2xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100 cursor-pointer group"
              >
                <div className="w-20 h-20 relative rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
                  <Image
                    src={school.img} 
                    alt={school.name} 
                    fill
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-gray-900 leading-tight group-hover:text-[#0061FF]">
                    {school.name}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    {school.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section: Map Placeholder */}
        <div className="flex-1 bg-gray-200 rounded-3xl relative overflow-hidden">
          {/* Mock Map UI Elements */}
          <div className="absolute inset-0 bg-blue-50 flex items-center justify-center">
             <p className="text-gray-400 italic font-medium">Interactive Map View Implementation Here</p>
             {/* You can wrap your Google Maps / Leaflet component here */}
          </div>

          {/* Zoom Controls Mockup */}
          <div className="absolute left-4 top-4 flex flex-col gap-2">
             <button className="w-10 h-10 bg-white rounded shadow-md text-gray-600 font-bold">+</button>
             <button className="w-10 h-10 bg-white rounded shadow-md text-gray-600 font-bold">-</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default NearbyMap;
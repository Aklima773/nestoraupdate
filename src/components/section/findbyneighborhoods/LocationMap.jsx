'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import Title from '@/components/title/Title';
import { mappingToggleData } from '@/lib/demoData/mappingToggleData';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Dynamic imports for Map components to prevent SSR errors
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false });

const LocationMap = ({ location }) => {
    const { name } = location || {};
    const [activeTab, setActiveTab] = useState(1);

    const activeCategory = useMemo(() => {
        return mappingToggleData.find(item => item.id === activeTab);
    }, [activeTab]);

    const brooklynCenter = [40.6782, -73.9442];

    // FUNCTION: Create a custom circular image marker
    const createCustomIcon = (imgData) => {
        // Next.js imports return an object, so we use .src
        const imgSrc = imgData?.src || imgData;

        return L.divIcon({
            className: "custom-image-marker", // Custom class for styling
            html: `
                <div class="marker-container">
                    <img src="${imgSrc}" alt="location" />
                    <div class="marker-pin"></div>
                </div>
            `,
            iconSize: [50, 50],
            iconAnchor: [25, 50], // Anchor at the bottom center
            popupAnchor: [0, -50]  // Popup opens above the image
        });
    };

    return (
        <section className='container mx-auto px-4 py-10'>
            <div className='header'>
                <Title>What's nearby <br /> {name || "Brooklyn, New York"}</Title>
            </div>

            {/* Toggle Buttons */}
            <div className='toggle-buttons flex items-center gap-2.5 mt-7.5 overflow-x-auto no-scrollbar'>
                {mappingToggleData.map((data) => {
                    const Icon = data.icon;
                    const isActive = activeTab === data.id;

                    return (
                        <button 
                            key={data.id}
                            onClick={() => setActiveTab(data.id)}
                            className={`flex items-center py-2.5 px-4 rounded-[32px] border border-base-200 gap-2.5 text-base font-medium transition-all whitespace-nowrap
                                ${isActive ? 'bg-primary text-white' : 'bg-white text-gray-500'}`}
                        >
                            <span className={isActive ? 'text-white' : 'text-primary'}><Icon /></span>
                            {data.name}
                        </button>
                    )
                })}
            </div>

            <div className='mapping-container flex flex-col lg:flex-row gap-6 mt-8 h-[650px]'>
                
                {/* Left Side: List Panel */}
                <div className='left-side w-full lg:w-[380px] bg-white rounded-[32px] p-8 flex flex-col shadow-sm border'>
                    <h3 className="text-[#010B13] text-xl font-bold mb-6">
                        {activeCategory?.name} in {name || "Brooklyn"}
                    </h3>
                    
                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4">
                        {activeCategory?.options?.map((option) => (
                            <div 
                                key={option.id} 
                                className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:border-blue-100 hover:bg-blue-50/30 transition-all group cursor-pointer"
                            >
                                <div className="w-16 h-16 relative flex-shrink-0 rounded-xl overflow-hidden">
                                    <Image 
                                        src={option.img} 
                                        alt={option.title} 
                                        fill 
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <h4 className="text-sm font-bold text-[#010B13] group-hover:text-primary transition-colors">
                                        {option.title}
                                    </h4>
                                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                        {option.des}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Map with Image Markers */}
                <div className='map flex-1 bg-slate-100 rounded-[32px] overflow-hidden relative border'>
                    <MapContainer 
                        center={brooklynCenter} 
                        zoom={12} 
                        scrollWheelZoom={true}
                        style={{ height: '100%', width: '100%' }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='&copy; OpenStreetMap contributors'
                        />
                        
                        {activeCategory?.options?.map((option) => (
                            option.lat && option.lng && (
                                <Marker 
                                    key={option.id} 
                                    position={[option.lat, option.lng]}
                                    // Use the custom icon generator
                                    icon={createCustomIcon(option.img)} 
                                >
                                    <Popup>
                                        <div className="text-center p-1">
                                            <div className="font-bold text-sm mb-1">{option.title}</div>
                                            <div className="text-[10px] text-gray-500 leading-tight">{option.des}</div>
                                        </div>
                                    </Popup>
                                </Marker>
                            )
                        ))}
                    </MapContainer>
                </div>
            </div>

            {/* STYLING FOR CUSTOM MARKERS */}
            <style jsx global>{`
                .custom-image-marker {
                    background: transparent !important;
                    border: none !important;
                }
               .marker-container {
    position: relative;
    width: 40px;  /* Match the iconSize above */
    height: 40px; /* Match the iconSize above */
    border: 2px solid white; /* Thinner border for smaller icon */
    border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s ease-in-out;
}

.marker-pin {
    position: absolute;
    bottom: -8px; /* Slightly higher for smaller icon */
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 8px solid white;
}
                .marker-container:hover {
                    transform: scale(1.1);
                    z-index: 1000 !important;
                }
                .marker-container img {
                    width: 60%;
                    height: 60%;
                    object-fit: cover;
                    border-radius: 50%;
                }
                /* The little pointer triangle below the circle */
               
                /* Keep your existing scrollbar styles */
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #1E40AF; border-radius: 10px; }
            `}</style>
        </section>
    );
};

export default LocationMap;
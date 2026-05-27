'use client'
import React from 'react';
import { recentlyViewedData } from '@/lib/demoData/listingCardData';
import Image from 'next/image';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { RiArrowGoBackLine } from 'react-icons/ri';

const ListingMap = () => {
  return (
    <div className="relative w-full h-[calc(100vh-100px)] rounded-[16px] overflow-hidden">

      {/* Map placeholder - replace with actual map (Mapbox / Google Maps) */}
      <div className="w-full h-full bg-[#E8EFF5] relative">
        <Image
          src="/assets/map-placeholder.png"
          alt="Map"
          fill
          className="object-cover"
        />

        {/* Zoom Controls */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
          <button className="w-8 h-8 bg-white rounded shadow flex items-center 
                            justify-center hover:bg-gray-50 transition-colors">
            <FiPlus size={16} className="text-[#374151]" />
          </button>
          <button className="w-8 h-8 bg-white rounded shadow flex items-center 
                            justify-center hover:bg-gray-50 transition-colors">
            <FiMinus size={16} className="text-[#374151]" />
          </button>
        </div>
      </div>

      {/* Recently Viewed Sidebar */}
      <RecentlyViewed />
    </div>
  );
};

/* ── Recently Viewed Panel ── */
const RecentlyViewed = () => {
  return (
    <div className="absolute right-0 top-0 h-full w-[72px] bg-white 
                   border-l border-[#E8ECF9] flex flex-col items-center 
                   py-4 gap-4 z-20">

      {/* Back icon */}
      <div className="flex flex-col items-center gap-1 mb-2">
        <button className="w-10 h-10 flex items-center justify-center 
                          hover:bg-gray-50 rounded-full transition-colors">
          <RiArrowGoBackLine size={18} className="text-[#374151]" />
        </button>
        <span className="text-[9px] text-[#374151] font-medium text-center leading-tight">
          Recently<br />Viewed
        </span>
      </div>

      {/* Thumbnails */}
      {recentlyViewedData.map((item, index) => (
        <button
          key={index}
          className="w-[52px] h-[52px] relative rounded-[8px] overflow-hidden 
                    border border-[#E8ECF9] flex-shrink-0
                    hover:border-primary transition-colors duration-200"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="52px"
          />
        </button>
      ))}
    </div>
  );
};

export default ListingMap;
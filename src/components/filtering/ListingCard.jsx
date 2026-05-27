'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import Saleboltbadge from '@/components/badge/Saleboltbadge';
import LocationIcon from '../../../public/assets/icons/findPerfectProperty/LocationIcon';
import BedroomsIcon from '../../../public/assets/icons/superLuxury/BedroomsIcon';
import ShowerIcon from '../../../public/assets/icons/superLuxury/ShowerIcon';
import ScreenShotsIcon from '../../../public/assets/icons/superLuxury/ScreenShotsIcon';
import FavouriteIcon from '../../../public/assets/icons/handpicked-card/FavouriteIcon';
import SuffleIcon from '../../../public/assets/icons/handpicked-card/SuffleIcon';
import BookmarkIcon from '../../../public/assets/icons/handpicked-card/BookmarkIcon';
import RightArrowPrimary from '../../../public/assets/icons/navbar_icons/RightArrowPrimary';

const ListingCard = ({ data, viewMode }) => {
  // Two card variants based on data
  const isViewDetails = data.variant === 'view-details';

  return (
    <div
      className={`
        bg-white rounded-[20px] border border-[#E8ECF9] 
        shadow-[0px_4px_24px_0px_#0D171B08] overflow-hidden
        ${viewMode === 'list' ? 'flex gap-4' : 'flex flex-col'}
      `}
    >
      {/* ── IMAGE SECTION ── */}
      <div
        className={`
          relative overflow-hidden group flex-shrink-0
          ${viewMode === 'list' ? 'w-[200px] h-full' : 'w-full h-[185px]'}
        `}
      >
        <Swiper
          modules={[Navigation, Pagination]}
          loop={true}
          speed={500}
          navigation={{
            nextEl: `.listing-next-${data.id}`,
            prevEl: `.listing-prev-${data.id}`,
          }}
          pagination={{ clickable: true }}
          className="h-full w-full listing-swiper"
        >
          {data.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-[185px]">
                <Image
                  src={img}
                  alt={`${data.title} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Prev Arrow */}
        <button
          className={`listing-prev-${data.id}
            absolute left-2 top-1/2 -translate-y-1/2 z-20
            opacity-0 group-hover:opacity-100 transition-opacity duration-200
            flex items-center justify-center`}
        >
          <IoIosArrowBack size={20} className="text-white drop-shadow-md" />
        </button>

        {/* Next Arrow */}
        <button
          className={`listing-next-${data.id}
            absolute right-2 top-1/2 -translate-y-1/2 z-20
            opacity-0 group-hover:opacity-100 transition-opacity duration-200
            flex items-center justify-center`}
        >
          <IoIosArrowForward size={20} className="text-white drop-shadow-md" />
        </button>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-15 
                       transition-opacity duration-300 z-10 pointer-events-none" />

        {/* Badge */}
        {data.badge && (
          <div className="absolute top-[10px] left-[10px] z-20">
            <Saleboltbadge bg='base-100' text='accent' color='text-primary'>
              {data.badge}
            </Saleboltbadge>
          </div>
        )}

        {/* Favourite (top-right) - only for view-details variant */}
        {isViewDetails && (
          <button className="absolute top-[10px] right-[10px] z-20 
                            w-[32px] h-[32px] bg-white rounded-full 
                            flex items-center justify-center shadow-sm
                            hover:scale-110 transition-transform duration-200">
            <FavouriteIcon width={16} height={15} color="text-[#4B5563]" />
          </button>
        )}
      </div>

      {/* ── CONTENT SECTION ── */}
      <div className="p-4 flex flex-col gap-3 flex-1">

        {/* Title + Arrow (only for action-buttons variant) */}
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-2">
            <h3 className="text-[15px] font-bold text-[#1A1A1A] leading-[120%]">
              {data.title}
            </h3>
            <p className="flex items-center gap-1.5 text-[#6B7280] text-xs 
                         font-medium mt-1.5 leading-[140%]">
              <LocationIcon width={13} height={14} />
              {data.location}
            </p>
          </div>

          {/* Arrow icon - only for action-button variant */}
          {!isViewDetails && (
            <div className="w-[36px] h-[36px] border border-[#E8ECF9] rounded-full 
                           flex items-center justify-center flex-shrink-0">
              <RightArrowPrimary width={18} height={18} />
            </div>
          )}
        </div>

        {/* Stats: Bed / Bath / Sqft */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <BedroomsIcon width={16} height={12} />
            <span className="text-[#6B7280] text-xs font-medium">{data.bed}</span>
          </div>
          <div className="h-[12px] w-px bg-[#E8ECF9]" />
          <div className="flex items-center gap-1">
            <ShowerIcon width={13} height={14} />
            <span className="text-[#6B7280] text-xs font-medium">{data.bath}</span>
          </div>
          <div className="h-[12px] w-px bg-[#E8ECF9]" />
          <div className="flex items-center gap-1">
            <ScreenShotsIcon width={13} height={13} />
            <span className="text-[#6B7280] text-xs font-medium">{data.sqf}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#E8ECF9]" />

        {/* Price + Buttons */}
        <div className="flex items-center justify-between">

          {/* Price */}
          <div className="flex items-end gap-1">
            <span className="text-[18px] font-bold text-[#1A1A1A] leading-[109%]">
              {data.price}
            </span>
            {data.priceType === 'monthly' && (
              <span className="text-xs font-medium text-[#6B7280]">/mo</span>
            )}
          </div>

          {/* Action buttons - variant 1: icon buttons */}
          {!isViewDetails && (
            <div className="flex items-center gap-1.5">
              <button className="w-[28px] h-[28px] border border-[#E8ECF9] rounded-full 
                                flex justify-center items-center 
                                hover:bg-[#F3F4F6] transition-colors duration-200">
                <FavouriteIcon width={14} height={13} color="text-[#4B5563]" />
              </button>
              <button className="w-[28px] h-[28px] border border-[#E8ECF9] rounded-full 
                                flex justify-center items-center 
                                hover:bg-[#F3F4F6] transition-colors duration-200">
                <SuffleIcon width={14} height={12} color="text-[#4B5563]" />
              </button>
              <button className="w-[28px] h-[28px] border border-[#E8ECF9] rounded-full 
                                flex justify-center items-center 
                                hover:bg-[#F3F4F6] transition-colors duration-200">
                <BookmarkIcon width={10} height={13} color="text-[#4B5563]" />
              </button>
            </div>
          )}

          {/* Action button - variant 2: View Details */}
          {isViewDetails && (
            <button className="text-sm font-semibold text-[#1A1A1A] 
                              border border-[#E8ECF9] rounded-[8px] 
                              px-4 py-2 hover:bg-[#F3F4F6] 
                              transition-colors duration-200">
              View Details
            </button>
          )}

        </div>
      </div>
    </div>
  );
};

export default ListingCard;
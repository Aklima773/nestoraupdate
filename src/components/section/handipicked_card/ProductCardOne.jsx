'use client';
import Saleboltbadge from '@/components/badge/Saleboltbadge';
import Image from 'next/image';
import React, { useRef } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper, SwiperSlide } from 'swiper/react';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import BedroomsIcon from '../../../../public/assets/icons/superLuxury/BedroomsIcon';
import ShowerIcon from '../../../../public/assets/icons/superLuxury/ShowerIcon';
import ScreenShotsIcon from '../../../../public/assets/icons/superLuxury/ScreenShotsIcon';
import FavouriteIcon from '../../../../public/assets/icons/handpicked-card/FavouriteIcon';
import SuffleIcon from '../../../../public/assets/icons/handpicked-card/SuffleIcon';
import BookmarkIcon from '../../../../public/assets/icons/handpicked-card/BookmarkIcon';
import { cardData } from '@/lib/demoData/cardData';
import LocationIcon from '../../../../public/assets/icons/findPerfectProperty/LocationIcon';

<<<<<<< HEAD
const ProductCardOne = ({cardData=[], limit = cardData.length , className=""}) => {
const displayData = cardData.slice(0, limit);
=======
const ProductCardOne = () => {

>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
    const swiperRef = useRef(null);

    return (
      <>
<<<<<<< HEAD
       <div className={`card-container  ${className}`}>
              {displayData.map((data, index) => (
=======
       <div className="card-container mt-15 grid grid-cols-2 md:grid-cols-4 gap-[30px]">
              {cardData.map((data, index) => (
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <div key={index} className="card">

                <div className="card bg-base-100 w-[408px] h-[484px] rounded-[24px] border-1 border-base-200 p-[10px] shadow-[0px_4px_40px_0px_#0D171B0D] relative">

            <div className="relative w-[388px] h-[270px] rounded-[16px] overflow-hidden group">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
           
                speed={600}
                  navigation={{
                  nextEl: `.next-${index}`,
                  prevEl: `.prev-${index}`,
                }}
                  pagination={{
              clickable: true,
              dynamicBullets: true,
              el: `.pagination-${index}`,  
                bulletClass: "swiper-pagination-bullet",
                bulletActiveClass: "swiper-pagination-bullet-active",
            }}
                className="h-full w-full slider-card"
              >
                {data.images.map((img, imgIndex) => (
                  <SwiperSlide key={imgIndex}>
                    <figure className="w-[388px] h-[270px] relative">
                      <Image
                        src={img}
                        alt={`${data.title} ${imgIndex + 1}`}
                       fill
                        className="object-cover  rounded-[16px]"
                        sizes="388px"
                      />
                    </figure>
                  </SwiperSlide>
                ))}
              </Swiper>


<<<<<<< HEAD
=======
                     {/*  LEFT ARROW */}
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
              <button className={`prev-${index} absolute left-2 top-1/2 -translate-y-1/2  flex items-center justify-center z-20 cursor-pointer transition-all duration-300 group`} 
               onClick={() => swiperRef.current?.slidePrev()}>
                <IoIosArrowBack size={24}  className="text-base-100 " />
              </button>

<<<<<<< HEAD
            
=======
              {/*  RIGHT ARROW */}
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
              <button className={`next-${index} absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center z-20 cursor-pointer transition-all duration-300 group`} 
              onClick={() => swiperRef.current?.slideNext()}>
                <IoIosArrowForward size={24} className="text-base-100 " />
              </button>

                        <div className={`pagination-${index} absolute  bottom-3  left-1/2 -translate-x-1/2 flex gap-1.5 z-20 pt-3`}>
<<<<<<< HEAD
          
=======
            {/* Dots will appear here automatically */}
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
          </div>
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-10 rounded-[16px] pointer-events-none"></div>

<div className="badge-featured absolute top-[10px] left-[10px] z-20">
  <Saleboltbadge className={""} bg='base-100' text='accent' color='text-primary'>Featured</Saleboltbadge>
</div>
            </div>


<div className="content-container w-full h-[full] p-5">
  <div className="card-content  flex justify-between items-end">
      <div className="content items-left text-left">
    <h2 className="title text-lg font-bold leading-[109%] tracking-[0px] whitespace-nowrap">{data.title}</h2>
    <p className='text-neutral text-sm font-medium leading-[140%] tracking-[0px] flex items-center gap-[8px] mt-2'> <span><LocationIcon width={17} height={18}/></span>{data.location}</p>
  </div>
         <div className="arrow-sign ">
                                  <div className="arrow-icon w-[48px] h-[48px] bg-base-100 border-base-200 border-1 rounded-[45px] flex items-center justify-center">
                                         <RightArrowPrimary width={24} height={24}/>
                                     </div>
            </div>
</div>

   <div className="quantity-details w-[294px] flex justify-between items-center text-base-100 my-5">
            <div className="bedrooms flex  justify-between items-center gap-[5px]">
                <BedroomsIcon width={19} height={14} color='text-neutral'/>
                <p className='text-neutral text-[14px] font-medium leading-[140%] tracking-[0px]'>{data.bed}</p>
            </div>

              <div className="vertical-divider h-[16px] w-px bg-base-200 mx-5"></div>

             <div className="bathrooms flex justify-between items-center gap-[5px] ">
                  <ShowerIcon width={15} height={16} color='text-neutral'/>
                <p className='text-neutral text-[14px] font-medium'>{data.bath}</p>
            </div>

            <div className="vertical-divider h-[16px] w-px bg-base-200 mx-5"></div>

             <div className="sq-ft flex justify-between items-center gap-[5px]">
              <ScreenShotsIcon width={16} height={16} color='text-neutral'/>
                <p className='text-neutral text-[14px] font-medium'>{data.sqf}</p>
            </div>

        

      
        </div>

          <div className=" h-px w-full bg-base-200"></div>

          <div className="price-buttons flex justify-between items-center mt-5">

            <div className="price flex justify-between items-end gap-[5px] ">
                <h1 className='text-[22px] font-bold tracking-[0%] leading-[109%]'>{data.price} </h1>
                <span className='text-[14px] font-medium tracking-[0px] leading-[140%]'> /mo</span>
            </div>

            <div className="buttons flex justify-between items-center gap-[5px]">

                <div className="favourite w-[32px] h-[32px] border-1 border-base-200 rounded-full flex justify-center items-center ">

                    <FavouriteIcon width={17} height={16} color="text-[#4B5563]"/>

                </div>
                <div className="shuffle w-[32px] h-[32px] border-1 border-base-200 rounded-full flex justify-center items-center ">
                     <SuffleIcon width={17} height={15} color='text-[#4B5563]'/>

                </div>
                <div className="bookmark w-[32px] h-[32px] border-1 border-base-200 rounded-full flex justify-center items-center ">
                     <BookmarkIcon width={12} height={16} color='text-[#4B5563]'/>

                </div>

            </div>
          </div></div>

</div>
            </div>
               ))}
        </div>
      
      </>
    );
};

export default ProductCardOne;
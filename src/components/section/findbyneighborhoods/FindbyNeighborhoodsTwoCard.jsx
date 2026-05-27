import Image from 'next/image';
import React, { useRef } from 'react';
import Swiper from 'swiper';
import { SwiperSlide } from 'swiper/react';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import { findNeighboorData } from '@/lib/demoData/findNeighboorData';
import Link from 'next/link';
import { Pagination } from 'swiper/modules';

const FindbyNeighborhoodsTwoCard = () => {
   const swiperRef = useRef(null)
    return (
           <div className="card-container mt-15 grid grid-cols-2 md:grid-cols-4 gap-[30px]">

                  <Swiper
        modules={[Navigation, Pagination]}
        
        slidesPerView={4}
        loop={true}
        pagination={{
      clickable: true,
      dynamicBullets: false,
     
      el: '.custom-pagination-left',
    }}
        className="h-full w-full rounded-[24px]"
        onSwiper={(swiper) => {swiperRef.current = swiper }}
      >



    
                      {findNeighboorData.map((data, index) => (

                          <SwiperSlide key={index} >

                                                   <Link 
  href={{
    pathname: `/neighborhoods/${data.slug || index}`,
    query: { name: data.name }
  }} 
  key={index}
>                
                    <div key={index} className="card">
                        <div className="card bg-base-100 w-[412px] h-[604px] rounded-[24px] border-1 border-base-200 p-[10px] relative">

                            <div className="image-container w-full h-[450px] rounded-[14px]">
  <figure className="w-full h-full">
            <Image
              src={data.img}
              alt="Shoes"
              width={392}
              height={450}
              className="" />
          </figure>
                            </div>
        


        <div className="card-content flex justify-between items-center w-full h-[134px] px-[15px] pt-[15px]">
              <div className="content items-left text-left">
                <div className="name flex items-center">
              <h2 className="name text-[22px] font-bold leading-[100%] tracking-[-2%] text-accent">{data.name}</h2>
                </div>
           
            <p className='text-neutral text-[16px] font-medium leading-[160%] tracking-[0px] mt-[4px]'>{data.des}</p>
          </div>
                 <div className="arrow-sign">
                                          <div className="arrow-icon w-[48px] h-[48px] bg-base-100 border-base-200 border-1 rounded-[24px] flex items-center justify-center">
                                                 <RightArrowPrimary/>
                                             </div>
                    </div>
        </div>
        
    
        
                <div className="rating-container w-full px-[15px]">
                      <div className=" h-px w-[366px] bg-base-200 mt-[15px] "></div>

       
        
                </div>
   
        
        </div>
                    </div>

                      </Link> 
                          </SwiperSlide>
                       ))}

                         </Swiper>
                </div>
        
    );
};

export default FindbyNeighborhoodsTwoCard;
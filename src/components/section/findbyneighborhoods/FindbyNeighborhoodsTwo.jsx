'use client'
import React, { useRef } from 'react';
import Image from 'next/image';

import ArrowIconPrimary from '../../../../public/assets/icons/trustedProfessionals/ArrowIconPrimary';
import ArrowIconWhite from '../../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import { Swiper, SwiperSlide } from 'swiper/react';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import { findNeighboorData } from '@/lib/demoData/findNeighboorData';
import { Navigation, Pagination } from 'swiper/modules';
import Link from 'next/link';
import Title from '@/components/title/Title';


const FindbyNeighborhoodsTwo = () => {
        const swiperRef = useRef(null);
    return (
      <>

      <section className='find-neighborhood-container w-full overflow-hidden relative' >
        <div className="absolute left-0 top-0 bottom-0 z-20 bg-base-100 w-[calc((100vw-1720px)/2)] hidden 2xl:block" />
                <div className="find-neighborhood-container-name-button w-[1720px] mx-auto flex justify-between items-end relative z-30">
            <div className="name">
                  <Title>Find by<br/> Neighborhoods</Title>
            </div>
                 <div className="all-categories-button">
                    <div className="buttons-container flex justify-between items-center gap-[10px]">
                     
                        <div 
                            className="arrow-icon w-[60px] h-[60px] bg-base-100 border-1 border-base-200 rounded-[45px] flex items-center justify-center cursor-pointer hover:bg-base-200 transition-colors"
                            onClick={() => swiperRef.current?.slidePrev()}
                        >
                            <ArrowIconPrimary />
                        </div>
                        
              
                        <div 
                            className="arrow-icon w-[60px] h-[60px] bg-primary rounded-[45px] flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors"
                            onClick={() => swiperRef.current?.slideNext()}
                        >
                            <ArrowIconWhite />
                        </div>
                    </div>
                </div>
            </div>

   
       
            <div className="card-container mt-15 w-full 2xl:pl-[calc((100vw-1720px)/2)] overflow-hidden relative z-10">

            
                <Swiper
                    modules={[Navigation, Pagination]}
                    slidesPerView={'auto'} 
                    spaceBetween={30} 
                    loop={true}
               
                    onBeforeInit={(swiper) => { swiperRef.current = swiper }}
                    className="h-full w-full rounded-[24px] !overflow-visible"
                >
                    {findNeighboorData.map((data, index) => (
                        <SwiperSlide key={index} className='!w-[375px]'>
                                                                            <Link
  href={{
    pathname: `/neighborhoods/${data.slug || index}`,
    query: { name: data.name }
  }} 
  key={index}
>  
                            <div className="group card bg-base-100 w-[375px] h-[498px] rounded-[16px] relative flex flex-col ">
                                
                                <div className="image-container w-full h-full rounded-[16px] py-6 px-8 overflow-hidden relative">
                                    <Image
                                        src={data.img}
                                        alt={data.name}
                                        fill
                                        className="object-cover" 
                                    />
                                </div> 

                      <div 
                                    className="absolute inset-0 rounded-[16px]"
                                    style={{ background: 'linear-gradient(323.39deg, rgba(0, 0, 0, 0) 42.33%, rgba(0, 0, 0, 0.5) 96.57%)' }}
                                ></div>
                              
                                    <div className="content items-left text-left absolute left-[32px] top-[24px] ">
                                        <div className="name flex items-center">
                                            <h2 className="name text-[28px] font-bold leading-[140%] tracking-[-1.5px%] text-accent text-base-100">{data.name}</h2>
                                         
                                        </div>
                                        <p className='text-[#E6F0FF] text-[16px] font-medium leading-[160%] tracking-[0px] mt-[4px]'>{data.des}</p>
                                    </div>

            <button className='flex justify-between items-center absolute bottom-[24px] left-[32px] group/btn '>

                           <div className={`button h-[48px] bg-base-200 rounded-[34px] flex justify-center items-center transition-all duration-300 
    max-w-0 opacity-0 group-hover/btn:max-w-[196px] group-hover/btn:opacity-100 group-hover/btn:px-[30px] overflow-hidden cursor-pointer`}>

                            <p className={`font-bold text-[16px] text-primary  leading-[109%] tracking-[-1%] whitespace-nowrap`}>See all Properties</p>
            
                            </div>

                                    <div className="arrow-sign ">
                                        <div className="arrow-icon w-[48px] h-[48px] bg-base-200 border-base-200 border-1 rounded-[24px] flex items-center justify-center cursor-pointer">
                                            <RightArrowPrimary />
                                        </div>
                                    </div>

                                    </button>
                                </div>

                           </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

      </section>
      
      
      </>
    );
};

export default FindbyNeighborhoodsTwo;
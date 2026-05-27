'use client'
import React, { useRef } from 'react';
import Title from '@/components/title/Title';
import ArrowIconWhite from '../../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import ArrowIconPrimary from '../../../../public/assets/icons/trustedProfessionals/ArrowIconPrimary';
import Image from 'next/image';
import EditorBadge2 from '@/components/badge/EditorBadge2';
import VerifiedIcon from '../../../../public/assets/icons/trustedProfessionals/VerifiedIcon';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import StarGoldIcon from '../../../../public/assets/icons/trustedProfessionals/StarGoldIcon';
import DotIcon from '../../../../public/assets/icons/trustedProfessionals/DotIcon';
import { trustedProfileData } from '@/lib/demoData/trustedProfileData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css'; // Don't forget to import Swiper CSS!
import 'swiper/css/navigation';
import 'swiper/css/pagination';
<<<<<<< HEAD
import Link from 'next/link';
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

const TrustedProfessionals = () => {
    const swiperRef = useRef(null);

    return (
        <section className='trusted-professionals-container w-full max-w-[1720px] h-auto mx-auto overflow-hidden'>
            <div className="populat-categories-title-button flex justify-between items-end">
                <div className="title">
                    <Title>Trusted<br />professionals</Title>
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

   
       
            <div className="card-container mt-15 w-full">
                <Swiper
                    modules={[Navigation, Pagination]}
                    
                    slidesPerView={4} 
                    breakpoints={{
                        768: { slidesPerView: 2 }, 
                        1280: { slidesPerView: 4 } 
                    }}
                    spaceBetween={24} 
                    loop={true}
                    onSwiper={(swiper) => { swiperRef.current = swiper }}
                    className="h-full w-full rounded-[24px]"
                >
                    {trustedProfileData.map((data, index) => (
<<<<<<< HEAD
        
                        <SwiperSlide key={index}>
         <Link 
  href={{
    pathname: `/agent/${data.slug || index}`,
    query: { name: data.name }
  }} 
  key={index}
>
                           
=======
                        <SwiperSlide key={index}>
                            {/* Changed fixed width w-[412px] to w-full so it adapts to the SwiperSlide */}
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                            <div className="card bg-base-100 w-[412px] h-[604px] rounded-[24px] border-1 border-base-200 p-[10px] relative flex flex-col">
                                
                                <div className="image-container w-full h-[450px] rounded-[14px] overflow-hidden relative">
                                    <Image
                                        src={data.img}
                                        alt={data.name}
                                        fill
                                        className="object-cover" 
                                    />
                                </div>
<<<<<<< HEAD
                             
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

                                <div className="badge absolute top-[25px] left-[25px] z-10">
                                    <EditorBadge2 className="bg-base-100">{data.badge}</EditorBadge2>
                                </div>

                                <div className="card-content flex justify-between items-center w-full h-[134px] px-[15px] pt-[15px]">
                                    <div className="content items-left text-left">
                                        <div className="title flex items-center">
                                            <h2 className="title text-[22px] font-bold leading-[100%] tracking-[-2%] text-accent">{data.name}</h2>
                                            <span className='ml-[7px]'><VerifiedIcon /></span>
                                        </div>
                                        <p className='text-neutral text-[16px] font-medium leading-[160%] tracking-[0px] mt-[4px]'>{data.designation}</p>
                                    </div>
                                    <div className="arrow-sign">
                                        <div className="arrow-icon w-[48px] h-[48px] bg-base-100 border-base-200 border-1 rounded-[24px] flex items-center justify-center cursor-pointer">
                                            <RightArrowPrimary />
                                        </div>
                                    </div>
                                </div>

                                <div className="rating-container w-full px-[15px]">
                                    <div className="h-px w-full bg-base-200 "></div>
                                    <div className="ratings-listings mt-[10px] mb-[10px]">
                                        <div className="ratings flex justify-start items-center gap-[5px]">
                                            <p className='text-base font-bold text-[#4B5563] ratings-text flex justify-between items-center gap-[5px]'>
                                                {data.star} <span><StarGoldIcon /></span>
                                            </p>
                                            <p className='font-medium text-base ratings-text leading-[160%] tracking-[0px]'>{data.ratings}</p>
                                            <span className='px-[10px]'><DotIcon /></span>
                                            <p className='font-medium text-base leading-[160%] tracking-[0px] text-[#4B5563] ratings-text'>{data.listings}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
<<<<<<< HEAD
                              </Link>
                        </SwiperSlide>
                      
=======
                        </SwiperSlide>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default TrustedProfessionals;
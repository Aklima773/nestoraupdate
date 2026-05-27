'use client';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';


import 'swiper/css';
import 'swiper/css/navigation';

import Image from 'next/image';
import Title from '../title/Title';
import ArrowIconPrimary from '../../../public/assets/icons/trustedProfessionals/ArrowIconPrimary';
import ArrowIconWhite from '../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import StarGold from '../../../public/assets/icons/testimonials/StarGold';
import Semiclone from '../../../public/assets/icons/agent/Semiclone';
import Semiclon2 from '../../../public/assets/icons/agent/Semiclon2';


const Reviews = ({ reviews }) => {
    
    const swiperRef = useRef(null);

    if (!reviews || reviews.length === 0) return null;

    return (
        <section className='trusted-professionals-container overflow-hidden'>
            <div className="populat-categories-title-button flex justify-between items-end">
                <div className="title">
                    <Title text='text-4xl'>Happy Homeowners</Title>
                </div>

                <div className="all-categories-button">
                    <div className="buttons-container flex justify-between items-center gap-[10px]">
                        {/* Custom Prev Button */}
                        <div
                            className="arrow-icon w-[60px] h-[60px] bg-base-100 border border-base-200 rounded-[45px] flex items-center justify-center cursor-pointer hover:bg-base-200 transition-colors"
                            onClick={() => swiperRef.current?.slidePrev()}
                        >
                            <ArrowIconPrimary />
                        </div>

                        {/* Custom Next Button */}
                        <div
                            className="arrow-icon w-[60px] h-[60px] bg-primary rounded-[45px] flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors"
                            onClick={() => swiperRef.current?.slideNext()}
                        >
                            <ArrowIconWhite />
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-container w-full mt-7.5 relative">
                <Swiper
                    modules={[Navigation]}
                    onBeforeInit={(swiper) => {
                        swiperRef.current = swiper;
                    }}
                    slidesPerView={1} 
                    spaceBetween={30}
                    loop={true} 
                    className="mySwiper"
                >
                    {reviews.map((data, index) => (
                        <SwiperSlide key={index}>
                          <div className='flex flex-col items-center reviewbg py-25 px-60 rounded20 relative border border-base-200'>

                            <div className='semiclone flex items-center gap-2.5 absolute left-25'>
                              
                           <Semiclone/>
                           <Semiclone/>
                            </div>
                            
                            <div className='semiclone flex items-center gap-2.5 absolute right-25 bottom-35'>
                              
                           <Semiclon2/>
                           <Semiclon2/>
                           
                            </div>
                            <div className='review'>
                                <p className="text-xl leading-relaxed text-gray-700 text-center">
                                    {data.review}
                                </p>
                            </div>

                            <div className='user-info flex items-center gap-5 mt-10'>
                                <div className='user-image relative w-[60px] h-[60px] rounded-full overflow-hidden'>
                                    <Image 
                                        src={data.userImg} 
                                        alt={data.userName} 
                                        fill 
                                        className='object-cover'
                                    />
                                </div>

                                <div className='flex flex-col items-start gap-2.5'>
                                    <div>
                                        <p className='text-lg tracking-[-2%] leading-[100%] font-bold reviewText'>
                                            {data.userName}, {data.userLocation}
                                        </p>
                                    </div>
                                    <div className='ratings flex items-center gap-2'>
                                        {[...Array(5)].map((_, i) => (
                                            <StarGold key={i} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default Reviews;
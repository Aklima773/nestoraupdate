'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination} from 'swiper/modules';
import { useRef } from 'react';
import Title from '@/components/title/Title';
import { testimonialsData } from '@/lib/demoData/testimonialsData';
import ArrowIconPrimary from '../../../../public/assets/icons/trustedProfessionals/ArrowIconPrimary';
import ArrowIconWhite from '../../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import StarGold from '../../../../public/assets/icons/testimonials/StarGold';
import 'swiper/css';
const Testimonials = () => {
    const swiperRef = useRef(null);


   
    return (
      <>

<<<<<<< HEAD
      <section className='w-full overflow-hidden relative'>
       
         <div className="absolute left-0 top-0 bottom-0 z-20 bg-base-100 w-[calc((100vw-1720px)/2)] hidden 2xl:block" />
        <div className="testimonials-container w-full overflow-hidden">
             <div className="testimonials-title-button max-w-[1720px] mx-auto flex justify-between items-end relative z-30">
=======
      <section>
        <div className="testimonials-container w-[1720px] mx-auto">
             <div className="testimonials-title-button flex justify-between items-end">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <div className="title">
             <Title>Testimonials 
                  <br/>from our valued clients</Title>
            </div>
            <div className="all-categories-button">
            <div className="buttons-container flex justify-between items-center gap-[10px]">
                      <div className="arrow-icon w-[60px] h-[60px] bg-base-100 border-1 border-base-200 rounded-[45px] flex items-center justify-center"  
                      onClick={() => swiperRef.current?.slidePrev()}>
                                         <ArrowIconPrimary />
                                       </div>
                                             <div className="arrow-icon w-[60px] h-[60px] bg-primary rounded-[45px] flex items-center justify-center"  
                                             onClick={() => swiperRef.current?.slideNext()}>
                                         <ArrowIconWhite />
                                       </div>
            </div>
            </div>
        </div>


<<<<<<< HEAD
                <div className="testimonial-card-containar mt-20 w-full 2xl:pl-[calc((100vw-1720px)/2)] relative z-10" style={{ 
=======
                <div className="testimonial-card-containar mt-20 flex justify-between items-center gap-[23px]" style={{ 
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                  
                }}>
             <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          spaceBetween={32}
           slidesPerView={"auto"}
<<<<<<< HEAD
           loop={true}
      onSwiper={(swiper) => {swiperRef.current = swiper }}
       className="h-full w-full testimonial-swiper rounded-[24px] !overflow-visible"
           
=======
        
           loop={true}
       
          breakpoints={{
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 2 },
            1440: { slidesPerView: 2.5 }
          }}
     
       className="testimonial-swiper"
            onSwiper={(swiper) => {swiperRef.current = swiper }}
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        >
            

            {
                testimonialsData.map((data,index)=>{

                    const LogoIcon = data.logoIcon;

                    return(
<<<<<<< HEAD
                       <SwiperSlide key={index} className="!w-[680px]">
=======
                       <SwiperSlide key={index} className="">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

                     <div key={index} className="card w-[680px] h-[419px] rounded-[24px] p-10 card-bg relative">

                <div className="upper-part flex justify-between items-center">
                    <div className="left ">
   <div className="">
        <LogoIcon />
      </div>
                    </div>

                    <div className="right w-[145px] flex flex-col items-start">

                        <div className="star flex  justify-between items-center gap-1">
                            <StarGold/>
                            <StarGold/>
                            <StarGold/>
                            <StarGold/>
                            <StarGold/>
                        </div>

<<<<<<< HEAD
                        <p className="text-[18px] font-medium tracking-[0px] leading-[170%] ">{data.star}</p>
=======
                        <p className='text-[18px] font-medium tracking-[0px] leading-[170%] '>{data.star}</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                        </div>

                    </div>

                     <div className=" h-px w-[600px] bg-base-200 mt-[30px]"></div>

                     <div className="card-centent w-[600px]">

<<<<<<< HEAD
                        <p className="text-[24px] font-medium leading-[160%] text-accent mt-[28px]">{data.description}</p>
                     
                      <p className="mt-[64px] text-[18px] font-medium leading-[170%]  tracking-[0px]"><span className="font-bold">{data.name}</span> {data.speciality}</p>
=======
                        <p className='text-[24px] font-medium leading-[160%] text-accent mt-[28px]'>{data.description}</p>
                     
                      <p className='mt-[64px] text-[18px] font-medium leading-[170%]  tracking-[0px]'><span className='font-bold'>{data.name}</span> {data.speciality}</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                     
                     </div>
                   
                </div>
                </SwiperSlide>

                )})
            }

           
</Swiper>
            </div>
    
        </div>

       
      </section>
      </>
    );
};

export default Testimonials;
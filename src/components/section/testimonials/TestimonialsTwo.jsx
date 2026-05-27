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
import SemicloneIcon from '../../../../public/assets/icons/testimonials/SemicloneIcon';
import Line57 from '../../../../public/assets/icons/testimonials/Line57';
import { testimonialsTwoData } from '@/lib/demoData/testimonialsTwoData';
import Container from '@/components/container/Container';
const TestimonialsTwo = ({className}) => {
    const swiperRef = useRef(null);


   
    return (
      <>

      <section className={`w-full overflow-hidden relative ${className}`}>
    <Container>
         
         <div className="absolute left-0 top-0 bottom-0 z-20 bg-base-100 w-[calc((100vw-1720px)/2)] hidden 2xl:block" />
        <div className="testimonials-container w-full overflow-hidden">
             <div className="testimonials-title-button max-w-[1720px] mx-auto flex justify-between items-end relative z-30">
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


                <div className="testimonial-card-containar mt-20 w-full 2xl:pl-[calc((100vw-1720px)/2)] relative z-10" style={{ 
                  
                }}>
             <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination]}
          spaceBetween={30}
           slidesPerView={"auto"}
           loop={true}
           loopedslides={3}
      onSwiper={(swiper) => {swiperRef.current = swiper }}
       className="h-full w-full testimonial-swiper rounded-[24px] !overflow-visible"
           
        >
            

            {
                testimonialsTwoData.map((data,index)=>{

                    const LogoIcon = data.logoIcon;

                    return(
                       <SwiperSlide key={index} className="!w-[628px]">

                     <div key={index} className="card w-[628px] h-[383px] rounded-[20px] px-10 py-[50px] card-bg relative">

                <div className="card-content w-[519px] flex flex-col justify-start items-start">
                  
   <div className="icon flex items-center justify-center gap-[7.95] ">
        <SemicloneIcon />
        <SemicloneIcon />
      </div>

      <div className="content w-full my-[30px]">
        <p className='text-[24px] font-medium leading-[160%] tracking-[0px] text-accent text-start'>{data.review}</p>
      </div>
                   

   <div className="flex justify-center items-center gap-3">
    <Line57/>

                      <p className="text-[18px] font-semibold leading-[170%]  tracking-[0px] text-neutral"><span className="font-semibold">{data.name},</span> {data.designation}</p>
                     
                     </div>

                    </div>


                  
                   
                </div>
                </SwiperSlide>

                )})
            }

           
</Swiper>
            </div>
    
        </div>
    </Container>

       
      </section>
      </>
    );
};

export default TestimonialsTwo;
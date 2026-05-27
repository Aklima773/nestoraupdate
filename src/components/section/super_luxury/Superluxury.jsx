'use client';
import Image from 'next/image';
import React, { useRef} from 'react';
import profile4 from '../../../../public/assets/badgeimages/profile4.png'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import Saleboltbadge from '@/components/badge/Saleboltbadge';
import { images } from '@/lib/demoData/suparluxury';
import BedroomsIcon from '../../../../public/assets/icons/superLuxury/BedroomsIcon';
import ShowerIcon from '../../../../public/assets/icons/superLuxury/ShowerIcon';
import ScreenShotsIcon from '../../../../public/assets/icons/superLuxury/ScreenShotsIcon';
import ParkingIcon from '../../../../public/assets/icons/superLuxury/ParkingIcon';
import StargoldIcon from '../../../../public/assets/icons/superLuxury/StargoldIcon';
import PhoneIcon from '../../../../public/assets/icons/superLuxury/PhoneIcon';
<<<<<<< HEAD
import EditorBadge from '@/components/badge/EditorBadge';
import LoactionIcon from '../../../../public/assets/icons/footerIcon/LoactionIcon';
import Calender from '../../../../public/assets/icons/superLuxury/Calender';
import Container from '@/components/container/Container';

const Superluxury = ({bgColor="bg-secondary"}) => {
=======
import CalenderIcon from '../../../../public/assets/icons/superLuxury/CalenderIcon';
import EditorBadge from '@/components/badge/EditorBadge';
import LocationIcon from '../../../../public/assets/icons/findPerfectProperty/LocationIcon';
import LoactionIcon from '../../../../public/assets/icons/footerIcon/LoactionIcon';

const Superluxury = () => {
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
   const swiperRef = useRef(null)


  

    return (
<>

<section className=''>
  
<<<<<<< HEAD
<Container className={"container-px"}>
  <div className={`super-luxury-container w-full mx-auto rounded50 py-30 px-12.5  ${bgColor} grid grid-cols-2 items-center gap-25`}>

 <div className="left-side relative h-[600px] flex justify-center">
   <div className="max-w-[830px]">
       <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={17}
        slidesPerView={"auto"}
        centeredSlides={false}
=======
<div className="super-luxury-container w-[1820px] h-[840px] rounded-[50px] py-30 px-12.5 bg-secondary flex justify-between items-start gap-[95px] mx-auto">

 <div className="left-side w-[817px] relative h-[600px]">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={17}
        slidesPerView="auto"
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        loop={true}
        pagination={{
      clickable: true,
      dynamicBullets: false,
        bulletClass: 'my-custom-bullet',  
       bulletActiveClass: 'my-custom-bullet-active',
      el: '.custom-pagination-left',
    }}
        className="h-full w-full rounded-[24px]"
        onSwiper={(swiper) => {swiperRef.current = swiper }}
      >
        {images.map((image, index) => (
<<<<<<< HEAD
          <SwiperSlide key={index} className='!w-[400px]'>
            <div className="h-[600px] w-full relative">
=======
          <SwiperSlide key={index} style={{ width: '400px' }}>
            <div className="h-[600px] w-[400px] relative">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
              <Image 
                src={image.src} 
                alt={image.alt}
                fill 
                className="rounded-[24px] object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
<<<<<<< HEAD
   </div>
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

<div className="custom-pagination-left absolute flex gap-4 items-center z-20  ">
 
</div>
      {/* Arrows */}
      <div 
<<<<<<< HEAD
        className="absolute left-[-40] top-1/2 -translate-y-1/2 w-[60px] h-[60px] bg-base-100 border border-base-200 rounded-full flex items-center justify-center z-20 cursor-pointer hover:bg-primary/70 hover:border-primary transition-all duration-300 shadow-xl"
=======
        className="absolute left-[-30px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] bg-base-100 border border-base-200 rounded-full flex items-center justify-center z-20 cursor-pointer hover:bg-primary/70 hover:border-primary transition-all duration-300 shadow-xl"
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        onClick={() => swiperRef.current?.slidePrev()}
      >
        <FaArrowLeftLong className="text-primary hover:text-base-100" size={18} />
      </div>

      <div 
<<<<<<< HEAD
        className="absolute right-[-25] top-1/2 -translate-y-1/2 w-[60px] h-[60px] bg-primary rounded-full flex items-center justify-center z-20 cursor-pointer hover:bg-primary/70 transition-all duration-300 shadow-xl"
=======
        className="absolute right-[-30px] top-1/2 -translate-y-1/2 w-[60px] h-[60px] bg-primary rounded-full flex items-center justify-center z-20 cursor-pointer hover:bg-primary/70 transition-all duration-300 shadow-xl"
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        onClick={() => swiperRef.current?.slideNext()}
      >
        <FaArrowRightLong className="text-base-100" size={18} />
      </div>
     
    </div>

<<<<<<< HEAD
    <div className="right-side flex  flex-col">

        <div className="button flex  items-center gap-[10px]">
        <EditorBadge className=" border-base-200">Editor's Park</EditorBadge>
=======
    <div className="right-side w-[806px] mt-[17px]">

        <div className="button flex  items-center gap-[10px]">
        <EditorBadge>Editor's Park</EditorBadge>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c


         <Saleboltbadge>For Sale</Saleboltbadge>
        </div>

        <div className="content">
            <h1 className='text-[48px] font-bold tracking-[-2%] leading-[120%] text-base-100'>Super luxury duplex villa.</h1>
            <div className='flex  items-center gap-3 mt-3'>
              <div><LoactionIcon width={14} height={17}  /></div>
         
            <p className='text-base-100 text-[16px] leading-[160%]  flex items-center gap-3'> 1234 Sunset Boulevard, Beverly Hills, CA 90210</p>
               </div>

            <p className='text-[18px] font-regular leading-[160%] text-base-100 w-[682px] mt-5 text-start'>This luxurious 4-bedroom villa in Beverly Hills blends elegant architecture with modern comfort. Enjoy a private garden, infinity pool, and close proximity to <br/>upscale shopping, dining, and top schools.</p>
        </div>

        <div className="quantity-details w-[584px] h-[110px] rounded-[20px] border-1 border-base-100/30 px-5 flex justify-between items-center text-base-100 mt-[30px]">
            <div className="bedrooms flex flex-col justify-between items-start gap-[13px]">
                <span className=''><BedroomsIcon color={"text-primary"}/></span>
<<<<<<< HEAD
                <p className='text-base-100 text-[16px] font-medium leading-[160%] tracking-[0px]'>4 Bedrooms</p>
=======
                <p>4 Bedrooms</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            </div>

              <div className="vertical-divider h-[110px] w-px bg-base-100/30 ml-3"></div>

             <div className="bathrooms flex flex-col justify-between items-start gap-[13px] ">
                  <span className=''><ShowerIcon color={"text-primary"}/></span>
<<<<<<< HEAD
                <p className='text-base-100 text-[16px] font-medium leading-[160%] tracking-[0px]'>5 Bathrooms</p>
=======
                <p>5 Bathrooms</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            </div>

            <div className="vertical-divider h-[110px] w-px bg-base-100/30 ml-3"></div>

             <div className="sq-ft flex flex-col justify-between items-start gap-[13px]">
             <span className=''><ScreenShotsIcon color={"text-primary"}/></span>
<<<<<<< HEAD
                <p className='text-base-100 text-[16px] font-medium leading-[160%] tracking-[0px]'>5000 sq ft</p>
=======
                <p>5000 sq ft</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            </div>

            <div className="vertical-divider h-[110px] w-px bg-base-100/30 ml-3"></div>

             <div className="parking flex flex-col justify-between items-start gap-[13px]">
               <span className=''><ParkingIcon color={"text-primary"}/></span>
<<<<<<< HEAD
                <p className='text-base-100 text-[16px] font-medium leading-[160%] tracking-[0px]'>2 Parking</p>
=======
                <p>2 Parking</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            </div>
        </div>

        <div className="amount">

            <h1 className='text-[42px] font-bold tracking-[-2%] text-base-100 mt-[30px]'>$1,560,000</h1>
        </div>

        <div className="deatils-contact mt-[60px]  flex flex-1 items-center gap-[50px]">

           <div className="proider-contact flex justify-between items-center gap-4 ">

         
            <div className="prile-container w-[60px] h-[60px] border-[2.5px] rounded-full border-base-100 overflow-hidden relative shrink-0">
          <Image src={profile4} alt='profile4' fill className='object-cover' />
         </div>
            

            <div className="content w-full">
               <div className="name  flex justify-center items-center gap-[10px]">
                <div className="profile-name">
              <h4 className='text-[22px] font-bold text-base-100 tracking-[-2%] leading-[100%]'>Emma Thompson</h4>
                </div>
                
                       <div className="star-badge w-[66px] h-[26px] rounded-[18px] px-2.5 flex justify-between items-center flex-1 bg-primary">
                <p className='text-base font-bold text-base-100'>4.8</p>
                <span className='icon w-[14px]'><StargoldIcon className='w-[14px]'/></span>
               </div>
     
               </div>
            <p className='text-base-100 leading[160%] tracking-[0px] text-[16px] font-medium mt-[5px]'>Residential Property Specialist</p>
        
       
            </div>
           </div>

           <div className="buttons w-[326px] flex justify-center items-center gap-[10px]">

            <div className="view-details flex justify-center items-center">
                <button className='bg-primary h-[60px] rounded-[34px]  px-10 text-base-100 text-[18px] font-bold tracking-[-1%] text-center cursor-pointer'>View Details</button>
            </div>

            <div className="phone w-[60px] h-[60px] rounded-[42px] border-1 border-base-200 p-3 flex justify-center items-center bg-base-100">
               <div className="phone w-[18px]">
                <PhoneIcon/>
               </div>
            </div>
                <div className="calender w-[60px] h-[60px] rounded-[42px] border-1 border-base-200 p-3 flex justify-center items-center bg-base-100">
               <div className="phone w-[24px]">
<<<<<<< HEAD
                <Calender className='text-primary'/>
=======
                <CalenderIcon/>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
               </div>
            </div>
            
           </div>  

        </div>

    </div>
</div>
<<<<<<< HEAD
</Container>
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
</section>
</>
    );
};

export default Superluxury;
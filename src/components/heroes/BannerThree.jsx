import React from 'react';
import Searchbox from '../search_box/Searchbox';
import HeroToggleButton from '../buttons/HeroToggleButton';
import Image from 'next/image';
import cloudeleft from '../../../public/assets/bannerimages/cloudleft.png'
import cloudright from '../../../public/assets/bannerimages/cloudright.png'
import text from '../../../public/assets/bannerimages/Text.png'



const BannerThree = () => {
  
    return (
     <>

     <section className='hero-section pt-20 w-full h-[983px] bg-gradient-to-b from-[#4D9EFF] to-[#FCFDFF] '>

       <div 
  className="hero-bg mx-auto w-full h-full overflow-hidden relative flex items-center justify-center "
>
    <div className="absolute top-[115px] z-10 opacity-100 pointer-events-none w-full h-[302px] ">
    <Image src={text} alt='text' fill  className='object-cover  px-[15px] ' priority />
  </div>

<div 
            className='absolute z-0 pointer-events-none top-[-130px] left-[-2px] opacity-[52%] mix-blend-lighten'
          >
            <Image src={cloudeleft} alt='cloudleft' width={1064} height={537} />
          </div>

          <div 
            className='absolute z-0 pointer-events-none top-[-132px] right-[-142px] rotate-[12deg] mix-blend-lighten '
          
          >
            <Image src={cloudright} alt='clouderight' width={1432} height={723} />
          </div>





  <div className="absolute w-full h-[983px] inset-0 z-20 pointer-events-none">
    <Image 
      src='/assets/bannerimages/banner3.png' 
      alt='skyline' 
      fill 
      className='object-cover' 
    />
  </div>



           
           
            <div className='content  z-30  items-center justify-center '>

 <div className="toggle-button-section">
   <HeroToggleButton></HeroToggleButton>
 </div>



<Searchbox></Searchbox>



            </div>


        </div>

     </section>
     </>
    );
};


export default BannerThree;
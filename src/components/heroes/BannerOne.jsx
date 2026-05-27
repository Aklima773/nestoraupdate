import React from 'react';
import Ratingbadge from '../ratingBadge/Ratingbadge';
import Searchbox from '../search_box/Searchbox';
import HeroToggleButton from '../buttons/HeroToggleButton';
import PeopleSearch from '../peopleSearch/PeopleSearch';
import Image from 'next/image';
import shap from '../../../public/assets/bannerimages/shap.png'
<<<<<<< HEAD
import Container from '../container/Container';
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c


const BannerOne = () => {
  
    return (
     <>

<<<<<<< HEAD
     <section className='hero-section mt-26 relative'>

     <Container>
         <div className=" hero-bg mx-12 min-h-[800px] rounded30 overflow-hidden relative flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{backgroundImage:"url('/assets/bannerimages/bannerimage1.jpg')",
=======
     <section className='hero-section mt-22 relative'>

        <div className=" hero-bg mx-auto w-[1820px] min-h-[800px] rounded-[30px] overflow-hidden relative flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{backgroundImage:"url('/assets/bannerimages/bannerimage1.jpg')",
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
           
         } }>



<<<<<<< HEAD
        <div className='hero-overlay  mx-auto w-full min-h-[800px] rounded30  bg-[#000000]/30 absolute flex items-center justify-center  bg-cover bg-center bg-no-repeat '>
=======
        <div className='hero-overlay  mx-auto w-full min-h-[800px] rounded-[30px]  bg-[#000000]/30 absolute flex items-center justify-center  bg-cover bg-center bg-no-repeat '>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

        </div>

            <div className='content  z-10  items-center justify-center '>

                <h1 className='font-extrabold text-[80px] tracking-[-2] text-center leading-[1.1] text-base-100'>Find Your Dream <br/>
<<<<<<< HEAD
Home <span className='relative inline-block w-[241px] h-[67px] align-middle rounded32 border-[1px] border-[#CDD2D8] py-2.5 px-5 overflow-hidden'>
=======
Home <span className='relative inline-block w-[241px] h-[67px] align-middle rounded-[32px] border-[1px] border-[#CDD2D8] py-2.5 px-5 overflow-hidden'>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
       <Image
    src="/assets/bannerimages/hero1.5.png"
    alt="hero"
    fill
    className=""
  />
 </span> Today</h1>


 <h4 className='font-bold text-center text-[22px] text-base-100 mt-[15px]'>Discover the best properties in your area</h4>


 <div className="toggle-button-section">
   <HeroToggleButton></HeroToggleButton>
 </div>



<Searchbox></Searchbox>

<div className="people-search">
  <PeopleSearch/>
 
</div>

            </div>

<div className="shap absolute bottom-0 right-[-0.5] z-10">
  <Image src={shap} width={400} height={200} alt='shap'/>
</div>

   <div className="absolute bottom-0 right-[-10] shadow-[0_4px_12px_rgba(0,0,0,0.2)] z-[999] ">

        
              <Ratingbadge />
  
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


export default BannerOne;
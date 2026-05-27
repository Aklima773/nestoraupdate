import React from 'react';
import Searchbox from '../search_box/Searchbox';
import HeroToggleButton from '../buttons/HeroToggleButton';



const BannerTwo = () => {
  
    return (
     <>

     <section className='hero-section'>

        <div className=" hero-bg mx-auto w-full min-h-[983px] overflow-hidden relative flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{backgroundImage:"url('/assets/bannerimages/bannerTwo.jpg')",
           
         } }>



        <div className='hero-overlay  mx-auto w-full min-h-[800px]   bg-[#000000]/30 absolute flex items-center justify-center  bg-cover bg-center bg-no-repeat '>

        </div>

            <div className='content  z-10  items-center justify-center '>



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


export default BannerTwo;
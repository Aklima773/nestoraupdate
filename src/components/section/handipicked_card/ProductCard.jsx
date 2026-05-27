
import Button from '@/components/buttons/Button';
import React from 'react';
import Title from '@/components/title/Title';
import DotedIcon from '../../../../public/assets/icons/handpicked-card/DotedIcon';
import BigDoteIcon from '../../../../public/assets/icons/handpicked-card/BigDoteIcon';
import Polygon3Icon from '../../../../public/assets/icons/handpicked-card/Polygon3Icon';
import CircleIcon from '../../../../public/assets/icons/handpicked-card/CircleIcon';
import ProductCardOne from './ProductCardOne';



const ProductCard = () => {
    return (
      <>
      <section className='handpicked-homes w-[1820px] mx-auto card-bg py-25 px-[63px] relative'>
             <DotedIcon className="absolute top-58 left-25"/>
             <DotedIcon className="absolute top-18 right-130"/>
             <BigDoteIcon className="absolute top-10 right-19"/>
             <Polygon3Icon className="absolute top-10 left-70"/>
           <CircleIcon className='absolute top-56 left-270'/>
           <CircleIcon className='absolute top-130 left-0'/>
            <Polygon3Icon className="absolute bottom-4 right-90"/>
             <DotedIcon className="absolute bottom-10 left-110"/>
      
                <div className="populat-categories-title-button flex justify-between items-center">
            <div className="title">
              <Title>Handpicked<br/> Homes Just for You</Title>
            </div>
            <div className="all-categories-button">
<<<<<<< HEAD
                <Button textSize="text-lg">View all 245 Listings</Button>
            </div>
        </div>

       
      <ProductCardOne className='grid grid-cols-4 gap-x-7.5 gap-y-11 mt-15'></ProductCardOne>
       


      </section> 
=======
                <Button className=''>View all 245 Listings</Button>
            </div>
        </div>

      <ProductCardOne></ProductCardOne>

      </section>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
      
      
      </>
    );
};

export default ProductCard;
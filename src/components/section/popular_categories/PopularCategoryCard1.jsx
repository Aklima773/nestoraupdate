import { categories } from '@/lib/demoData/categories';
import Image from 'next/image';
import React from 'react';

import RightArrowIcon from '../../../../public/assets/icons/navbar_icons/RightArrowIcon';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import Link from 'next/link';

const PopularCategoryCard1 = () => {
    return (
    <>
<<<<<<< HEAD
     <div className="popular-categories-card  mt-[60px]  flex gap-6 overflow-hidden">
        {categories.map((category, index) => (
          <div key={index} className="card bg-base-100 w-full h-[335px] border-1 border-base-200 rounded-[24px] p-[10px] relative">

            <figure className="relative w-full p-[10px] h-full overflow-hidden rounded-[16px]">
=======
     <div className="popular-categories-card  mt-[60px] grid grid-cols-2 md:grid-cols-6  gap-5">
        {categories.map((category, index) => (
          <div key={index} className="card bg-base-100 w-[270px] h-[335px] border-1 border-base-200 rounded-[24px] p-[10px] relative">

            <figure className="relative w-full p-[10px] h-[315px] overflow-hidden rounded-[16px]">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
              <Image
                src={category.img}
                alt={category.title}
                fill
                className="object-cover"
              />
            </figure>


            <div className="card-body absolute bottom-5 left-1/2 -translate-x-1/2 bg-base-100 w-[230px] h-[70px] rounded-[10px] p-2.5 flex justify-between items-center">
                <div className='flex items-center w-full'>

      <div className="content flex-1">
<<<<<<< HEAD
                <h3 className="card-title text-lg font-bold tracking-[0%] leading-[100%]">
                {category.title}
              </h3>
              <p className="text-sm font-medium category-text tracking-[0%] leading-[100%]">{category.quantity}</p>
=======
                <h3 className="card-title text-lg font-bold">
                {category.title}
              </h3>
              <p className="text-sm font-medium category-text">{category.quantity}</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
          </div>


          <div className="arrow-sign">
                                <Link href={category.path} className="arrow-icon w-[50px] h-[50px] bg-base-100 border-base-200 border-1 rounded-full flex items-center justify-center py-[14px] px-3 shrink-0">
                                       <RightArrowPrimary width={24} height={24} className="text-primary text-center" size={24}/>
                                   </Link>
          </div>
   
                </div>
    
            </div>
          </div>
        ))}

        </div>
    
    </>
    );
};

export default PopularCategoryCard1;
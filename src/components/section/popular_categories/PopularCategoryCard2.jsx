import React from 'react';
import { categoriesTwo } from '@/lib/demoData/categoriesTwo';

const PopularCategoryCard2 = () => {
    return (
    <>
     <div className="popular-categories-card  mt-[60px] grid grid-cols-2 md:grid-cols-8  gap-6">
        {categoriesTwo.map((category, index) => {

          const Icon = category.icon
        
        return (
            <div key={index} className="group card bg-base-100 w-[197.5px] h-[230px] border-1 border-base-200 rounded-[24px] p-[20px] relative cursor-pointer hover:shadow-[0px_4px_40px_0px_rgba(0,0,0,0.1)]">

            <div className=" w-[65px] h-[65px] rounded-[12px] border-1 border-base-200 p-[10px] overflow-hidden flex items-center group-hover:border-primary">
         <Icon className="text-neutral group-hover:text-primary"/>
            </div>


            <div className="card-body  w-[230px] h-[70px] rounded-[10px] mt-[59px] flex items-start pl-0">
              

      <div className="content">
                <h3 className="card-title text-lg font-bold tracking-[-2%] leading-[100%]">
                {category.title}
              </h3>
              <p className="text-sm font-medium category-text leading-[140%] tracking-[0px] mt-[3px]">{category.quantity}</p>
          </div>


   
                </div>
    
            </div>
        )
       
})}

        </div>
    
    </>
    );
};

export default PopularCategoryCard2;